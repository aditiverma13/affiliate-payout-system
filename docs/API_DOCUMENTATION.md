# API Documentation

## Overview

The Affiliate Payout Management System exposes RESTful APIs for managing users, affiliate sales, payouts, reconciliation, withdrawals, and failed payout recovery.

All APIs return JSON responses and follow a consistent request-response structure.

---

# Base URL

```
http://localhost:5000
```

---

# API List

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | / | Health Check |
| POST | /api/users | Create a new user |
| POST | /api/sales | Create a new sale |
| POST | /api/payouts/advance | Process advance payouts |
| PATCH | /api/reconciliation/:saleId | Reconcile a sale |
| POST | /api/withdrawals | Create withdrawal request |
| PATCH | /api/recovery/:withdrawalId | Recover failed withdrawal |

---

# 1. Health Check

### GET /

Returns server status.

### Response

```json
{
    "success": true,
    "message": "Affiliate Payout System API Running"
}
```

---

# 2. Create User

### POST /api/users

Creates a new affiliate user.

### Request

```json
{
    "name": "John Doe",
    "email": "john@example.com"
}
```

### Response

```json
{
    "success": true,
    "message": "User created successfully"
}
```

---

# 3. Create Sale

### POST /api/sales

Creates a pending affiliate sale.

### Request

```json
{
    "user": "USER_ID",
    "brand": "brand_1",
    "earning": 40
}
```

### Response

```json
{
    "success": true,
    "message": "Sale created successfully"
}
```

---

# 4. Advance Payout

### POST /api/payouts/advance

Processes advance payouts for all eligible pending sales.

### Business Rules

- 10% advance payout
- No duplicate payouts
- Updates user balance
- Creates payout history

### Response

```json
{
    "success": true,
    "processedSales": 3
}
```

---

# 5. Reconciliation

### PATCH /api/reconciliation/:saleId

Updates sale status after admin verification.

### Request

```json
{
    "status": "approved"
}
```

or

```json
{
    "status": "rejected"
}
```

### Business Logic

Approved

```
Final Payout = Earnings − Advance Paid
```

Rejected

```
Adjustment = − Advance Paid
```

---

# 6. Withdrawal

### POST /api/withdrawals

Creates a withdrawal request.

### Request

```json
{
    "userId": "USER_ID",
    "amount": 20
}
```

### Business Rules

- Sufficient balance required
- One withdrawal every 24 hours

---

# 7. Failed Payout Recovery

### PATCH /api/recovery/:withdrawalId

Handles failed, cancelled, or rejected withdrawals.

### Request

```json
{
    "status": "failed",
    "failureReason": "Bank timeout"
}
```

### Business Rules

- Refund balance
- Update withdrawal
- Update payout
- Prevent duplicate recovery

---

# Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Resource Created |
| 400 | Validation Error |
| 404 | Resource Not Found |
| 500 | Internal Server Error |

---

# API Workflow

```
Create User
      │
      ▼
Create Sale
      │
      ▼
Advance Payout
      │
      ▼
Reconciliation
      │
      ▼
Withdrawal
      │
      ▼
Recovery (If Required)
```

---

# Summary

The APIs are designed following REST principles with proper validation, business rule enforcement, and modular architecture. Each endpoint performs a single responsibility, making the system easy to maintain and extend.