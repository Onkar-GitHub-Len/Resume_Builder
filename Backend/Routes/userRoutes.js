// routes/userRoutes.js
import express from "express";

import { protect } from "../middleware/AuthMiddleware.js";
import {
  getUserId,
  getUserResumes,
  loginUser,
  registerUser,
} from "../Controllers/UserControllers.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes
router.get("/profile", protect, getUserId);
router.get("/resumes", protect, getUserResumes);

export default router;
