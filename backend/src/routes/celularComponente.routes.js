import { Router } from "express";
import {
    cadastrarCelularComponente,
    buscarComponentesPorCelular,
    editarCelularComponente,
    removerCelularComponente
} from "../controllers/celularComponente.controller.js";
import { validarDados } from "../middlewares/validarDados.js";
import {
    criarCelularComponenteSchema,
    atualizarCelularComponenteSchema
} from "../validators/celularComponente.schema.js";

const router = Router();

router.post(
    "/:celularId/componentes",
    validarDados(criarCelularComponenteSchema),
    cadastrarCelularComponente
);

router.get(
    "/:celularId/componentes",
    buscarComponentesPorCelular
);

router.put(
    "/componentes/:registroId",
    validarDados(atualizarCelularComponenteSchema),
    editarCelularComponente
);

router.delete(
    "/componentes/:registroId",
    removerCelularComponente
);

export default router;