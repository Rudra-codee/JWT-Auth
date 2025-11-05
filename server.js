import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// ✅ Allow JSON bodies
app.use(express.json());
app.use(cookieParser());

// ✅ CORS setup for production
app.use(
  cors({
    origin: process.env.FRONTEND_URL, // allow only your frontend domain
    credentials: true, // allow cookies
  })
);

// ✅ Routes
app.use("/api/auth", authRoutes);

// ✅ Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
