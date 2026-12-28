
const express = require("express");

const router = express.Router();

const userController = require("../controllers/user.controller");
const validate = require("../middleware/validate.middleware");

const {
    createUserSchema,
    updateUserSchema,
    userIdSchema
} = require("../schemas/user.schema");

// POST /users
router.post(
    "/",
    validate(createUserSchema),
    userController.createUser
);

// GET /users
router.get(
    "/",
    userController.getAllUsers
);

// GET /users/:userId
router.get(
    "/:userId",
    validate(userIdSchema, "params"),
    userController.getUserById
);

// PATCH /users/:userId
router.patch(
    "/:userId",
    validate(userIdSchema, "params"),
    validate(updateUserSchema),
    userController.updateUser
);

// DELETE /users/:userId
router.delete(
    "/:userId",
    validate(userIdSchema, "params"),
    userController.deleteUser
);

module.exports = router;
