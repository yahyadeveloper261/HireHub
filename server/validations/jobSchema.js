import z from "zod";
export const jobSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "title must be at letest 3 characters")
    .max(50, "title must be under 50 characters"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(2000, "Description must be under 2000 characters"),
  location: z
    .string()
    .trim()
    .min(2, "Location must be at least 2 characters")
    .max(100, "Location must be under 100 characters"),
  salaryMin: z
    .number({
      message: "Minimum salary must be a number",
    })
    .min(0, "Salary cannot be negative"),
  salaryMax: z
    .number({
      message: "Maximum salary must be a number",
    })
    .min(0, "Salary cannot be negative"),
  type: z.enum(["full-time", "part-time", "remote", "internship"], {
    message: "Please select a valid job type",
  }),
  skills: z
    .array(z.string().trim().min(1, "Skill cannot be empty"))
    .min(1, "At least one skill is required")
    .max(20, "Maximum 20 skills allowed"),
});

// Update Job Validation
export const updateJobSchema = jobSchema.partial().extend({
  status: z.enum(["open", "closed"], {
    message: "Status must be open or closed",
  }).optional(),
});