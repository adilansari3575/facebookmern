import { configDotenv } from "dotenv";
configDotenv();

import bcrypt from "bcrypt";
import express from "express";
import cors from "cors";
import connectDb from "./db/connect.js";
import userModel from "./model/userRegister.js";

const saltRounds = 10;

// ✅ Connect Database
connectDb();

const app = express();
app.use(express.json());

// ✅ Enable CORS for frontend (Vite & CRA)
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"], // frontend URLs
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

/* -------------------- REGISTER -------------------- */
app.post("/userRegister", async (req, res) => {
  console.log("📩 Received Data:", req.body);
  try {
    const { fullname, email, password, cpassword } = req.body;

    // Empty fields check
    if (!fullname || !email || !password || !cpassword) {
      return res.status(400).json({ msg: "Please fill all details" });
    }

    // Password match check
    if (password !== cpassword) {
      return res.status(400).json({ msg: "Password and Confirm Password do not match" });
    }

    // Email already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ msg: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = new userModel({
      fullname,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      msg: "User Created Successfully",
      data: { fullname, email },
    });
  } catch (error) {
    console.error("❌ Registration Error:", error.message);
    res.status(500).json({ msg: "Server Error", error: error.message });
  }
});

/* -------------------- LOGIN -------------------- */
app.post("/userLogin", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Empty fields check
    if (!email || !password) {
      return res.status(400).json({ msg: "Please fill email and password" });
    }

    // Find user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ msg: "Invalid Email" });
    }

    // Compare password with hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ msg: "Your password is incorrect" });
    }

    res.status(200).json({ msg: "You are logged in successfully" });
  } catch (error) {
    console.error("❌ Login Error:", error.message);
    res.status(500).json({ msg: "Server Error", error: error.message });
  }
});

/* -------------------- SERVER -------------------- */
const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`✅ Server is running at http://localhost:${port}`);
});
