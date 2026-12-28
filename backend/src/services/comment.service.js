
const prisma = require("../config/database");

// Reusable related-resource selection
const commentRelations = {
    user: {
        select: {
            id: true,
            name: true,
            email: true
        }
    },
    task: {
        select: {
            id: true,
            title: true
        }
    }
};

// Create a comment
async function createComment(data) {
    return prisma.comment.create({
        data,
        include: commentRelations
    });
}

// Get all comments belonging to a task
async function getCommentsByTask(taskId) {
    return prisma.comment.findMany({
        where: {
            taskId
        },
        orderBy: {
            createdAt: "asc"
        },
        include: commentRelations
    });
}

// Get an individual comment
async function getCommentById(id) {
    return prisma.comment.findUnique({
        where: {
            id
        },
        include: commentRelations
    });
}

// Check whether a task exists
async function getTaskById(id) {
    return prisma.task.findUnique({
        where: {
            id
        }
    });
}

// Check whether a user exists
async function getUserById(id) {
    return prisma.user.findUnique({
        where: {
            id
        }
    });
}

// Delete a comment
async function deleteComment(id) {
    return prisma.comment.delete({
        where: {
            id
        }
    });
}

module.exports = {
    createComment,
    getCommentsByTask,
    getCommentById,
    getTaskById,
    getUserById,
    deleteComment
};
