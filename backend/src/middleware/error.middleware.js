
function errorHandler(error, req, res, next) {
    console.error(error);

    // Duplicate unique field
    if (error.code === "P2002") {
        return res.status(409).json({
            success: false,
            error: {
                code: "RESOURCE_CONFLICT",
                message: "A resource with this value already exists"
            }
        });
    }

    // Foreign key constraint
    if (error.code === "P2003") {
        return res.status(409).json({
            success: false,
            error: {
                code: "RESOURCE_CONFLICT",
                message: "This resource is referenced by other records"
            }
        });
    }

    // Record not found during update/delete
    if (error.code === "P2025") {
        return res.status(404).json({
            success: false,
            error: {
                code: "RESOURCE_NOT_FOUND",
                message: "Requested resource does not exist"
            }
        });
    }

    return res.status(500).json({
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "Something went wrong"
        }
    });
}

module.exports = errorHandler;
