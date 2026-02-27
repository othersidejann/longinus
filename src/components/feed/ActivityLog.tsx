"use client";

import { useState, useEffect } from "react";
import {
  MessageSquare,
  Github,
  BookOpen,
  Rss,
  ExternalLink,
} from "lucide-react";
import Heatmap from "./Heatmap";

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

interface ActivityLogProps {
  entries: FeedEntry[];
}

const TAG_COLORS: Record<string, string> = {
  primaryBlue: "#2E5A7C",
  accent: "#C46B4A",
  green: "#6B9B7C",
  gray: "#7A7470",
};

function categorizeTag(tagName: string): string {
  const lower = tagName.toLowerCase();
  if (
    lower.includes("work") ||
    lower.includes("professional") ||
    lower.includes("communication")
  )
    return "Work";
  if (lower.includes("urgent") || lower.includes("priority")) return "Urgent";
  if (
    lower.includes("personal") ||
    lower.includes("health") ||
    lower.includes("research") ||
    lower.includes("learning")
  )
    return "Personal";
  return "Other";
}

function getCategoryColor(category: string): string {
  switch (category) {
    case "Work":
      return TAG_COLORS.primaryBlue;
    case "Urgent":
      return TAG_COLORS.accent;
    case "Personal":
      return TAG_COLORS.green;
    default:
      return TAG_COLORS.gray;
  }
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

function PieChart({
  data,
  size = 140,
}: {
  data: Array<{ category: string; color: string; count: number }>;
  size?: number;
}) {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  if (total === 0) return null;

  const radius = size / 2;
  const center = size / 2;

  let cumulativeAngle = 0;

  const paths = data
    .filter((item) => item.count > 0)
    .map((item, index) => {
      const percentage = item.count / total;
      const angle = percentage * 360;

      const startAngle = cumulativeAngle - 90;
      const endAngle = cumulativeAngle + angle - 90;

      const x1 = center + radius * Math.cos((startAngle * Math.PI) / 180);
      const y1 = center + radius * Math.sin((startAngle * Math.PI) / 180);

      const x2 = center + radius * Math.cos((endAngle * Math.PI) / 180);
      const y2 = center + radius * Math.sin((endAngle * Math.PI) / 180);

      const largeArcFlag = angle > 180 ? 1 : 0;

      const pathData = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

      cumulativeAngle += angle;

      return <path key={index} d={pathData} fill={item.color} />;
    });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ filter: "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.12))" }}
    >
      {paths}
    </svg>
  );
}

interface HighlightLink {
  title: string;
  url: string;
  sourceType: string;
}

interface Highlight {
  title: string;
  summary: string;
  links?: HighlightLink[];
}

