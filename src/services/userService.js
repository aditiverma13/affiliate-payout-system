const User = require("../models/User");

/*
    Create a new user
*/
const createUser = async (userData) => {

    const existingUser = await User.findOne({
        email: userData.email,
    });

    if (existingUser) {
        throw new Error("User already exists");
    }

    const user = await User.create(userData);

    return user;
};

/*
    Get all users
*/
const getAllUsers = async () => {

    return await User.find().sort({
        createdAt: -1,
    });

};

/*
    Get single user
*/
const getUserById = async (userId) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    return user;

};

/*
    Update user
*/
const updateUser = async (userId, updateData) => {

    const user = await User.findByIdAndUpdate(
        userId,
        updateData,
        {
            new: true,
            runValidators: true,
        }
    );

    if (!user) {
        throw new Error("User not found");
    }

    return user;

};

/*
    Delete user
*/
const deleteUser = async (userId) => {

    const user = await User.findByIdAndDelete(userId);

    if (!user) {
        throw new Error("User not found");
    }

    return user;

};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
};