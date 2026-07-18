# 💸 Affiliate Payout Management System

A scalable backend system built using **Node.js, Express.js, and MongoDB** to manage affiliate payouts. The project automates advance payouts, sale reconciliation, withdrawals, and failed payout recovery while following clean architecture and real-world backend development practices.

> **Tech Stack:** Node.js • Express.js • MongoDB • Mongoose • Express Validator • Node-Cron

---

# 📌 Project Overview

The **Affiliate Payout Management System** is designed to automate the complete payout lifecycle for affiliate users.

Every affiliate sale is initially created with a **Pending** status. Eligible pending sales receive an **Advance Payout (10%)**. Later, an administrator reconciles each sale as **Approved** or **Rejected**, and the system calculates the user's final payout accordingly.

The system also handles user withdrawals while enforcing business rules like **one withdrawal every 24 hours** and supports **automatic recovery of failed payouts**.

---

# ✨ Features

- 👤 User Management
- 🛒 Affiliate Sale Management
- 💰 Automatic 10% Advance Payout
- ✅ Sale Reconciliation (Approved / Rejected)
- 💳 Final Payout Calculation
- 💸 Withdrawal Requests
- ⏳ One Withdrawal Every 24 Hours
- 🔄 Failed / Cancelled / Rejected Payout Recovery
- 📜 Complete Payout History
- ✔️ Request Validation
- ⚡ Clean MVC Architecture with Service Layer

---

# 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Language | JavaScript |
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Validation | Express Validator |
| Scheduler | Node-Cron |

---

# 🏗 Project Architecture

```
                 Client
                    │
             REST API Request
                    │
                 Routes
                    │
              Controllers
                    │
                Services
                    │
                 Models
                    │
                 MongoDB
```

The project follows a layered architecture where each layer has a single responsibility, making the code modular, maintainable, and scalable.

---

# 📂 Project Structure

```
affiliate-payout-system
│
├── docs
│   ├── LLD.md
│   ├── DATABASE_SCHEMA.md
│   ├── CLASS_DESIGN.md
│   ├── API_DOCUMENTATION.md
│   ├── DESIGN_DECISIONS.md
│   └── images
│
├── src
│   ├── config
│   ├── constants
│   ├── controllers
│   ├── jobs
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   ├── validators
│   └── app.js
│
├── server.js
├── package.json
└── README.md
```

---

# 📖 Documentation

| Document | Description |
|----------|-------------|
| 📄 [Low Level Design](./docs/LLD.md) | Complete system architecture and workflows |
| 🗄️ [Database Schema](./docs/DATABASE_SCHEMA.md) | Collections, relationships & indexes |
| 🏛️ [Class Design](./docs/CLASS_DESIGN.md) | Models, Services & Controllers |
| 🌐 [API Documentation](./docs/API_DOCUMENTATION.md) | API endpoints with request & response examples |
| ⚙️ [Design Decisions](./docs/DESIGN_DECISIONS.md) | Design choices and architectural trade-offs |

---

# 🔄 Business Workflow

```
Create User
      │
      ▼
Create Sale
      │
      ▼
Pending Sale
      │
      ▼
Advance Payout (10%)
      │
      ▼
Admin Reconciliation
      │
      ├───────────────┐
      ▼               ▼
Approved          Rejected
      ▼               ▼
Remaining      Advance Adjustment
Payout              │
      └───────┬──────┘
              ▼
Withdrawable Balance
              │
              ▼
Withdrawal Request
              │
              ▼
Payment Processing
              │
      ┌───────┴─────────┐
      ▼                 ▼
Success       Failed / Cancelled / Rejected
                      │
                      ▼
              Recovery & Refund
```

---

# 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health Check |
| POST | `/api/users` | Create User |
| POST | `/api/sales` | Create Sale |
| POST | `/api/payouts/advance` | Process Advance Payout |
| PATCH | `/api/reconciliation/:saleId` | Reconcile Sale |
| POST | `/api/withdrawals` | Create Withdrawal |
| PATCH | `/api/recovery/:withdrawalId` | Recover Failed Withdrawal |

📌 Detailed request and response examples are available in **[API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md)**.

---

# 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/aditiverma13/affiliate-payout-system.git
```

### Move into Project

```bash
cd affiliate-payout-system
```

### Install Dependencies

```bash
npm install
```

### Create Environment File

Create a `.env` file in the project root.

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

### Run Development Server

```bash
npm run dev
```

Server starts on

```
http://localhost:5000
```

---

# 🧪 API Testing

The complete backend was tested using **Postman**.

Testing sequence:

```
Health Check

↓

Create User

↓

Create Affiliate Sales

↓

Advance Payout

↓

Sale Reconciliation

↓

Withdrawal Request

↓

Failed Payout Recovery
```

---

# 📷 System Diagrams

The following diagrams explain the complete architecture and business flow of the project.

---

## ✅  Workflow

![Reconciliation Workflow](docs/images/image%205.png)

---

## 💸 VS Workflow

![Withdrawal Workflow](docs/images/image%206.png)


---

# 🎯 Assignment Requirements Covered

✅ Low Level Design (LLD)

✅ Database Schema

✅ Class Design

✅ REST APIs

✅ Business Workflows

✅ Edge Case Handling

✅ Failed Payout Recovery

✅ Working JavaScript Implementation

✅ Design Decisions & Trade-offs

✅ Complete Technical Documentation

---

# 🌟 Project Highlights

- Built using **Node.js, Express.js, MongoDB, and Mongoose**
- Clean **MVC Architecture** with dedicated **Service Layer**
- Implements complete affiliate payout lifecycle
- Prevents duplicate advance payouts
- Handles withdrawal restrictions automatically
- Supports failed payout recovery with automatic balance refund
- Modular, scalable, and production-ready project structure
- Complete documentation with architecture diagrams
- All APIs tested successfully using Postman

---

# 👩‍💻 Author

## Aditi Verma

**Software Developer | B.Tech (Electronics & Communication Engineering) | Batch 2026**

📧 **Email**

aditi1312verma@gmail.com

🔗 **LinkedIn**

https://www.linkedin.com/in/aditi-verma-1b8667258/

💻 **GitHub**

https://github.com/aditiverma13

---

#  Thank You :)

Thank you for taking the time to review this project.
This project was developed as part of the **SDE Intern Assignment** by following clean backend architecture, modular coding practices, and all the business requirements provided in the problem statement.

I appreciate your time, feedback, and suggestions.

---
```
