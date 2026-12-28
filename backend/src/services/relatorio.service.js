import prisma from "../config/prisma.js";

// Arredonda valores monetários para duas casas decimais
function arredondarMoeda(valor) {
    return Number(valor.toFixed(2));
}

// Consultar os indicadores do dashboard
export async function consultarDashboard() {
    const [
        dadosVendas,
        dadosCelularesVendidos,
        dadosDespesas,
        quantidadeVendas,
        quantidadeCelularesDisponiveis
    ] = await Promise.all([

        // Faturamento e quantidade de itens vendidos
        prisma.itemVenda.aggregate({
            where: {
                status: "VENDIDO"
            },
            _sum: {
                valorVenda: true
            },
            _count: {
                _all: true
            }
        }),

        // Custo de aquisição dos celulares vendidos
        prisma.celular.aggregate({
            where: {
                itensVenda: {
                    some: {
                        status: "VENDIDO"
                    }
                }
            },
            _sum: {
                valorCompra: true
            },
            _count: {
                _all: true
            }
        }),

        // Total de despesas cadastradas
        prisma.despesa.aggregate({
            _sum: {
                valor: true
            }
        }),

        // Quantidade de vendas com pelo menos um item vendido
        prisma.venda.count({
            where: {
                itens: {
                    some: {
                        status: "VENDIDO"
                    }
                }
            }
        }),

        // Celulares que não possuem venda ativa
        prisma.celular.count({
            where: {
                itensVenda: {
                    none: {
                        status: "VENDIDO"
                    }
                }
            }
        })
    ]);

    // Converter valores Decimal do Prisma para Number
    const faturamento = Number(
        dadosVendas._sum.valorVenda ?? 0
    );

    const custoAparelhosVendidos = Number(
        dadosCelularesVendidos._sum.valorCompra ?? 0
    );

    const despesas = Number(
        dadosDespesas._sum.valor ?? 0
    );

    // Calcular lucro líquido operacional
    const lucroLiquidoOperacional = arredondarMoeda(
        faturamento - custoAparelhosVendidos - despesas
    );

    return {
        financeiro: {
            faturamento: arredondarMoeda(faturamento),
            custoAparelhosVendidos: arredondarMoeda(
                custoAparelhosVendidos
            ),
            despesas: arredondarMoeda(despesas),
            lucroLiquidoOperacional
        },

        vendas: {
            quantidadeVendas,
            quantidadeItensVendidos: dadosVendas._count._all
        },

        estoque: {
            quantidadeCelularesDisponiveis
        }
    };
}

// Consultar relatório geral de vendas
export async function consultarRelatorioVendas() {
    const vendas = await prisma.venda.findMany({
        where: {
            itens: {
                some: {
                    status: "VENDIDO"
                }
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
                where: {
                    status: "VENDIDO"
                },

                include: {
                    celular: {
                        select: {
                            id: true,
                            imei: true,
                            marca: true,
                            modelo: true,
                            armazenamento: true,
                            condicao: true
                        }
                    }
                }
            }
        },

        orderBy: {
            dataVenda: "desc"
        }
    });

    const quantidadeVendas = vendas.length;

    const quantidadeItensVendidos = vendas.reduce(
        (total, venda) => total + venda.itens.length,
        0
    );

    const faturamento = vendas.reduce(
        (total, venda) => {
            return total + venda.itens.reduce(
                (subtotal, item) => {
                    return subtotal + Number(item.valorVenda);
                },
                0
            );
        },
        0
    );

    return {
        resumo: {
            quantidadeVendas,
            quantidadeItensVendidos,
            faturamento: Number(faturamento.toFixed(2))
        },

        vendas
    };
}

 // Consultar relatório geral de estoque
export async function consultarRelatorioEstoque() {
    const celulares = await prisma.celular.findMany({
        where: {
            itensVenda: {
                none: {
                    status: "VENDIDO"
                }
            }
        },
        select: {
            id: true,
            marca: true,
            modelo: true,
            armazenamento: true,
            condicao: true
        },
        orderBy: {
            id: "asc"
        }
    });

    // Agrupar os celulares por uma propriedade
    function agruparPor(propriedade) {
        const agrupamento = celulares.reduce((resultado, celular) => {
            const chave = celular[propriedade];

            resultado[chave] = (resultado[chave] || 0) + 1;

            return resultado;
        }, {});

        return Object.entries(agrupamento).map(([nome, quantidade]) => ({
            nome,
            quantidade
        }));
    }

    return {
        resumo: {
            totalDisponivel: celulares.length
        },

        distribuicao: {
            porMarca: agruparPor("marca"),
            porCondicao: agruparPor("condicao"),
            porArmazenamento: agruparPor("armazenamento")
        },

        celulares
    };
}

// Consultar relatório geral de despesas
export async function consultarRelatorioDespesas() {
    const despesas = await prisma.despesa.findMany({
        include: {
            celular: {
                select: {
                    id: true,
                    marca: true,
                    modelo: true
                }
            }
        },

        orderBy: {
            dataDespesa: "desc"
        }
    });

    // Calcular o total acumulado das despesas
    const totalDespesas = despesas.reduce(
        (total, despesa) => {
            return total + Number(despesa.valor);
        },
        0
    );

    return {
        resumo: {
            quantidadeDespesas: despesas.length,
            totalDespesas: Number(totalDespesas.toFixed(2))
        },

        despesas
    };
}

 // Consultar relatório geral de devoluções
export async function consultarRelatorioDevolucoes() {
    const devolucoes = await prisma.itemVenda.findMany({
        where: {
            status: "DEVOLVIDO"
        },

        include: {
            venda: {
                select: {
                    id: true,
                    cliente: {
                        select: {
                            id: true,
                            nome: true,
                            telefone: true
                        }
                    }
                }
            },

            celular: {
                select: {
                    id: true,
                    imei: true,
                    marca: true,
                    modelo: true,
                    armazenamento: true
                }
            }
        },

        orderBy: {
            dataDevolucao: "desc"
        }
    });

    return {
        resumo: {
            quantidadeDevolucoes: devolucoes.length
        },

        devolucoes
    };
}