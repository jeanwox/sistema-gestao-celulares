// Carrega as variáveis do .env
import "dotenv/config";

// Importa o adaptador PostgreSQL
import { PrismaPg } from "@prisma/adapter-pg";

// Importa o Prisma Client gerado
import { PrismaClient } from "../../generated/prisma/client.ts";

// Cria o adaptador de conexão
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

// Inicializa o Prisma Client
const prisma = new PrismaClient({
    adapter
});

// Exporta para utilização em outros arquivos
export default prisma;