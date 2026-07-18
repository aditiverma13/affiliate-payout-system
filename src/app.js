const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const userRoutes = require("./routes/userRoutes");
const saleRoutes = require("./routes/saleRoutes");
const payoutRoutes = require("./routes/payoutRoutes");
const reconciliationRoutes = require("./routes/reconciliationRoutes");
const withdrawalRoutes = require("./routes/withdrawalRoutes");
const recoveryRoutes = require("./routes/recoveryRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

/*
---------------------------------------
Middlewares
---------------------------------------
*/

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

/*
---------------------------------------
Health Check
---------------------------------------
*/

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Affiliate Payout System API Running",
    });
});

/*
---------------------------------------
Routes
---------------------------------------
*/

app.use("/api/users", userRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/payouts", payoutRoutes);
app.use("/api/reconciliation", reconciliationRoutes);
app.use("/api/withdrawals", withdrawalRoutes);
app.use("/api/recovery", recoveryRoutes);

/*
---------------------------------------
Global Error Handler
---------------------------------------
*/

app.use(errorHandler);

module.exports = app;