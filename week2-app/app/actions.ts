
"use server";

import { onboardingSchema } from "./schema";

export type FormState = {
  success: boolean;
  message: string;
  errors: Record<string, string>;
};

export async function submitOnboarding(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = onboardingSchema.safeParse({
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
