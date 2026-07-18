# 💸 Affiliate Payout Management System

<div align="center">

### 🚀 A Backend System for Managing Affiliate Payouts

Built using **Node.js, Express.js, MongoDB & Mongoose**

Automates **Advance Payouts • Sale Reconciliation • Withdrawals • Failed Payout Recovery**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge\&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Mongoose](https://img.shields.io/badge/Mongoose-DD0000?style=for-the-badge)

</div>

---

# 📌 About The Project

Affiliate companies process thousands of sales every day. Every sale starts as **Pending**, but users often require an **Advance Payout** before the sale is finally approved.

This project implements a complete payout management system that handles the entire payout lifecycle while ensuring:

* ✅ No duplicate advance payouts
* ✅ Correct final payout calculation
* ✅ Automatic adjustment for rejected sales
* ✅ Withdrawal restrictions
* ✅ Failed payout recovery
* ✅ Complete payout history

The project follows a **clean MVC architecture** with a dedicated **Service Layer**, making it scalable, maintainable, and production-ready.

---

# ✨ Features

### 👤 User Module

* Create affiliate users
* Maintain withdrawable balance
* Track last withdrawal time

---

### 🛒 Sale Module

* Create Pending sales
* Store affiliate earnings
* Brand-wise sales management

---

### 💰 Advance Payout Module

* Automatically process eligible Pending sales
* Credit **10% Advance Payout**
* Prevent duplicate payouts
* Create payout history

---

### ✅ Reconciliation Module

Admin can reconcile every sale.

**Approved**

```
Final Payout = Earnings − Advance Paid
```

**Rejected**

```
Adjustment = − Advance Paid
```

---

### 💳 Withdrawal Module

* Withdraw available balance
* One withdrawal every **24 hours**
* Automatic balance deduction
* Withdrawal history

---

### 🔄 Failed Payout Recovery

Handles payment failures such as:

* Failed
* Cancelled
* Rejected

The system automatically:

* Refunds user balance
* Updates payout status
* Updates withdrawal status
* Prevents duplicate recovery

---

# 🏗️ System Architecture

```
               Client

                  │

             REST APIs

                  │

              Express Routes

                  │

             Controllers

                  │

               Services

                  │

      ┌───────────┴───────────┐

      │                       │

 Validators               Utilities

      │                       │

      └───────────┬───────────┘

                  │

                Models

                  │

               MongoDB
```

---

# 🖼️ System Diagrams

## 🏛️ System Architecture

![Architecture](docs/images/image%201.jpg)

---

## 🗄️ Entity Relationship Diagram

![ER Diagram](docs/images/image%202.png)

---

## 💰 Advance Payout Workflow

![Advance Flow](docs/images/image%203.png)

---

## ✅ Reconciliation Workflow

![Reconciliation](docs/images/image%204.png)

---

## 💳 Withdrawal Workflow

![Withdrawal](docs/images/image%205.png)

---

## 🔄 Failed Recovery Workflow

![Recovery](docs/images/image%206.png)

---

# 🔄 Complete Business Workflow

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
      ├─────────────┐
      ▼             ▼
Approved        Rejected
      ▼             ▼
Final Payout   Adjustment
      │
      ▼
Withdrawable Balance
      │
      ▼
Withdrawal Request
      │
      ▼
Failed Recovery (If Needed)
```

---

# 📂 Project Structure

```
affiliate-payout-system

├── docs
│   ├── API_DOCUMENTATION.md
│   ├── CLASS_DESIGN.md
│   ├── DATABASE_SCHEMA.md
│   ├── DESIGN_DECISIONS.md
│   ├── LLD.md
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
├── package-lock.json
└── README.md
```

---

# 📚 Documentation

| 📄 File                  | Description                         |
| ------------------------ | ----------------------------------- |
| **LLD.md**               | Complete Low Level Design           |
| **DATABASE_SCHEMA.md**   | Database Collections & ER Diagram   |
| **CLASS_DESIGN.md**      | MVC & Class Design                  |
| **API_DOCUMENTATION.md** | REST API Documentation              |
| **DESIGN_DECISIONS.md**  | Architecture Decisions & Trade-offs |

---

# 🌐 REST APIs

| Method | Endpoint                      | Description               |
| ------ | ----------------------------- | ------------------------- |
| GET    | `/`                           | Health Check              |
| POST   | `/api/users`                  | Create User               |
| POST   | `/api/sales`                  | Create Sale               |
| POST   | `/api/payouts/advance`        | Process Advance Payout    |
| PATCH  | `/api/reconciliation/:saleId` | Reconcile Sale            |
| POST   | `/api/withdrawals`            | Withdraw Balance          |
| PATCH  | `/api/recovery/:withdrawalId` | Recover Failed Withdrawal |

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/aditiverma13/affiliate-payout-system.git
```

---

## Move to Project

```bash
cd affiliate-payout-system
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create a `.env` file.

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

---

## Run Development Server

```bash
npm run dev
```

Server

```
http://localhost:5000
```

---

# 🧪 API Testing

The complete backend was tested using **Postman**.

Testing Flow

```
Health Check

↓

Create User

↓

Create Sales

↓

Advance Payout

↓

Sale Reconciliation

↓

Withdrawal

↓

Failed Payout Recovery
```

---

# 🎯 Assignment Requirements Covered

✔ Low Level Design (LLD)

✔ Database Schema

✔ Class Design

✔ REST APIs

✔ Business Workflow

✔ Edge Case Handling

✔ Failure Scenarios

✔ JavaScript Implementation

✔ Design Decisions

✔ Complete Documentation

✔ Working Backend

---

# 🚀 Future Enhancements

* JWT Authentication
* Role-Based Authorization
* Payment Gateway Integration
* Email Notifications
* Automated Cron Scheduling
* Docker Deployment
* Unit Testing
* Integration Testing
* Dashboard & Analytics
* Redis Caching
* Logging & Monitoring

---

# 🛠️ Tech Stack

| Category        | Technology        |
| --------------- | ----------------- |
| Language        | JavaScript        |
| Runtime         | Node.js           |
| Framework       | Express.js        |
| Database        | MongoDB           |
| ODM             | Mongoose          |
| Validation      | Express Validator |
| Scheduler       | Node-Cron         |
| API Testing     | Postman           |
| Version Control | Git & GitHub      |

---

# 📂 Repository

**GitHub Repository**

👉 https://github.com/aditiverma13/affiliate-payout-system

---

# 👩‍💻 Author

**Aditi Verma**

B.Tech (Electronics & Communication Engineering)

Full Stack Developer | MERN Stack | Backend Development

### Connect with Me

* 💼 GitHub: https://github.com/aditiverma13
* 🔗 LinkedIn: **Add your LinkedIn profile URL here**

---

# ⭐ Thank You

Thank you for taking the time to review this assignment.

This project was developed following the business requirements provided in the assignment, with a focus on clean architecture, modular code organization, scalability, and maintainability.

I hope this implementation demonstrates my understanding of backend development, system design, REST API development, and real-world business logic.

**Thank you for your consideration! 🚀**
