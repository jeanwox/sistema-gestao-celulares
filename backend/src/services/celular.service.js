import prisma from "../config/prisma.js";

export async function criarCelular(dados) {
    return await prisma.celular.create({
        data: {
            imei: dados.imei,
            condicao: dados.condicao,
            dataCompra: new Date(`${dados.dataCompra}T00:00:00.000Z`),
            valorCompra: dados.valorCompra,
            marca: dados.marca,
            modelo: dados.modelo,
            armazenamento: dados.armazenamento
        }
    });
}

export async function listarCelulares() {
    return await prisma.celular.findMany({
        orderBy: {
            id: "asc"
        }
    });
}

export async function buscarCelularPorId(id) {
    return await prisma.celular.findUnique({
        where: {
            id
        }
    });
}

export async function atualizarCelular(id, dados) {
    return await prisma.celular.update({
        where: {
            id
        },
        data: {
            imei: dados.imei,
            condicao: dados.condicao,
            dataCompra: new Date(`${dados.dataCompra}T00:00:00.000Z`),
            valorCompra: dados.valorCompra,
            marca: dados.marca,
            modelo: dados.modelo,
            armazenamento: dados.armazenamento
        }
    });
}

export async function excluirCelular(id) {
    return await prisma.celular.delete({
        where: {
            id
        }
    });
}