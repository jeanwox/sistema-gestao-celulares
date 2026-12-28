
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