# 💸 Affiliate Payout Management System

A scalable backend system built using **Node.js, Express.js, and MongoDB** to manage affiliate payouts. The project automates advance payouts, sale reconciliation, withdrawals, and failed payout recovery while following clean architecture and real-world backend development practices.

> **Tech Stack:** Node.js • Express.js • MongoDB • Mongoose • Express Validator • Node-Cron

---

#  Project Overview

Affiliate sales are initially marked as **Pending**. The system provides users with a **10% Advance Payout** for eligible sales. Once the sales are verified, an administrator reconciles them as **Approved** or **Rejected**.

- **Approved:** Remaining payout is credited.
- **Rejected:** Previously paid advance is adjusted from the user's balance.

The system also supports:

- Advance Payout Processing
- Final Payout Calculation
- Withdrawal Management
- Failed Payout Recovery
- 24-Hour Withdrawal Restriction
- Complete Financial Transaction History

---

# ✨ Features

- 👤 User Management
- 🛒 Affiliate Sale Management
- 💰 10% Advance Payout Processing
- ✅ Sale Reconciliation (Approved / Rejected)
- 💳 Final Payout Calculation
- 💸 Withdrawal Requests
- ⏳ One Withdrawal per 24 Hours
- 🔄 Failed Payout Recovery
- 📜 Complete Payout History
- ✔️ Request Validation
- ⚡ Modular MVC Architecture

---

#  Tech Stack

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

#  Project Architecture

```
Client
   │
REST API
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
| 📄 [Low Level Design](./docs/LLD.md) | System architecture and workflows |
| 🗄️ [Database Schema](./docs/DATABASE_SCHEMA.md) | Collections and relationships |
| 🏛️ [Class Design](./docs/CLASS_DESIGN.md) | Models, services, and controllers |
| 🌐 [API Documentation](./docs/API_DOCUMENTATION.md) | API endpoints and examples |
| ⚙️ [Design Decisions](./docs/DESIGN_DECISIONS.md) | Architecture choices and trade-offs |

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
Final Payout     Adjustment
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

# 🌐 API Endpoints

| Method | Endpoint |
|--------|----------|
| GET | `/` |
| POST | `/api/users` |
| POST | `/api/sales` |
| POST | `/api/payouts/advance` |
| PATCH | `/api/reconciliation/:saleId` |
| POST | `/api/withdrawals` |
| PATCH | `/api/recovery/:withdrawalId` |

📌 Complete API details are available in **[API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md)**.

---

# 🚀 Installation

### Clone Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### Move into Project

```bash
cd affiliate-payout-system
```

### Install Dependencies

```bash
npm install
```

### Create `.env`

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

### Start Development Server

```bash
npm run dev
```

Server starts at:

```
http://localhost:5000
```

---

# 🧪 API Testing

The APIs were tested using **Postman**.

Test flow followed:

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

# 📷 Project Screenshots

Add screenshots inside **docs/images** and reference them here.

Example:

```md
## System Architecture

![Architecture](docs/images/system-architecture.png)

## Workflow

![Workflow](docs/images/workflow.png)

## ER Diagram

![ER Diagram](docs/images/er-diagram.png)

## Sequence Flow

![Sequence](docs/images/sequence-flow.png)
```

---

# 🎯 Assignment Requirements Covered

- ✅ Low Level Design (LLD)
- ✅ Database Schema
- ✅ Class Design
- ✅ REST APIs
- ✅ Business Workflows
- ✅ Edge Case Handling
- ✅ Working JavaScript Implementation
- ✅ Design Decisions
- ✅ Complete Documentation

---

# 🔮 Future Improvements

- JWT Authentication
- Role-Based Authorization
- Payment Gateway Integration
- Email Notifications
- Automated Cron Scheduling
- Docker Support
- Unit & Integration Testing
- Dashboard & Analytics

---

# 👨‍💻 Author

**Aditi Verma**

B.Tech (Electronics & Communication Engineering)

Full Stack Developer | MERN Stack | Backend Development

---

# ⭐ Thank You

Thank you for reviewing this project. Feedback and suggestions are always welcome.