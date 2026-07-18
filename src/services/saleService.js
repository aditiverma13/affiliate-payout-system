const Sale = require("../models/Sale");
const User = require("../models/User");

/*
----------------------------------------------------
Create Sale
----------------------------------------------------
Every new sale starts with:

status = pending
advancePaid = false
advanceAmount = 0

These values should never come from frontend.
----------------------------------------------------
*/
const createSale = async (saleData) => {

    // Check user exists
    const user = await User.findById(saleData.user);

    if (!user) {
        throw new Error("User not found");
    }

    const sale = await Sale.create({
        user: saleData.user,
        brand: saleData.brand,
        earning: saleData.earning,

        status: "pending",

        advancePaid: false,

        advanceAmount: 0,
    });

    return sale;
};

/*
----------------------------------------------------
Get All Sales
----------------------------------------------------
*/
const getAllSales = async () => {

    const sales = await Sale.find()

        .populate("user", "name email")

        .sort({
            createdAt: -1,
        });

    return sales;
};

/*
----------------------------------------------------
Get Sale By Id
----------------------------------------------------
*/
const getSaleById = async (saleId) => {

    const sale = await Sale.findById(saleId)

        .populate("user", "name email");

    if (!sale) {
        throw new Error("Sale not found");
    }

    return sale;
};

module.exports = {

    createSale,

    getAllSales,

    getSaleById,

};