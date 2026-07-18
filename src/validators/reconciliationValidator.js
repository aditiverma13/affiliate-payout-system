const { body, param } = require("express-validator");

const SALE_STATUS = require("../constants/saleStatus");

/*
=====================================================
Validate Reconciliation Request
=====================================================
*/

const reconcileSaleValidator = [

    /*
    Validate MongoDB Sale ID
    */
    param("saleId")
        .isMongoId()
        .withMessage("Invalid Sale ID"),

    /*
    Validate Status
    */
    body("status")
        .trim()
        .notEmpty()
        .withMessage("Status is required")
        .isIn([
            SALE_STATUS.APPROVED,
            SALE_STATUS.REJECTED,
        ])
        .withMessage("Status must be approved or rejected"),

];

module.exports = {

    reconcileSaleValidator,

};