# 🍔 DevBurger

Full-stack burger restaurant app, built as the final project of the **DevClub Fullstack** course.

## Features

- Sign up and login with JWT authentication
- Menu with categories and offers
- Shopping cart and Stripe checkout
- Admin dashboard: filter orders, update order status, and create, edit and delete products

## Tech stack

- **Front-end** (`devburguer-interface/`): React, Vite, styled-components, Material UI, React Hook Form, Yup, Stripe
- **Back-end** (`devburguer-api/`): Node.js, Express, Sequelize, PostgreSQL, MongoDB, JWT, Multer, Stripe

## Getting started

Requirements: Node.js, Yarn and Docker.

### 1. Databases

```bash
docker run --name devburguer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=devburguer -p 5432:5432 -d postgres
docker run --name devburguer-mongo -p 27017:27017 -d mongo
```

### 2. API

```bash
cd devburguer-api
cp .env.example .env   # add your Stripe secret key
yarn
yarn sequelize db:migrate
yarn dev
```

The API runs on `http://localhost:3001`.

### 3. Interface

In another terminal, from the project root:

```bash
cd devburguer-interface
yarn
yarn dev
```

## Status

✅ Completed
