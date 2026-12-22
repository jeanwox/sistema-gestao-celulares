import prisma from "../config/prisma.js";

// Criar uma venda com um ou vários celulares
export async function criarVenda(dados) {
    return await prisma.$transaction(async (tx) => {

        // Verifica se o cliente existe
        const cliente = await tx.cliente.findUnique({
            where: {
                id: dados.clienteId
            },
            select: {
                id: true
            }
        });

        if (!cliente) {
            const erro = new Error("Cliente não encontrado.");
            erro.code = "CLIENTE_NAO_ENCONTRADO";
            throw erro;
        }

        // Extrai os IDs dos celulares
        const celularesIds = dados.itens.map(item => item.celularId);

        // Busca os celulares informados
        const celulares = await tx.celular.findMany({
            where: {
                id: {
                    in: celularesIds
                }
            },
            select: {
                id: true
            }
        });

        // Verifica se todos os celulares existem
        const celularesEncontrados = new Set(
            celulares.map(celular => celular.id)
        );

        const celularInexistente = celularesIds.find(
            id => !celularesEncontrados.has(id)
        );

        if (celularInexistente) {
            const erro = new Error(
                `Celular com ID ${celularInexistente} não encontrado.`
            );
            erro.code = "CELULAR_NAO_ENCONTRADO";
            throw erro;
        }

        // Verifica se algum celular já possui uma venda ativa
        const itensAtivos = await tx.itemVenda.findMany({
            where: {
                celularId: {
                    in: celularesIds
                },
                status: "VENDIDO"
            },
            select: {
                celularId: true
            }
        });

        if (itensAtivos.length > 0) {
            const erro = new Error(
                `O celular com ID ${itensAtivos[0].celularId} já possui uma venda ativa.`
            );
            erro.code = "CELULAR_INDISPONIVEL";
            throw erro;
        }

        // Cria a venda e todos os seus itens
        const venda = await tx.venda.create({
            data: {
                clienteId: dados.clienteId,

                itens: {
                    create: dados.itens.map(item => ({
                        celularId: item.celularId,
                        valorVenda: item.valorVenda,
                        garantiaMeses: item.garantiaMeses
                    }))
                }
            },

            include: {
                cliente: {
                    select: {
                        id: true,
                        nome: true,
                        telefone: true
                    }
                },

                itens: {
                    include: {
                        celular: {
                            select: {
                                id: true,
                                imei: true,
                                marca: true,
                                modelo: true,
                                armazenamento: true
                            }
                        }
                    }
                }
            }
        });

        return venda;
    });
}

// Listar todas as vendas
export async function listarVendas() {
    return await prisma.venda.findMany({
        orderBy: {
            dataVenda: "desc"
        },

        include: {
            cliente: {
                select: {
                    id: true,
                    nome: true,
                    telefone: true
                }
            },

            itens: {
                include: {
                    celular: {
                        select: {
                            id: true,
                            imei: true,
                            marca: true,
                            modelo: true
                        }
                    }
                }
            }
        }
    });
}

// Buscar uma venda pelo ID
export async function buscarVendaPorId(id) {
    return await prisma.venda.findUnique({
        where: {
            id
        },

        include: {
            cliente: {
                select: {
                    id: true,
                    nome: true,
                    telefone: true
                }
            },

            itens: {
                include: {
                    celular: {
                        select: {
                            id: true,
                            imei: true,
                            marca: true,
                            modelo: true,
                            armazenamento: true
                        }
                    }
                }
            }
        }
    });
}

// Listar os itens de uma venda
export async function listarItensVenda(vendaId) {
    return await prisma.itemVenda.findMany({
        where: {
            vendaId
        },

        orderBy: {
            id: "asc"
        },

        include: {
            celular: {
                select: {
                    id: true,
                    imei: true,
                    marca: true,
                    modelo: true,
                    armazenamento: true
                }
            }
        }
    });
}