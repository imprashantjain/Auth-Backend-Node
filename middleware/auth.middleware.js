const jwt = require("jsonwebtoken");
require("dotenv").config();

// 1. auth: Check if the user is logged in (has a valid token)
exports.auth = async (req, res, next) => {
    try {
        // EXTRACT TOKEN: Check body, cookies, OR header
        // This makes your backend flexible for Postman and Frontend
        console.log("Cookies:", req.cookies); // Debugging
        console.log("Body:", req.body);       // Debugging

        const token = req.cookies.token 
                      || req.body.token 
                      || req.header("Authorization")?.replace("Bearer ", "");

        // If token is missing
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token Missing"
            });
        }

        // Verify the token
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log("Decoded Token:", decode);

            // Save the decoded user (id, role) into the request object
            req.user = decode;
            
            // Go to the next middleware
            next();

        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Token is invalid"
            });
        }

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Something went wrong while validating the token"
        });
    }
}

// 2. isStudent: Check if the role is 'Student'
exports.isStudent = async (req, res, next) => {
    try {
        // req.user was populated in the 'auth' middleware above
        if (req.user.role !== "Student") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for Students only"
            });
        }
        // If role matches, proceed
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role cannot be verified"
        });
    }
}

// 3. isAdmin: Check if the role is 'Admin'
exports.isAdmin = async (req, res, next) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for Admins only"
            });
        }
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role cannot be verified"
        });
    }
}