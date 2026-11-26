
import { Router } from "express";
import User from "../schema/userSchema.js";
import protect from "../middleware/authMiddleware.js";
import checkAdmin from "../middleware/adminMiddleware.js";

const userRoute = Router();

// All user routes are admin-only.
userRoute.use(protect, checkAdmin);

userRoute.get("/", async (req, res) => {
  try {
    const result = await User.find().select("-password");
    res.json({ success: true, message: "Users read successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error reading users" });
  }
});

userRoute.get("/:id", async (req, res) => {
  try {
    const result = await User.findById(req.params.id).select("-password");
    if (!result) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, message: "User read successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error reading user" });
  }
});

// Admin can create another admin or a member.
userRoute.post("/", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await User.create({ name, email, password, role });
    const { password: _, ...result } = user.toObject();
    res.status(201).json({ success: true, message: "User created successfully", result });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Email already exists" });
    }
    res.status(400).json({ success: false, message: "Error creating user" });
  }
});

userRoute.patch("/:id", async (req, res) => {
  try {
    // If password is blank, don't overwrite the stored one.
    if (!req.body.password) delete req.body.password;
    const result = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
    if (!result) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, message: "User updated successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error updating user" });
  }
});

userRoute.delete("/:id", async (req, res) => {
  try {
    const result = await User.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, message: "User deleted successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error deleting user" });
  }
});

export default userRoute;
