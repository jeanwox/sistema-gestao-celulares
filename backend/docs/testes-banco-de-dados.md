# Testes do Banco de Dados

## 1. Objetivo

Este documento registra os testes manuais realizados para validar a estrutura do banco de dados PostgreSQL e o comportamento das restrições de integridade implementadas no projeto.

Os testes foram executados utilizando Prisma Client, com o objetivo de verificar se o banco de dados impede operações inválidas e permite operações válidas, preservando a consistência dos dados.

## 2. Ambiente de testes

- **Banco de dados:** PostgreSQL
- **ORM:** Prisma ORM 7
- **Linguagem:** JavaScript
- **Ambiente:** Desenvolvimento local
- **Execução dos scripts:** `tsx`

## 3. Testes de integridade

### 3.1. Restrições CHECK

| Teste | Resultado esperado | Resultado obtido |
|---|---|---|
| Inserção de IMEI com menos de 15 dígitos | Rejeitar inserção | Aprovado |
| Inserção de valor de compra negativo | Rejeitar inserção | Aprovado |
| Inserção de despesa com valor negativo | Rejeitar inserção | Aprovado |
| Inserção de valor de venda negativo | Rejeitar inserção | Aprovado |
| Inserção de garantia de 12 meses | Rejeitar inserção | Aprovado |
| Inserção de garantia de 3 meses | Aceitar inserção | Aprovado |
| Atualização de garantia para 6 meses | Aceitar atualização | Aprovado |

### 3.2. Regras de devolução

Foi validada a restrição `ItemVenda_devolucao_check`, responsável por garantir a consistência dos dados de devolução.

| Teste | Resultado esperado | Resultado obtido |
|---|---|---|
| Status DEVOLVIDO sem data e motivo | Rejeitar atualização | Aprovado |
| Status DEVOLVIDO com data e motivo válidos | Aceitar atualização | Aprovado |
| Status DEVOLVIDO com motivo vazio | Rejeitar atualização | Aprovado |
| Status VENDIDO com dados de devolução preenchidos | Rejeitar atualização | Aprovado |
| Status CANCELADO com motivo de devolução preenchido | Rejeitar atualização | Aprovado |

### 3.3. Índice único parcial

Foi validado o índice `ItemVenda_celular_vendido_key`, responsável por impedir que um mesmo celular possua mais de um item de venda com status `VENDIDO` simultaneamente.

| Teste | Resultado esperado | Resultado obtido |
|---|---|---|
| Revenda de celular com venda anterior DEVOLVIDA | Permitir nova venda | Aprovado |
| Nova venda de celular que já possui venda ativa | Rejeitar inserção | Aprovado |

## 4. Testes de operações CRUD

### 4.1. Create — Criação

- Cadastro de cliente.
- Cadastro de celular.
- Criação de venda.
- Cadastro de item de venda.
- Cadastro de despesa.

**Resultado:** operações de criação executadas com sucesso, respeitando as restrições de integridade.

### 4.2. Read — Leitura

Foram testados os seguintes recursos do Prisma Client:

- `findUnique()`: consulta de um celular por identificador.
- `findMany()`: listagem de celulares.
- `where`: filtragem por condição do aparelho.
- `include`: consulta de relacionamentos com despesas, componentes e itens de venda.
- Relacionamentos aninhados: consulta de itens de venda, vendas e clientes.
- `select`: seleção específica dos campos retornados.

**Resultado:** consultas executadas com sucesso.

### 4.3. Update — Atualização

Foram realizadas atualizações nos seguintes registros:

- Celular: atualização do modelo.
- Cliente: atualização do telefone.
- Despesa: atualização do valor.
- Item de venda: atualização do valor de venda.

**Resultado:** atualizações executadas com sucesso, preservando os demais campos dos registros.

### 4.4. Delete — Exclusão

Foram realizados os seguintes testes:

| Teste | Resultado esperado | Resultado obtido |
|---|---|---|
| Exclusão de despesa | Permitir exclusão | Aprovado |
| Exclusão de celular com histórico de vendas | Impedir exclusão | Aprovado |
| Exclusão de cliente com vendas associadas | Impedir exclusão | Aprovado |

As tentativas de exclusão de registros relacionados foram bloqueadas pelas restrições de chave estrangeira (`ON DELETE RESTRICT`).

## 5. Migrations e sincronização

Foi executado o comando:

```bash
npx prisma migrate status
```

Resultado:

- Duas migrations encontradas.
- Banco de dados sincronizado com o schema do Prisma.
- Nenhuma migration pendente de aplicação.

## 6. Conclusão

Os testes manuais realizados confirmaram o funcionamento das principais restrições de integridade, relacionamentos e operações CRUD do banco de dados.

As regras de validação financeira, identificação dos aparelhos, garantia, devolução, revenda e preservação do histórico comercial apresentaram os resultados esperados.

Com essa etapa concluída, o banco de dados está preparado para a próxima fase do projeto: implementação da API REST utilizando Node.js e Express.js.

**Observação:** os testes documentados foram executados manualmente em ambiente de desenvolvimento. Eles não representam uma suíte automatizada de testes.