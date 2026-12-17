import prisma from "../config/prisma.js";

export async function criarCelularComponente(celularId, dados) {
    // Verifica se o componente existe
    const componente = await prisma.componente.findUnique({
        where: {
            id: dados.componenteId
        }
    });

    if (!componente) {
        const erro = new Error("Componente não encontrado.");
        erro.code = "COMPONENTE_NAO_ENCONTRADO";
        throw erro;
    }

    // Valida a descrição adicional do componente Outro
    if (componente.nome === "Outro") {
        if (!dados.descricaoOutro?.trim()) {
            const erro = new Error(
                "A descrição é obrigatória para o componente Outro."
            );
            erro.code = "DESCRICAO_OUTRO_OBRIGATORIA";
            throw erro;
        }
    } else if (dados.descricaoOutro) {
        const erro = new Error(
            "A descrição adicional só pode ser informada para o componente Outro."
        );
        erro.code = "DESCRICAO_OUTRO_INDEVIDA";
        throw erro;
    }

    return prisma.celularComponente.create({
        data: {
            dataTroca: new Date(`${dados.dataTroca}T00:00:00.000Z`),

            descricaoOutro: componente.nome === "Outro"
                ? dados.descricaoOutro.trim()
                : null,

            celular: {
                connect: {
                    id: celularId
                }
            },

            componente: {
                connect: {
                    id: dados.componenteId
                }
            }
        },
        include: {
            componente: true,
            celular: {
                select: {
                    id: true,
                    imei: true,
                    marca: true,
                    modelo: true
                }
            }
        }
    });
}