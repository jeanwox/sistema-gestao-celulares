import {
    criarCelularComponente
} from "../services/celularComponente.service.js";

export async function cadastrarCelularComponente(req, res) {
    const celularId = Number(req.params.celularId);

    if (!Number.isInteger(celularId) || celularId <= 0) {
        return res.status(400).json({
            message: "ID do celular inválido."
        });
    }

    try {
        const registro = await criarCelularComponente(
            celularId,
            req.body
        );

        return res.status(201).json({
            message: "Componente registrado com sucesso.",
            data: registro
        });

    } catch (erro) {
        if (erro.code === "COMPONENTE_NAO_ENCONTRADO") {
            return res.status(404).json({
                message: erro.message
            });
        }

        if (
            erro.code === "DESCRICAO_OUTRO_OBRIGATORIA" ||
            erro.code === "DESCRICAO_OUTRO_INDEVIDA"
        ) {
            return res.status(400).json({
                message: erro.message
            });
        }

        if (erro.code === "P2025") {
            return res.status(404).json({
                message: "Celular não encontrado."
            });
        }

        console.error("Erro ao registrar componente:", erro);

        return res.status(500).json({
            message: "Erro interno ao registrar componente."
        });
    }
}