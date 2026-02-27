"use client";

import { useState } from "react";
import { Lightbulb, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface InsightCardProps {
  title: string;
  summary: string;
}

export default function InsightCard({ title, summary }: InsightCardProps) {
  const router = useRouter();
  const [reminderCreated, setReminderCreated] = useState(false);

  async function handleCreateReminder() {
    if (reminderCreated) return;
    try {
      const res = await fetch("/api/sparks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "reminder",
          title: `Reminder: ${title}`,
          content: summary,
        }),
      });
      if (res.ok) {
        setReminderCreated(true);
      }
    } catch (err) {
      console.error("Failed to create reminder:", err);
    }
  }

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mb-3"
    >
      <div className="bg-[#1E3D54] rounded-2xl p-4 shadow-[0_6px_28px_rgba(30,61,84,0.3)] relative">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 bg-white/10 rounded-lg flex items-center justify-center">
            <Lightbulb className="w-3.5 h-3.5 text-border" />
          </div>
          <span className="text-[11px] font-semibold text-border uppercase tracking-wide">
            AI Insight
          </span>
        </div>

        <h4 className="font-heading text-sm font-semibold text-white mb-1">
          {title}
        </h4>

        <p className="font-body text-sm text-border leading-relaxed">
          {summary}
        </p>

        <div className="mt-3 pt-3 border-t border-white/10 flex gap-2">
          <button
            onClick={() => router.push("/synthesis")}
            className="flex-1 border border-border text-border py-1.5 rounded-lg text-xs font-medium hover:bg-white/10 transition-colors"
          >
            Go to Synthesis &gt;
          </button>
          <button
            onClick={handleCreateReminder}
            className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1 ${
              reminderCreated
                ? "bg-green text-white"
                : "bg-white text-primary-dark hover:bg-white/90"
            }`}
          >
            {reminderCreated ? (
              <>
                <Check className="w-3 h-3" />
                Reminder Created!
              </>
            ) : (
              "Create Reminder"
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
