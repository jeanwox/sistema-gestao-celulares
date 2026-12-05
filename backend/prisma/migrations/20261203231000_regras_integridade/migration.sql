
-- =========================================
-- 1. REGRAS PARA A TABELA CELULAR
-- =========================================

-- IMEI deve conter exatamente 15 dígitos.
ALTER TABLE "Celular"
ADD CONSTRAINT "Celular_imei_check"
CHECK ("imei" ~ '^[0-9]{15}$');

-- Valor de compra não pode ser negativo.
ALTER TABLE "Celular"
ADD CONSTRAINT "Celular_valorCompra_check"
CHECK ("valorCompra" >= 0);


-- =========================================
-- 2. REGRAS PARA A TABELA DESPESA
-- =========================================

-- Despesas não podem ter valores negativos.
ALTER TABLE "Despesa"
ADD CONSTRAINT "Despesa_valor_check"
CHECK ("valor" >= 0);


-- =========================================
-- 3. REGRAS PARA A TABELA ITEMVENDA
-- =========================================

-- Valor de venda não pode ser negativo.
ALTER TABLE "ItemVenda"
ADD CONSTRAINT "ItemVenda_valorVenda_check"
CHECK ("valorVenda" >= 0);

-- Garantia deve ser de 3 ou 6 meses.
ALTER TABLE "ItemVenda"
ADD CONSTRAINT "ItemVenda_garantiaMeses_check"
CHECK ("garantiaMeses" IN (3, 6));

-- Devoluções precisam ter data e motivo.
-- Outros status não podem possuir esses campos preenchidos.
ALTER TABLE "ItemVenda"
ADD CONSTRAINT "ItemVenda_devolucao_check"
CHECK (
    (
        "status" = 'DEVOLVIDO'
        AND "dataDevolucao" IS NOT NULL
        AND "motivoDevolucao" IS NOT NULL
        AND BTRIM("motivoDevolucao") <> ''
    )
    OR
    (
        "status" <> 'DEVOLVIDO'
        AND "dataDevolucao" IS NULL
        AND "motivoDevolucao" IS NULL
    )
);


-- =========================================
-- 4. CONTROLE DE VENDA ATIVA POR CELULAR
-- =========================================

-- Um celular só pode possuir um ItemVenda
-- com status VENDIDO simultaneamente.
CREATE UNIQUE INDEX "ItemVenda_celular_vendido_key"
ON "ItemVenda" ("celularId")
WHERE "status" = 'VENDIDO';
