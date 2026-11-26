import { Schema, model } from "mongoose";

const productSchema = Schema(
  {
    name: { type: String, required: [true, "Product name is required"] },
    brand: { type: String, required: [true, "Brand is required"] },
    description: { type: String },
    price: { type: Number, required: [true, "Price is required"] },
    originalPrice: { type: Number },
    category: { type: String, required: [true, "Category is required"] },
    subCategory: { type: String },
    image: { type: String },
    quantity: { type: Number, required: [true, "Quantity is required"] },
    isTrending: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Product = model("Product", productSchema);

export default Product;