export default function ActivityLog({ entries }: ActivityLogProps) {
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [highlightsLoading, setHighlightsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/feed/highlights")
      .then((r) => r.json())
      .then((data) => setHighlights(data.highlights || []))
      .catch(() => {
        // Fallback to first 4 entries
        setHighlights(
          entries.slice(0, 4).map((e) => ({
            title: e.title,
            summary: e.summary,
            links: e.originalUrl
              ? [
                  {
                    title: e.title,
                    url: e.originalUrl,
                    sourceType: e.sourceType,
                  },
                ]
              : [],
          })),
        );
      })
      .finally(() => setHighlightsLoading(false));
  }, [entries]);
  // Build heatmap data from entries (group by date)
  const dateMap: Record<
    string,
    { count: number; tags: Record<string, number> }
  > = {};
  for (const entry of entries) {
    const date = new Date(entry.timestamp).toISOString().split("T")[0];
    if (!dateMap[date]) {
      dateMap[date] = { count: 0, tags: {} };
    }
    dateMap[date].count++;
    for (const tag of entry.tags) {
      const cat = categorizeTag(tag.name);
      dateMap[date].tags[cat] = (dateMap[date].tags[cat] || 0) + 1;
    }
    // If no tags, count as Other
    if (entry.tags.length === 0) {
      dateMap[date].tags["Other"] = (dateMap[date].tags["Other"] || 0) + 1;
    }
  }

  const heatmapEntries = Object.entries(dateMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, data]) => ({
      date,
      count: data.count,
      tags: data.tags,
    }));

  // Calculate tag breakdown
  const tagCounts: Record<string, number> = {};
  for (const entry of entries) {
    if (entry.tags.length === 0) {
      tagCounts["Other"] = (tagCounts["Other"] || 0) + 1;
    }
    for (const tag of entry.tags) {
      const cat = categorizeTag(tag.name);
      tagCounts[cat] = (tagCounts[cat] || 0) + 1;
    }
  }

  const pieData = [
    {
      category: "Work",
      color: TAG_COLORS.primaryBlue,
      count: tagCounts["Work"] || 0,
    },
    {
      category: "Urgent",
      color: TAG_COLORS.accent,
      count: tagCounts["Urgent"] || 0,
    },
    {
      category: "Personal",
      color: TAG_COLORS.green,
      count: tagCounts["Personal"] || 0,
    },
    {
      category: "Other",
      color: TAG_COLORS.gray,
      count: tagCounts["Other"] || 0,
    },
  ];

  const totalCount = entries.length;
  const topTag = pieData.reduce(
    (best, cur) => (cur.count > best.count ? cur : best),
    pieData[0],
  );

  // Calculate streak (consecutive days with entries, ending today)
  const today = new Date().toISOString().split("T")[0];
  let streak = 0;
  const dateSet = new Set(Object.keys(dateMap));
  const d = new Date();
  while (true) {
    const key = d.toISOString().split("T")[0];
    if (dateSet.has(key)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }

  // Current month label
  const monthLabel = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="px-6 pt-4">
      {/* Month label */}
      <div className="mb-4">
        <h2 className="font-heading text-2xl font-semibold text-ink">
          {monthLabel}
        </h2>
      </div>

      {/* Heatmap and stats side by side */}
      <div className="flex gap-4 mb-6">
        {/* Left: Heatmap */}
        <div className="flex-1">
          <Heatmap entries={heatmapEntries} />
        </div>

        {/* Right: Quick stats */}
        <div className="w-32 flex flex-col justify-center gap-3">
          <div className="text-center">
            <p className="font-heading text-2xl font-semibold text-primary">
              {totalCount}
            </p>
            <p className="text-[10px] text-ink-light">Total Items</p>
          </div>
          <div className="text-center">
            <p className="font-heading text-2xl font-semibold text-green">
              {streak}
            </p>
            <p className="text-[10px] text-ink-light">Day Streak</p>
          </div>
          <div className="text-center">
            <div
              className="w-5 h-5 rounded-full mx-auto mb-1"
              style={{ backgroundColor: topTag.color }}
            />
            <p className="text-[10px] text-ink-light">
              Top: {topTag.category}
            </p>
          </div>
        </div>
      </div>

      {/* Tag breakdown - Pie Chart */}
      <div className="mb-6">
        <h3 className="font-body text-sm font-semibold text-ink mb-4">
          Tag Breakdown
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex-1 flex justify-center">
            <PieChart data={pieData} size={140} />
          </div>

          {/* Legend */}
          <div className="flex-1 min-w-0">
            {pieData.map((item, index) => {
              const total = pieData.reduce((s, i) => s + i.count, 0);
              const percentage =
                total > 0 ? Math.round((item.count / total) * 100) : 0;
              return (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs font-medium text-ink truncate">
                      {item.category}
                    </span>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <span className="text-xs font-semibold text-ink">
                      {item.count}
                    </span>
                    <span className="text-[10px] text-ink-light ml-1">
                      ({percentage}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Highlights */}
      <div className="mb-6">
        <h3 className="font-body text-sm font-semibold text-ink mb-3">
          Highlights
        </h3>
        <div className="space-y-2">
          {highlightsLoading && (
            <div className="flex items-center gap-2 py-3">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-ink-light">
                Generating highlights...
              </span>
            </div>
          )}
          {!highlightsLoading && highlights.length === 0 && (
            <p className="text-sm text-ink-light">No recent activity.</p>
          )}
          {!highlightsLoading &&
            highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-3 border border-border"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: TAG_COLORS.primaryBlue }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-ink font-medium">
                      {highlight.title}
                    </p>
                    <p className="text-[11px] text-ink-light leading-relaxed mt-0.5">
                      {highlight.summary}
                    </p>
                  </div>
                </div>
                {/* Source Links */}
                {highlight.links && highlight.links.length > 0 && (
                  <div className="mt-2 ml-5 flex flex-wrap gap-1.5">
                    {highlight.links.map((link, li) => {
                      const SourceIcon = getSourceIcon(link.sourceType);
                      return (
                        <a
                          key={li}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-parchment-dark text-[10px] text-ink-light hover:text-primary hover:bg-primary/5 transition-colors"
                        >
                          <SourceIcon className="w-2.5 h-2.5" />
                          <span className="truncate max-w-[140px]">
                            {link.title}
                          </span>
                          <ExternalLink className="w-2 h-2 flex-shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>

      {/* Compact legend */}
      <div className="flex items-center justify-center gap-3 flex-wrap pb-4">
        {[
          { color: TAG_COLORS.primaryBlue, label: "Work" },
          { color: TAG_COLORS.accent, label: "Urgent" },
          { color: TAG_COLORS.green, label: "Personal" },
          { color: TAG_COLORS.gray, label: "Other" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-[10px] text-ink-light">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
