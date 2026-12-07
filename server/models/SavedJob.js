
import mongoose from "mongoose";

const savedJobSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Same candidate ek job ko dobara bookmark nahi kar sakta
savedJobSchema.index(
  { candidateId: 1, jobId: 1 },
  { unique: true }
);

export const SavedJob = mongoose.model("SavedJob", savedJobSchema);
