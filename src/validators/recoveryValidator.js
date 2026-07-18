const { body, param } = require("express-validator");

const PAYOUT_STATUS = require("../constants/payoutStatus");

const recoveryValidator = [

    param("withdrawalId")
        .isMongoId()
        .withMessage("Invalid Withdrawal ID"),

    body("status")
        .notEmpty()
        .withMessage("Status is required")
        .isIn([
            PAYOUT_STATUS.FAILED,
            PAYOUT_STATUS.REJECTED,
            PAYOUT_STATUS.CANCELLED,
        ])
        .withMessage("Invalid status"),

    body("failureReason")
        .optional()
        .isString()
        .withMessage("Failure reason must be a string"),

];

module.exports = {

    recoveryValidator,

};