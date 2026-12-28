
const taskService = require("../services/task.service");

// POST /tasks
async function createTask(req, res, next) {
    try {
        const {
            title,
            description,
            status,
            priority,
            projectId,
            assigneeId
        } = req.validated.body;

        // Verify project exists
        const project = await taskService.getProjectById(projectId);

        if (!project) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "PROJECT_NOT_FOUND",
                    message: "Project does not exist"
                }
            });
        }

        // Verify assignee if provided
        if (assigneeId !== undefined && assigneeId !== null) {
            const user = await taskService.getUserById(assigneeId);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    error: {
                        code: "ASSIGNEE_NOT_FOUND",
                        message: "Assigned user does not exist"
                    }
                });
            }
        }

        const task = await taskService.createTask({
            title,
            description,
            status,
            priority,
            projectId,
            assigneeId
        });

        return res.status(201).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
}

// GET /tasks
async function getAllTasks(req, res, next) {
    try {
        const filters = req.validated.query;

        const tasks = await taskService.getAllTasks(filters);

        return res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
}

// GET /tasks/:taskId
async function getTaskById(req, res, next) {
    try {
        const { taskId } = req.validated.params;

        const task = await taskService.getTaskById(taskId);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "TASK_NOT_FOUND",
                    message: "Task does not exist"
                }
            });
        }

        return res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
}

// GET /projects/:projectId/tasks
async function getTasksByProject(req, res, next) {
    try {
        const { projectId } = req.validated.params;

        const project = await taskService.getProjectById(projectId);

        if (!project) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "PROJECT_NOT_FOUND",
                    message: "Project does not exist"
                }
            });
        }

        const tasks = await taskService.getTasksByProject(projectId);

        return res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
}

// PATCH /tasks/:taskId
async function updateTask(req, res, next) {
    try {
        const { taskId } = req.validated.params;
        const data = req.validated.body;

        const existingTask = await taskService.getTaskById(taskId);

        if (!existingTask) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "TASK_NOT_FOUND",
                    message: "Task does not exist"
                }
            });
        }

        // Validate new assignee
        if (
            data.assigneeId !== undefined &&
            data.assigneeId !== null
        ) {
            const user = await taskService.getUserById(data.assigneeId);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    error: {
                        code: "ASSIGNEE_NOT_FOUND",
                        message: "Assigned user does not exist"
                    }
                });
            }
        }

        const updatedTask = await taskService.updateTask(
            taskId,
            data
        );

        return res.status(200).json({
            success: true,
            data: updatedTask
        });

    } catch (error) {
        next(error);
    }
}

// DELETE /tasks/:taskId
async function deleteTask(req, res, next) {
    try {
        const { taskId } = req.validated.params;

        const existingTask = await taskService.getTaskById(taskId);

        if (!existingTask) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "TASK_NOT_FOUND",
                    message: "Task does not exist"
                }
            });
        }

        await taskService.deleteTask(taskId);

        return res.status(204).send();

    } catch (error) {
        next(error);
    }
}

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    getTasksByProject,
    updateTask,
    deleteTask
};
