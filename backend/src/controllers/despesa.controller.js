import { error } from "node:console";
import { 
    criarDespesa, 
    listarDespesas,
    buscarDespesaPorId,
    atualizarDespesa,
    excluirDespesa
} from "../services/despesa.service.js";

// Cadastrar despesas
export async function cadastrarDespesa(req, res) {
    try {
        const despesa = await criarDespesa(req.body);

        return res.status(201).json({
            message: "Despesa cadastrada com sucesso.",
            data: despesa
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Celular não encontrado."
            });
        }

        console.error("Erro ao cadastrar despesa:", error);

        return res.status(500).json({
            message: "Erro interno ao cadastrar despesa."
        });
    }
}

// Buscar todas despesas
export async function buscarDespesas(req, res) {
    try {
        const despesas = await listarDespesas();

        return res.status(200).json({
            data: despesas
        });

    } catch (erro) {
        console.error("Erro ao listar despesas:", erro);

        return res.status(500).json({
            message: "Erro interno ao listar despesas."
        });
    }
}

// Buscar Despesa pelo ID
export async function buscarDespesa(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID da despesa inválido."
        });
    }

    try {
        const despesa = await buscarDespesaPorId(id);

        if (!despesa) {
            return res.status(404).json({
                message: "Despesa não encontrada."
            });
        }

        return res.status(200).json({
            data: despesa
        });

    } catch (erro) {
        console.error("Erro ao buscar despesa:", erro);

        return res.status(500).json({
            message: "Erro interno ao buscar despesa."
        });
    }
}

// Atualiazr despesa
export async function atualizarDespesaController(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID da despesa inválido."
        });
    }

    try {
        const despesa = await atualizarDespesa(id, req.body);

        if (!despesa) {
            return res.status(404).json({
                message: "Despesa não encontrada."
            });
        }

        return res.status(200).json({
            message: "Despesa atualizada com sucesso.",
            data: despesa
        });

    } catch (erro) {
        if (erro.code === "P2025") {
            return res.status(404).json({
                message: "Celular não encontrado."
            });
        }

        console.error("Erro ao atualizar despesa:", erro);

        return res.status(500).json({
            message: "Erro interno ao atualizar despesa."
        });
    }
}

// excluir despesa
export async function excluirDespesaController(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID da despesa inválido."
        });
    }

    try {
        await excluirDespesa(id);

        return res.status(200).json({
            message: "Despesa excluída com sucesso."
        });

    } catch (erro) {
        if (erro.code === "P2025") {
            return res.status(404).json({
                message: "Despesa não encontrada."
            });
        }

        console.error("Erro ao excluir despesa:", erro);

        return res.status(500).json({
            message: "Erro interno ao excluir despesa."
        });
    }
}