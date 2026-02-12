
# 💳 Wallet System API — Prisma + PostgreSQL

A transaction-safe wallet backend built with **Node.js, Express, Prisma, and PostgreSQL**.

This project demonstrates real-world backend concepts like:

- atomic balance updates  
- database transactions  
- race-condition prevention  
- pagination & filtering  
- relational database modeling  

---

## 🚀 Features

### 🔐 Authentication Required
All routes require logged-in user.

### 💸 Transfer Money
- Send money between users
- Atomic balance updates
- Prevents race conditions
- Rolls back if any step fails

### 💰 Balance API
Get current wallet balance.

### 📜 Transaction History
- Sent transactions  
- Received transactions  
- Pagination  
- Filters  

---

## 🧱 Tech Stack

- Node.js  
- Express.js  
- Prisma ORM  
- PostgreSQL  
- JWT Authentication  

---

## 🗂 Project Structure

```
src/
 ├── controllers/
 │     wallet.controller.js
 │
 ├── routes/
 │     wallet.routes.js
 │
 ├── middleware/
 │     auth.middleware.js
 │
 ├── db.js
 └── index.js
```

---

## 🧠 Database Schema

### User
- id
- username
- email
- password
- balance

### Transaction
- id  
- senderId  
- receiverId  
- amount  
- createdAt  

Relations:
- One user → many sent transactions  
- One user → many received transactions  

---

## 🔄 Atomic Transfer Logic

Transfers are wrapped in:

```
prisma.$transaction()
```

If any step fails:
- sender balance rollback  
- receiver balance rollback  
- transaction not saved  

Ensures **data consistency**.

---

## 🛣 API Routes

### Transfer Money
```
POST /api/wallet/transfer
```

Body:
```json
{
  "receiverId": "USER_ID",
  "amount": 300
}
```

### Get Balance
```
GET /api/wallet/balance
```

### Get Transactions
```
GET /api/wallet/transactions
```

#### Pagination
```
/transactions?page=1&limit=5
```

#### Filters
```
/transactions?type=sent
/transactions?type=received
```

---

## ⚙️ Setup

### Install dependencies
```
npm install
```

### Run migrations
```
npx prisma migrate dev
```

### Start server
```
npm run dev
```

---

## 🎯 What This Project Demonstrates

- Transactions in Prisma  
- Atomic updates  
- Race condition handling  
- Relational DB design  
- Pagination queries  

---

## 👨‍💻 Author
Backend practice project using Prisma + SQL.
