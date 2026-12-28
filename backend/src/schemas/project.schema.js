
const { z } = require("zod");

// Shared validation fields
const projectFields = {
    name: z.string()
        .trim()
        .min(2, "Project name must contain at least 2 characters")
        .max(100, "Project name cannot exceed 100 characters"),

    description: z.string()
        .trim()
        .max(1000, "Description cannot exceed 1000 characters")
};

// Create project validation
const createProjectSchema = z.object({
    ...projectFields,

    ownerId: z.coerce.number()
        .int()
        .positive("Owner ID must be a positive integer")
}).strict();

// Update project validation
const updateProjectSchema = z.object({
    name: projectFields.name.optional(),
    description: projectFields.description.optional()
}).strict().refine(
    data => Object.keys(data).length > 0,
    "At least one field must be provided"
);

// Project ID validation
const projectIdSchema = z.object({
    projectId: z.coerce.number()
        .int()
        .positive("Project ID must be a positive integer")
});

module.exports = {
    createProjectSchema,
    updateProjectSchema,
    projectIdSchema
};
