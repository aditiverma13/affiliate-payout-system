const saleService = require("../services/saleService");

/*
----------------------------------------------------
POST /api/sales
----------------------------------------------------
*/
const createSale = async (req, res, next) => {

    try {

        const sale = await saleService.createSale(req.body);

        res.status(201).json({

            success: true,

            message: "Sale created successfully",

            data: sale,

        });

    } catch (error) {

        next(error);

    }

};

/*
----------------------------------------------------
GET /api/sales
----------------------------------------------------
*/
const getAllSales = async (req, res, next) => {

    try {

        const sales = await saleService.getAllSales();

        res.status(200).json({

            success: true,

            count: sales.length,

            data: sales,

        });

    } catch (error) {

        next(error);

    }

};

/*
----------------------------------------------------
GET /api/sales/:id
----------------------------------------------------
*/
const getSaleById = async (req, res, next) => {

    try {

        const sale = await saleService.getSaleById(req.params.id);

        res.status(200).json({

            success: true,

            data: sale,

        });

    } catch (error) {

        next(error);

    }

};

module.exports = {

    createSale,

    getAllSales,

    getSaleById,

};