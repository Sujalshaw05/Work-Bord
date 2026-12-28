
const prisma = require("../config/database");

// Common related-resource selection
const taskRelations = {
    project: {
        select: {
            id: true,
            name: true
        }
    },
    assignee: {
        select: {
            id: true,
            name: true,
            email: true
        }
    },
    _count: {
        select: {
            comments: true
        }
    }
};

// Create task
async function createTask(data) {
    return prisma.task.create({
        data,
        include: taskRelations
    });
}

// Get all tasks with optional filters
async function getAllTasks(filters = {}) {
    return prisma.task.findMany({
        where: filters,
        orderBy: {
            createdAt: "desc"
        },
        include: taskRelations
    });
}

// Get task by ID
async function getTaskById(id) {
    return prisma.task.findUnique({
        where: {
            id
        },
        include: taskRelations
    });
}

// Get tasks belonging to a project
async function getTasksByProject(projectId) {
    return prisma.task.findMany({
        where: {
            projectId
        },
        orderBy: {
            createdAt: "desc"
        },
        include: taskRelations
    });
}

// Find project
async function getProjectById(id) {
    return prisma.project.findUnique({
        where: {
            id
        }
    });
}

// Find user
async function getUserById(id) {
    return prisma.user.findUnique({
        where: {
            id
        }
    });
}

// Update task
async function updateTask(id, data) {
    return prisma.task.update({
        where: {
            id
        },
        data,
        include: taskRelations
    });
}

// Delete task
async function deleteTask(id) {
    return prisma.task.delete({
        where: {
            id
        }
    });
}

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    getTasksByProject,
    getProjectById,
    getUserById,
    updateTask,
    deleteTask
};
