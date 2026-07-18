const { body } = require("express-validator");

// Validation rules for creating a user
const createUserValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .isEmail()
        .withMessage("Valid email is required"),
];

module.exports = {
    createUserValidator,
};