
import express from "express";
import "dotenv/config";
import prisma from "./config/prisma.js";

// Import das rotas
import clienteRoutes from "./routes/cliente.routes.js";
import celularRoutes from "./routes/celular.routes.js";
import despesaRoutes from "./routes/despesa.routes.js";
import componenteRoutes from "./routes/componente.routes.js";
import celularComponenteRoutes from "./routes/celularComponente.routes.js";
import vendaRoutes from "./routes/venda.routes.js";
import itemVendaRoutes from "./routes/itemVenda.routes.js";
import garantiaRoutes from "./routes/garantia.routes.js";
import relatorioRoutes from "./routes/relatorio.routes.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// Registro das rotas
app.use("/api/clientes", clienteRoutes);
app.use("/api/celulares", celularRoutes);
app.use("/api/despesas", despesaRoutes);
app.use("/api/componentes", componenteRoutes);
app.use("/api/celulares", celularComponenteRoutes);
app.use("/api/vendas", vendaRoutes);
app.use("/api/itens-venda", itemVendaRoutes);
app.use("/api/garantias", garantiaRoutes);
app.use("/api/relatorios", relatorioRoutes);

// Health check da API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "API funcionando corretamente!"
    });
});

// Health check do banco de dados
app.get("/health/database", async (req, res) => {
    try {
        const resultado = await prisma.$queryRaw`SELECT NOW()`;

        res.status(200).json({
            status: "OK",
            message: "Banco de dados acessível!",
            databaseTime: resultado[0].now
        });

    } catch (erro) {
        console.error("Erro ao consultar o banco:", erro);

        res.status(500).json({
            status: "ERROR",
            message: "Não foi possível consultar o banco de dados"
        });
    }
});

// Inicialização do servidor
async function startServer() {
    try {
        await prisma.$connect();

        console.log("Conexão com o PostgreSQL estabelecida");

        const server = app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

        // Encerramento controlado
        async function shutdown() {
            console.log("\nEncerrando servidor...");

            server.close(async () => {
                await prisma.$disconnect();

                console.log("Conexão com o PostgreSQL encerrada");

                process.exit(0);
            });
        }

        process.on("SIGINT", shutdown);
        process.on("SIGTERM", shutdown);

    } catch (erro) {
        console.error("Erro ao conectar-se com o banco:", erro.message);

        await prisma.$disconnect();
        process.exit(1);
    }
}

startServer();