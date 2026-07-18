const recoveryService = require("../services/recoveryService");

const recoverFailedWithdrawal = async (req, res, next) => {

    try {

        const { status, failureReason } = req.body;

        const result = await recoveryService.recoverFailedWithdrawal(
            req.params.withdrawalId,
            status,
            failureReason
        );

        res.status(200).json(result);

    } catch (error) {

        next(error);

    }

};

module.exports = {

    recoverFailedWithdrawal,

};