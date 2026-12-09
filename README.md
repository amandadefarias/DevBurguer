# 🍔 DevBurger

Aplicação fullstack de uma hamburgueria, desenvolvida no curso **DevClub Fullstack**.

## Estrutura

- `devburguer-api/` — back-end (Node.js, Express, Sequelize + PostgreSQL, MongoDB, JWT, Multer, Stripe)
- `devburguer-interface/` — front-end (React + Vite, Stripe)

## Como rodar

### API
```bash
cd devburguer-api
cp .env.example .env   # preencha a sua chave do Stripe
yarn
yarn dev
```
Bancos de dados (PostgreSQL e MongoDB) rodando via Docker.

### Interface
```bash
cd devburguer-interface
yarn
yarn dev
```

## 🚧 Status
Em desenvolvimento — últimas aulas do curso.
