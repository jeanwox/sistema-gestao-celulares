import { Router } from "express";

import {
    listarGarantiasController,
    consultarGarantiaPorImeiController,
    listarGarantiasProximasVencimentoController
} from "../controllers/garantia.controller.js";

import { validarParametros } from "../middlewares/validarDados.js";

import {
    consultarGarantiaPorImeiSchema
} from "../validators/garantia.schema.js";

const router = Router();

// Listar todas as garantias
router.get("/", listarGarantiasController);

// Consultar garantia pelo IMEI
router.get(
    "/imei/:imei",
    validarParametros(consultarGarantiaPorImeiSchema),
    consultarGarantiaPorImeiController
);

// Listar garantias próximas do vencimento
router.get(
    "/proximas-vencimento",
    listarGarantiasProximasVencimentoController
);

export default router;