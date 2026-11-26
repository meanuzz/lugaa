import { Router } from "express";
import Product from "../schema/productSchema.js";
import protect from "../middleware/authMiddleware.js";
import checkAdmin from "../middleware/adminMiddleware.js";

const productRoute = Router();

// GET /product?search=hoodie&category=Men — filter through req.query
productRoute.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (search) {
      filter.name = { $regex: search, $options: "i" }; // case-insensitive
    }

    const result = await Product.find(filter);
    res.json({ success: true, message: "Products read successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error reading products" });
  }
});

// GET /product/:id
productRoute.get("/:id", async (req, res) => {
  try {
    const result = await Product.findById(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "Product read successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error reading product" });
  }
});

// The three write routes require an admin JWT.
productRoute.use(protect, checkAdmin);

// POST /product
productRoute.post("/", async (req, res) => {
  try {
    const result = await Product.create(req.body);
    res.status(201).json({ success: true, message: "Product created successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error creating product" });
  }
});

// PATCH /product/:id — { new: true } returns the updated document
productRoute.patch("/:id", async (req, res) => {
  try {
    const result = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!result) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "Product updated successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error updating product" });
  }
});

// DELETE /product/:id
productRoute.delete("/:id", async (req, res) => {
  try {
    const result = await Product.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "Product deleted successfully", result });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error deleting product" });
  }
});

export default productRoute;
