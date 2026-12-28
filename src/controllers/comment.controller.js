
const commentService = require("../services/comment.service");

// POST /tasks/:taskId/comments
async function createComment(req, res, next) {
    try {
        const { taskId } = req.validated.params;

        const { content, userId } = req.validated.body;

        // Check whether task exists
        const task = await commentService.getTaskById(taskId);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "TASK_NOT_FOUND",
                    message: "Task does not exist"
                }
            });
        }

        // Check whether author exists
        const user = await commentService.getUserById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "USER_NOT_FOUND",
                    message: "Comment author does not exist"
                }
            });
        }

        const comment = await commentService.createComment({
            content,
            taskId,
            userId
        });

        return res.status(201).json({
            success: true,
            data: comment
        });

    } catch (error) {
        next(error);
    }
}

// GET /tasks/:taskId/comments
async function getCommentsByTask(req, res, next) {
    try {
        const { taskId } = req.validated.params;

        // Verify parent task exists
        const task = await commentService.getTaskById(taskId);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "TASK_NOT_FOUND",
                    message: "Task does not exist"
                }
            });
        }

        const comments =
            await commentService.getCommentsByTask(taskId);

        return res.status(200).json({
            success: true,
            data: comments
        });

    } catch (error) {
        next(error);
    }
}

// GET /comments/:commentId
async function getCommentById(req, res, next) {
    try {
        const { commentId } = req.validated.params;

        const comment =
            await commentService.getCommentById(commentId);

        if (!comment) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "COMMENT_NOT_FOUND",
                    message: "Comment does not exist"
                }
            });
        }

        return res.status(200).json({
            success: true,
            data: comment
        });

    } catch (error) {
        next(error);
    }
}

// DELETE /comments/:commentId
async function deleteComment(req, res, next) {
    try {
        const { commentId } = req.validated.params;

        const existingComment =
            await commentService.getCommentById(commentId);

        if (!existingComment) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "COMMENT_NOT_FOUND",
                    message: "Comment does not exist"
                }
            });
        }

        await commentService.deleteComment(commentId);

        return res.status(204).send();

    } catch (error) {
        next(error);
    }
}

module.exports = {
    createComment,
    getCommentsByTask,
    getCommentById,
    deleteComment
};
