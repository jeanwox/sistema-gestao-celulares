import {
    cancelarItemVenda,
    devolverItemVenda
} from "../services/itemVenda.service.js";

// Cancelar um item de venda
export async function cancelarItem(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID do item de venda inválido."
        });
    }

    try {
        const item = await cancelarItemVenda(id);

        return res.status(200).json({
            message: "Item de venda cancelado com sucesso.",
            data: item
        });

    } catch (erro) {
        if (erro.code === "ITEM_VENDA_NAO_ENCONTRADO") {
            return res.status(404).json({
                message: erro.message
            });
        }

        if (erro.code === "ITEM_VENDA_NAO_CANCELAVEL") {
            return res.status(409).json({
                message: erro.message
            });
        }

        console.error("Erro ao cancelar item de venda:", erro);

        return res.status(500).json({
            message: "Erro interno ao cancelar item de venda."
        });
    }
}

// Registrar devolução de um item de venda
export async function devolverItem(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID do item de venda inválido."
        });
    }

    try {
        const item = await devolverItemVenda(
            id,
            req.body.motivoDevolucao
        );

        return res.status(200).json({
            message: "Devolução registrada com sucesso.",
            data: item
        });

    } catch (erro) {
        if (erro.code === "ITEM_VENDA_NAO_ENCONTRADO") {
            return res.status(404).json({
                message: erro.message
            });
        }

        if (erro.code === "ITEM_VENDA_NAO_DEVOLVIVEL") {
            return res.status(409).json({
                message: erro.message
            });
        }

        console.error("Erro ao registrar devolução:", erro);

        return res.status(500).json({
            message: "Erro interno ao registrar devolução."
        });
    }
}
