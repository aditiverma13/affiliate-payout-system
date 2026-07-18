const mongoose = require("mongoose");

const User = require("../models/User");
const Payout = require("../models/Payout");
const Withdrawal = require("../models/Withdrawal");

const PAYOUT_STATUS = require("../constants/payoutStatus");

/*
==========================================================
Recover Failed / Cancelled / Rejected Withdrawal

Business Rules

1. Withdrawal must exist

2. Status must be Pending

3. Refund amount back to user

4. Update Withdrawal status

5. Update Payout status

6. Save failure reason

7. Prevent duplicate refund
==========================================================
*/

const recoverFailedWithdrawal = async (
    withdrawalId,
    status,
    failureReason = ""
) => {

    const session = await mongoose.startSession();

    session.startTransaction();

    try {

        const withdrawal = await Withdrawal.findById(withdrawalId)
            .session(session);

        if (!withdrawal) {

            throw new Error("Withdrawal not found");

        }

        if (withdrawal.status !== PAYOUT_STATUS.PENDING) {

            throw new Error("Withdrawal already processed");

        }

        if (
            ![
                PAYOUT_STATUS.FAILED,
                PAYOUT_STATUS.REJECTED,
                PAYOUT_STATUS.CANCELLED,
            ].includes(status)
        ) {

            throw new Error("Invalid recovery status");

        }

        /*
        ---------------------------------------
        Refund User Balance
        ---------------------------------------
        */

        await User.findByIdAndUpdate(

            withdrawal.user,

            {
                $inc: {
                    withdrawableBalance: withdrawal.amount,
                },
            },

            { session }

        );

        /*
        ---------------------------------------
        Update Withdrawal
        ---------------------------------------
        */

        withdrawal.status = status;

        withdrawal.failureReason = failureReason;

        withdrawal.processedAt = new Date();

        await withdrawal.save({ session });

        /*
        ---------------------------------------
        Update Related Payout
        ---------------------------------------
        */

        await Payout.findByIdAndUpdate(

            withdrawal.payout,

            {

                status,

                remarks: failureReason,

                processedAt: new Date(),

            },

            { session }

        );

        await session.commitTransaction();

        session.endSession();

        return {

            success: true,

            message: "Withdrawal amount refunded successfully.",

            refundedAmount: withdrawal.amount,

        };

    }

    catch (error) {

        await session.abortTransaction();

        session.endSession();

        throw error;

    }

};

module.exports = {

    recoverFailedWithdrawal,

};