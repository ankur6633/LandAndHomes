import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import otpRoutes from "./routes/otpRoutes.js";
import userDetailsRoutes from "./routes/UserDetailsRoutes.js"; // use lowercase here for consistency

const app = express();

// ✅ Middleware
app.use(cors({
  origin: "http://localhost:3000", // frontend URL
  methods: "GET,POST,PUT,DELETE",
  credentials: true
}));
app.use(express.json());

// ✅ Routes
app.use("/", otpRoutes);
app.use("/api", userDetailsRoutes);

mongoose.connect(process.env.MONGODB_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(5000, () => console.log("Server running on port 5000"));
