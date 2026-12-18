import prisma from "../config/prisma.js";

// Valida a existência do componente e a descrição adicional
async function validarComponente(componenteId, descricaoOutro) {
    const componente = await prisma.componente.findUnique({
        where: {
            id: componenteId
        }
    });

    if (!componente) {
        const erro = new Error("Componente não encontrado.");
        erro.code = "COMPONENTE_NAO_ENCONTRADO";
        throw erro;
    }

    if (componente.nome === "Outro") {
        if (!descricaoOutro?.trim()) {
            const erro = new Error(
                "A descrição é obrigatória para o componente Outro."
            );
            erro.code = "DESCRICAO_OUTRO_OBRIGATORIA";
            throw erro;
        }
    } else if (descricaoOutro) {
        const erro = new Error(
            "A descrição adicional só pode ser informada para o componente Outro."
        );
        erro.code = "DESCRICAO_OUTRO_INDEVIDA";
        throw erro;
    }

    return componente;
}

// Cadastrar substituição de componente
export async function criarCelularComponente(celularId, dados) {
    const componente = await validarComponente(
        dados.componenteId,
        dados.descricaoOutro
    );

    return prisma.celularComponente.create({
        data: {
            dataTroca: new Date(`${dados.dataTroca}T00:00:00.000Z`),

            descricaoOutro: componente.nome === "Outro"
                ? dados.descricaoOutro.trim()
                : null,

            celular: {
                connect: {
                    id: celularId
                }
            },

            componente: {
                connect: {
                    id: dados.componenteId
                }
            }
        },
        include: {
            componente: true,
            celular: {
                select: {
                    id: true,
                    imei: true,
                    marca: true,
                    modelo: true
                }
            }
        }
    });
}

// Listar componentes por celular
export async function listarComponentesPorCelular(celularId) {
    // Verifica se o celular existe
    const celular = await prisma.celular.findUnique({
        where: {
            id: celularId
        }
    });

    if (!celular) {
        const erro = new Error("Celular não encontrado.");
        erro.code = "CELULAR_NAO_ENCONTRADO";
        throw erro;
    }

    // Consulta o histórico de substituições
    return prisma.celularComponente.findMany({
        where: {
            celularId
        },
        orderBy: [
            { dataTroca: "desc" },
            { id: "desc" }
        ],
        include: {
            componente: true
        }
    });
}

// Atualizar substituição de componente
export async function atualizarCelularComponente(registroId, dados) {
    const componente = await validarComponente(
        dados.componenteId,
        dados.descricaoOutro
    );

    return prisma.celularComponente.update({
        where: {
            id: registroId
        },
        data: {
            componente: {
                connect: {
                    id: dados.componenteId
                }
            },

            descricaoOutro: componente.nome === "Outro"
                ? dados.descricaoOutro.trim()
                : null,

            dataTroca: new Date(`${dados.dataTroca}T00:00:00.000Z`)
        },
        include: {
            componente: true,
            celular: {
                select: {
                    id: true,
                    imei: true,
                    marca: true,
                    modelo: true
                }
            }
        }
    });
}

// Excluir substituição de componente
export async function excluirCelularComponente(registroId) {
    return prisma.celularComponente.delete({
        where: {
            id: registroId
        }
    });
}