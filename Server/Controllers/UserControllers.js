// =========================
// USER CONTROLLERS
// =========================

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import Resume from "../models/Resume.js";

// -------------------------
// Generate JWT Token
// -------------------------
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// -------------------------
// REGISTER USER  (C1)
// POST: /api/users/register
// -------------------------
export const registerUser = async (req, res) => {
  console.log("🟦 C1: registerUser() HIT");

  try {
    const { name, email, password } = req.body;

    // Validate fields
    if (!name || !email || !password) {
      console.log("❌ C1 Missing fields");
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    // Check existing email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("⚠️ C1 User already exists:", email);
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    // Generate JWT Token
    const token = generateToken(newUser._id);

    // Remove password before sending
    const userWithoutPassword = newUser.toObject();
    delete userWithoutPassword.password;

    console.log("✅ C1 User registered:", email);

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.log("🔥 C1 SERVER ERROR:", error.message);
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// -------------------------
// LOGIN USER  (C2)
// POST: /api/users/login
// -------------------------
export const loginUser = async (req, res) => {
  console.log("🟩 C2: loginUser() HIT");

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      console.log("❌ C2 Missing fields");
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      console.log("⚠️ C2 Invalid email:", email);
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("❌ C2 Incorrect password for:", email);
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Generate token
    const token = generateToken(user._id);

    // Remove password
    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;

    console.log("✅ C2 Login successful:", email);

    res.status(200).json({
      message: "User logged in successfully",
      token,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.log("🔥 C2 SERVER ERROR:", error.message);
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// -------------------------
// GET USER PROFILE  (C3)
// GET: /api/users/profile
// -------------------------
export const getUserId = async (req, res) => {
  console.log("🟨 C3: getUserId() HIT");

  try {
    const userId = req.userId;

    const user = await User.findById(userId);
    if (!user) {
      console.log("❌ C3 User not found:", userId);
      return res.status(404).json({ message: "User not found" });
    }

    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;

    console.log("✅ C3 User fetched:", userId);

    return res.status(200).json({ user: userWithoutPassword });
  } catch (error) {
    console.log("🔥 C3 SERVER ERROR:", error.message);
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// -------------------------
// GET USER RESUMES  (C4)
// GET: /api/users/resumes
// -------------------------
export const getUserResumes = async (req, res) => {
  console.log("🟪 C4: getUserResumes() HIT");

  try {
    const userId = req.userId;

    const resumes = await Resume.find({ userId });

    console.log(`📄 C4 ${resumes.length} resumes found for user ${userId}`);

    return res.status(200).json({ resumes });
  } catch (error) {
    console.log("🔥 C4 SERVER ERROR:", error.message);
    return res.status(500).json({ message: "Server error: " + error.message });
  }
};
