const roleMiddleware = (...roles) => {

    return (req, res, next) => {

        console.log("ROLE FROM TOKEN:", req.user.role);
        console.log("ALLOWED ROLES:", roles);

        if (!roles.includes(req.user.role)) {

            return res.status(403).json({
                message: "Access Forbidden"
            });

        }

        next();
    };
};

module.exports = roleMiddleware;