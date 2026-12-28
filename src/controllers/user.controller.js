
const userService = require("../services/user.service");

// POST /users
async function createUser(req, res, next) {
    try {
        const user = await userService.createUser(
            req.validated.body
        );

        return res.status(201).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
}

// GET /users
async function getAllUsers(req, res, next) {
    try {
        const users = await userService.getAllUsers();

        return res.status(200).json({
            success: true,
            data: users
        });
    } catch (error) {
        next(error);
    }
}

// GET /users/:userId
async function getUserById(req, res, next) {
    try {
        const { userId } = req.validated.params;

        const user = await userService.getUserById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "USER_NOT_FOUND",
                    message: "User does not exist"
                }
            });
        }

        return res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
}

// PATCH /users/:userId
async function updateUser(req, res, next) {
    try {
        const { userId } = req.validated.params;
        const data = req.validated.body;

        const existingUser = await userService.getUserById(userId);

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "USER_NOT_FOUND",
                    message: "User does not exist"
                }
            });
        }

        const updatedUser = await userService.updateUser(
            userId,
            data
        );

        return res.status(200).json({
            success: true,
            data: updatedUser
        });
    } catch (error) {
        next(error);
    }
}

// DELETE /users/:userId
async function deleteUser(req, res, next) {
    try {
        const { userId } = req.validated.params;

        const existingUser = await userService.getUserById(userId);

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "USER_NOT_FOUND",
                    message: "User does not exist"
                }
            });
        }

        await userService.deleteUser(userId);

        return res.status(204).send();
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
