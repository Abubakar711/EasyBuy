# EasyBuy — MERN E-commerce Website

A full-stack e-commerce website built with the **MERN stack** (MongoDB, Express, React, Node.js), developed in a team Git workflow with feature branches, code review and merges.

## Features

- Product catalogue with categories, product pages and CRUD (admin)
- User authentication with protected routes (JWT)
- Admin dashboard: products, users and orders management (Redux)
- Cart and checkout flow
- Stripe payment integration
- Responsive UI built with React + shadcn-style components

## Tech Stack

**Frontend:** React, Redux, React Router, Vite
**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, Stripe API

## Project Structure

```
backend/    Express API — routes, controllers, services, config
frontend/   React app — pages, components, Redux store
```

## Running Locally

Backend:
```bash
cd backend
npm install
# create backend/.env with MONGO_URI, JWT_SECRET, STRIPE_SECRET_KEY, PORT
npm start
```

Frontend:
```bash
cd frontend
npm install
# create frontend/.env with VITE_API_URL
npm run dev
```

## Author

Muhammad Abubakar — https://github.com/Abubakar711 · https://abubakar711.vercel.app
