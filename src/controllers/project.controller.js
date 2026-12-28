
const projectService = require("../services/project.service");

// POST /projects
async function createProject(req, res, next) {
    try {
        const { name, description, ownerId } = req.validated.body;

        // Check whether owner exists
        const owner = await projectService.getOwnerById(ownerId);

        if (!owner) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "OWNER_NOT_FOUND",
                    message: "Project owner does not exist"
                }
            });
        }

        const project = await projectService.createProject({
            name,
            description,
            ownerId
        });

        return res.status(201).json({
            success: true,
            data: project
        });

    } catch (error) {
        next(error);
    }
}

// GET /projects
async function getAllProjects(req, res, next) {
    try {
        const projects = await projectService.getAllProjects();

        return res.status(200).json({
            success: true,
            data: projects
        });

    } catch (error) {
        next(error);
    }
}

// GET /projects/:projectId
async function getProjectById(req, res, next) {
    try {
        const { projectId } = req.validated.params;

        const project = await projectService.getProjectById(projectId);

        if (!project) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "PROJECT_NOT_FOUND",
                    message: "Project does not exist"
                }
            });
        }

        return res.status(200).json({
            success: true,
            data: project
        });

    } catch (error) {
        next(error);
    }
}

// PATCH /projects/:projectId
async function updateProject(req, res, next) {
    try {
        const { projectId } = req.validated.params;
        const data = req.validated.body;

        const existingProject =
            await projectService.getProjectById(projectId);

        if (!existingProject) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "PROJECT_NOT_FOUND",
                    message: "Project does not exist"
                }
            });
        }

        const updatedProject = await projectService.updateProject(
            projectId,
            data
        );

        return res.status(200).json({
            success: true,
            data: updatedProject
        });

    } catch (error) {
        next(error);
    }
}

// DELETE /projects/:projectId
async function deleteProject(req, res, next) {
    try {
        const { projectId } = req.validated.params;

        const existingProject =
            await projectService.getProjectById(projectId);

        if (!existingProject) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "PROJECT_NOT_FOUND",
                    message: "Project does not exist"
                }
            });
        }

        await projectService.deleteProject(projectId);

        return res.status(204).send();

    } catch (error) {
        next(error);
    }
}

module.exports = {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
};
