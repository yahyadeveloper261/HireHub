import { Job } from "../models/Job.js";
import mongoose from "mongoose";
// Create a new job (Employer only)
export const createJob = async (req, res) => {
  try {
    const { title, description, location, salaryMin, salaryMax, type, skills } =
      req.body;
    const data = {
      title,
      description,
      location,
      salaryMin,
      salaryMax,
      type,
      skills,
      employerId: req.user.userId,
    };

    const job = await Job.create(data);
    return res.status(201).json({ message: "Job created successfully", job });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "failed to create job", error: error.message });
  }
};

// Get all job

export const getJobs = async (req, res) => {
  try {
    const { keyword, location, type, salaryMin, salaryMax, page, limit } =
      req.query;
    const currentPage = Number(page || 1);
    const pageLimit = Number(limit || 8);
    const skip = (currentPage - 1) * pageLimit;
    let filter = { status: "open" };
    if (keyword) {
      filter.$text = { $search: keyword };
    }
    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }
    if (type) {
      filter.type = type;
    }

    if (salaryMin) {
      filter.salaryMin = { $gte: Number(salaryMin) };
    }
    if (salaryMax) {
      filter.salaryMax = { $lte: Number(salaryMax) };
    }

    const totalJobs = await Job.countDocuments(filter);
    const totalPages = Math.ceil(totalJobs / pageLimit);

    const jobs = await Job.find(filter)
  .sort({ createdAt: -1 })
  .skip(skip)
  .limit(pageLimit);
    if (jobs.length === 0) {
      return res.status(200).json({
        message: "No jobs found",
        currentPage,
        totalJobs,
        totalPages,
        jobs: [],
      });
    }
    return res
      .status(200)
      .json({ message: "Jobs list", jobs, currentPage, totalJobs, totalPages });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "failed to load jobs", error: error.message });
  }
};

// update a job

export const updateJob = async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      salaryMin,
      salaryMax,
      type,
      skills,
      status,
    } = req.body;
    const data = {
      title,
      description,
      location,
      salaryMin,
      salaryMax,
      type,
      skills,
      status,
    };
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, employerId: req.user.userId },
      data,
      { new: true, runValidators: true },
    );
    return res.status(200).json({ message: "Job updated successfully", job });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "failed tu update job", error: error.message });
  }
};

///delete a job
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete({
      _id: req.params.id,
      employerId: req.user.userId,
    });
    if (!job) {
      return res.status(404).json({ message: "job not found" });
    }
    return res.status(200).json({ message: "Job deleted successfully", job });
  } catch (error) {
    return res
      .status(200)
      .json({ message: "failed to delete job", error: error.message });
  }
};


// Get a single job by ID
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job details fetched successfully",
      job,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch job details",
      error: error.message,
    });
  }
};


// Get logged-in employer's jobs with pagination
export const getMyJobs = async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 6, 1), 50);
    const skip = (page - 1) * limit;

    const employerId = new mongoose.Types.ObjectId(req.user.userId);

    const [jobs, totalJobs, openJobs, closedJobs] = await Promise.all([
      Job.aggregate([
        { $match: { employerId } },
        { $sort: { createdAt: -1 } },
        { $skip: skip },
        { $limit: limit },
        {
          $lookup: {
            from: "applications",
            localField: "_id",
            foreignField: "jobId",
            as: "applications",
          },
        },
        {
          $addFields: {
            applicationsCount: { $size: "$applications" },
          },
        },
        { $project: { applications: 0 } },
      ]),

      Job.countDocuments({ employerId }),
      Job.countDocuments({ employerId, status: "open" }),
      Job.countDocuments({ employerId, status: "closed" }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Your jobs fetched successfully",
      totalJobs,
      openJobs,
      closedJobs,
      totalPages: Math.ceil(totalJobs / limit),
      page,
      limit,
      jobs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch your jobs",
      error: error.message,
    });
  }
};
