
import "dotenv/config";
import mongoose from "mongoose";

import { dbConnection } from "../config/db.js";
import { Job } from "../models/Job.js";
import { User } from "../models/User.js";

const seedJobs = async () => {
  try {
    // Step 1: Connect to MongoDB
    await dbConnection();

    if (mongoose.connection.readyState !== 1) {
      throw new Error("MongoDB connection failed");
    }

    // Step 2: Find registered Employer
    const employer = await User.findOne({
      role: "employer",
      isBlocked: false,
    });

    if (!employer) {
      throw new Error("No active Employer found. Register an Employer first.");
    }

    // Step 3: Prevent accidental duplicate seeding
    const existingJobs = await Job.countDocuments({
      employerId: employer._id,
    });

    if (existingJobs > 0) {
      throw new Error(
        "This Employer already has jobs. Seed stopped to prevent duplicates."
      );
    }

    // Step 4: Job titles
    const titles = [
      "MERN Stack Developer",
      "React.js Developer",
      "Node.js Developer",
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "JavaScript Developer",
      "Software Engineer",
      "Web Developer",
      "UI Developer",
      "Python Developer",
      "PHP Developer",
      "WordPress Developer",
      "Mobile App Developer",
      "UI/UX Designer",
      "Graphic Designer",
      "DevOps Engineer",
      "QA Engineer",
      "Data Analyst",
      "Technical Support Engineer",
    ];

    const levels = ["Junior", "Mid-Level", "Senior"];

    const locations = [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Faisalabad",
      "Multan",
      "Remote",
    ];

    const types = [
      "full-time",
      "part-time",
      "remote",
      "internship",
    ];

    const skillsList = [
      ["React", "JavaScript", "Tailwind CSS"],
      ["Node.js", "Express.js", "MongoDB"],
      ["React", "Node.js", "MongoDB"],
      ["HTML", "CSS", "JavaScript"],
      ["JavaScript", "REST API", "Git"],
      ["Python", "Django", "PostgreSQL"],
      ["PHP", "Laravel", "MySQL"],
      ["Figma", "UI Design", "UX Research"],
      ["Docker", "AWS", "Linux"],
      ["Testing", "Postman", "JavaScript"],
    ];

    // Step 5: Generate 60 jobs
    const jobs = [];

    titles.forEach((title, index) => {
      levels.forEach((level, levelIndex) => {
        const jobNumber = jobs.length;

        const salaryMin = 30000 + jobNumber * 2000;

        jobs.push({
          title: `${level} ${title}`,

          description: `We are looking for a ${level} ${title}. The candidate should have good problem-solving skills, practical development experience, and the ability to work with our team. Apply now to join our company.`,

          location: locations[jobNumber % locations.length],

          salaryMin,

          salaryMax: salaryMin + 40000,

          type: types[jobNumber % types.length],

          skills: skillsList[jobNumber % skillsList.length],

          employerId: employer._id,

          status: "open",
        });
      });
    });

    // Step 6: Insert jobs into MongoDB
    const insertedJobs = await Job.insertMany(jobs);

    console.log(`${insertedJobs.length} jobs inserted successfully!`);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedJobs();
