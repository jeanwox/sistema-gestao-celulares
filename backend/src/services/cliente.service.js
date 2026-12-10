import prisma from "../config/prisma.js";

// função para criar um cliente
export async function criarCliente(dados) {
    return await prisma.cliente.create({
        data: {
            nome: dados.nome,
            telefone: dados.telefone,
            cpf: dados.cpf,
            endereco: dados.endereco
        }
    });
}

// Função para listar todos os clientes
export async function listarClientes() {
    return await prisma.cliente.findMany({
        orderBy: {
            id: "asc"
        }
    });
}

// Função para buscar o cliente pelo ID
export async function buscarClientePorId(id) {
    return await prisma.cliente.findUnique({
        where: {
            id
        }
    });
}

// Função para atualização de clientes
export async function atualizarCliente(id, dados) {
    return await prisma.cliente.update({
        where: {
            id
        },
        data: {
            nome: dados.nome,
            telefone: dados.telefone,
            cpf: dados.cpf,
            endereco: dados.endereco
        }
    });
}

export async function excluirCliente(id) {
    return await prisma.cliente.delete({
        where: {
            id
        }
    })
}