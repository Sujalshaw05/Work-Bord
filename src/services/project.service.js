
const prisma = require("../config/database");

// Create a project
async function createProject(data) {
    return prisma.project.create({
        data: {
            name: data.name,
            description: data.description,
            ownerId: data.ownerId
        },
        include: {
            owner: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            _count: {
                select: {
                    tasks: true
                }
            }
        }
    });
}

// Get all projects
async function getAllProjects() {
    return prisma.project.findMany({
        orderBy: {
            createdAt: "desc"
        },
        include: {
            owner: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            _count: {
                select: {
                    tasks: true
                }
            }
        }
    });
}

// Get project by ID
async function getProjectById(id) {
    return prisma.project.findUnique({
        where: {
            id
        },
        include: {
            owner: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            _count: {
                select: {
                    tasks: true
                }
            }
        }
    });
}

// Find project owner
async function getOwnerById(id) {
    return prisma.user.findUnique({
        where: {
            id
        }
    });
}

// Update project
async function updateProject(id, data) {
    return prisma.project.update({
        where: {
            id
        },
        data,
        include: {
            owner: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            _count: {
                select: {
                    tasks: true
                }
            }
        }
    });
}

// Delete project
async function deleteProject(id) {
    return prisma.project.delete({
        where: {
            id
        }
    });
}

module.exports = {
    createProject,
    getAllProjects,
    getProjectById,
    getOwnerById,
    updateProject,
    deleteProject
};
