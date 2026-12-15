import prisma from "../config/prisma.js";

export async function criarDespesa(dados) {
    return prisma.despesa.create({
        data: {
            descricao: dados.descricao,
            valor: dados.valor,
            dataDespesa: new Date(`${dados.dataDespesa}T00:00:00.000Z`),
            celular: {
                connect: {
                    id: dados.celularId
                }
            }
        }
    });
}

export async function listarDespesas() {
    return await prisma.despesa.findMany({
        orderBy: [
            {
                dataDespesa: "desc"
            },
            {
                id: "desc"
            }
        ],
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
    });
}

// buscar despesa pelo ID
export async function buscarDespesaPorId(id) {
    return await prisma.despesa.findUnique({
        where: {
            id
        },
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
    });
}

// Atualizar Despesa
export async function atualizarDespesa(id, dados) {
    const despesaExistente = await prisma.despesa.findUnique({
        where: {
            id
        }
    });

    if (!despesaExistente) {
        return null;
    }

    return await prisma.despesa.update({
        where: {
            id
        },
        data: {
            descricao: dados.descricao,
            valor: dados.valor,
            dataDespesa: new Date(`${dados.dataDespesa}T00:00:00.000Z`),
            celular: {
                connect: {
                    id: dados.celularId
                }
            }
        },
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
    });
}

// excluir despesa
export async function excluirDespesa(id) {
    return await prisma.despesa.delete({
        where: {
            id
        }
    });
}