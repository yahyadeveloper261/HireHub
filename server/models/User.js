import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
      trim: true,
    },
    email: {
      type: String,
      requierd: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      require: true,
    },
    role: {
      type: String,
      enum: ["candidate", "employer", "admin"],
      default: "candidate",
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    refreshTokenHash: { type: String, default: null, select: false },
  },
  { timestamps: true },
);
export const User = mongoose.model("User", userSchema);
