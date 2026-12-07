import z from "zod";

export const applyJobSchema = z.object({
  coverLetter: z
    .string()
    .trim()
    .min(20, "Cover letter must be at least 20 characters")
    .max(1000, "Cover letter cannot exceed 1000 characters"),
});