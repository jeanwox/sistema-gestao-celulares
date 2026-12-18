import {
    criarCelularComponente,
    listarComponentesPorCelular,
    atualizarCelularComponente,
    excluirCelularComponente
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

export async function buscarComponentesPorCelular(req, res) {
    const celularId = Number(req.params.celularId);

    if (!Number.isInteger(celularId) || celularId <= 0) {
        return res.status(400).json({
            message: "ID do celular inválido."
        });
    }

    try {
        const componentes = await listarComponentesPorCelular(celularId);

        return res.status(200).json({
            data: componentes
        });

    } catch (erro) {
        if (erro.code === "CELULAR_NAO_ENCONTRADO") {
            return res.status(404).json({
                message: erro.message
            });
        }

        console.error("Erro ao consultar histórico de componentes:", erro);

        return res.status(500).json({
            message: "Erro interno ao consultar histórico de componentes."
        });
    }
}

export async function editarCelularComponente(req, res) {
    const registroId = Number(req.params.registroId);

    if (!Number.isInteger(registroId) || registroId <= 0) {
        return res.status(400).json({
            message: "ID do registro inválido."
        });
    }

    try {
        const registro = await atualizarCelularComponente(
            registroId,
            req.body
        );

        return res.status(200).json({
            message: "Registro de substituição atualizado com sucesso.",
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
                message: "Registro de substituição não encontrado."
            });
        }

        console.error("Erro ao atualizar substituição:", erro);

        return res.status(500).json({
            message: "Erro interno ao atualizar registro de substituição."
        });
    }
}

export async function removerCelularComponente(req, res) {
    const registroId = Number(req.params.registroId);

    if (!Number.isInteger(registroId) || registroId <= 0) {
        return res.status(400).json({
            message: "ID do registro inválido."
        });
    }

    try {
        await excluirCelularComponente(registroId);

        return res.status(200).json({
            message: "Registro de substituição excluído com sucesso."
        });

    } catch (erro) {
        if (erro.code === "P2025") {
            return res.status(404).json({
                message: "Registro de substituição não encontrado."
            });
        }

        console.error("Erro ao excluir substituição:", erro);

        return res.status(500).json({
            message: "Erro interno ao excluir registro de substituição."
        });
    }
}