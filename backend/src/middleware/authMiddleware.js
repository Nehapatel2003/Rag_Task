const jwt = require("jsonwebtoken");

// CHECK LOGIN TOKEN
const cookieToken = (req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Invalid Token/scheme"
        });
    }

    try {

        const decode = jwt.verify(token, process.env.JWT_KEY);

        req.user = decode;

        // console.log(req.user);

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Please login first"
        });

    }
};


// CHECK USER ROLE
const roleMiddleware = (allowedRoles) => {

    return (req, res, next) => {

        if (!allowedRoles.includes(req.user.role)) {

            return res.status(403).json({
                message: "You are not authorized to access this resource"
            });

        }

        next();

    };

};


module.exports = {
    cookieToken,
    roleMiddleware
};