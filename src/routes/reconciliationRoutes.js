const express = require("express");

const router = express.Router();

const reconciliationController = require("../controllers/reconciliationController");

const validate = require("../middleware/validate");

const {
    reconcileSaleValidator,
} = require("../validators/reconciliationValidator");

/*
==========================================================
PATCH
/api/reconciliation/:saleId
==========================================================
*/

router.patch(

    "/:saleId",

    reconcileSaleValidator,

    validate,

    reconciliationController.reconcileSale

);

module.exports = router;