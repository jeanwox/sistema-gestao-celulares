
import { z } from "zod";

// Schema de validação de devolução
export const devolverItemVendaSchema = z.object({
    motivoDevolucao: z.string({
        error: (issue) => issue.input === undefined
            ? "O motivo da devolução é obrigatório."
            : "O motivo da devolução deve ser um texto."
    })
        .trim()
        .min(1, "O motivo da devolução é obrigatório.")
        .max(255, "O motivo da devolução deve ter no máximo 255 caracteres.")
});
