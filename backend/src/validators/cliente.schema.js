import { z } from "zod";

export const criarClienteSchema = z.object({
    nome: z.string()
        .trim()
        .min(1, "O nome é obrigatório."),

    telefone: z.string()
        .trim()
        .transform((valor) => valor.replace(/\D/g, ""))
        .refine((valor) => /^\d{10,11}$/.test(valor), {
            message: "O telefone deve conter 10 ou 11 dígitos.",
        }),

    cpf: z.string()
        .trim()
        .transform((valor) => valor.replace(/\D/g, ""))
        .refine((valor) => /^\d{11}$/.test(valor), {
            message: "O CPF deve conter exatamente 11 dígitos.",
        }),

    endereco: z.string()
        .trim()
        .min(1, "O endereço é obrigatório.")
})

export const atualizarClienteSchema = criarClienteSchema;