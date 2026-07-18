const mongoose = require("mongoose");

const Sale = require("../models/Sale");
const User = require("../models/User");
const Payout = require("../models/Payout");

const SALE_STATUS = require("../constants/saleStatus");
const PAYOUT_STATUS = require("../constants/payoutStatus");
const PAYOUT_TYPE = require("../constants/payoutType");

/*
=========================================================

Admin Reconciliation

=========================================================
*/

const reconcileSale = async (saleId, status) => {

    const session = await mongoose.startSession();

    session.startTransaction();

    try {

        const sale = await Sale.findById(saleId).session(session);

        if (!sale) {

            throw new Error("Sale not found");

        }

        /*
        ------------------------------------------
        Sale already reconciled
        ------------------------------------------
        */

        if (sale.status !== SALE_STATUS.PENDING) {

            throw new Error("Sale already reconciled");

        }

        /*
        ------------------------------------------
        APPROVED
        ------------------------------------------
        */

        if (status === SALE_STATUS.APPROVED) {

            const finalAmount =

                sale.earning - sale.advanceAmount;

            await Payout.create([{

                user: sale.user,

                sale: sale._id,

                amount: finalAmount,

                type: PAYOUT_TYPE.FINAL,

                status: PAYOUT_STATUS.SUCCESS,

                remarks: "Final payout after reconciliation",

            }], { session });

            await User.findByIdAndUpdate(

                sale.user,

                {

                    $inc: {

                        withdrawableBalance: finalAmount,

                    }

                },

                { session }

            );

            sale.status = SALE_STATUS.APPROVED;

            await sale.save({ session });

        }

        /*
        ------------------------------------------
        REJECTED
        ------------------------------------------
        */

        else if (status === SALE_STATUS.REJECTED) {

            const adjustment = sale.advanceAmount;

            await Payout.create([{

                user: sale.user,

                sale: sale._id,

                amount: adjustment,

                type: PAYOUT_TYPE.ADJUSTMENT,

                status: PAYOUT_STATUS.SUCCESS,

                remarks: "Advance adjustment for rejected sale",

            }], { session });

            await User.findByIdAndUpdate(

                sale.user,

                {

                    $inc: {

                        withdrawableBalance: -adjustment,

                    }

                },

                { session }

            );

            sale.status = SALE_STATUS.REJECTED;

            await sale.save({ session });

        }

        else {

            throw new Error("Invalid Status");

        }

        await session.commitTransaction();

        session.endSession();

        return {

            success: true,

            message: "Sale reconciled successfully",

            saleStatus: sale.status,

        };

    }

    catch (error) {

        await session.abortTransaction();

        session.endSession();

        throw error;

    }

};

module.exports = {

    reconcileSale,

};