
const { z } = require("zod");

// Allowed task statuses
const taskStatuses = [
    "TODO",
    "IN_PROGRESS",
    "DONE"
];

// Allowed task priorities
const taskPriorities = [
    "LOW",
    "MEDIUM",
    "HIGH"
];

// Create task schema
const createTaskSchema = z.object({
    title: z.string()
        .trim()
        .min(2, "Title must contain at least 2 characters")
        .max(150, "Title cannot exceed 150 characters"),

    description: z.string()
        .trim()
        .max(2000, "Description cannot exceed 2000 characters")
        .optional(),

    status: z.enum(taskStatuses).default("TODO"),

    priority: z.enum(taskPriorities).default("MEDIUM"),

    projectId: z.coerce.number()
        .int()
        .positive("Project ID must be positive"),

    assigneeId: z.union([
        z.coerce.number().int().positive(),
        z.null()
    ]).optional()
}).strict();

// Update task schema
const updateTaskSchema = z.object({
    title: z.string()
        .trim()
        .min(2)
        .max(150)
        .optional(),

    description: z.string()
        .trim()
        .max(2000)
        .nullable()
        .optional(),

    status: z.enum(taskStatuses).optional(),

    priority: z.enum(taskPriorities).optional(),

    assigneeId: z.union([
        z.coerce.number().int().positive(),
        z.null()
    ]).optional()
}).strict().refine(
    data => Object.keys(data).length > 0,
    "At least one field must be provided"
);

// Task ID schema
const taskIdSchema = z.object({
    taskId: z.coerce.number()
        .int()
        .positive("Task ID must be positive")
});

// Project ID schema for nested resources
const taskProjectIdSchema = z.object({
    projectId: z.coerce.number()
        .int()
        .positive("Project ID must be positive")
});

// Query parameter schema
const taskQuerySchema = z.object({
    status: z.enum(taskStatuses).optional(),

    priority: z.enum(taskPriorities).optional(),

    projectId: z.coerce.number()
        .int()
        .positive()
        .optional(),

    assigneeId: z.coerce.number()
        .int()
        .positive()
        .optional()
}).strict();

module.exports = {
    createTaskSchema,
    updateTaskSchema,
    taskIdSchema,
    taskProjectIdSchema,
    taskQuerySchema
};
