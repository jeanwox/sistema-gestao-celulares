import { Router } from "express";

import {
    cadastrarVenda,
    buscarVendas,
    buscarVenda,
    buscarItensVenda
} from "../controllers/venda.controller.js";

import { validarDados } from "../middlewares/validarDados.js";
import { criarVendaSchema } from "../validators/venda.schema.js";

const router = Router();

// Cadastrar uma venda
router.post(
    "/",
    validarDados(criarVendaSchema),
    cadastrarVenda
);

// Listar todas as vendas
router.get("/", buscarVendas);

// Buscar uma venda pelo ID
router.get("/:id", buscarVenda);

// Listar os itens de uma venda
router.get("/:id/itens", buscarItensVenda);

export default router;