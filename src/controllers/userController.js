const userService = require("../services/userService");

/*
    POST /users
*/
const createUser = async (req, res, next) => {

    try {

        const user = await userService.createUser(req.body);

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user,
        });

    } catch (error) {

        next(error);

    }

};

/*
    GET /users
*/
const getAllUsers = async (req, res, next) => {

    try {

        const users = await userService.getAllUsers();

        res.status(200).json({
            success: true,
            count: users.length,
            data: users,
        });

    } catch (error) {

        next(error);

    }

};

/*
    GET /users/:id
*/
const getUserById = async (req, res, next) => {

    try {

        const user = await userService.getUserById(req.params.id);

        res.status(200).json({
            success: true,
            data: user,
        });

    } catch (error) {

        next(error);

    }

};

/*
    PUT /users/:id
*/
const updateUser = async (req, res, next) => {

    try {

        const updatedUser = await userService.updateUser(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: updatedUser,
        });

    } catch (error) {

        next(error);

    }

};

/*
    DELETE /users/:id
*/
const deleteUser = async (req, res, next) => {

    try {

        await userService.deleteUser(req.params.id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });

    } catch (error) {

        next(error);

    }

};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
};