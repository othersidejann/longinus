"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Feather } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Registration failed");
        return;
      }

      router.push("/onboarding");
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-parchment flex flex-col justify-center px-8">
      <div className="flex flex-col items-center mb-10">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg">
          <Feather className="w-8 h-8 text-white" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-ink">
          Create Account
        </h1>
        <p className="text-ink-light mt-2">Start your second brain</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-sm mx-auto w-full">
        {error && (
          <div className="bg-accent/10 text-accent px-4 py-3 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-ink mb-1">
            Display Name
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="What should we call you?"
            className="w-full px-4 py-3 rounded-xl border border-border bg-white text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-border bg-white text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className="w-full px-4 py-3 rounded-xl border border-border bg-white text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary"
            required
            minLength={6}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-3.5 rounded-xl font-semibold shadow-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create Account"}
          {!loading && <ArrowRight className="w-5 h-5" />}
        </button>
      </form>

      <p className="text-center mt-8 text-sm text-ink-light">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-primary font-semibold hover:underline"
        >
          Sign in
        </Link>
      </p>

      <p className="text-center mt-4 text-xs text-ink-faint">
        Private by default. Your data stays on your device.
      </p>
    </div>
  );
}
