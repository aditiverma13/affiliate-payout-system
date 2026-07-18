const express = require("express");

const router = express.Router();

const withdrawalController = require("../controllers/withdrawalController");

const validate = require("../middleware/validate");

const {
    createWithdrawalValidator,
} = require("../validators/withdrawalValidator");

router.post(
    "/",
    createWithdrawalValidator,
    validate,
    withdrawalController.createWithdrawal
);

module.exports = router;