const mongoose = require("mongoose");

const PAYOUT_STATUS = require("../constants/payoutStatus");
const PAYOUT_TYPE = require("../constants/payoutType");

const payoutSchema = new mongoose.Schema(
    {

        /*
        ----------------------------------------
        User receiving payout
        ----------------------------------------
        */
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        /*
        ----------------------------------------
        Sale reference

        Null for withdrawal payout
        ----------------------------------------
        */
        sale: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Sale",
            default: null,
        },

        /*
        ----------------------------------------
        Money
        ----------------------------------------
        */
        amount: {
            type: Number,
            required: true,
            min: 0,
        },

        /*
        ----------------------------------------
        Advance
        Final
        Adjustment
        Withdrawal
        ----------------------------------------
        */
        type: {
            type: String,
            enum: Object.values(PAYOUT_TYPE),
            required: true,
        },

        /*
        ----------------------------------------
        Processing Status
        ----------------------------------------
        */
        status: {
            type: String,
            enum: Object.values(PAYOUT_STATUS),
            default: PAYOUT_STATUS.SUCCESS,
        },

        /*
        ----------------------------------------
        Gateway Transaction Id

        Future use
        ----------------------------------------
        */
        transactionId: {
            type: String,
            default: null,
        },

        /*
        ----------------------------------------
        Notes

        Example

        Advance payout

        Final payout

        Adjustment

        Withdrawal
        ----------------------------------------
        */
        remarks: {
            type: String,
            default: "",
        },

        /*
        ----------------------------------------
        Transfer Time
        ----------------------------------------
        */
        processedAt: {
            type: Date,
            default: Date.now,
        },

    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Payout", payoutSchema);