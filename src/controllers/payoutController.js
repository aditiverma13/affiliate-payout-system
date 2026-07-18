const payoutService = require("../services/payoutService");

/*
=====================================================
Advance Payout Controller

Endpoint

POST /api/payouts/advance

Runs the Advance Payout Service
=====================================================
*/

const runAdvancePayout = async (req, res, next) => {

    try {

        const result = await payoutService.runAdvancePayout();

        res.status(200).json({

            success: true,

            message: result.message,

            processedSales: result.processedSales,

        });

    } catch (error) {

        next(error);

    }

};

module.exports = {

    runAdvancePayout,

};