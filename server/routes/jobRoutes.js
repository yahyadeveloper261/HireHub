import express from "express";
import {
  createJob,
  getJobs,
  getMyJobs,
  updateJob,
  deleteJob,
  getJobById,
} from "../controllers/jobController.js";

import { jobSchema, updateJobSchema } from "../validations/jobSchema.js";

import { validate } from "../middleware/validate.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

export const jobRoutes = express.Router();

// Create Job (Employer only)
jobRoutes.post(
  "/",
  authMiddleware,
  authorizeRoles("employer"),
  validate(jobSchema),
  createJob,
);
// Get All Jobs (Public)
jobRoutes.get("/", getJobs);
// Get logged-in employer's jobs
jobRoutes.get("/my", authMiddleware, authorizeRoles("employer"), getMyJobs);
//get single job
jobRoutes.get("/:id", getJobById);
// Update Job (Employer only)
jobRoutes.put(
  "/:id",
  authMiddleware,
  authorizeRoles("employer"),
  validate(updateJobSchema),
  updateJob,
);

// Delete Job (Employer Only)
jobRoutes.delete("/:id", authMiddleware, authorizeRoles("employer"), deleteJob);
