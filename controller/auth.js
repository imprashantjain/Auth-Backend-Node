const bcrypt = require("bcrypt");
const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// --- SIGNUP (Already working) ---
exports.signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        let hashedPassword;
        try {
            hashedPassword = await bcrypt.hash(password, 10);
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: "Error in hashing password",
            });
        }

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        return res.status(200).json({
            success: true,
            message: "User Created Successfully",
            data: user
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "User cannot be registered, please try again later",
        });
    }
};

// --- LOGIN (Fixed & Added Cookies) ---
exports.login = async (req, res) => {
    try {
        // 1. Fetch data
        const { email, password } = req.body;

        // FIX: logic was wrong (!email || password). It must be (!password)
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all details carefully",
            });
        }

        // FIX: capitalized 'User' (Model) vs 'user' (variable)
        let user = await User.findOne({ email });
        
        // 2. Check if user is registered
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User is not registered",
            });
        }

        const payload = {
            email: user.email,
            id: user._id,
            role: user.role,
        };

        // 3. Verify Password
        if (await bcrypt.compare(password, user.password)) {
            
            // 4. Generate Token
            // FIX: 'expiresIn' syntax was wrong in your snippet
            let token = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn: "2h",
            });

            // 5. Hide password (security) before sending to frontend
            // Convert Mongoose Object to plain JS object to modify it
            user = user.toObject(); 
            user.token = token;
            user.password = undefined; // Remove password from view

            // 6. Create Cookie Options
            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 Days
                httpOnly: true, // Security: Browser JS cannot read this cookie
            };

            // 7. Send Cookie + Response
            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: "User Logged in successfully",
            });

        } else {
            // Password incorrect
            return res.status(403).json({
                success: false,
                message: "Password Incorrect",
            });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Login Failure",
        });
    }
};