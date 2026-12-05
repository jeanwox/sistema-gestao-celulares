# 📱 Sistema de Gestão de Estoque de Celulares

Sistema de gerenciamento de estoque desenvolvido para uma assistência técnica de celulares, com o objetivo de controlar aparelhos, compras, despesas, vendas, clientes e garantias.

O projeto busca oferecer uma solução para o acompanhamento individualizado dos aparelhos, permitindo consultar seu histórico, controlar sua disponibilidade e acompanhar os resultados financeiros das operações.

**Status:** 🚧 Em desenvolvimento

## 🎯 Objetivo

Desenvolver uma aplicação para centralizar o gerenciamento de aparelhos celulares de uma assistência técnica, proporcionando maior organização e rastreabilidade das operações de estoque e comercialização.

Diferentemente de um controle convencional de estoque por quantidade, o sistema considera cada aparelho como uma unidade individual, identificada pelo seu IMEI.

## ⚙️ Funcionalidades

As funcionalidades previstas para o sistema incluem:

- **Gerenciamento de celulares:** cadastro e consulta de aparelhos individualizados pelo IMEI.
- **Controle de estoque:** acompanhamento dos aparelhos disponíveis e vendidos.
- **Gerenciamento de clientes:** cadastro e consulta de clientes.
- **Controle de compras:** registro de datas e valores de aquisição dos aparelhos.
- **Controle de despesas:** registro de gastos adicionais relacionados aos aparelhos.
- **Gerenciamento de vendas:** registro de vendas e associação dos aparelhos aos respectivos clientes.
- **Histórico de vendas:** acompanhamento das movimentações comerciais de cada aparelho, incluindo possíveis revendas após devoluções.
- **Controle de garantias:** acompanhamento dos prazos de garantia de cada venda.
- **Controle financeiro:** cálculo do lucro obtido com a comercialização dos aparelhos.
- **Autenticação e autorização:** gerenciamento de acesso por meio de tokens JWT e proteção de rotas.

## 🛠️ Tecnologias utilizadas

### Backend

- **Node.js:** ambiente de execução JavaScript.
- **Express.js:** framework para construção da API REST.
- **PostgreSQL:** banco de dados relacional.
- **Prisma ORM 7:** ORM para comunicação e gerenciamento do banco de dados.
- **JOSE:** biblioteca para implementação de autenticação e verificação de tokens JWT.
- **bcrypt:** biblioteca para hash e comparação de senhas.

### Linguagens

- JavaScript
- SQL
- TypeScript (utilizado em configurações específicas do Prisma 7).

### Frontend

O frontend será desenvolvido separadamente, mantendo a comunicação com o backend por meio de uma API REST.

## 🏗️ Arquitetura do projeto

O projeto está organizado em uma estrutura de monorepositório, separando o backend e o frontend em diretórios independentes.

```text
sistema-gestao-celulares/
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.js
│   │
│   ├── prisma7.config.ts
│   ├── package.json
│   └── .env
│
├── frontend/
│
├── .gitignore
└── README.md
```

A organização do backend segue uma separação de responsabilidades:

- **Config:** configurações e conexão com serviços externos, incluindo o banco de dados.
- **Controllers:** recebem as requisições HTTP e retornam as respostas.
- **Middlewares:** executam validações e verificações intermediárias, como autenticação e autorização.
- **Routes:** definem os endpoints da API.
- **Services:** concentram as regras de negócio.
- **Utils:** armazenam funções utilitárias reutilizáveis.
- **Prisma:** contém o schema do banco de dados e as migrations.

## 🗄️ Banco de dados

O PostgreSQL foi escolhido como sistema gerenciador de banco de dados devido ao seu suporte a relacionamentos, integridade referencial, transações e recursos avançados de modelagem relacional.

O modelo de dados considera as seguintes entidades:

- **Celulares:** informações individuais dos aparelhos.
- **Clientes:** dados dos compradores.
- **Despesas:** gastos associados aos aparelhos.
- **Componentes:** cadastro dos componentes substituídos nos aparelhos.
- **Celular_Componentes:** relacionamento entre celulares e componentes.
- **Vendas:** registro das operações comerciais.
- **Itens_Venda:** associação dos aparelhos às vendas, permitindo manter o histórico de comercialização.

### Regras de negócio importantes

- Cada aparelho possui um IMEI único de 15 dígitos.
- Um aparelho pode ser vendido novamente após uma devolução.
- O histórico de vendas é preservado.
- Uma devolução deve possuir data e motivo registrados.
- Um aparelho não pode possuir duas vendas ativas simultaneamente.
- A garantia é controlada individualmente por venda, com prazo de 3 ou 6 meses.
- Despesas adicionais são opcionais.
- O lucro é calculado considerando o valor de venda, o custo de aquisição e as despesas associadas.

## 🔐 Segurança

A aplicação prevê mecanismos de segurança para proteger os recursos e as informações dos usuários:

- Armazenamento de senhas utilizando hash com bcrypt.
- Autenticação baseada em JSON Web Tokens (JWT).
- Emissão e verificação de tokens utilizando JOSE.
- Middlewares para autenticação e autorização.
- Proteção de rotas e controle de acesso às funcionalidades.

## 🚀 Instalação e execução

### Pré-requisitos

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acessar o backend

```bash
cd sistema-gestao-celulares/backend
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` no diretório `backend`, utilizando as variáveis exigidas pela aplicação.

A conexão com o PostgreSQL deve ser configurada por meio da variável `DATABASE_URL`.

### 5. Configurar o banco de dados

Após configurar a conexão, execute as migrations do Prisma conforme os comandos definidos no projeto.

## 📌 Próximas etapas

- [x] Finalizar a modelagem e as migrations do banco de dados.
- [x] Implementar a conexão com o PostgreSQL.
- [ ] Desenvolver as operações CRUD dos recursos.
- [ ] Implementar autenticação e autorização.
- [ ] Desenvolver o gerenciamento de vendas e devoluções.
- [ ] Implementar o controle de garantias.
- [ ] Desenvolver indicadores e consultas financeiras.
- [ ] Desenvolver a interface frontend.
- [ ] Realizar testes e validações da aplicação.

## 👨‍💻 Desenvolvedor

Projeto desenvolvido individualmente(Backend) como iniciativa de aprendizado e aplicação prática de conhecimentos em desenvolvimento Backend, modelagem de bancos de dados relacionais, APIs REST e segurança de aplicações.

**Jean Menino dos Santos Júnior**

**Leandro**
