const express = require("express");
const app = express();

// 1. Load Config (Environment Variables)
require("dotenv").config();
const PORT = process.env.PORT || 4000;

// 2. Middleware
const cookieParser = require("cookie-parser");
app.use(cookieParser()); // Allows server to read cookies from browser
app.use(express.json()); // Allows server to read JSON from body

// 3. Connect to Database
const connectDB = require("./config/database");
connectDB();

// 4. Import Routes
const userRoutes = require("./routes/user");

// 5. Mount Routes
// API Routes will be: http://localhost:4000/api/v1/signup
//                     http://localhost:4000/api/v1/login
app.use("/api/v1", userRoutes);

// 6. Start Server
app.listen(PORT, () => {
    console.log(`Server started successfully at ${PORT}`);
});

// Default Route (for browser test)
app.get("/", (req, res) => {
    res.send(`<h1>This is the Homepage</h1>`);
});