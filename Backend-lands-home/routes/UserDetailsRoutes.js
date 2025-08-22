// backend/routes/userDetailsRoutes.js
import express from "express";
import UserDetails from "../models/UserDetails.js";

const router = express.Router();

// POST: Save user details
router.post("/user-details", async (req, res) => {
  try {
    const { fullName, email, phone, city } = req.body;

    if (!fullName || !phone) {
      return res
        .status(400)
        .json({ success: false, message: "Name and phone are required" });
    }

    const newUser = new UserDetails({ fullName, email, phone, city });
    await newUser.save();

    res.json({ success: true, message: "User details saved successfully!" });
  } catch (err) {
    console.error("Error saving user details:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
