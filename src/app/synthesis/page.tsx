"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import OrbAvatar from "@/components/ui/OrbAvatar";
import BottomNav from "@/components/ui/BottomNav";
import { useAuth } from "@/hooks/useAuth";

interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
}

function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function SynthesisPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (authLoading || !user) return;

    fetch("/api/synthesis")
      .then((r) => r.json())
      .then(setConversations)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [authLoading, user]);

  async function createConversation() {
    setCreating(true);
    try {
      const res = await fetch("/api/synthesis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "New Conversation" }),
      });
      if (!res.ok) throw new Error("Failed to create conversation");
      const data = await res.json();
      router.push(`/synthesis/${data.id}`);
    } catch (err) {
      console.error("Failed to create conversation:", err);
      setCreating(false);
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-parchment font-body flex items-center justify-center">
        <OrbAvatar size="lg" pulse />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-parchment font-body pb-32"
    >
      {/* Header */}
      <header className="px-6 pt-12 pb-6 bg-parchment">
        <div className="flex items-center gap-3">
          <OrbAvatar size="md" />
          <h1 className="font-heading text-3xl font-semibold text-ink">
            Synthesis
          </h1>
        </div>
      </header>

      {/* New Conversation Button */}
      <div className="px-6 mb-6">
        <button
          onClick={createConversation}
          disabled={creating}
          className="w-full bg-primary text-white py-3 rounded-xl font-body font-semibold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(46,90,124,0.3)] disabled:opacity-60"
        >
          <Plus className="w-5 h-5" />
          {creating ? "Creating..." : "New Conversation"}
        </button>
      </div>

      {/* Conversation List */}
      <main className="px-6">
        {conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-full bg-parchment-dark flex items-center justify-center mb-4">
              <MessageSquare className="w-8 h-8 text-ink-light" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-ink mb-2">
              No Conversations Yet
            </h3>
            <p className="font-body text-ink-light text-center max-w-xs">
              Start a new conversation with Longinus to make sense of your
              digital life.
            </p>
          </div>
        ) : (
          conversations.map((conv, i) => (
            <motion.button
              key={conv.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: i * 0.04 }}
              onClick={() => router.push(`/synthesis/${conv.id}`)}
              className="w-full p-5 rounded-2xl mb-4 bg-white border border-border shadow-[0_2px_6px_rgba(0,0,0,0.03)] text-left hover:border-primary hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  {conv.title}
                </h3>
                <span className="text-xs font-body text-ink-light uppercase tracking-wide font-medium flex-shrink-0 ml-2">
                  {formatRelativeTime(conv.updatedAt)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-ink-faint" />
                <span className="font-body text-sm text-ink-light">
                  {conv.messageCount}{" "}
                  {conv.messageCount === 1 ? "message" : "messages"}
                </span>
              </div>
            </motion.button>
          ))
        )}
      </main>

      <BottomNav />
    </motion.div>
  );
}
