
import { Job } from "../models/Job.js";
import { Application } from "../models/Application.js";
import { User } from "../models/User.js";

// Reusable pagination helper
const getPagination = (query) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 10));

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
};

// Safe search helper
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};


export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "applied",
      "shortlisted",
      "rejected",
      "hired",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    application.status = status;

    await application.save();

    res.status(200).json({
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// 1. Admin Dashboard Statistics
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: { $in: ["candidate", "employer"] },
    });

    const totalCandidates = await User.countDocuments({
      role: "candidate",
    });

    const totalEmployers = await User.countDocuments({
      role: "employer",
    });

    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();

    res.status(200).json({
      totalUsers,
      totalCandidates,
      totalEmployers,
      totalJobs,
      totalApplications,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get All Users (Search + Filter + Pagination)
export const getAllUsers = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { search = "", role = "", status = "" } = req.query;

    const filter = {
      role: { $in: ["candidate", "employer"] },
    };

    // Role filter
    if (role) {
      if (!["candidate", "employer"].includes(role)) {
        return res.status(400).json({ message: "Invalid role filter" });
      }

      filter.role = role;
    }

    // Active / Blocked filter
    if (status) {
      if (!["active", "blocked"].includes(status)) {
        return res.status(400).json({ message: "Invalid status filter" });
      }

      filter.isBlocked = status === "blocked";
    }

    // Search by name or email
    if (search.trim()) {
      const safeSearch = escapeRegex(search.trim());

      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const totalUsers = await User.countDocuments(filter);

    const users = await User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      totalUsers,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      limit,
      users,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Block / Unblock User
export const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isBlocked } = req.body;

    if (typeof isBlocked !== "boolean") {
      return res.status(400).json({
        message: "isBlocked must be true or false",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        message: "Admin account cannot be blocked",
      });
    }

    user.isBlocked = isBlocked;
    await user.save();

    res.status(200).json({
      message: isBlocked
        ? "User blocked successfully"
        : "User unblocked successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Delete User
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        message: "Admin account cannot be deleted",
      });
    }

    // Employer: delete jobs and their applications
    if (user.role === "employer") {
      const jobs = await Job.find({ employerId: id }).select("_id");
      const jobIds = jobs.map((job) => job._id);

      await Application.deleteMany({
        jobId: { $in: jobIds },
      });

      await Job.deleteMany({ employerId: id });
    }

    // Candidate: delete their applications
    if (user.role === "candidate") {
      await Application.deleteMany({
        candidateId: id,
      });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "User and related records deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Get All Jobs (Search + Filter + Pagination)
export const getAllJobs = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { search = "", status = "" } = req.query;

    const filter = {};

    // Job status filter
    if (status) {
      if (!["open", "closed"].includes(status)) {
        return res.status(400).json({ message: "Invalid job status" });
      }

      filter.status = status;
    }

    // Search by title or location
    if (search.trim()) {
      const safeSearch = escapeRegex(search.trim());

      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { location: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const totalJobs = await Job.countDocuments(filter);

    const jobs = await Job.find(filter)
      .populate("employerId", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      totalJobs,
      currentPage: page,
      totalPages: Math.ceil(totalJobs / limit),
      limit,
      jobs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 6. Delete Job
export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    await Application.deleteMany({ jobId: id });
    await Job.findByIdAndDelete(id);

    res.status(200).json({
      message: "Job and related applications deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 7. Update Job Status
export const updateJobStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["open", "closed"].includes(status)) {
      return res.status(400).json({
        message: "Status must be open or closed",
      });
    }

    const job = await Job.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json({
      message: "Job status updated successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 8. Get All Applications (Search + Filter + Pagination)
export const getAllApplications = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const { search = "", status = "" } = req.query;

    const filter = {};

    // Application status filter
    if (status) {
      filter.status = status;
    }

    // Search by candidate name/email or job title
    if (search.trim()) {
      const safeSearch = escapeRegex(search.trim());

      const [matchingUsers, matchingJobs] = await Promise.all([
        User.find({
          role: "candidate",
          $or: [
            { name: { $regex: safeSearch, $options: "i" } },
            { email: { $regex: safeSearch, $options: "i" } },
          ],
        }).select("_id"),

        Job.find({
          title: { $regex: safeSearch, $options: "i" },
        }).select("_id"),
      ]);

      const candidateIds = matchingUsers.map((user) => user._id);
      const jobIds = matchingJobs.map((job) => job._id);

      filter.$or = [
        { candidateId: { $in: candidateIds } },
        { jobId: { $in: jobIds } },
      ];
    }

    const totalApplications = await Application.countDocuments(filter);

    const applications = await Application.find(filter)
      .populate("candidateId", "name email")
      .populate("jobId", "title location")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      totalApplications,
      currentPage: page,
      totalPages: Math.ceil(totalApplications / limit),
      limit,
      applications,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
