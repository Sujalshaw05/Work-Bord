
const { z } = require("zod");

// Validate user creation
const createUserSchema = z.object({
    name: z.string()
        .trim()
        .min(2, "Name must contain at least 2 characters"),

    email: z.string()
        .trim()
        .email("Invalid email address")
}).strict();

// Validate partial user updates
const updateUserSchema = createUserSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        "At least one field must be provided"
    );

// Validate user ID
const userIdSchema = z.object({
    userId: z.coerce.number()
        .int()
        .positive("User ID must be a positive integer")
});

module.exports = {
    createUserSchema,
    updateUserSchema,
    userIdSchema
};
