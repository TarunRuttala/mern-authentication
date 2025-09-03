import express from "express";
import dotenv from "dotenv";
import authRouter from "./routes/authRoutes.js";
import { connectDB } from "./config/mongoDb.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

// API ENDPOINTS

app.get("/", (req, res) => {
  res.send("api working fine");
});

app.use(express.json());
app.use("/api/auth", authRouter);

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
  connectDB();
});
