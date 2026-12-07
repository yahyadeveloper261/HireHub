import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    salaryMin: {
      type: Number,
      required: true,
    },

    salaryMax: {
      type: Number,
      required: true,
    },

    type: {
      type: String,
      enum: ["full-time", "part-time", "remote", "internship"],
      required: true,
    },

    skills: {
      type: [String],
      required: true,
    },

    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },
  },

  { timestamps: true },
);

jobSchema.index({
  title: "text",
  description: "text",
  skills: "text",
});

export const Job = mongoose.model("Job", jobSchema);
