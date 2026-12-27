# EasyBuy — MERN E-commerce Store

**Live:** https://easybuysports.vercel.app

A full-stack sports e-commerce store built with the MERN stack (MongoDB, Express, React, Node.js), deployed on Vercel as two services (Vite frontend + Express backend) with Safepay payment integration.

## Features

- Product catalogue with categories, search and product pages
- Cart, checkout and order flow
- JWT authentication with protected routes and an admin dashboard (products, users, orders)
- Safepay checkout with signed webhook verification
- Team Git workflow: feature branches, code review and merges

## Tech stack

- **Frontend:** React, Vite, Redux, React Router
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Payments:** Safepay
- **Deployment:** Vercel (frontend + backend services, one domain)

## Run locally

```bash
# backend (needs backend/.env: DB_URL, JWT_SECRET, SAFEPAY_* keys, FRONTEND_URL)
cd backend && npm install && npm run dev

# frontend
cd frontend && npm install && npm run dev
```

## Author

Muhammad Abubakar — [Portfolio](https://abubakar711.vercel.app) · [LinkedIn](https://www.linkedin.com/in/abubakarvibe/)
