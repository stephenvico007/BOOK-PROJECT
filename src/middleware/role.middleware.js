
const isRole = (allowedRoles = []) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                message: "Not authorized"
            });
        }

        if (!Array.isArray(allowedRoles)) {
            return res.status(500).json({
                message: "Invalid role configuration"
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        next();
    };
};

export default isRole;
