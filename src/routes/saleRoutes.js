const express = require("express");

const router = express.Router();

const saleController = require("../controllers/saleController");

const validate = require("../middleware/validate");

const {
    createSaleValidator,
} = require("../validators/saleValidator");

/*
---------------------------------------------------------
POST
Create New Sale
---------------------------------------------------------
*/
router.post(
    "/",
    createSaleValidator,
    validate,
    saleController.createSale
);

/*
---------------------------------------------------------
GET
Get All Sales
---------------------------------------------------------
*/
router.get(
    "/",
    saleController.getAllSales
);

/*
---------------------------------------------------------
GET
Get Single Sale
---------------------------------------------------------
*/
router.get(
    "/:id",
    saleController.getSaleById
);

module.exports = router;