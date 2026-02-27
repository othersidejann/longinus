"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Rss, Calendar, Plug, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import BottomNav from "@/components/ui/BottomNav";
import FAB from "@/components/ui/FAB";
import FeedCard from "@/components/feed/FeedCard";
import InsightCard from "@/components/feed/InsightCard";
import GlanceView from "@/components/feed/GlanceView";
import ActivityLog from "@/components/feed/ActivityLog";

interface FeedEntry {
  id: string;
  sourceType: string;
  title: string;
  summary: string;
  originalContent: string;
  originalUrl: string | null;
  timestamp: string;
  isRead: boolean;
  isDismissed: boolean;
  tags: Array<{ id: string; name: string; color: string; icon: string }>;
}

interface GlanceData {
  summary: string;
  itemsCount: number;
  readCount: number;
}

type ViewMode = "feed" | "activity";

export default function FeedPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<FeedEntry[]>([]);
  const [glance, setGlance] = useState<GlanceData | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("feed");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [glanceCollapsed, setGlanceCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [glanceLoading, setGlanceLoading] = useState(true);
  const [reviewedExpanded, setReviewedExpanded] = useState(false);

  const fetchEntries = useCallback(async () => {
    try {
      const res = await fetch("/api/feed?limit=50");
      if (res.ok) {
        const data = await res.json();
        setEntries(data);
      }
    } catch (err) {
      console.error("Failed to fetch feed entries:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchGlance = useCallback(async () => {
    setGlanceLoading(true);
    try {
      const res = await fetch("/api/feed/glance");
      if (res.ok) {
        const data = await res.json();
        setGlance(data);
      }
    } catch (err) {
      console.error("Failed to fetch glance:", err);
    } finally {
      setGlanceLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEntries();
    fetchGlance();
  }, [fetchEntries, fetchGlance]);

  function handleToggleCard(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
    // Collapse glance when expanding a card
    if (expandedId !== id) {
      setGlanceCollapsed(true);
    }
  }

  async function handleSaveToSparks(entry: FeedEntry) {
    try {
      await fetch("/api/sparks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "note",
          title: entry.title,
          content: entry.summary,
        }),
      });
      // Mark as read after saving
      await fetch(`/api/feed/${entry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: true }),
      });
      fetchEntries();
    } catch (err) {
      console.error("Failed to save to sparks:", err);
    }
  }

  async function handleMarkRead(id: string) {
    try {
      await fetch(`/api/feed/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: true }),
      });
      fetchEntries();
    } catch (err) {
      console.error("Failed to mark read:", err);
    }
  }

  async function handleDismiss(id: string) {
    try {
      await fetch(`/api/feed/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isDismissed: true }),
      });
      fetchEntries();
    } catch (err) {
      console.error("Failed to dismiss:", err);
    }
  }

  // Split entries into to-review and reviewed
  const toReview = entries.filter((e) => !e.isRead && !e.isDismissed);
  const reviewed = entries.filter((e) => e.isRead || e.isDismissed);

  // Insert insight cards periodically (after every 2 feed cards)
  const insightCards = [
    {
      title: "Pattern Detected",
      summary:
        "You haven't journaled in 3 days. Historical data suggests your task completion rate drops by 15% when you miss consecutive entries.",
    },
    {
      title: "Productivity Pattern",
      summary:
        "You complete most high-priority tasks between 2-4 PM. Consider blocking this time for deep work sessions.",
    },
  ];

  function renderFeedWithInsights() {
    const elements: React.ReactNode[] = [];
    let insightIndex = 0;

    toReview.forEach((entry, i) => {
      elements.push(
        <div key={entry.id}>
          <FeedCard
            entry={entry}
            expanded={expandedId === entry.id}
            onToggle={() => handleToggleCard(entry.id)}
            onSave={() => handleSaveToSparks(entry)}
            onMarkDone={() => handleMarkRead(entry.id)}
            onDismiss={() => handleDismiss(entry.id)}
          />
        </div>,
      );

      // Insert an insight card after every 2 feed cards
      if ((i + 1) % 2 === 0 && insightIndex < insightCards.length) {
        const insight = insightCards[insightIndex];
        elements.push(
          <InsightCard
            key={`insight-${insightIndex}`}
            title={insight.title}
            summary={insight.summary}
          />,
        );
        insightIndex++;
      }
    });

    return elements;
  }

  function renderReviewedSection() {
    if (reviewed.length === 0) return null;

    return (
      <div className="mt-6">
        <button
          onClick={() => setReviewedExpanded(!reviewedExpanded)}
          className="flex items-center gap-2 mb-3 w-full group"
        >
          <ChevronRight
            className={`w-4 h-4 text-ink-light transition-transform duration-200 ${
              reviewedExpanded ? "rotate-90" : ""
            }`}
          />
          <CheckCircle2 className="w-4 h-4 text-green" />
          <span className="text-sm font-medium text-ink-light">
            Reviewed ({reviewed.length})
          </span>
          <div className="flex-1 h-px bg-border" />
        </button>

        {reviewedExpanded && (
          <div className="space-y-0">
            {reviewed.map((entry) => (
              <div key={entry.id} className="opacity-50">
                <FeedCard
                  entry={entry}
                  expanded={expandedId === entry.id}
                  onToggle={() => handleToggleCard(entry.id)}
                  onSave={() => handleSaveToSparks(entry)}
                  onMarkDone={() => handleMarkRead(entry.id)}
                  onDismiss={() => handleDismiss(entry.id)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  function renderEmptyState() {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] px-8 text-center">
        <div className="w-24 h-24 bg-parchment-dark rounded-full flex items-center justify-center mb-6">
          <Rss className="w-10 h-10 text-ink-light" />
        </div>
        <h2 className="font-heading text-2xl font-semibold text-ink mb-3">
          Your Feed is Empty
        </h2>
        <p className="font-body text-ink-light mb-8 leading-relaxed">
          Connect data sources to start seeing your personalized digest of
          activity and insights.
        </p>
        <button
          onClick={() => router.push("/settings")}
          className="bg-primary text-white px-6 py-3 rounded-xl font-medium shadow-lg flex items-center gap-2 hover:bg-primary-dark transition-colors"
        >
          <Plug className="w-5 h-5" /> Connect Sources
        </button>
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
      {/* View Mode Switcher */}
      <div className="px-6 pt-12 pb-4 bg-parchment sticky top-0 z-10">
        <div className="bg-border rounded-xl p-1 flex relative">
          <button
            onClick={() => setViewMode("feed")}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors relative z-10 ${
              viewMode === "feed" ? "text-primary" : "text-ink-light"
            }`}
          >
            <Rss className="w-4 h-4" />
            Daily Feed
          </button>
          <button
            onClick={() => setViewMode("activity")}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors relative z-10 ${
              viewMode === "activity" ? "text-primary" : "text-ink-light"
            }`}
          >
            <Calendar className="w-4 h-4" />
            Activity Log
          </button>
          <motion.div
            layoutId="viewModeIndicator"
            className="absolute top-1 bottom-1 rounded-lg bg-white shadow-sm"
            style={{
              width: "calc(50% - 4px)",
              left: viewMode === "feed" ? 4 : "calc(50% + 0px)",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        </div>
      </div>

      {/* Content */}
      {viewMode === "activity" ? (
        <main>
          <ActivityLog entries={entries} />
        </main>
      ) : (
        <>
          {/* Collapsed header or Glance view */}
          {glanceCollapsed && (
            <GlanceView
              summary={glance?.summary || ""}
              totalItems={glance?.itemsCount || 0}
              readItems={glance?.readCount || 0}
              onClose={() => setGlanceCollapsed(true)}
              onExpand={() => setGlanceCollapsed(false)}
              collapsed={true}
            />
          )}

          <main
            className={`px-6 pb-28 ${!glanceCollapsed ? "pt-4" : "pt-0"}`}
          >
            {loading ? (
              <div className="flex items-center justify-center h-[40vh]">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : entries.length === 0 ? (
              renderEmptyState()
            ) : (
              <>
                {/* Glance View - expanded (show even while loading for spinner) */}
                {!glanceCollapsed && (
                  <GlanceView
                    summary={glance?.summary || ""}
                    totalItems={glance?.itemsCount || entries.length}
                    readItems={
                      glance?.readCount ||
                      entries.filter((e) => e.isRead).length
                    }
                    onClose={() => setGlanceCollapsed(true)}
                    onExpand={() => setGlanceCollapsed(false)}
                    collapsed={false}
                    loading={glanceLoading}
                  />
                )}

                {/* Feed cards with interspersed insights */}
                {renderFeedWithInsights()}

                {/* Reviewed section */}
                {renderReviewedSection()}
              </>
            )}
          </main>
        </>
      )}

      <BottomNav />
      <FAB onClick={() => router.push("/sparks")} />
    </motion.div>
  );
}
