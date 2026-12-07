
import express from "express";

import {
  getAdminStats,
  getAllUsers,
  updateUserStatus,
  deleteUser,
  getAllJobs,
  deleteJob,
  updateJobStatus,
 getAllApplications,
 updateApplicationStatus
} from "../controllers/adminController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

 export const router = express.Router();

// All routes require Admin authentication
router.use(authMiddleware, authorizeRoles("admin"));

// 1. Dashboard Statistics
router.get("/stats", getAdminStats);

// 2. Get All Users
router.get("/users", getAllUsers);

// 5. Get All Jobs
router.get("/jobs", getAllJobs);

// 8. Get All Applications
router.get("/applications", getAllApplications);

// 3. Block / Unblock User
router.patch("/users/:id/status", updateUserStatus);

// 7. Update Job Status
router.patch("/jobs/:id/status", updateJobStatus);

router.patch(
  "/applications/:id/status",
  updateApplicationStatus
);

// 6. Delete Job
router.delete("/jobs/:id", deleteJob);

// 4. Delete User
router.delete("/users/:id", deleteUser);




