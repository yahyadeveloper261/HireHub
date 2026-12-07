import express from "express";
import { register, login,logout } from "../controllers/authController.js";
import { validate } from "../middleware/validate.js";
import { registerSchema, loginSchema } from "../validations/authSchema.js";
import { refreshAccessToken } from "../controllers/authController.js";
export const authRoutes = express.Router();
authRoutes.post("/register", validate(registerSchema), register);
authRoutes.post("/login", validate(loginSchema), login);
authRoutes.post("/logout",logout)
authRoutes.post("/refresh",refreshAccessToken)
