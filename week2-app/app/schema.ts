
import { z } from "zod";

export const onboardingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),

  role: z.string().min(1, "Please select your role."),

  goal: z.string().min(1, "Please select your goal."),
});
