import prisma from "../config/prisma.js";

// Cancelar um item de venda
export async function cancelarItemVenda(id) {
    return await prisma.$transaction(async (tx) => {

        // Tenta cancelar somente um item que ainda está vendido
        const resultado = await tx.itemVenda.updateMany({
            where: {
                id,
                status: "VENDIDO"
            },
            data: {
                status: "CANCELADO"
            }
        });

        // Verifica se algum registro foi atualizado
        if (resultado.count === 0) {
            const item = await tx.itemVenda.findUnique({
                where: { id },
                select: {
                    id: true,
                    status: true
                }
            });

            if (!item) {
                const erro = new Error("Item de venda não encontrado.");
                erro.code = "ITEM_VENDA_NAO_ENCONTRADO";
                throw erro;
            }

            const erro = new Error(
                "Não é possível cancelar este item, pois ele não está mais vendido."
            );
            erro.code = "ITEM_VENDA_NAO_CANCELAVEL";
            throw erro;
        }

        // Retorna o item atualizado
        return await tx.itemVenda.findUnique({
            where: { id },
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
    });
}

// Registrar a devolução de um item de venda
export async function devolverItemVenda(id, motivoDevolucao) {
    return await prisma.$transaction(async (tx) => {

        // Tenta devolver somente um item que ainda está vendido
        const resultado = await tx.itemVenda.updateMany({
            where: {
                id,
                status: "VENDIDO"
            },
            data: {
                status: "DEVOLVIDO",
                dataDevolucao: new Date(),
                motivoDevolucao
            }
        });

        // Verifica se algum registro foi atualizado
        if (resultado.count === 0) {
            const item = await tx.itemVenda.findUnique({
                where: { id },
                select: {
                    id: true,
                    status: true
                }
            });

            if (!item) {
                const erro = new Error("Item de venda não encontrado.");
                erro.code = "ITEM_VENDA_NAO_ENCONTRADO";
                throw erro;
            }

            const erro = new Error(
                "Não é possível devolver este item, pois ele não está mais vendido."
            );
            erro.code = "ITEM_VENDA_NAO_DEVOLVIVEL";
            throw erro;
        }

        // Retorna o item atualizado
        return await tx.itemVenda.findUnique({
            where: { id },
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
    });
}