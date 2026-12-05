-- CreateEnum
CREATE TYPE "CondicaoCelular" AS ENUM ('NOVO', 'SEMI_NOVO');

-- CreateEnum
CREATE TYPE "MarcaCelular" AS ENUM ('SAMSUNG', 'MOTOROLA', 'APPLE', 'XIAOMI', 'REALME');

-- CreateEnum
CREATE TYPE "ArmazenamentoCelular" AS ENUM ('GB32', 'GB64', 'GB128', 'GB256', 'GB512', 'TB1');

-- CreateEnum
CREATE TYPE "StatusItemVenda" AS ENUM ('VENDIDO', 'DEVOLVIDO', 'CANCELADO');

-- CreateTable
CREATE TABLE "Cliente" (
    "id" SERIAL NOT NULL,
    "nome" VARCHAR(150) NOT NULL,
    "telefone" VARCHAR(20) NOT NULL,
    "cpf" VARCHAR(11) NOT NULL,
    "endereco" VARCHAR(255) NOT NULL,

    CONSTRAINT "Cliente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Celular" (
    "id" SERIAL NOT NULL,
    "imei" VARCHAR(15) NOT NULL,
    "condicao" "CondicaoCelular" NOT NULL,
    "dataCompra" DATE NOT NULL,
    "valorCompra" DECIMAL(10,2) NOT NULL,
    "marca" "MarcaCelular" NOT NULL,
    "modelo" VARCHAR(100) NOT NULL,
    "armazenamento" "ArmazenamentoCelular" NOT NULL,

    CONSTRAINT "Celular_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Despesa" (
    "id" SERIAL NOT NULL,
    "celularId" INTEGER NOT NULL,
    "descricao" VARCHAR(255) NOT NULL,
    "valor" DECIMAL(10,2) NOT NULL,
    "dataDespesa" DATE NOT NULL,

    CONSTRAINT "Despesa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Componente" (
    "id" SERIAL NOT NULL,
    "nome" VARCHAR(30) NOT NULL,

    CONSTRAINT "Componente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CelularComponente" (
    "id" SERIAL NOT NULL,
    "celularId" INTEGER NOT NULL,
    "componenteId" INTEGER NOT NULL,
    "descricaoOutro" VARCHAR(255),
    "dataTroca" DATE NOT NULL,

    CONSTRAINT "CelularComponente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Venda" (
    "id" SERIAL NOT NULL,
    "clienteId" INTEGER NOT NULL,
    "dataVenda" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Venda_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemVenda" (
    "id" SERIAL NOT NULL,
    "vendaId" INTEGER NOT NULL,
    "celularId" INTEGER NOT NULL,
    "valorVenda" DECIMAL(10,2) NOT NULL,
    "garantiaMeses" SMALLINT NOT NULL,
    "status" "StatusItemVenda" NOT NULL DEFAULT 'VENDIDO',
    "dataDevolucao" TIMESTAMP(3),
    "motivoDevolucao" VARCHAR(255),

    CONSTRAINT "ItemVenda_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Cliente_cpf_key" ON "Cliente"("cpf");

-- CreateIndex
CREATE UNIQUE INDEX "Celular_imei_key" ON "Celular"("imei");

-- CreateIndex
CREATE INDEX "Despesa_celularId_idx" ON "Despesa"("celularId");

-- CreateIndex
CREATE UNIQUE INDEX "Componente_nome_key" ON "Componente"("nome");

-- CreateIndex
CREATE INDEX "CelularComponente_celularId_idx" ON "CelularComponente"("celularId");

-- CreateIndex
CREATE INDEX "CelularComponente_componenteId_idx" ON "CelularComponente"("componenteId");

-- CreateIndex
CREATE INDEX "Venda_clienteId_idx" ON "Venda"("clienteId");

-- CreateIndex
CREATE INDEX "ItemVenda_vendaId_idx" ON "ItemVenda"("vendaId");

-- CreateIndex
CREATE INDEX "ItemVenda_celularId_idx" ON "ItemVenda"("celularId");

-- AddForeignKey
ALTER TABLE "Despesa" ADD CONSTRAINT "Despesa_celularId_fkey" FOREIGN KEY ("celularId") REFERENCES "Celular"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CelularComponente" ADD CONSTRAINT "CelularComponente_celularId_fkey" FOREIGN KEY ("celularId") REFERENCES "Celular"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CelularComponente" ADD CONSTRAINT "CelularComponente_componenteId_fkey" FOREIGN KEY ("componenteId") REFERENCES "Componente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Venda" ADD CONSTRAINT "Venda_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemVenda" ADD CONSTRAINT "ItemVenda_vendaId_fkey" FOREIGN KEY ("vendaId") REFERENCES "Venda"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemVenda" ADD CONSTRAINT "ItemVenda_celularId_fkey" FOREIGN KEY ("celularId") REFERENCES "Celular"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
