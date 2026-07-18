const express = require("express");

const router = express.Router();

const recoveryController = require("../controllers/recoveryController");

const validate = require("../middleware/validate");

const {
    recoveryValidator,
} = require("../validators/recoveryValidator");

router.patch(
    "/:withdrawalId",
    recoveryValidator,
    validate,
    recoveryController.recoverFailedWithdrawal
);

module.exports = router;