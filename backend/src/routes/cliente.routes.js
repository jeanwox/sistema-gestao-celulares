import { Router } from "express";
import { 
    cadastrarCliente,
    buscarClientes,
    buscarCliente,
    atualizarClienteController
} from "../controllers/cliente.controller.js";

const router = Router();

router.post("/", cadastrarCliente);
router.get("/", buscarClientes);
router.get("/:id", buscarCliente);
router.put("/:id", atualizarClienteController);

export default router;