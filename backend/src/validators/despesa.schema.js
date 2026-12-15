
import { z } from "zod";

export const criarDespesaSchema = z.object({
    celularId: z.number()
        .int("O ID do celular deve ser um número inteiro.")
        .positive("O ID do celular deve ser positivo."),

    descricao: z.string()
        .trim()
        .min(1, "A descrição é obrigatória.")
        .max(255, "A descrição deve ter no máximo 255 caracteres."),

    valor: z.number()
        .finite()
        .min(0, "O valor da despesa não pode ser negativo.")
        .max(99999999.99, "O valor da despesa excede o limite permitido.")
        .refine((valor) => Number(valor.toFixed(2)) === valor, {
            message: "O valor da despesa deve ter no máximo duas casas decimais."
        }),

    dataDespesa: z.iso.date({
        error: "Informe uma data válida no formato YYYY-MM-DD."
    })
});

export const atualizarDespesaSchema = criarDespesaSchema;