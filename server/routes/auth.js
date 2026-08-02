const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { createUser, findUser } = require("../models/User");

const router = express.Router();

const SECRET = "blogplatform2026";

// Register
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const existingUser = findUser(email);

    if (existingUser) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
        id: Date.now(),
        name,
        email,
        password: hashedPassword
    };

    await createUser(user);

    res.json({
        message: "Registration successful"
    });
});


// Login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = findUser(email);

    if (!user) {
        return res.status(400).json({
            message: "User not found"
        });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
        return res.status(400).json({
            message: "Wrong password"
        });
    }

    const token = jwt.sign(
        { id: user.id },
        SECRET
    );

    res.json({
        message: "Login successful",
        token
    });
});


module.exports = router;