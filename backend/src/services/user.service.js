
const prisma = require("../config/database");

// Create user
async function createUser(data) {
    return prisma.user.create({
        data: {
            name: data.name,
            email: data.email
        }
    });
}

// Get all users
async function getAllUsers() {
    return prisma.user.findMany({
        orderBy: {
            createdAt: "desc"
        }
    });
}

// Get user by ID
async function getUserById(id) {
    return prisma.user.findUnique({
        where: { id }
    });
}

// Update user
async function updateUser(id, data) {
    return prisma.user.update({
        where: { id },
        data
    });
}

// Delete user
async function deleteUser(id) {
    return prisma.user.delete({
        where: { id }
    });
}

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
