# Design Decisions

## Overview

While developing the Affiliate Payout Management System, the primary goal was to build a scalable, modular, and maintainable backend that correctly follows the business rules defined in the assignment. The project follows industry-standard backend practices such as MVC architecture, a dedicated service layer, MongoDB document modeling, and transaction-based financial operations.

---

# 1. Why Node.js & Express.js?

Node.js was chosen because it is lightweight, asynchronous, and well-suited for REST API development. Express.js simplifies routing, middleware management, and request handling while keeping the application structure clean.

### Benefits

- Fast REST API development
- Non-blocking I/O
- Large ecosystem
- Easy middleware integration
- Suitable for scalable backend applications

---

# 2. Why MongoDB?

MongoDB was selected because the application stores document-oriented data such as users, sales, payouts, and withdrawals. Mongoose provides schema validation, relationships, and transaction support, making data management easier.

### Benefits

- Flexible schema design
- High performance
- Easy scalability
- Supports references between collections
- Transaction support using sessions

---

# 3. Why MVC Architecture?

The project follows the MVC (Model-View-Controller) architecture to separate responsibilities and improve code organization.

```
Client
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

### Advantages

- Clean folder structure
- Better maintainability
- Easier debugging
- Scalable architecture
- Reusable business logic

---

# 4. Why a Service Layer?

Instead of placing business logic inside controllers, all core operations are implemented in dedicated service files.

### Responsibilities of the Service Layer

- Advance payout calculation
- Final payout calculation
- Reconciliation
- Withdrawal validation
- Failed payout recovery

### Benefits

- Controllers remain lightweight
- Business logic is reusable
- Easier testing and maintenance
- Better separation of concerns

---

# 5. Why Separate Collections?

Instead of storing everything in a single collection, the system uses separate collections for Users, Sales, Payouts, and Withdrawals.

### Benefits

- Reduced data duplication
- Better scalability
- Easier querying
- Clear relationships
- Independent module management

---

# 6. Why a Separate Payout Collection?

Every financial transaction is stored in the Payout collection, regardless of its type.

Supported payout types:

- Advance
- Final
- Adjustment
- Withdrawal

### Benefits

- Complete financial history
- Easy auditing
- Better reporting
- Supports future payment gateway integration

---

# 7. Why MongoDB Transactions?

Financial operations often update multiple collections simultaneously. MongoDB transactions ensure all related updates succeed together or fail together.

### Example

```
Create Withdrawal

↓

Deduct User Balance

↓

Create Withdrawal Record

↓

Create Payout Record
```

If any step fails, the transaction is rolled back to prevent inconsistent data.

---

# 8. Duplicate Advance Payout Prevention

A sale should receive an advance payout only once.

To achieve this, each sale stores:

```
advancePaid = true
```

Before processing an advance payout, the system checks this field. If it is already true, the sale is skipped.

This makes the payout process idempotent, even if the cron job runs multiple times.

---

# 9. Withdrawal Restriction

According to the assignment, users can withdraw only once every 24 hours.

The system stores the timestamp of the last successful withdrawal and validates it before creating a new withdrawal request.

### Benefits

- Prevents frequent withdrawal requests
- Reduces misuse
- Enforces business rules

---

# 10. Failed Payout Recovery

If a withdrawal is marked as:

- Failed
- Cancelled
- Rejected

the system automatically:

- Refunds the amount to the user's withdrawable balance
- Updates the withdrawal status
- Updates the related payout status
- Stores the failure reason

This ensures users never lose funds due to payment failures.

---

# 11. Validation Strategy

The application validates every incoming request using Express Validator.

Validation includes:

- Required fields
- Valid MongoDB ObjectIds
- Allowed status values
- Positive payout amounts
- Email format validation

This helps maintain data integrity and prevents invalid data from entering the database.

---

# 12. Error Handling

A centralized error-handling middleware is used to return consistent error responses across the application.

Benefits include:

- Cleaner controller code
- Standardized API responses
- Easier debugging
- Better maintainability

---

# 13. Future Improvements

The current implementation satisfies all assignment requirements. However, the system can be extended with additional production-ready features.

Possible enhancements:

- JWT Authentication & Authorization
- Role-based Access Control (Admin/User)
- Payment Gateway Integration
- Scheduled Cron Jobs for Automatic Processing
- Email & Notification Services
- Dashboard & Analytics
- Docker Deployment
- Unit & Integration Testing
- API Rate Limiting
- Redis Caching

---

# Conclusion

The Affiliate Payout Management System is designed with a strong focus on clean architecture, modularity, and reliability. By using MVC architecture, a dedicated service layer, MongoDB transactions, and proper validation, the system ensures secure and accurate financial processing. The design is scalable, easy to maintain, and aligns with real-world backend development practices while fulfilling all the business requirements of the assignment.