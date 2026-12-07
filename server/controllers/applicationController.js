import cloudinary from "../config/cloudinary.js";
import { Application } from "../models/Application.js";
import { Job } from "../models/Job.js";
import { User } from "../models/User.js";
import { transporter } from "../config/emailConfig.js";
import { unlink } from "node:fs/promises";

export const applyJob = async (req, res) => {
  const filePath = req.file?.path;

  try {
    const jobId = req.params.jobId;
    const candidateId = req.user.userId;

    if (!req.file) {
      return res.status(400).json({
        message: "Resume is required",
      });
    }

    const coverLetter = req.body.coverLetter;

    if (!coverLetter) {
      return res.status(400).json({
        message: "CoverLetter is required",
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.status !== "open") {
      return res.status(400).json({
        message: "Job is closed",
      });
    }

    const existing = await Application.findOne({
      jobId,
      candidateId,
    });

    if (existing) {
      return res.status(409).json({
        message: "Already applied",
      });
    }

    const uploadedFile = await cloudinary.uploader.upload(filePath, {
      folder: "hirehub/resumes",
      resource_type: "raw",
      format: "pdf",
    });

    const application = await Application.create({
      jobId,
      candidateId,
      resumeUrl: uploadedFile.secure_url,
      coverLetter,
    });

    return res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Already applied",
      });
    }

    return res.status(500).json({
      message: "Failed to apply",
      error: error.message,
    });
  } finally {
    if (filePath) {
      await unlink(filePath).catch(() => {});
    }
  }
};

// Candidate applications
export const getMyApplications = async (req, res) => {
  try {
    const { page, limit, status } = req.query;
    const currentPage = Number(page || 1);
    const pageLimit = Number(limit || 10);

    if (
      !Number.isInteger(currentPage) ||
      !Number.isInteger(pageLimit) ||
      currentPage < 1 ||
      pageLimit < 1 ||
      pageLimit > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page or limit",
      });
    }

    const skip = (currentPage - 1) * pageLimit;
    const filter = { candidateId: req.user.userId };
    if (status) {
      filter.status = status;
    }
    const totalApplications = await Application.countDocuments(filter);
    const totalPages = Math.ceil(totalApplications / pageLimit);
    const applications = await Application.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageLimit)
      .populate("jobId", "title company location salary");

    return res.status(200).json({
      success: true,
      message: "Applications fetched successfully",
      applications,
      currentPageApplications: applications.length,
      totalApplications,
      totalPages,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load applications",
    });
  }
};
///Employer applications

export const getApplications = async (req, res) => {
  try {
    // Step 1: Query parameters
    const { page, limit, status, search } = req.query;

    const currentPage = Number(page || 1);
    const pageLimit = Number(limit || 10);

    // Step 2: Pagination validation
    if (
      !Number.isInteger(currentPage) ||
      !Number.isInteger(pageLimit) ||
      currentPage < 1 ||
      pageLimit < 1 ||
      pageLimit > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page or limit",
      });
    }
    // Step 3: Status validation
    const allowedStatuses = ["applied", "shortlisted", "rejected", "hired"];

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status",
      });
    }
    // Step 4: Logged-in employer ki jobs
    const jobs = await Job.find({
      employerId: req.user.userId,
    }).select("_id");

    const jobIds = jobs.map((job) => job._id);

    // Step 5: Application filter
    const filter = {
      jobId: { $in: jobIds },
    };

    if (status) {
      filter.status = status;
    }

    // Step 6: Search by candidate name, email or job title
    if (search?.trim()) {
      const keyword = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(keyword, "i");

      const candidates = await User.find({
        role: "candidate",
        $or: [{ name: regex }, { email: regex }],
      }).select("_id");

      const matchingJobs = await Job.find({
        _id: { $in: jobIds },
        title: regex,
      }).select("_id");

      const candidateIds = candidates.map((candidate) => candidate._id);

      const matchingJobIds = matchingJobs.map((job) => job._id);

      filter.$or = [
        { candidateId: { $in: candidateIds } },
        { jobId: { $in: matchingJobIds } },
      ];
    }

    // Step 7: Total applications and pages
    const totalApplications = await Application.countDocuments(filter);
    const totalPages = Math.ceil(totalApplications / pageLimit);

    const skip = (currentPage - 1) * pageLimit;

    // Step 8: Fetch applications
    const applications = await Application.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageLimit)
      .populate("candidateId", "name email")
      .populate("jobId", "title company location salary");

    return res.status(200).json({
      success: true,
      message: "Applications fetched successfully",
      currentPage,
      currentPageApplications: applications.length,
      totalApplications,
      totalPages,
      applications,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
};

export const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    // Step 1: Validate status
    const allowedStatuses = ["shortlisted", "rejected", "hired"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status",
      });
    }

    // Step 2: Find application
    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Step 3: Check job belongs to logged-in employer
    const job = await Job.findOne({
      _id: application.jobId,
      employerId: req.user.userId,
    });

    if (!job) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this application",
      });
    }

    // Step 4: Update status
    application.status = status;

    await application.save();
    
    await application.save();

try {
  const candidate = await User.findById(application.candidateId);

  if (candidate?.email) {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: candidate.email,
      subject: "HireHub - Application Status Updated",
      text: `Your application status has been updated to: ${status}`,
      html: `
        <h2>Application Status Updated</h2>
        <p>Your application for <strong>${job.title}</strong> has been updated.</p>
        <p>New Status: <strong>${status}</strong></p>
        <p>Thank you for using HireHub!</p>
      `,
    });
  }
} catch (emailError) {
  console.error("Email sending failed:", emailError.message);
}

    return res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update application status",
      error: error.message,
    });
  }
};
