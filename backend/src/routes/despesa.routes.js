import { Router } from "express";

import { 
    cadastrarDespesa,
    buscarDespesas,
    buscarDespesa,
    atualizarDespesaController,
    excluirDespesaController
} from "../controllers/despesa.controller.js";

import { validarDados } from "../middlewares/validarDados.js";
import { 
    criarDespesaSchema,
    atualizarDespesaSchema
} from "../validators/despesa.schema.js";

const router = Router();

router.post("/", validarDados(criarDespesaSchema), cadastrarDespesa);

router.get("/", buscarDespesas);
router.get("/:id", buscarDespesa);

router.put("/:id", validarDados(atualizarDespesaSchema), atualizarDespesaController);

router.delete("/:id", excluirDespesaController);


export default router;