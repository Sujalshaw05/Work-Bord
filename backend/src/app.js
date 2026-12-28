
const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/user.routes");
const projectRoutes = require("./routes/project.routes");
const taskRoutes = require("./routes/task.routes");
const commentRoutes = require("./routes/comment.routes");

const errorHandler = require("./middleware/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

// Health endpoint
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "WorkBoard API is running"
    });
});

// User routes
app.use("/api/v1/users", userRoutes);

// Project routes
app.use("/api/v1/projects", projectRoutes);

// Task routes
app.use("/api/v1", taskRoutes);
// Coment route
app.use("/api/v1", commentRoutes);
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: {
            code: "NOT_FOUND",
            message: "Endpoint does not exist"
        }
    });
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;
