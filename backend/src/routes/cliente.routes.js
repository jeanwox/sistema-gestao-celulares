import { Router } from "express";
import { 
    cadastrarCliente,
    buscarClientes,
    buscarCliente,
    atualizarClienteController,
    excluirClienteController
} from "../controllers/cliente.controller.js";

const router = Router();

router.post("/", cadastrarCliente);
router.get("/", buscarClientes);
router.get("/:id", buscarCliente);
router.put("/:id", atualizarClienteController);
router.delete("/:id", excluirClienteController);

export default router;