import { error } from "node:console";
import { 
    criarCliente,
    listarClientes,
    buscarClientePorId,
    atualizarCliente,
    excluirCliente
} from "../services/cliente.service.js";

export async function cadastrarCliente(req, res) {
    try {
        const cliente = await criarCliente(req.body);

        return res.status(201).json({
            message: "Cliente cadastrado com sucesso!",
            cliente
        });

    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Este CPF já está cadastrado."
            })
        }

        console.error("Erro ao cadastrar cliente:", error);

        return res.status(500).json({
            message: "Erro interno ao cadastrar cliente."
        });
    }
}

export async function buscarClientes(req, res) {
    try {
        const clientes = await listarClientes();

        return res.status(200).json(clientes);

    } catch (error) {
        console.error("Erro ao buscar clientes:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar clientes."
        });
    }
}

export async function buscarCliente(req, res) {
    try {
        const id = Number(req.params.id);

        const cliente = await buscarClientePorId(id);

        if (!cliente) {
            return res.status(404).json({
                message: "Cliente não encontrado"
            });
        }

        return res.status(200).json(cliente);

    } catch (error) {
        console.error("Erro ao buscar cliente:", error);

        return res.status(500).json({
            message: "Erro interno ao buscar cliente."
        });
    }
}

export async function atualizarClienteController(req, res) {
    try {
        const id = Number(req.params.id);

        const cliente = await atualizarCliente(id, req.body);

        return res.status(200).json({
            message: "Cliente atualizado com sucesso!",
            cliente
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Cliente não encontrado"
            });
        }

        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Este CPF já está cadastrado."
            });
        }

        console.error("Erro ao atualizar cliente:", error);

        return res.status(500).json({
            message: "Erro interno ao atualizar cliente."
        });
    }
}

export async function excluirClienteController(req, res) {
    try {
        const id = Number(req.params.id);

        await excluirCliente(id);

        return res.status(200).json({
            message: "Cliente excluído com sucesso!"
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Cliente não encontrado."
            });
        }

        if (error.code === "P2003") {
            return res.status(409).json({
                message: "Não é possível excluir este cliente porque existem registros relacionados."
            });
        }

        console.error("Erro ao excluir cliente:", error);

        return res.status(500).json({
            message: "Erro interno ao excluir cliente."
        });
    }
}