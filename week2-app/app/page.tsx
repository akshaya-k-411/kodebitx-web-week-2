
import OnboardingForm from "./OnboardingForm";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-violet-100 via-indigo-100 to-blue-100 px-4 py-12">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple-300/40 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-300/40 blur-3xl" />

      {/* Main onboarding form */}
      <div className="relative z-10 w-full max-w-2xl">
        <OnboardingForm />
      </div>

    </main>
  );
}
