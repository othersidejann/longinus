"use client";

import { FileText, Book, Check } from "lucide-react";

export interface Tag {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface Spark {
  id: string;
  type: "note" | "todo" | "journal" | "reminder";
  title: string;
  content: string;
  status: string;
  dueDate?: string | null;
  reminderTime?: string | null;
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
}

interface SparkCardProps {
  spark: Spark;
  searchQuery?: string;
  onClick: () => void;
}

function highlightText(text: string, query: string) {
  if (!query) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <span key={index} className="bg-[#FEF3C7] text-ink font-semibold">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function SparkCard({
  spark,
  searchQuery,
  onClick,
}: SparkCardProps) {
  const isTodo = spark.type === "todo";
  const isCompleted = spark.status === "completed";
  const maxVisibleTags = 2;
  const visibleTags = spark.tags.slice(0, maxVisibleTags);
  const remainingCount = spark.tags.length - maxVisibleTags;

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] mb-3 flex gap-4 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-shadow"
    >
      {/* Icon / Checkbox */}
      <div className="flex-shrink-0 mt-1">
        {isTodo ? (
          <div
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
              isCompleted
                ? "bg-primary border-primary"
                : "border-accent"
            }`}
          >
            {isCompleted && <Check className="w-3.5 h-3.5 text-white" />}
          </div>
        ) : (
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              spark.type === "note"
                ? "bg-parchment-dark text-primary"
                : "bg-parchment-dark text-accent"
            }`}
          >
            {spark.type === "note" || spark.type === "reminder" ? (
              <FileText className="w-4 h-4" />
            ) : (
              <Book className="w-4 h-4" />
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h3
            className={`font-heading text-lg font-semibold truncate ${
              isCompleted
                ? "text-ink-faint line-through decoration-ink-faint"
                : "text-ink"
            }`}
          >
            {searchQuery
              ? highlightText(spark.title, searchQuery)
              : spark.title}
          </h3>
          <span className="text-xs text-ink-faint whitespace-nowrap ml-2">
            {formatDate(spark.createdAt)}
          </span>
        </div>
        <p
          className={`font-body text-sm truncate ${
            isCompleted ? "text-ink-faint" : "text-ink-light"
          }`}
        >
          {searchQuery
            ? highlightText(spark.content, searchQuery)
            : spark.content}
        </p>
        {spark.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {visibleTags.map((tag) => (
              <span
                key={tag.id}
                className="px-2 py-0.5 rounded-full text-[11px] font-medium capitalize text-white"
                style={{ backgroundColor: tag.color }}
              >
                {tag.name}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="px-2 py-0.5 bg-border rounded-full text-[11px] font-medium text-ink-light">
                +{remainingCount} more
              </span>
            )}
          </div>
        )}
      </div>
    </button>
  );
}
