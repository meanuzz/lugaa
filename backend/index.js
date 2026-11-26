// Express app: cors + json, mount routes, connect MongoDB, listen on 8000.
import "dotenv/config";
import express from "express";
import cors from "cors";
import connectToDB from "./src/connectTODB.js";
import authRoute from "./src/routes/authRoutes.js";
import productRoute from "./src/routes/productRoutes.js";
import userRoute from "./src/routes/userRoutes.js";
import orderRoute from "./src/routes/orderRoutes.js";

const app = express();

app.use(cors());            // frontend (:5173) may call backend (:8000)
app.use(express.json());    // read JSON body into req.body

app.use("/", authRoute);
app.use("/product", productRoute);
app.use("/user", userRoute);
app.use("/order", orderRoute);

app.get("/", (req, res) => res.send("Lugaa API is running"));

const port = process.env.PORT || 8000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectToDB();
});
