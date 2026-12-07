import express from "express";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { validate } from "../middleware/validate.js";
import { applyJobSchema } from "../validations/applicationSchema.js";
import { upload } from "../middleware/uploadMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  applyJob,
  getMyApplications,
  getApplications,
  updateApplicationStatus,
} from "../controllers/applicationController.js";
export const applicationRoutes = express.Router();
applicationRoutes.post(
  "/:jobId/apply",
  authMiddleware,
  authorizeRoles("candidate"),
  upload.single("resume"),
  validate(applyJobSchema),
  applyJob,
);

applicationRoutes.get(
  "/my/applications",
  authMiddleware,
  authorizeRoles("candidate"),
  getMyApplications,
);
applicationRoutes.get(
  "/applications",
  authMiddleware,
  authorizeRoles("employer"),
  getApplications,
);
applicationRoutes.patch(
  "/applications/:applicationId/status",
  authMiddleware,
  authorizeRoles("employer"),
  updateApplicationStatus,
);
