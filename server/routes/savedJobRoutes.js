import express from "express";

import {
  saveJob,
  removeSavedJob,
  getSavedJobs,
} from "../controllers/savedJobController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

export const savedJobRouter = express.Router();

savedJobRouter.get(
  "/",
  authMiddleware,
  authorizeRoles("candidate"),
  getSavedJobs,
);

savedJobRouter.post(
  "/:jobId",
  authMiddleware,
  authorizeRoles("candidate"),
  saveJob,
);

savedJobRouter.delete(
  "/:jobId",
  authMiddleware,
  authorizeRoles("candidate"),
  removeSavedJob,
);
