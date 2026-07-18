const { body } = require("express-validator");

// Validation rules for creating a sale
const createSaleValidator = [
    body("user")
        .notEmpty()
        .withMessage("User ID is required"),

    body("brand")
        .notEmpty()
        .withMessage("Brand is required"),

    body("earning")
        .isFloat({ gt: 0 })
        .withMessage("Earning must be greater than 0"),
];

module.exports = {
    createSaleValidator,
};