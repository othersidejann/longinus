"use client";

import { useState } from "react";
import {
  MessageSquare,
  Github,
  BookOpen,
  Rss,
  Save,
  CheckSquare,
  X,
  Check,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

interface FeedCardProps {
  entry: FeedEntry;
  expanded: boolean;
  onToggle: () => void;
  onSave: () => void;
  onMarkDone?: () => void;
  onDismiss?: () => void;
}

function formatDistanceToNow(dateString: string): string {
  const now = Date.now();
  const then = new Date(dateString).getTime();
  const diffMs = now - then;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 30) return `${diffDay}d ago`;
  return new Date(dateString).toLocaleDateString();
}

function getSourceIcon(sourceType: string) {
  switch (sourceType.toLowerCase()) {
    case "slack":
      return MessageSquare;
    case "github":
      return Github;
    case "reading":
      return BookOpen;
    case "rss":
    default:
      return Rss;
  }
}

function isReadingSource(sourceType: string) {
  const reading = ["rss", "reading", "pocket"];
  return reading.includes(sourceType.toLowerCase());
}

export default function FeedCard({
  entry,
  expanded,
  onToggle,
  onSave,
  onMarkDone,
  onDismiss,
}: FeedCardProps) {
  const SourceIcon = getSourceIcon(entry.sourceType);
  const isReading = isReadingSource(entry.sourceType);
  const [saved, setSaved] = useState(false);

  function handleSaveWithFeedback() {
    onSave();
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <motion.div
      onClick={onToggle}
      className={`bg-white rounded-2xl p-4 shadow-[0_4px_12px_rgba(0,0,0,0.06)] mb-3 border transition-all cursor-pointer ${
        saved ? "border-green ring-2 ring-green/30" : expanded ? "border-primary ring-2 ring-primary ring-offset-2" : "border-border"
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <div
            className={`p-1 rounded-md ${
              isReading
                ? "bg-parchment-dark text-accent"
                : "bg-parchment-dark text-primary"
            }`}
          >
            <SourceIcon className="w-3.5 h-3.5" />
          </div>
          <span className="text-[11px] font-semibold text-ink-light uppercase tracking-wide">
            {entry.sourceType}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {entry.originalUrl && (
            <a
              href={entry.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-ink-faint hover:text-primary transition-colors"
              title="Open source"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <span className="text-[11px] text-ink-faint">
            {formatDistanceToNow(entry.timestamp)}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-base font-semibold text-ink mb-1 leading-snug">
        {entry.title}
      </h3>

      <p
        className={`font-body text-sm text-ink leading-relaxed ${
          expanded ? "" : "line-clamp-2"
        }`}
      >
        {entry.summary}
      </p>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div
              className="mt-3 pt-3 border-t border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-parchment p-2.5 rounded-lg mb-3 border border-border">
                <p className="text-[11px] font-semibold text-ink-light mb-1">
                  Original Context
                </p>
                <p className="font-body text-xs text-ink italic">
                  &ldquo;{entry.originalContent}&rdquo;
                </p>
                {entry.originalUrl && (
                  <a
                    href={entry.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-xs text-primary hover:text-primary-dark font-medium transition-colors"
                  >
                    View original <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {/* Action Toolbar */}
              <div className="flex gap-2">
                <button
                  onClick={handleSaveWithFeedback}
                  className={`w-1/2 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 shadow-md transition-colors ${
                    saved ? "bg-green text-white" : "bg-primary text-white hover:bg-primary-dark"
                  }`}
                >
                  {saved ? <><Check className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save to Sparks</>}
                </button>
                <div className="w-1/2 flex gap-2">
                  <button
                    onClick={() => onMarkDone?.()}
                    className="flex-1 border border-border rounded-lg text-ink-light flex items-center justify-center hover:bg-parchment-dark transition-colors"
                  >
                    <CheckSquare className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDismiss?.()}
                    className="flex-1 border border-accent rounded-lg text-accent flex items-center justify-center hover:bg-accent/5 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
