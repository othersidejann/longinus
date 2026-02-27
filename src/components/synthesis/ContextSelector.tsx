"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  FileText,
  CheckSquare,
  BookOpen,
  Bell,
  Rss,
  Check,
} from "lucide-react";

interface SparkItem {
  id: string;
  type: string;
  title: string;
  content: string;
}

interface FeedEntry {
  id: string;
  sourceType: string;
  title: string;
  summary: string;
}

interface ContextSelectorProps {
  open: boolean;
  onClose: () => void;
  onSelect: (ids: string[]) => void;
}

const sparkTypeIcon: Record<string, React.ReactNode> = {
  note: <FileText className="w-4 h-4 text-accent" />,
  todo: <CheckSquare className="w-4 h-4 text-accent" />,
  journal: <BookOpen className="w-4 h-4 text-accent" />,
  reminder: <Bell className="w-4 h-4 text-accent" />,
};

export default function ContextSelector({
  open,
  onClose,
  onSelect,
}: ContextSelectorProps) {
  const [sparks, setSparks] = useState<SparkItem[]>([]);
  const [feedItems, setFeedItems] = useState<FeedEntry[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setSelectedIds(new Set());

    Promise.all([
      fetch("/api/sparks?limit=50").then((r) => r.json()),
      fetch("/api/feed?limit=50").then((r) => r.json()),
    ])
      .then(([sparksData, feedData]) => {
        setSparks(sparksData.sparks || []);
        setFeedItems(Array.isArray(feedData) ? feedData : []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [open]);

  function toggleItem(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleAttach() {
    onSelect(Array.from(selectedIds));
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
    <div className="fixed inset-0 z-50 flex flex-col justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-ink/40"
        onClick={onClose}
      />

      {/* Bottom sheet */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] relative z-10 max-h-[85vh] flex flex-col"
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-12 h-1 bg-border rounded-full" />
        </div>

        {/* Header */}
        <div className="flex justify-between items-start px-6 py-4">
          <div>
            <h3 className="font-heading text-xl font-semibold text-ink">
              Attach Context
            </h3>
            <p className="font-body text-sm text-ink-light">
              Select items to include in the conversation
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-parchment-dark rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-ink-light" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-4">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <p className="font-body text-ink-light">Loading...</p>
            </div>
          ) : (
            <>
              {/* Sparks Section */}
              {sparks.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="w-4 h-4 text-accent" />
                    <h4 className="font-heading text-sm font-semibold text-accent uppercase tracking-wider">
                      Sparks ({sparks.length})
                    </h4>
                  </div>
                  <div className="space-y-2">
                    {sparks.map((spark) => (
                      <button
                        key={spark.id}
                        onClick={() => toggleItem(spark.id)}
                        className={`w-full p-3 rounded-xl border text-left flex items-start gap-3 transition-colors ${
                          selectedIds.has(spark.id)
                            ? "border-primary bg-primary/5"
                            : "border-border bg-parchment hover:bg-parchment-dark"
                        }`}
                      >
                        <div className="w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 border-border">
                          {selectedIds.has(spark.id) && (
                            <Check className="w-3 h-3 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            {sparkTypeIcon[spark.type] || (
                              <FileText className="w-4 h-4 text-accent" />
                            )}
                            <p className="font-body font-medium text-ink truncate">
                              {spark.title}
                            </p>
                          </div>
                          {spark.content && (
                            <p className="font-body text-sm text-ink-light line-clamp-1 mt-1">
                              {spark.content}
                            </p>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Feed Entries Section */}
              {feedItems.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Rss className="w-4 h-4 text-primary" />
                    <h4 className="font-heading text-sm font-semibold text-primary uppercase tracking-wider">
                      Feed Entries ({feedItems.length})
                    </h4>
                  </div>
                  <div className="space-y-2">
                    {feedItems.map((entry) => (
                      <button
                        key={entry.id}
                        onClick={() => toggleItem(entry.id)}
                        className={`w-full p-3 rounded-xl border text-left flex items-start gap-3 transition-colors ${
                          selectedIds.has(entry.id)
                            ? "border-primary bg-primary/5"
                            : "border-border bg-parchment hover:bg-parchment-dark"
                        }`}
                      >
                        <div className="w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 border-border">
                          {selectedIds.has(entry.id) && (
                            <Check className="w-3 h-3 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <Rss className="w-4 h-4 text-primary" />
                            <p className="font-body font-medium text-ink truncate">
                              {entry.title}
                            </p>
                          </div>
                          {entry.summary && (
                            <p className="font-body text-sm text-ink-light line-clamp-1 mt-1">
                              {entry.summary}
                            </p>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {sparks.length === 0 && feedItems.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12">
                  <p className="font-body text-ink-light">
                    No items available to attach.
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Attach button */}
        <div className="px-6 py-4 border-t border-border">
          <button
            onClick={handleAttach}
            disabled={selectedIds.size === 0}
            className="w-full bg-primary text-white py-3 rounded-xl font-body font-semibold hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Attach Selected ({selectedIds.size})
          </button>
        </div>
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
}
