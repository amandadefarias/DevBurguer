<div align="center">

# 🍔 DevBurger

**Full-stack burger restaurant app: from the menu to the payment, plus an admin dashboard to run the store.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

<!-- SCREENSHOTS: save the images in docs/ and delete this line and the closing line below
| Home | Menu |
| :---: | :---: |
| ![Home](docs/home.png) | ![Menu](docs/menu.png) |
| **Checkout** | **Admin: orders** |
| ![Checkout](docs/checkout.png) | ![Orders](docs/admin-orders.png) |
SCREENSHOTS -->

## About

DevBurger is the final project of the **DevClub Fullstack** course. Customers browse the menu, fill a cart and pay by card. Admins manage orders and products in a separate area. The interface is in Portuguese.

## Features

**Customer**
- Sign up and login
- Menu by category and offers carousel
- Cart saved in the browser, so it survives a page refresh
- Card payment with Stripe

**Admin**
- Orders table with expandable details and filter by status
- Order status update
- Create, edit and delete products, with image upload

## How it works

```mermaid
flowchart LR
    A[React + Vite] -->|REST + JWT| B[Express API]
    A -->|card payment| E[Stripe]
    B --> C[(PostgreSQL<br/>users, products, categories)]
    B --> D[(MongoDB<br/>orders)]
    B -->|payment intent| E
```

## Technical highlights

- **Two databases, each for a reason:** related data lives in PostgreSQL. Orders live in MongoDB as snapshots, so editing a product does not change past orders.
- **Prices stored in cents:** integers avoid rounding errors and match the format Stripe expects.
- **Product images on edit:** the upload is optional, and the API keeps the current image when no new one is sent.
- **Beyond the course:** product deletion, from the API route to the confirmation in the interface.

## Challenges I solved

- **Orders filter out of sync:** after changing an order's status, it stayed in the wrong filter. The list is now recalculated whenever the orders change.
- **Status menu cut off by the table:** the dropdown was trapped inside the table container. Rendering it in a portal fixed it.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Front-end | React, Vite, React Router, styled-components, Material UI, React Hook Form, Yup, Axios |
| Back-end | Node.js, Express, Sequelize, Mongoose, JWT, bcrypt, Multer, Yup |
| Databases | PostgreSQL, MongoDB |
| Payments | Stripe |

## Getting started

Requirements: Node.js, Yarn, Docker and a Stripe test account.

**1. Databases**

```bash
docker run --name devburguer-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=devburguer -p 5432:5432 -d postgres
docker run --name devburguer-mongo -p 27017:27017 -d mongo
```

**2. API** (`http://localhost:3001`)

```bash
cd devburguer-api
cp .env.example .env   # add your Stripe secret key
yarn
yarn sequelize db:migrate
yarn dev
```

The Stripe publishable key is in `devburguer-interface/src/config/stripeConfig.js`. It must belong to the same account as your secret key.

**3. Interface**, in another terminal, from the project root

```bash
cd devburguer-interface
yarn
yarn dev
```

**4. Admin access:** sign up in the app, run the command below with your email, then log in again.

```bash
docker exec devburguer-postgres psql -U postgres -d devburguer -c "UPDATE users SET admin = true WHERE email = 'you@example.com'"
```

The database starts empty. Categories are created through the API (`POST /categories`), and products in the admin area.

## Next steps

- [ ] Responsive layout for mobile
- [ ] Automated tests
- [ ] Deploy

## Author

Made by **Amanda de Farias** · [GitHub](https://github.com/amandadefarias)
