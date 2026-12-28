
const express = require("express");

const router = express.Router();

const projectController = require("../controllers/project.controller");

const validate = require("../middleware/validate.middleware");

const {
    createProjectSchema,
    updateProjectSchema,
    projectIdSchema
} = require("../schemas/project.schema");

// POST /projects
router.post(
    "/",
    validate(createProjectSchema),
    projectController.createProject
);

// GET /projects
router.get(
    "/",
    projectController.getAllProjects
);

// GET /projects/:projectId
router.get(
    "/:projectId",
    validate(projectIdSchema, "params"),
    projectController.getProjectById
);

// PATCH /projects/:projectId
router.patch(
    "/:projectId",
    validate(projectIdSchema, "params"),
    validate(updateProjectSchema),
    projectController.updateProject
);

// DELETE /projects/:projectId
router.delete(
    "/:projectId",
    validate(projectIdSchema, "params"),
    projectController.deleteProject
);

module.exports = router;
