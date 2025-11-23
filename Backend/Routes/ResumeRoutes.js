import express from "express";

import upload from "../configs/Multer.config.js";
import { protect } from "../middleware/AuthMiddleware.js";
import {
  createResume,
  deleteResume,
  getPublicResumeById,
  getResumeById,
  updateResume,
} from "../Controllers/ResumeControllers.js";

const resumeRouter = express.Router();
resumeRouter.post("/create", protect, createResume);
resumeRouter.put("/update", protect, upload.single("image"), updateResume);
resumeRouter.delete("/delete/:resumeId", protect, deleteResume);
resumeRouter.get("/get/:resumeId", protect, getResumeById);
resumeRouter.get("/public/:resumeId", getPublicResumeById);

export default resumeRouter;
