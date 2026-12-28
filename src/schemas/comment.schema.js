
const { z } = require("zod");

// Create comment request body
const createCommentSchema = z.object({
    content: z.string()
        .trim()
        .min(1, "Comment cannot be empty")
        .max(2000, "Comment cannot exceed 2000 characters"),

    userId: z.coerce.number()
        .int()
        .positive("User ID must be positive")
}).strict();

// Task ID from nested URL
const commentTaskIdSchema = z.object({
    taskId: z.coerce.number()
        .int()
        .positive("Task ID must be positive")
});

// Comment ID from URL
const commentIdSchema = z.object({
    commentId: z.coerce.number()
        .int()
        .positive("Comment ID must be positive")
});

module.exports = {
    createCommentSchema,
    commentTaskIdSchema,
    commentIdSchema
};
