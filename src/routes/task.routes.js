
const express = require("express");

const router = express.Router();

const taskController = require("../controllers/task.controller");

const validate = require("../middleware/validate.middleware");

const {
    createTaskSchema,
    updateTaskSchema,
    taskIdSchema,
    taskProjectIdSchema,
    taskQuerySchema
} = require("../schemas/task.schema");

// GET /projects/:projectId/tasks
router.get(
    "/projects/:projectId/tasks",
    validate(taskProjectIdSchema, "params"),
    taskController.getTasksByProject
);

// POST /tasks
router.post(
    "/tasks",
    validate(createTaskSchema),
    taskController.createTask
);

// GET /tasks
router.get(
    "/tasks",
    validate(taskQuerySchema, "query"),
    taskController.getAllTasks
);

// GET /tasks/:taskId
router.get(
    "/tasks/:taskId",
    validate(taskIdSchema, "params"),
    taskController.getTaskById
);

// PATCH /tasks/:taskId
router.patch(
    "/tasks/:taskId",
    validate(taskIdSchema, "params"),
    validate(updateTaskSchema),
    taskController.updateTask
);

// DELETE /tasks/:taskId
router.delete(
    "/tasks/:taskId",
    validate(taskIdSchema, "params"),
    taskController.deleteTask
);

module.exports = router;
