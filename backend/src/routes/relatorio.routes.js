import { Router } from "express";

import {
    consultarDashboardController
} from "../controllers/relatorio.controller.js";

const router = Router();

// Consultar indicadores gerais do dashboard
router.get("/dashboard", consultarDashboardController);

export default router;