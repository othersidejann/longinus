"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  ArrowRight,
  Cpu,
  Check,
  Upload,
  FileSpreadsheet,
} from "lucide-react";
import OrbAvatar from "@/components/ui/OrbAvatar";

type Step = 1 | 2 | 3 | 4;

function StepIndicator({ current }: { current: Step }) {
  return (
    <div className="flex justify-center gap-2 mb-8">
      {([1, 2, 3, 4] as const).map((step) => (
        <div
          key={step}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            step === current ? "w-8 bg-primary" : "w-2 bg-border"
          }`}
        />
      ))}
    </div>
  );
}

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center text-center px-8">
      <div className="w-64 h-64 mb-8 relative bg-parchment-dark rounded-3xl shadow-[0_12px_24px_rgba(0,0,0,0.1)] flex items-center justify-center">
        <Sparkles className="w-24 h-24 text-primary-light" />
        <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white shadow-lg">
          <Sparkles className="w-10 h-10" />
        </div>
      </div>

      <h1 className="font-heading text-4xl font-bold text-ink mb-4 leading-tight">
        Your Second Brain,
        <br />
        Analog Style.
      </h1>

      <p className="font-body text-ink-light text-lg leading-relaxed mb-12 max-w-sm">
        Longinus unifies your digital chaos into a warm, personal notebook.
        Powered by AI, designed for focus.
      </p>

      <button
        onClick={onNext}
        className="bg-primary text-white px-10 py-4 rounded-full font-semibold text-lg shadow-[0_8px_20px_rgba(46,90,124,0.3)] hover:bg-primary-dark transition-transform active:scale-95 flex items-center gap-3"
      >
        Get Started <ArrowRight className="w-5 h-5" />
      </button>

      <p className="mt-6 text-xs text-ink-faint">
        Private by default. Local-first options available.
      </p>
    </div>
  );
}

function AiSetupStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center text-center px-8">
      <OrbAvatar size="xl" className="mb-6" />

      <h2 className="font-heading text-3xl font-bold text-ink mb-4">
        Your Synthesis Engine
      </h2>

      <p className="font-body text-ink-light mb-6 max-w-sm">
        Longinus uses AI to summarize your feeds, surface insights, and help you
        think. No configuration needed -- it&apos;s ready to go.
      </p>

      <div className="w-full max-w-sm space-y-3 mb-6">
        <div className="bg-white p-4 rounded-xl border-2 border-primary shadow-sm flex items-center gap-4">
          <Cpu className="w-6 h-6 text-accent" />
          <div className="text-left flex-1">
            <p className="font-bold text-ink">Gemini Flash</p>
            <p className="text-xs text-ink-light">
              gemini-2.0-flash via Google AI
            </p>
          </div>
          <Check className="w-6 h-6 text-primary" />
        </div>
      </div>

      <p className="text-xs text-ink-light mb-8 max-w-sm">
        The API key is configured server-side via environment variable. You can
        change the model later in Settings.
      </p>

      <button
        onClick={onNext}
        className="bg-primary text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-primary-dark w-full max-w-sm"
      >
        Continue
      </button>
    </div>
  );
}

function DataSourcesStep({
  onNext,
  onSkip,
}: {
  onNext: () => void;
  onSkip: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-center px-8">
      <OrbAvatar size="xl" className="mb-6" />

      <h2 className="font-heading text-3xl font-bold text-ink mb-4">
        Ingest Your World
      </h2>

      <p className="font-body text-ink-light mb-8 max-w-sm">
        Upload CSV files to import your data from GitHub, Slack, RSS, and more.
      </p>

      <div className="bg-white rounded-2xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-border w-full max-w-sm mb-8">
        <div className="flex flex-col items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-parchment-dark flex items-center justify-center">
            <Upload className="w-8 h-8 text-ink-light" />
          </div>
          <div className="text-center">
            <p className="font-bold text-ink mb-1">CSV Import</p>
            <p className="text-xs text-ink-light">
              Drag and drop or browse for CSV files
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 text-xs text-ink-faint">
          <span className="flex items-center gap-1">
            <FileSpreadsheet className="w-3.5 h-3.5" /> GitHub
          </span>
          <span className="flex items-center gap-1">
            <FileSpreadsheet className="w-3.5 h-3.5" /> Slack
          </span>
          <span className="flex items-center gap-1">
            <FileSpreadsheet className="w-3.5 h-3.5" /> RSS
          </span>
        </div>
      </div>

      <button
        onClick={onSkip}
        className="text-ink-light text-sm font-semibold hover:text-ink mb-4"
      >
        Configure later in Settings
      </button>

      <button
        onClick={onNext}
        className="bg-primary text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-primary-dark w-full max-w-sm"
      >
        Finish Setup
      </button>
    </div>
  );
}

function CompleteStep({
  onFinish,
  loading,
}: {
  onFinish: () => void;
  loading: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center px-8">
      <div className="w-24 h-24 rounded-full orb-crystal-sapphire mb-8 flex items-center justify-center shadow-[0_8px_20px_rgba(46,90,124,0.4)]">
        <Check className="w-12 h-12 text-white" />
      </div>

      <h1 className="font-heading text-4xl font-bold text-ink mb-4">
        You&apos;re All Set.
      </h1>

      <p className="font-body text-ink-light text-lg mb-8 max-w-sm">
        Your notebook is ready. Start capturing ideas, or let the AI find
        patterns in your data.
      </p>

      <button
        onClick={onFinish}
        disabled={loading}
        className="bg-primary text-white px-12 py-4 rounded-full font-semibold text-lg shadow-[0_8px_20px_rgba(46,90,124,0.3)] hover:bg-primary-dark transition-transform active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Setting up..." : "Open My Notebook"}
      </button>
    </div>
  );
}

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>(1);
  const [completing, setCompleting] = useState(false);
  const router = useRouter();

  function nextStep() {
    setStep((s) => Math.min(s + 1, 4) as Step);
  }

  async function completeOnboarding() {
    setCompleting(true);
    try {
      const res = await fetch("/api/onboarding/complete", { method: "POST" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to complete onboarding");
      }
      router.push("/feed");
    } catch (err) {
      console.error("Onboarding complete error:", err);
      setCompleting(false);
    }
  }

  return (
    <div className="min-h-screen bg-parchment font-body flex flex-col justify-center">
      <div className="flex-1 flex flex-col justify-center">
        <StepIndicator current={step} />

        {step === 1 && <WelcomeStep onNext={nextStep} />}
        {step === 2 && <AiSetupStep onNext={nextStep} />}
        {step === 3 && (
          <DataSourcesStep onNext={nextStep} onSkip={nextStep} />
        )}
        {step === 4 && (
          <CompleteStep onFinish={completeOnboarding} loading={completing} />
        )}
      </div>

      <div className="p-8 text-center">
        <p className="text-xs text-ink-faint">Longinus v1.0.0</p>
      </div>
    </div>
  );
}
