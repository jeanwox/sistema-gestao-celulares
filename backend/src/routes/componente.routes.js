import { Router } from "express";

import {
    buscarComponentes
} from "../controllers/componente.controller.js";

const router = Router();

router.get("/", buscarComponentes);

export default router;