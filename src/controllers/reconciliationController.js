const reconciliationService = require("../services/reconciliationService");

/*
==========================================================
Admin Reconciliation Controller

PATCH /api/reconciliation/:saleId
==========================================================
*/

const reconcileSale = async (req, res, next) => {

    try {

        const { status } = req.body;

        const result = await reconciliationService.reconcileSale(

            req.params.saleId,

            status

        );

        res.status(200).json({

            success: true,

            message: result.message,

            saleStatus: result.saleStatus,

        });

    }

    catch (error) {

        next(error);

    }

};

module.exports = {

    reconcileSale,

};