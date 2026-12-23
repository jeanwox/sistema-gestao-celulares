import prisma from "../config/prisma.js";

// Calcula a data de vencimento da garantia
function calcularVencimento(dataVenda, garantiaMeses) {
    const vencimento = new Date(dataVenda);

    const diaOriginal = vencimento.getDate();

    vencimento.setMonth(vencimento.getMonth() + garantiaMeses);

    // Corrige meses que não possuem o dia original
    if (vencimento.getDate() !== diaOriginal) {
        vencimento.setDate(0);
    }

    return vencimento;
}

// Calcula a situação e os dias restantes da garantia
function calcularSituacaoGarantia(dataVencimento) {
    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    const vencimento = new Date(dataVencimento);
    vencimento.setHours(0, 0, 0, 0);

    const diferenca = vencimento.getTime() - hoje.getTime();

    const diasRestantes = Math.ceil(
        diferenca / (1000 * 60 * 60 * 24)
    );

    return {
        situacao: diasRestantes >= 0 ? "VIGENTE" : "VENCIDA",
        diasRestantes
    };
}

// Busca os dados necessários para consultar as garantias
async function buscarItensVenda(where = {}) {
    return await prisma.itemVenda.findMany({
        where: {
            status: "VENDIDO",
            ...where
        },
        include: {
            venda: {
                include: {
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
                    armazenamento: true,
                    condicao: true
                }
            }
        },
        orderBy: {
            venda: {
                dataVenda: "desc"
            }
        }
    });
}

// Formata os dados da garantia
function formatarGarantia(item) {
    const dataVencimento = calcularVencimento(
        item.venda.dataVenda,
        item.garantiaMeses
    );

    const { situacao, diasRestantes } =
        calcularSituacaoGarantia(dataVencimento);

    return {
        itemVendaId: item.id,
        statusVenda: item.status,
        celular: item.celular,
        cliente: item.venda.cliente,
        dataVenda: item.venda.dataVenda,
        garantiaMeses: item.garantiaMeses,
        dataVencimento,
        situacao,
        diasRestantes
    };
}

// Listar todas as garantias de vendas ativas
export async function listarGarantias() {
    const itens = await buscarItensVenda();

    return itens.map(formatarGarantia);
}

// Consultar garantia pelo IMEI
export async function consultarGarantiaPorImei(imei) {
    const item = await prisma.itemVenda.findFirst({
        where: {
            status: "VENDIDO",
            celular: {
                imei
            }
        },
        include: {
            venda: {
                include: {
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
                    armazenamento: true,
                    condicao: true
                }
            }
        },
        orderBy: {
            venda: {
                dataVenda: "desc"
            }
        }
    });

    if (!item) {
        const erro = new Error(
            "Nenhuma garantia ativa encontrada para este IMEI."
        );

        erro.code = "GARANTIA_NAO_ENCONTRADA";

        throw erro;
    }

    return formatarGarantia(item);
}

// Listar garantias próximas do vencimento
export async function listarGarantiasProximasVencimento() {
    const itens = await buscarItensVenda();

    const garantias = itens
        .map(formatarGarantia)
        .filter((garantia) => {
            return garantia.diasRestantes >= 0 &&
                garantia.diasRestantes <= 30;
        });

    return garantias;
}