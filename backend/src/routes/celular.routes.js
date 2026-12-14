import { Router } from "express";
import { 
    cadastrarCelular,
    buscarCelulares,
    buscarCelular,
    atualizarCelularController,
    excluirCelularController
} from "../controllers/celular.controller.js";

import { validarDados } from "../middlewares/validarDados.js";
import { 
    atualizarCelularSchema, 
    criarCelularSchema
} from "../validators/celular.schema.js";

const router = Router();

router.post("/", validarDados(criarCelularSchema), cadastrarCelular);
router.get("/", buscarCelulares);
router.get("/:id", buscarCelular);
router.put("/:id", validarDados(atualizarCelularSchema), atualizarCelularController);
router.delete("/:id", excluirCelularController);

export default router;