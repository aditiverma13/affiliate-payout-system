# Database Schema

## Overview

The Affiliate Payout Management System uses **MongoDB** as its database. The data is divided into four main collections to maintain a clean and scalable architecture.

- User
- Sale
- Payout
- Withdrawal

Each collection has a single responsibility, making the system modular and easy to maintain.

---

# Entity Relationship (ER) Diagram

```text
                +----------------+
                |     User       |
                +----------------+
                | _id            |
                | name           |
                | email          |
                | balance        |
                | lastWithdrawal |
                +--------+-------+
                         |
            One User → Many Sales
                         |
                         ▼
                +----------------+
                |      Sale      |
                +----------------+
                | _id            |
                | user           |
                | brand          |
                | earning        |
                | status         |
                | advancePaid    |
                | advanceAmount  |
                +--------+-------+
                         |
          One Sale → Many Payout Records
                         |
                         ▼
                +----------------+
                |     Payout     |
                +----------------+
                | _id            |
                | user           |
                | sale           |
                | amount         |
                | type           |
                | status         |
                +--------+-------+
                         |
          One Withdrawal → One Payout
                         |
                         ▼
                +----------------+
                |   Withdrawal   |
                +----------------+
                | _id            |
                | user           |
                | payout         |
                | amount         |
                | status         |
                +----------------+
```

---

# Collections

## 1. User Collection

Stores affiliate user information.

| Field | Type | Description |
|------|------|-------------|
| _id | ObjectId | Primary Key |
| name | String | User name |
| email | String | Unique email |
| withdrawableBalance | Number | Available balance |
| lastWithdrawalAt | Date | Last withdrawal time |

---

## 2. Sale Collection

Stores every affiliate sale.

| Field | Type | Description |
|------|------|-------------|
| _id | ObjectId | Primary Key |
| user | ObjectId | Reference to User |
| brand | String | Brand name |
| earning | Number | Sale earning |
| status | String | Pending / Approved / Rejected |
| advancePaid | Boolean | Advance already processed |
| advanceAmount | Number | 10% advance amount |

---

## 3. Payout Collection

Maintains complete payout history.

| Field | Type | Description |
|------|------|-------------|
| _id | ObjectId | Primary Key |
| user | ObjectId | User reference |
| sale | ObjectId | Sale reference |
| amount | Number | Transaction amount |
| type | String | Advance / Final / Adjustment / Withdrawal |
| status | String | Pending / Success / Failed |
| remarks | String | Additional information |

---

## 4. Withdrawal Collection

Stores every withdrawal request.

| Field | Type | Description |
|------|------|-------------|
| _id | ObjectId | Primary Key |
| user | ObjectId | User reference |
| payout | ObjectId | Related payout |
| amount | Number | Withdrawal amount |
| status | String | Pending / Success / Failed |
| transactionId | String | Payment reference |
| failureReason | String | Failure description |

---

# Relationships

```text
User (1)
   │
   ├────────► Sale (N)
   │
   ├────────► Payout (N)
   │
   └────────► Withdrawal (N)

Sale (1)
   │
   └────────► Payout (N)

Withdrawal (1)
   │
   └────────► Payout (1)
```

---

# Database Indexes

To improve query performance, indexes are added on frequently searched fields.

| Collection | Indexed Field | Purpose |
|------------|---------------|---------|
| User | email | Fast login & uniqueness |
| Sale | user | Fetch user sales |
| Sale | status | Find pending sales |
| Payout | user | User payout history |
| Withdrawal | user | Withdrawal history |

---

# Database Workflow

```text
User
 │
 ▼
Create Sale
 │
 ▼
Pending Sale
 │
 ▼
Advance Payout
 │
 ▼
Payout Record
 │
 ▼
Reconciliation
 │
 ▼
Final / Adjustment Payout
 │
 ▼
Withdrawal
 │
 ▼
Recovery (If Failed)
```

---

# Design Highlights

- Separate collections reduce data duplication.
- MongoDB references maintain relationships between entities.
- Indexes improve query performance for frequently accessed data.
- Payout history is stored independently for complete financial tracking.
- The schema supports future scalability without major structural changes.