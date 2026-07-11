import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import authRoutes from "./routes/auth";
import filmRoutes from "./routes/films";
import workoutRoutes from "./routes/workouts";
import shopRoutes from "./routes/shop";
import avatarRoutes from "./routes/avatar";

const app = express();
const PORT = process.env.PORT || 4000;

const uploadsDir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadsDir));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRoutes);
app.use("/films", filmRoutes);
app.use("/workouts", workoutRoutes);
app.use("/shop", shopRoutes);
app.use("/avatar", avatarRoutes);

app.listen(PORT, () => {
  console.log(`hooperapp server listening on http://localhost:${PORT}`);
});
