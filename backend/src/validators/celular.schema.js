import { z } from "zod";

export const criarCelularSchema = z.object({
    imei: z.string()
        .trim()
        .regex(/^\d{15}$/, "O IMEI deve conter exatamente 15 dígitos."),

    condicao: z.enum(["NOVO", "SEMI_NOVO"], {
        error: "Condição inválida."
    }),

    dataCompra: z.iso.date({
        error: "Informe uma data válida no formato YYYY-MM-DD."
    }),

    valorCompra: z.number()
        .finite()
        .min(0, "O valor da compra não pode ser negativo.")
        .max(99999999.99, "O valor da compra excede o limite permitido.")
        .refine((valor) => Number(valor.toFixed(2)) === valor, {
            message: "O valor da compra deve ter no máximo duas casas decimais."
        }),

    marca: z.enum([
        "SAMSUNG",
        "MOTOROLA",
        "APPLE",
        "XIAOMI",
        "REALME"
    ], {
        error: "Marca inválida."
    }),

    modelo: z.string()
        .trim()
        .min(1, "O modelo é obrigatório.")
        .max(100, "O modelo deve ter no máximo 100 caracteres."),

    armazenamento: z.enum([
        "GB32",
        "GB64",
        "GB128",
        "GB256",
        "GB512",
        "TB1"
    ], {
        error: "Armazenamento inválido."
    })
});

export const atualizarCelularSchema = criarCelularSchema;