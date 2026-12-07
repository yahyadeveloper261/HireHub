import { SavedJob } from "../models/SavedJob.js";
import { Job } from "../models/Job.js";

// Save / Bookmark Job
export const saveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Check job exists
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // Save job
    const savedJob = await SavedJob.create({
      candidateId: req.user.userId,
      jobId,
    });

    return res.status(201).json({
      success: true,
      message: "Job saved successfully",
      savedJob,
    });
  } catch (error) {
    // Duplicate bookmark error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Job already saved",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Remove / Unbookmark Job
export const removeSavedJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const savedJob = await SavedJob.findOneAndDelete({
      candidateId: req.user.userId,
      jobId,
    });

    if (!savedJob) {
      return res.status(404).json({
        success: false,
        message: "Saved job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job removed from saved jobs",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Candidate Saved Jobs
export const getSavedJobs = async (req, res) => {
  try {
    // Pagination values
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(
      Math.max(Number(req.query.limit) || 6, 1),
      50
    );

    // Calculate how many records to skip
    const skip = (page - 1) * limit;

    // Get total saved jobs count
    const total = await SavedJob.countDocuments({
      candidateId: req.user.userId,
    });

    // Fetch saved jobs with pagination
    const savedJobs = await SavedJob.find({
      candidateId: req.user.userId,
    })
      .populate("jobId")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      success: true,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      savedJobs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
