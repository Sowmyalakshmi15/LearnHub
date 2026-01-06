const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const User = require("./models/User");

const Tutorial = require("./models/Tutorial");
const Project = require("./models/Project");



const app = express();

// Connect DB
connectDB();

app.use(cors());
app.use(express.json());


// Test route
app.get("/", (req, res) => {
    res.send("Backend server is running");
});

//Signup API
// Signup API
app.post("/signup", async (req, res) => {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                error: "Email already registered"
            });
        }

        // Create and save new user
        const user = new User({ name, email, password });
        await user.save();

        return res.status(201).json({
            message: "Signup successful"
        });

    } catch (err) {
        console.error("Signup error:", err.message);

        return res.status(500).json({
            error: "Internal server error"
        });
    }
});



// Login API
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
        return res.status(400).json({
            error: "Email and password are required"
        });
    }

    try {
        // Find user by email
        const user = await User.findOne({ email });

        // ❌ Wrong email
        if (!user) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        // ❌ Wrong password (plain check for now)
        if (user.password !== password) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        // ✅ Success
        return res.status(200).json({
            message: "Login successful",
            user: {
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {
        console.error("Login error:", err.message);

        return res.status(500).json({
            error: "Internal server error. Please try again later."
        });
    }
});
// Get all tutorials
app.get("/tutorials", async (req, res) => {
    try {
        const tutorials = await Tutorial.find();
        res.json(tutorials);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch tutorials" });
    }
});

// Get all projects
app.get("/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch projects" });
    }
});



// Start server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
