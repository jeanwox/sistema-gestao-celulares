import { z } from "zod";

export const criarCelularComponenteSchema = z.object({
    componenteId: z.number()
        .int("O ID do componente deve ser um número inteiro.")
        .positive("O ID do componente deve ser positivo."),

    descricaoOutro: z.string()
        .trim()
        .max(255, "A descrição deve ter no máximo 255 caracteres.")
        .optional(),

    dataTroca: z.iso.date({
        error: "Informe uma data válida no formato YYYY-MM-DD."
    })
});

export const atualizarCelularComponenteSchema =
    criarCelularComponenteSchema;