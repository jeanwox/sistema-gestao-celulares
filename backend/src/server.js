import express from "express";
import "dotenv/config";
import prisma from "./config/prisma.js";
import { error } from "node:console";

// import das rotas
import clienteRoutes from "./routes/cliente.routes.js";
import celularRoutes from "./routes/celular.routes.js";
import despesaRoutes from "./routes/despesa.routes.js";
import componenteRoutes from "./routes/componente.routes.js";
import celularComponenteRoutes from "./routes/celularComponente.routes.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/clientes", clienteRoutes);
app.use("/api/celulares", celularRoutes);
app.use("/api/despesas", despesaRoutes);
app.use("/api/componentes", componenteRoutes);
app.use("/api/celulares", celularComponenteRoutes);

app.get("/health", (req,res) => {
    res.status(200).json({
        status: "OK",
        message: "API funcionando corretamente!"
    });
});

app.get("/health/database", async (req, res) => {
    try {
        const resultado = await prisma.$queryRaw`SELECT NOW()`;

        res.status(200).json({
            status: "OK",
            message: "Banco de dados acessível!",
            databaseTime: resultado[0].now
        });

    } catch (erro) {
        console.error("Erro ao consultar o banco:", error);

        res.status(500).json({
            status: "ERROR",
            message: "Não foi possível consultar o banco de dados"
        });
    }
});

async function startServer() {
    try {
        await prisma.$connect();

        console.log("Conexão com o PostgreSQL estabelecida");

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (erro) {
        console.error("Erro ao conectar-se com o banco:", erro.message);

        await prisma.$disconnect();
        process.exit(1);
    }
}
startServer();