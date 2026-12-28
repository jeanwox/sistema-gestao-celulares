import { Router } from "express";

import {
    consultarDashboardController,
    consultarRelatorioVendasController,
    consultarRelatorioEstoqueController
} from "../controllers/relatorio.controller.js";

const router = Router();

// Consultar indicadores gerais do dashboard
router.get("/dashboard", consultarDashboardController);

// Consultar relatório geral de vendas
router.get("/vendas", consultarRelatorioVendasController);

// Consultar relatório geral de estoque
router.get("/estoque", consultarRelatorioEstoqueController);

export default router;