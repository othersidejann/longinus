"use client";

import {
  X,
  AlertCircle,
  ChevronRight,
  ChevronDown,
  Clock,
} from "lucide-react";

interface GlanceViewProps {
  summary: string;
  totalItems: number;
  readItems: number;
  onClose: () => void;
  onExpand: () => void;
  collapsed: boolean;
  loading?: boolean;
}

export default function GlanceView({
  summary,
  totalItems,
  readItems,
  onClose,
  onExpand,
  collapsed,
  loading,
}: GlanceViewProps) {
  if (collapsed) {
    return (
      <header className="px-6 pt-4 pb-4 bg-parchment">
        <div className="flex flex-col">
          <h1 className="font-heading text-3xl font-semibold text-ink">
            Your Feed
          </h1>
          <div className="flex items-center gap-2">
            <p className="text-sm text-ink-light">
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </p>
            <span className="text-sm text-border">&#8226;</span>
            <button
              onClick={onExpand}
              className="text-sm text-primary font-medium hover:underline hover:text-primary-dark transition-colors flex items-center gap-1"
            >
              View Summary
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </header>
    );
  }

  const progress =
    totalItems > 0 ? Math.round((readItems / totalItems) * 100) : 0;

  return (
    <div className="relative mb-6 pb-6 border-b border-border">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-0 right-0 p-2 text-ink-light hover:text-ink transition-colors z-10"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Greeting */}
      <div className="mb-5 pr-8">
        <h2 className="font-heading text-2xl font-semibold text-ink">
          Good morning!
        </h2>
        <p className="text-sm text-ink-light font-body mt-0.5">
          Here&apos;s what matters today
        </p>
      </div>

      {/* AI Summary Prose or Loading Skeleton */}
      {loading ? (
        <div className="space-y-3 mb-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-ink-light">
              Generating your daily summary...
            </span>
          </div>
          <div className="animate-pulse space-y-2.5">
            <div className="h-3.5 bg-border rounded w-full" />
            <div className="h-3.5 bg-border rounded w-11/12" />
            <div className="h-3.5 bg-border rounded w-4/5" />
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-5">
            <p className="font-body text-ink leading-relaxed">{summary}</p>
          </div>
        </>
      )}

      {/* Progress Indicator */}
      <div className="mb-5">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-medium text-ink">
            Catch-up Progress
          </span>
          <span className="text-2xl font-heading font-semibold text-primary">
            {progress}%
          </span>
        </div>
        <div className="h-2.5 bg-border rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-ink-light mt-1.5">
          {readItems} of {totalItems} items reviewed today
        </p>
      </div>

      {/* Divider */}
      <div className="h-px bg-border mb-5" />

      {/* Priority Callout */}
      {totalItems - readItems > 0 && (
        <button className="w-full flex items-start gap-3 text-left group">
          <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
            <AlertCircle className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-xs font-semibold text-accent uppercase tracking-wide">
                Needs Review
              </p>
              <span className="px-1.5 py-0.5 bg-accent/10 text-accent text-[10px] font-bold rounded">
                <Clock className="w-3 h-3 inline mr-0.5" />
                {totalItems - readItems} pending
              </span>
            </div>
            <p className="text-sm font-semibold text-ink leading-snug mb-1">
              You have {totalItems - readItems} unreviewed items in your feed.
            </p>
            <p className="text-xs text-ink-light leading-relaxed">
              Review and organize them to keep your notebook up to date.
            </p>
          </div>
          <div className="flex-shrink-0 mt-0.5">
            <ChevronRight className="w-5 h-5 text-ink-faint group-hover:text-accent transition-colors" />
          </div>
        </button>
      )}
    </div>
  );
}
