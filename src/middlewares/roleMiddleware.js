// This function takes an array of allowed roles
const authorize = (...roles) => {
    return (req, res, next) => {
        // req.user comes from the 'protect' middleware!
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `User role '${req.user ? req.user.role : 'unknown'}' is not authorized to access this route` 
            });
        }
        next();
    };
};

module.exports = { authorize };