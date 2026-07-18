const express = require("express");

const router = express.Router();

const payoutController = require("../controllers/payoutController");

/*
=====================================================
Advance Payout

POST /api/payouts/advance

This endpoint will

1. Find Pending Sales

2. Calculate 10%

3. Update User Balance

4. Create Payout Record

5. Mark advancePaid = true
=====================================================
*/

router.post(

    "/advance",

    payoutController.runAdvancePayout

);

module.exports = router;