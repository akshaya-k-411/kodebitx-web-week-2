
"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitOnboarding } from "./actions";
import { onboardingSchema } from "./schema";
import "./onboarding.css";

const initialState = {
  success: false,
  message: "",
  errors: {} as Record<string, string>,
};

export default function OnboardingForm() {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [goal, setGoal] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const loaded = useRef(false);

  const [state, formAction, isPending] = useActionState(
    submitOnboarding,
    initialState
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (Number(params.get("step")) === 2) setStep(2);
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    const url = new URL(window.location.href);
    url.searchParams.set("step", String(step));
    window.history.replaceState({}, "", url);
  }, [step]);

  function goNext() {
    const result = onboardingSchema
      .pick({ fullName: true, email: true })
      .safeParse({ fullName, email });

    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        newErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStep(2);
  }

  return (
    <main className="onboarding-page">
      <section className="onboarding-card">
        <header className="onboarding-header">
          <div className="onboarding-icon">✨</div>
          <p className="eyebrow">WELCOME ABOARD</p>
          <h1>Let's get started!</h1>
          <p className="subtitle">
            Tell us a little about yourself and let's create your experience.
          </p>
        </header>

        <div className="progress-info">
          <span>Your Progress</span>
          <span>Step {step} of 2</span>
        </div>

        <div className="progress-track">
          <div className={`progress-fill ${step === 2 ? "complete" : ""}`} />
        </div>

        <form action={formAction}>
          {step === 1 && (
            <div className="form-step">
              <div className="step-heading">
                <h2>Personal Information</h2>
                <p>First, let us know who you are.</p>
              </div>

              <div className="form-field">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setErrors((prev) => ({ ...prev, fullName: "" }));
                  }}
                  placeholder="Enter your full name"
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "name-error" : undefined}
                  required
                />
                {errors.fullName && (
                  <p id="name-error" className="field-error" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  placeholder="example@email.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  required
                />
                {errors.email && (
                  <p id="email-error" className="field-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <button type="button" className="primary-button" onClick={goNext}>
                Continue →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <div className="step-heading">
                <h2>About You</h2>
                <p>Help us understand your interests and goals.</p>
              </div>

              <input type="hidden" name="fullName" value={fullName} />
              <input type="hidden" name="email" value={email} />

              <div className="form-field">
                <label htmlFor="role">What is your role?</label>
                <select
                  id="role"
                  name="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  aria-invalid={!!state.errors.role}
                  aria-describedby={state.errors.role ? "role-error" : undefined}
                  required
                >
                  <option value="">Select your role</option>
                  <option value="Student">Student</option>
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Other">Other</option>
                </select>
                {state.errors.role && (
                  <p id="role-error" className="field-error" role="alert">
                    {state.errors.role}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="goal">What is your main goal?</label>
                <select
                  id="goal"
                  name="goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  aria-invalid={!!state.errors.goal}
                  aria-describedby={state.errors.goal ? "goal-error" : undefined}
                  required
                >
                  <option value="">Select your goal</option>
                  <option value="Learning">Learn new skills</option>
                  <option value="Projects">Build projects</option>
                  <option value="Career">Career growth</option>
                </select>
                {state.errors.goal && (
                  <p id="goal-error" className="field-error" role="alert">
                    {state.errors.goal}
                  </p>
                )}
              </div>

              <div className="button-row">
                <button
                  type="button"
                  className="back-button"
                  onClick={() => setStep(1)}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={isPending}
                >
                  {isPending ? "Submitting..." : "Submit ✓"}
                </button>
              </div>
            </div>
          )}
        </form>

        {state.message && (
          <p className={`status-message ${state.success ? "success" : "error"}`}
            role="status"
            aria-live="polite"
          >
            {state.message}
          </p>
        )}

        {state.success && (
          <div className="success-card">
            <h3>Welcome, {fullName}!</h3>
            <p>Your onboarding is complete.</p>
          </div>
        )}

        <footer className="onboarding-footer">
          Made with care • Your journey starts here
        </footer>
      </section>
    </main>
  );
}
