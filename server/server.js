import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { errorMiddleware } from "./middleware/errorMiddleware.js";
import { authRoutes } from "./routes/authRoutes.js";
import { jobRoutes } from "./routes/jobRoutes.js";
import { applicationRoutes } from "./routes/applicationRoutes.js";
import { router } from "./routes/adminRoutes.js";
import { savedJobRouter } from "./routes/savedJobRoutes.js";
import { dbConnection } from "./config/db.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTED_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("HireHub is running");
});

// Auth Routes
app.use("/api", authRoutes);

// Job Routes
app.use("/api/jobs", applicationRoutes);
app.use("/api/jobs", jobRoutes);

// Admin Routes
app.use("/api/admin", router);

// Saved Jobs Routes
app.use("/api/saved-jobs", savedJobRouter);

app.use(errorMiddleware);


const port = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await dbConnection();

    app.listen(port, "0.0.0.0", () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.log("Server failed:", error.message);
    process.exit(1);
  }
};

startServer();

