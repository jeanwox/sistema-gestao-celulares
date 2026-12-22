import {
    criarVenda,
    listarVendas,
    buscarVendaPorId,
    listarItensVenda
} from "../services/venda.service.js";

// Cadastrar uma venda
export async function cadastrarVenda(req, res) {
    try {
        const venda = await criarVenda(req.body);

        return res.status(201).json({
            message: "Venda cadastrada com sucesso.",
            data: venda
        });

    } catch (erro) {
        if (erro.code === "CLIENTE_NAO_ENCONTRADO") {
            return res.status(404).json({
                message: erro.message
            });
        }

        if (erro.code === "CELULAR_NAO_ENCONTRADO") {
            return res.status(404).json({
                message: erro.message
            });
        }

        if (erro.code === "CELULAR_INDISPONIVEL" || erro.code === "P2002") {
            return res.status(409).json({
                message: erro.code === "P2002"
                    ? "Um ou mais celulares já possuem uma venda ativa."
                    : erro.message
            });
        }

        console.error("Erro ao cadastrar venda:", erro);

        return res.status(500).json({
            message: "Erro interno ao cadastrar venda."
        });
    }
}

// Listar todas as vendas
export async function buscarVendas(req, res) {
    try {
        const vendas = await listarVendas();

        return res.status(200).json({
            data: vendas
        });

    } catch (erro) {
        console.error("Erro ao listar vendas:", erro);

        return res.status(500).json({
            message: "Erro interno ao listar vendas."
        });
    }
}

// Buscar uma venda pelo ID
export async function buscarVenda(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID da venda inválido."
        });
    }

    try {
        const venda = await buscarVendaPorId(id);

        if (!venda) {
            return res.status(404).json({
                message: "Venda não encontrada."
            });
        }

        return res.status(200).json({
            data: venda
        });

    } catch (erro) {
        console.error("Erro ao buscar venda:", erro);

        return res.status(500).json({
            message: "Erro interno ao buscar venda."
        });
    }
}

// Listar os itens de uma venda
export async function buscarItensVenda(req, res) {
    const vendaId = Number(req.params.id);

    if (!Number.isInteger(vendaId) || vendaId <= 0) {
        return res.status(400).json({
            message: "ID da venda inválido."
        });
    }

    try {
        // Verifica se a venda existe
        const venda = await buscarVendaPorId(vendaId);

        if (!venda) {
            return res.status(404).json({
                message: "Venda não encontrada."
            });
        }

        const itens = await listarItensVenda(vendaId);

        return res.status(200).json({
            data: itens
        });

    } catch (erro) {
        console.error("Erro ao listar itens da venda:", erro);

        return res.status(500).json({
            message: "Erro interno ao listar itens da venda."
        });
    }
}