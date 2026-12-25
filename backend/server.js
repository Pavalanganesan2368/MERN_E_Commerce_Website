import dotenv from 'dotenv';
import cors from 'cors'
dotenv.config();

import cookieParser from "cookie-parser";
import connectDB from './config/db.js';
import mongoose from 'mongoose';
import express from 'express'; 
import dns from 'dns';
import path from "path";
import authRoutes from './router/authRoutes.js';
import productRoutes from './router/productRoutes.js';
import couponRoutes from './router/couponRoutes.js';
import paymentRoutes from './router/paymentRoutes.js';
import analyticRoutes from './router/analyticRoutes.js';
import cartRoutes from './router/cartRoutes.js';
import corsAllowed from './cors/corsAllower.js';

const PORT = process.env.PORT || 3500;
const __dirname = path.resolve();
dns.setServers(["0.0.0.0", "8.8.8.8"]);


const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(cors(corsAllowed));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/analytics", analyticRoutes);

connectDB();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));
  app.get((req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  })
}

mongoose.connection.on("open", () => {
  app.listen(PORT, () => {
    console.log(`Server is Now Started at http://localhost:${PORT}`);
  })
});