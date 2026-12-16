
"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitOnboarding } from "./actions";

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
    const savedStep = Number(params.get("step"));

    if (savedStep === 2) setStep(2);

    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;

    const url = new URL(window.location.href);
    url.searchParams.set("step", String(step));
    window.history.replaceState({}, "", url);
  }, [step]);

  function goNext() {
    const newErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      newErrors.fullName = "Please enter at least 2 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setStep(2);
    }
  }

  const labelStyle =
    "mb-2 block text-sm font-bold text-slate-800";

  const inputStyle =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100";

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-100 via-indigo-50 to-blue-100 px-4 py-10">

      <section className="w-full max-w-xl rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-violet-200/60 sm:p-10">

        <div className="mb-8 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-3xl text-white shadow-lg">
            ✨
          </div>

          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
            Welcome aboard
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Let's get started!
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
            Tell us a little about yourself and let's create your experience.
          </p>

        </div>

        <div className="mb-3 flex items-center justify-between text-sm font-bold">
          <span className="text-violet-700">Your Progress</span>
          <span className="text-slate-500">Step {step} of 2</span>
        </div>

        <div
          className="mb-8 flex h-2.5 gap-2 overflow-hidden rounded-full bg-slate-100"
          aria-label="Form progress"
        >
          <div
            className={`rounded-full transition-all duration-500 ${
              step >= 1 ? "w-1/2 bg-violet-600" : "w-0"
            }`}
          />
          <div
            className={`rounded-full transition-all duration-500 ${
              step === 2 ? "w-1/2 bg-violet-600" : "w-0"
            }`}
          />
        </div>

        <form action={formAction}>

          {step === 1 && (
            <div className="space-y-6">

              <div>
                <h2 className="mb-1 text-xl font-bold text-slate-900">
                  Personal Information
                </h2>
                <p className="mb-5 text-sm text-slate-500">
                  First, let us know who you are.
                </p>
              </div>

              <div>
                <label htmlFor="fullName" className={labelStyle}>
                  Full Name
                </label>

                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setErrors((prev) => ({ ...prev, fullName: "" }));
                  }}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "name-error" : undefined}
                  className={inputStyle}
                  placeholder="Enter your full name"
                  required
                />

                {errors.fullName && (
                  <p id="name-error" className="mt-2 text-sm font-medium text-red-600" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className={labelStyle}>
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputStyle}
                  placeholder="example@email.com"
                  required
                />

                {errors.email && (
                  <p id="email-error" className="mt-2 text-sm font-medium text-red-600" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={goNext}
                className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-violet-200"
              >
                Continue →
              </button>

            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">

              <div>
                <h2 className="mb-1 text-xl font-bold text-slate-900">
                  About You
                </h2>
                <p className="mb-5 text-sm text-slate-500">
                  Help us understand your interests and goals.
                </p>
              </div>

              <input type="hidden" name="fullName" value={fullName} />
              <input type="hidden" name="email" value={email} />

              <div>
                <label htmlFor="role" className={labelStyle}>
                  What is your role?
                </label>

                <select
                  id="role"
                  name="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className={inputStyle}
                  required
                >
                  <option value="">Select your role</option>
                  <option value="Student">Student</option>
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="goal" className={labelStyle}>
                  What is your main goal?
                </label>

                <select
                  id="goal"
                  name="goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className={inputStyle}
                  required
                >
                  <option value="">Select your goal</option>
                  <option value="Learning">Learn new skills</option>
                  <option value="Projects">Build projects</option>
                  <option value="Career">Career growth</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/2 rounded-xl border-2 border-slate-200 px-4 py-3.5 font-bold text-slate-700 transition hover:border-violet-400 hover:bg-violet-50"
                >
                  ← Back
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-1/2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3.5 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending ? "Submitting..." : "Submit ✓"}
                </button>

              </div>

            </div>
          )}

        </form>

        {state.message && (
          <p
            className={`mt-6 rounded-xl p-4 text-center text-sm font-semibold ${
              state.success
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
            role="status"
            aria-live="polite"
          >
            {state.message}
          </p>
        )}

        {state.success && (
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-5 text-center">
            <p className="text-lg font-extrabold text-green-800">
              Welcome, {fullName}!
            </p>
            <p className="mt-1 text-sm text-green-700">
              Your onboarding is complete.
            </p>
          </div>
        )}

        <p className="mt-8 text-center text-xs font-medium text-slate-400">
          Made with care • Your journey starts here
        </p>

      </section>
    </main>
  );
}
