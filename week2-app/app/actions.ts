"use server";

import { z } from "zod";

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter your name"),
  email: z.string().trim().email("Enter a valid email"),
  role: z.string().min(1, "Select your role"),
  goal: z.string().min(1, "Select your goal"),
});

export type FormState = {
  success: boolean;
  message: string;
  errors: Record<string, string>;
};

export async function submitOnboarding(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = schema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    role: formData.get("role"),
    goal: formData.get("goal"),
  });

  if (!result.success) {
    const errors: Record<string, string> = {};

    result.error.issues.forEach((issue) => {
      errors[String(issue.path[0])] = issue.message;
    });

    return {
      success: false,
      message: "Please correct the errors.",
      errors,
    };
  }

  return {
    success: true,
    message: "Onboarding completed successfully!",
    errors: {},
  };
}