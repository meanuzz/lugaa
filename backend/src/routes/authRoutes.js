import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../schema/userSchema.js";
import protect from "../middleware/authMiddleware.js";

const authRoute = Router();

// POST /register — create a member account
authRoute.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }
    const user = await User.create({ name, email, password });
    const { password: _, ...result } = user.toObject();
    res.status(201).json({ success: true, message: "User created successfully", result });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Email already exists" });
    }
    res.status(500).json({ success: false, message: "Error creating user" });
  }
});

// POST /login — check password, return a signed JWT
authRoute.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.json({ success: true, message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error logging in" });
  }
});

// GET /me — protected route, returns the logged-in user
authRoute.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, result: user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching user" });
  }
});

export default authRoute;
