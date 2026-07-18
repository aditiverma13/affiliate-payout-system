const withdrawalService = require("../services/withdrawalService");

const createWithdrawal = async (req, res, next) => {

    try {

        const { userId, amount } = req.body;

        const result = await withdrawalService.createWithdrawal(
            userId,
            amount
        );

        res.status(201).json(result);

    } catch (error) {

        next(error);

    }

};

module.exports = {

    createWithdrawal,

};