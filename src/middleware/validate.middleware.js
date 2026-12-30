
const validate = (schema) => {
    return (req, res, next) => {
        try {
            const result = schema.safeParse({
                body: req.body,
                params: req.params,
                query: req.query
            });

            if (!result.success) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: result.error.issues
                });
            }

            req.body = result.data.body;
            req.params = result.data.params;
            req.query = result.data.query;

            next();

        } catch (error) {
            console.error("Validation middleware error:", error);

            return res.status(500).json({
                message: "Server error during validation"
            });
        }
    };
};

export default validate;
