import { Router } from "express";

import {
    cadastrarCelularComponente
} from "../controllers/celularComponente.controller.js";

import { validarDados } from "../middlewares/validarDados.js";

import {
    criarCelularComponenteSchema
} from "../validators/celularComponente.schema.js";

const router = Router();

router.post(
    "/:celularId/componentes",
    validarDados(criarCelularComponenteSchema),
    cadastrarCelularComponente
);

export default router;