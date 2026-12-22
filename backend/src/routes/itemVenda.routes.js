import { Router } from "express";

import {
    cancelarItem,
    devolverItem
} from "../controllers/itemVenda.controller.js";

import { validarDados } from "../middlewares/validarDados.js";
import { devolverItemVendaSchema } from "../validators/itemVenda.schema.js";

const router = Router();

// Cancelar um item de venda
router.put("/:id/cancelar", cancelarItem);

// Registrar devolução de um item de venda
router.put(
    "/:id/devolver",
    validarDados(devolverItemVendaSchema),
    devolverItem
);

export default router;