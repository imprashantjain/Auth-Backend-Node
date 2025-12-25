const express = require("express");
const router = express.Router();

const { signup, login } = require("../controller/auth");
// FIX: Imported 'isAdmin' correctly to match the middleware export
const { auth, isStudent, isAdmin } = require("../middleware/auth.middleware"); 

// --- PROTECTED ROUTES ---

// FIX 1: Spelled "/student" correctuses crashes.
router.get("/student", auth, isStudent, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the Protected Route for Students",
    });
});

router.get("/admin", auth, isAdmin, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the Protected Route for Admins",
    });
});

// --- PUBLIC ROUTES ---
router.post("/signup", signup);
router.post("/login", login);

module.exports = router;