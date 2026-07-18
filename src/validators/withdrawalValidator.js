const { body } = require("express-validator");

const createWithdrawalValidator = [

    body("userId")
        .trim()
        .notEmpty()
        .withMessage("User ID is required")
        .isMongoId()
        .withMessage("Invalid User ID"),

    body("amount")
        .notEmpty()
        .withMessage("Amount is required")
        .isFloat({ gt: 0 })
        .withMessage("Amount must be greater than zero"),

];

module.exports = {

    createWithdrawalValidator,

};