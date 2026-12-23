import { z } from "zod";

// Schema de validação do IMEI
export const consultarGarantiaPorImeiSchema = z.object({
    imei: z.string({
        error: (issue) => issue.input === undefined
            ? "O IMEI é obrigatório."
            : "O IMEI deve ser um texto."
    })
        .length(15, "O IMEI deve possuir exatamente 15 dígitos.")
        .regex(/^\d+$/, "O IMEI deve conter somente números.")
});