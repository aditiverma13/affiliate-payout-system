const mongoose = require("mongoose");

const User = require("../models/User");
const Payout = require("../models/Payout");
const Withdrawal = require("../models/Withdrawal");

const PAYOUT_STATUS = require("../constants/payoutStatus");
const PAYOUT_TYPE = require("../constants/payoutType");

const createWithdrawal = async (userId, amount) => {

    const session = await mongoose.startSession();

    session.startTransaction();

    try {

        // Check User
        const user = await User.findById(userId).session(session);

        if (!user) {
            throw new Error("User not found");
        }

        // Validate Amount
        if (amount <= 0) {
            throw new Error("Withdrawal amount must be greater than zero");
        }

        // Check Balance
        if (user.withdrawableBalance < amount) {
            throw new Error("Insufficient withdrawable balance");
        }

        // 24 Hour Restriction
        if (user.lastWithdrawalAt) {

            const currentTime = new Date();

            const lastWithdrawal = new Date(user.lastWithdrawalAt);

            const diffInHours =
                (currentTime - lastWithdrawal) / (1000 * 60 * 60);

            if (diffInHours < 24) {

                throw new Error(
                    "Only one withdrawal is allowed every 24 hours."
                );

            }

        }

        /*
        -----------------------------------------
        Create Withdrawal Payout Record
        -----------------------------------------
        */

        const payout = await Payout.create(
            [
                {
                    user: user._id,

                    amount,

                    type: PAYOUT_TYPE.WITHDRAWAL,

                    status: PAYOUT_STATUS.PENDING,

                    remarks: "Withdrawal Request",
                },
            ],
            { session }
        );

        /*
        -----------------------------------------
        Create Withdrawal Record
        -----------------------------------------
        */

        const withdrawal = await Withdrawal.create(
            [
                {
                    user: user._id,

                    amount,

                    payout: payout[0]._id,

                    status: PAYOUT_STATUS.PENDING,
                },
            ],
            { session }
        );

        /*
        -----------------------------------------
        Deduct Balance
        -----------------------------------------
        */

        user.withdrawableBalance -= amount;

        user.lastWithdrawalAt = new Date();

        await user.save({ session });

        await session.commitTransaction();

        session.endSession();

        return {

            success: true,

            message: "Withdrawal request created successfully.",

            data: withdrawal[0],

        };

    } catch (error) {

        await session.abortTransaction();

        session.endSession();

        throw error;

    }

};

module.exports = {

    createWithdrawal,

};