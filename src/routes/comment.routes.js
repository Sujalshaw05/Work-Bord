
const express = require("express");

const router = express.Router();

const commentController =
    require("../controllers/comment.controller");

const validate =
    require("../middleware/validate.middleware");

const {
    createCommentSchema,
    commentTaskIdSchema,
    commentIdSchema
} = require("../schemas/comment.schema");

// POST /tasks/:taskId/comments
router.post(
    "/tasks/:taskId/comments",
    validate(commentTaskIdSchema, "params"),
    validate(createCommentSchema),
    commentController.createComment
);

// GET /tasks/:taskId/comments
router.get(
    "/tasks/:taskId/comments",
    validate(commentTaskIdSchema, "params"),
    commentController.getCommentsByTask
);

// GET /comments/:commentId
router.get(
    "/comments/:commentId",
    validate(commentIdSchema, "params"),
    commentController.getCommentById
);

// DELETE /comments/:commentId
router.delete(
    "/comments/:commentId",
    validate(commentIdSchema, "params"),
    commentController.deleteComment
);

module.exports = router;
