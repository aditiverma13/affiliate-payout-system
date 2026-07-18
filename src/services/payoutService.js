const mongoose = require("mongoose");

const Sale = require("../models/Sale");
const User = require("../models/User");
const Payout = require("../models/Payout");

const SALE_STATUS = require("../constants/saleStatus");
const PAYOUT_STATUS = require("../constants/payoutStatus");
const PAYOUT_TYPE = require("../constants/payoutType");

const calculateAdvance = require("../utils/calculateAdvance");

/*
==========================================================
Advance Payout Job

Business Rules

1. Sale must be Pending

2. Advance must not be paid before

3. Calculate 10%

4. Create payout record

5. Increase user's withdrawable balance

6. Mark sale as advancePaid

This function is idempotent.
Running multiple times never pays the same sale twice.
==========================================================
*/

const runAdvancePayout = async () => {

    const session = await mongoose.startSession();

    session.startTransaction();

    try {

        /*
        -----------------------------------------
        Find all eligible sales
        -----------------------------------------
        */

        const eligibleSales = await Sale.find({

            status: SALE_STATUS.PENDING,

            advancePaid: false,

        }).session(session);

        let processedSales = 0;

        /*
        -----------------------------------------
        Process every sale
        -----------------------------------------
        */

        for (const sale of eligibleSales) {

            /*
            Calculate 10%
            */

            const advanceAmount = calculateAdvance(
                sale.earning
            );

            /*
            -----------------------------------------
            Create payout history
            -----------------------------------------
            */

            await Payout.create([{

                user: sale.user,

                sale: sale._id,

                amount: advanceAmount,

                type: PAYOUT_TYPE.ADVANCE,

                status: PAYOUT_STATUS.SUCCESS,

                remarks: "10% Advance Payout",

            }], { session });

            /*
            -----------------------------------------
            Update user balance
            -----------------------------------------
            */

            await User.findByIdAndUpdate(

                sale.user,

                {

                    $inc: {

                        withdrawableBalance: advanceAmount,

                    },

                },

                { session }

            );

            /*
            -----------------------------------------
            Update sale

            Prevent duplicate advance payout
            -----------------------------------------
            */

            sale.advancePaid = true;

            sale.advanceAmount = advanceAmount;

            await sale.save({ session });

            processedSales++;

        }

        /*
        -----------------------------------------
        Commit transaction
        -----------------------------------------
        */

        await session.commitTransaction();

        session.endSession();

        return {

            success: true,

            processedSales,

            message: "Advance payout completed successfully.",

        };

    }

    catch (error) {

        await session.abortTransaction();

        session.endSession();

        throw error;

    }

};

module.exports = {

    runAdvancePayout,

};