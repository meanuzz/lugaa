// Run with: npm run db:seed
// Fills an empty collection with a few products so the storefront has content.
import mongoose from "mongoose";
import Product from "../schema/productSchema.js";
import "dotenv/config";

const products = [
  { name: "Oversized Street Hoodie", brand: "Phase Zero", description: "Premium cotton blend oversized hoodie.", price: 3500, originalPrice: 4500, category: "Men", subCategory: "Hoodies", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80", quantity: 20, isTrending: true, isNewArrival: false },
  { name: "Classic Denim Jacket", brand: "Huba Nepal", description: "Timeless denim jacket for every season.", price: 4200, category: "Men", subCategory: "Jackets", image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=800&q=80", quantity: 15, isTrending: true, isNewArrival: false },
  { name: "Floral Summer Dress", brand: "UFO Nepal", description: "Lightweight floral dress for summer days.", price: 2800, originalPrice: 3500, category: "Women", subCategory: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80", quantity: 30, isTrending: false, isNewArrival: true },
  { name: "Urban Cargo Joggers", brand: "KTM CTY", description: "Functional cargo joggers with multiple pockets.", price: 2500, category: "Men", subCategory: "Joggers", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80", quantity: 25, isTrending: false, isNewArrival: true },
  { name: "Essential Cotton Tee", brand: "Phase Zero", description: "High-quality cotton tee for everyday wear.", price: 1200, category: "Men", subCategory: "T-Shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80", quantity: 50, isTrending: true, isNewArrival: false },
  { name: "Kids Printed Tee", brand: "KTM CTY", description: "Fun printed tee for active kids.", price: 950, category: "Kids", subCategory: "T-Shirts", image: "https://images.unsplash.com/photo-1519238263496-61437a8ac686?w=800&q=80", quantity: 40, isTrending: false, isNewArrival: true },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  try {
    if ((await Product.countDocuments()) > 0) {
      console.log("Products already exist; nothing seeded.");
      return;
    }
    await Product.insertMany(products);
    console.log(`Inserted ${products.length} products.`);
  } finally {
    await mongoose.disconnect();
  }
};

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
