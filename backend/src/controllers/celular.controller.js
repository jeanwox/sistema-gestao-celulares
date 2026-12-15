import { 
    criarCelular,
    listarCelulares,
    buscarCelularPorId,
    atualizarCelular,
    excluirCelular
 } from "../services/celular.service.js";

// Cadastrar Celular
export async function cadastrarCelular(req, res) {
    try {
        const celular = await criarCelular(req.body);

        return res.status(201).json({
            message: "Celular cadastrado com sucesso.",
            data: celular
        });

    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Este IMEI já está cadastrado."
            });
        }

        console.error("Erro ao cadastrar celular:", error);

        return res.status(500).json({
            message: "Erro interno ao cadastrar celular."
        });
    }
}

// Buscar todos os celulares
export async function buscarCelulares(req, res) {
    try {
        const celulares = await listarCelulares();

        return res.status(200).json({
            data: celulares
        });

    } catch (error) {
        console.error("Erro ao listar celulares:", error);

        return res.status(500).json({
            message: "Erro interno ao listar celulares."
        })
    }
}

// Buscar Celular pelo ID
export async function buscarCelular(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID inválido."
        });
    }

    try {
        const celular = await buscarCelularPorId(id);

        if (!celular) {
            return res.status(404).json({
                message: "Celular não encontrado."
            });
        }

        return res.status(200).json({
            data: celular
        });

    } catch (error) {
        console.error("Erro ao buscar celular:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar celular."
        })
    }
}

// Atualizar celular
export async function atualizarCelularController(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID inválido."
        });
    }

    try {
        const celular = await atualizarCelular(id, req.body);

        return res.status(200).json({
            message: "Celular atualizado com sucesso.",
            data: celular
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Celular não encontrado."
            });
        }

        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Este IMEI já está cadastrado."
            });
        }

        console.error("Erro ao atualizar celular:", error);

        return res.status(500).json({
            message: "Erro interno ao atualizar celular."
        });
    }
}

// Excluir Celular
export async function excluirCelularController(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID inválido."
        });
    }

    try {
        await excluirCelular(id);

        return res.status(200).json({
            message: "Celular excluído com sucesso."
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Celular não encontrado."
            });
        }

        if (error.code === "P2003") {
            return res.status(409).json({
                message: "Não é possível excluir este celular porque existem registros relacionados."
            });
        }

        console.error("Erro ao excluir celular:", error);

        return res.status(500).json({
            message: "Erro interno ao excluir celular."
        });
    }
}