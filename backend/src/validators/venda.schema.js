import { z } from "zod";

// Schema de validação dos itens da venda
const itemVendaSchema = z.object({
    celularId: z.number()
        .int("O ID do celular deve ser um número inteiro.")
        .positive("O ID do celular deve ser positivo."),

    valorVenda: z.number()
        .min(0, "O valor da venda não pode ser negativo.")
        .max(99999999.99, "O valor da venda excede o limite permitido.")
        .multipleOf(0.01, "O valor da venda deve possuir no máximo duas casas decimais."),

    garantiaMeses: z.number()
        .int("A garantia deve ser um número inteiro.")
        .refine(
            (valor) => [3, 6].includes(valor),
            "A garantia deve ser de 3 ou 6 meses."
        )
});

// Schema de criação da venda
export const criarVendaSchema = z.object({
    clienteId: z.number()
        .int("O ID do cliente deve ser um número inteiro.")
        .positive("O ID do cliente deve ser positivo."),

    itens: z.array(itemVendaSchema)
        .min(1, "A venda deve possuir pelo menos um celular.")
}).superRefine((dados, ctx) => {
    const celulares = dados.itens.map(item => item.celularId);

    if (new Set(celulares).size !== celulares.length) {
        ctx.addIssue({
            code: "custom",
            path: ["itens"],
            message: "A venda não pode conter o mesmo celular mais de uma vez."
        });
    }
});