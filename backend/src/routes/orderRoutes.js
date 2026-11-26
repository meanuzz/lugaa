import { Router } from "express";
import mongoose from "mongoose";
import Order from "../schema/orderSchema.js";
import Product from "../schema/productSchema.js";
import User from "../schema/userSchema.js";
import protect, { optionalProtect } from "../middleware/authMiddleware.js";
import checkAdmin from "../middleware/adminMiddleware.js";

const orderRoute = Router();

orderRoute.post("/", optionalProtect, async (req, res) => {
  try {
    const items = req.body?.items;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Add at least one item to your bag" });
    }

    const invalidItem = items.some((item) =>
      !item ||
      !mongoose.isValidObjectId(item.productId) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    );
    if (invalidItem) {
      return res.status(400).json({ success: false, message: "Order items are invalid" });
    }

    const productIds = [...new Set(items.map((item) => String(item.productId)))];
    const products = await Product.find({ _id: { $in: productIds } })
      .select("name brand image price");
    if (products.length !== productIds.length) {
      return res.status(404).json({ success: false, message: "One or more products are no longer available" });
    }

    const productsById = new Map(products.map((product) => [String(product._id), product]));
    const orderItems = items.map((item) => {
      const product = productsById.get(String(item.productId));
      const lineTotal = product.price * item.quantity;
      return {
        productId: product._id,
        name: product.name,
        brand: product.brand,
        image: product.image || "",
        price: product.price,
        quantity: item.quantity,
        lineTotal,
      };
    });

    let userId = null;
    let buyerName = "Guest";
    let buyerEmail = "";
    if (req.user) {
      const user = await User.findById(req.user.id).select("name email");
      if (!user) {
        return res.status(401).json({ success: false, message: "Please sign in again to complete this order" });
      }
      userId = user._id;
      buyerName = user.name;
      buyerEmail = user.email;
    }

    const totalAmount = orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const order = await Order.create({ userId, buyerName, buyerEmail, items: orderItems, totalAmount });
    res.status(201).json({ success: true, message: "Purchase completed", result: order });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ success: false, message: "Unable to complete purchase" });
  }
});

orderRoute.get("/", protect, checkAdmin, async (req, res) => {
  try {
    const result = await Order.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, message: "Orders read successfully", result });
  } catch (error) {
    console.error("Error reading orders:", error);
    res.status(500).json({ success: false, message: "Unable to read orders" });
  }
});

export default orderRoute;
