import { Router } from "express";
import { 
    cadastrarCliente,
    buscarClientes,
    buscarCliente,
    atualizarClienteController,
    excluirClienteController
} from "../controllers/cliente.controller.js";
import { validarDados } from "../middlewares/validarDados.js";
import { criarClienteSchema } from "../validators/cliente.schema.js";
import { atualizarClienteSchema } from "../validators/cliente.schema.js";

const router = Router();

router.post("/", validarDados(criarClienteSchema),cadastrarCliente);
router.get("/", buscarClientes);
router.get("/:id", buscarCliente);
router.put("/:id", validarDados(atualizarClienteSchema), atualizarClienteController);
router.delete("/:id", excluirClienteController);

export default router;