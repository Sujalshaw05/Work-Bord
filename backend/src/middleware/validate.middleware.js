
function validate(schema, property = "body") {
    return (req, res, next) => {
        const result = schema.safeParse(req[property]);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                error: {
                    code: "VALIDATION_ERROR",
                    message: "Invalid request data",
                    details: result.error.issues.map(issue => ({
                        field: issue.path.join("."),
                        message: issue.message
                    }))
                }
            });
        }

        req.validated = req.validated || {};
        req.validated[property] = result.data;

        next();
    };
}

module.exports = validate;
