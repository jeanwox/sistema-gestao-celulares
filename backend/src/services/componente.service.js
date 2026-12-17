import prisma from "../config/prisma.js";

export async function listarComponentes() {
    return prisma.componente.findMany({
        orderBy: {
            id: "asc"
        }
    });
}