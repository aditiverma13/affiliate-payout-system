const mongoose = require("mongoose");

const PAYOUT_STATUS = require("../constants/payoutStatus");

const withdrawalSchema = new mongoose.Schema(
    {

        /*
        ----------------------------------------
        User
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
        Requested Amount
        ----------------------------------------
        */
        amount: {
            type: Number,
            required: true,
            min: 1,
        },

        /*
        ----------------------------------------
        Pending
        Success
        Failed
        Cancelled
        Rejected
        ----------------------------------------
        */
        status: {
            type: String,
            enum: Object.values(PAYOUT_STATUS),
            default: PAYOUT_STATUS.PENDING,
        },

        /*
        ----------------------------------------
        Payment Gateway Reference

        Future integration
        ----------------------------------------
        */
        transactionId: {
            type: String,
            default: null,
        },

        /*
        ----------------------------------------
        Failure Reason
        ----------------------------------------
        */
        failureReason: {
            type: String,
            default: "",
        },

        /*
        ----------------------------------------
        Processed Time
        ----------------------------------------
        */
        processedAt: {
            type: Date,
            default: null,
        },
        /*
----------------------------------------
Related Payout Record
----------------------------------------
*/

payout: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Payout",
    required: true,
},

    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Withdrawal", withdrawalSchema);