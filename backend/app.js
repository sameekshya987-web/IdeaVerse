import "./config/loadEnv.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import authRoutes from "./auth/routes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";
import verifyOrigin from "./middleware/verifyOrigin.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("IdeaVerse Backend is running!");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "IdeaVerse API is working"
  });
});

app.use("/api", verifyOrigin);
app.use("/api/auth", authRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
