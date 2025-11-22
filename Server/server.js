import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/Db.js";
import userRouter from "./Routes/userRoutes.js";
import resumeRouter from "./Routes/ResumeRoutes.js";
import aiRouter from "./Routes/AiRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.use(cors());
  app.use(express.json({ limit: "10mb" }));

  app.get("/", (req, res) => {
    res.send("Server is running...");
  });

  app.use("/api/users", userRouter);
  app.use("/api/resumes", resumeRouter);
  app.use("/api/ai", aiRouter);

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
