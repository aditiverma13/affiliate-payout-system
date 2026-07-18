const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");

const validate = require("../middleware/validate");

const {
    createUserValidator,
} = require("../validators/userValidator");

/*
    Create User
*/
router.post(
    "/",
    createUserValidator,
    validate,
    userController.createUser
);

/*
    Get All Users
*/
router.get(
    "/",
    userController.getAllUsers
);

/*
    Get Single User
*/
router.get(
    "/:id",
    userController.getUserById
);

/*
    Update User
*/
router.put(
    "/:id",
    userController.updateUser
);

/*
    Delete User
*/
router.delete(
    "/:id",
    userController.deleteUser
);

module.exports = router;