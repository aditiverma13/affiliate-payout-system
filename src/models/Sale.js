const mongoose = require("mongoose");
const SALE_STATUS = require("../constants/saleStatus");

const saleSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        brand: {
            type: String,
            required: true,
        },

        earning: {
            type: Number,
            required: true,
        },

        status: {
            type: String,
            enum: Object.values(SALE_STATUS),
            default: SALE_STATUS.PENDING,
        },

        // Prevent duplicate advance payout
        advancePaid: {
            type: Boolean,
            default: false,
        },

        advanceAmount: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Sale", saleSchema);