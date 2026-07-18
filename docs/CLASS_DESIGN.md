# Class Design

## Overview

The project follows the **MVC (Model-View-Controller)** architecture with an additional **Service Layer**. Each class has a single responsibility, making the application modular, reusable, and easy to maintain.

---

# Project Structure

```
Routes
    │
    ▼
Controllers
    │
    ▼
Services
    │
    ▼
Models
    │
    ▼
MongoDB
```

---

# Core Models

## User

Represents an affiliate user.

### Fields

- Name
- Email
- Withdrawable Balance
- Last Withdrawal Time

### Responsibilities

- Store user information
- Maintain available balance
- Track withdrawal activity

---

## Sale

Represents an affiliate sale.

### Fields

- User
- Brand
- Earnings
- Status
- Advance Paid
- Advance Amount

### Responsibilities

- Store sales
- Track sale lifecycle
- Record advance payout details

---

## Payout

Stores every financial transaction.

### Types

- Advance
- Final
- Adjustment
- Withdrawal

### Responsibilities

- Maintain payout history
- Store payout status
- Track payment transactions

---

## Withdrawal

Represents user withdrawal requests.

### Fields

- User
- Amount
- Status
- Payout Reference
- Failure Reason

### Responsibilities

- Store withdrawal requests
- Track processing status
- Support failed payout recovery

---

# Service Layer

Business logic is separated from controllers using dedicated service classes.

| Service | Responsibility |
|---------|----------------|
| UserService | User operations |
| SaleService | Sale management |
| PayoutService | Advance and final payouts |
| ReconciliationService | Sale reconciliation |
| WithdrawalService | Withdrawal processing |
| RecoveryService | Failed payout recovery |

---

# Controller Layer

Controllers receive HTTP requests and delegate business logic to services.

| Controller | Responsibility |
|-----------|----------------|
| UserController | User APIs |
| SaleController | Sale APIs |
| PayoutController | Advance payout APIs |
| ReconciliationController | Sale reconciliation APIs |
| WithdrawalController | Withdrawal APIs |
| RecoveryController | Failed payout recovery APIs |

---

# Model Relationships

```
User
│
├── Sales
│
├── Payouts
│
└── Withdrawals

Sale
│
└── Payout

Withdrawal
│
└── Payout
```

---

# Design Principles

The project is designed using the following software engineering principles:

- MVC Architecture
- Service Layer Pattern
- Single Responsibility Principle (SRP)
- Modular Folder Structure
- Separation of Concerns
- Reusable Business Logic

---

# Benefits

- Easy to maintain
- Easy to extend
- Reusable code
- Clean architecture
- Better readability
- Production-ready structure

---

# Summary

The class design separates data, business logic, and request handling into independent layers. This approach improves code organization, simplifies testing, and makes the application scalable for future enhancements such as authentication, payment gateway integration, and scheduled background jobs.