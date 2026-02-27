"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { useRouter, useParams } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  MoreVertical,
  Calendar,
  CheckCircle,
  Bell,
  PenLine,
  Plus,
  Check,
  Archive,
  Copy,
  Share2,
  Trash2,
  Globe,
} from "lucide-react";
import BottomNav from "@/components/ui/BottomNav";
import OrbAvatar from "@/components/ui/OrbAvatar";
import TagBadge from "@/components/ui/TagBadge";
import TagSelector from "@/components/sparks/TagSelector";
import type { Spark, Tag } from "@/components/sparks/SparkCard";

const sparkTypes = [
  { id: "note", label: "Note" },
  { id: "todo", label: "Todo" },
  { id: "journal", label: "Journal" },
  { id: "reminder", label: "Reminder" },
] as const;

function formatLastEdited(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatJournalDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function SparkDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [spark, setSpark] = useState<Spark | null>(null);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [tagSelectorOpen, setTagSelectorOpen] = useState(false);

  // Editable state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [sparkType, setSparkType] = useState<string>("note");
  const [sparkStatus, setSparkStatus] = useState<string>("active");
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [newTodoText, setNewTodoText] = useState("");
  const [editingTodoIndex, setEditingTodoIndex] = useState<number | null>(null);
  const [editingTodoText, setEditingTodoText] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasLoadedRef = useRef(false);

  const fetchSpark = useCallback(async () => {
    try {
      const res = await fetch(`/api/sparks/${id}`);
      if (!res.ok) {
        if (res.status === 404) {
          router.push("/sparks");
          return;
        }
        throw new Error("Failed to fetch spark");
      }
      const data: Spark = await res.json();
      setSpark(data);
      setTitle(data.title);
      setContent(data.content);
      setSparkType(data.type);
      setSparkStatus(data.status);
      setSelectedTagIds(data.tags.map((t) => t.id));
      hasLoadedRef.current = true;
    } catch (err) {
      console.error("Error fetching spark:", err);
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  const fetchTags = useCallback(async () => {
    try {
      const res = await fetch("/api/tags");
      if (!res.ok) throw new Error("Failed to fetch tags");
      const data = await res.json();
      setTags(data.tags);
    } catch (err) {
      console.error("Error fetching tags:", err);
    }
  }, []);

  useEffect(() => {
    fetchSpark();
    fetchTags();
  }, [fetchSpark, fetchTags]);

  const saveChanges = useCallback(
    async (overrides?: Partial<{ title: string; content: string; type: string; status: string; tagIds: string[] }>) => {
      if (!hasLoadedRef.current) return;
      try {
        const body: Record<string, unknown> = {};
        body.title = overrides?.title ?? title;
        body.content = overrides?.content ?? content;
        body.type = overrides?.type ?? sparkType;
        body.status = overrides?.status ?? sparkStatus;
        body.tagIds = overrides?.tagIds ?? selectedTagIds;

        const res = await fetch(`/api/sparks/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error("Failed to save");

        const updated: Spark = await res.json();
        setSpark(updated);
      } catch (err) {
        console.error("Error saving spark:", err);
      }
    },
    [id, title, content, sparkType, sparkStatus, selectedTagIds],
  );

  // Auto-save on blur
  const handleBlur = () => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      saveChanges();
    }, 100);
  };

  const handleTypeChange = (newType: string) => {
    setSparkType(newType);
    setDropdownOpen(false);
    saveChanges({ type: newType });
  };

  const handleTagToggle = (tagId: string) => {
    const newIds = selectedTagIds.includes(tagId)
      ? selectedTagIds.filter((id) => id !== tagId)
      : [...selectedTagIds, tagId];
    setSelectedTagIds(newIds);
    saveChanges({ tagIds: newIds });
  };

  const handleTagRemove = (tagId: string) => {
    const newIds = selectedTagIds.filter((id) => id !== tagId);
    setSelectedTagIds(newIds);
    saveChanges({ tagIds: newIds });
  };

  const handleCreateTag = async (newTag: {
    name: string;
    color: string;
    icon: string;
  }) => {
    try {
      const res = await fetch("/api/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTag),
      });
      if (!res.ok) throw new Error("Failed to create tag");
      const created = await res.json();
      setTags((prev) => [...prev, created]);
      // Auto-select the new tag
      const newIds = [...selectedTagIds, created.id];
      setSelectedTagIds(newIds);
      saveChanges({ tagIds: newIds });
    } catch (err) {
      console.error("Error creating tag:", err);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this spark?")) return;
    try {
      await fetch(`/api/sparks/${id}`, { method: "DELETE" });
      router.push("/sparks");
    } catch (err) {
      console.error("Error deleting spark:", err);
    }
  };

  const handleDuplicate = async () => {
    setMoreMenuOpen(false);
    try {
      const res = await fetch("/api/sparks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: sparkType,
          title: `${title} (Copy)`,
          content,
          tagIds: selectedTagIds,
        }),
      });
      if (!res.ok) throw new Error("Failed to duplicate");
      const dupe = await res.json();
      router.push(`/sparks/${dupe.id}`);
    } catch (err) {
      console.error("Error duplicating spark:", err);
    }
  };

  const handleArchive = async () => {
    setMoreMenuOpen(false);
    setSparkStatus("archived");
    saveChanges({ status: "archived" });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const handleShare = async () => {
    setMoreMenuOpen(false);
    const shareData = {
      title,
      text: content.slice(0, 200),
    };
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled or share failed, ignore
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${title}\n\n${content}`);
        showToast("Copied to clipboard");
      } catch {
        showToast("Failed to copy");
      }
    }
  };

  const handleSendToSynthesis = async () => {
    setMoreMenuOpen(false);
    try {
      const res = await fetch("/api/synthesis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: `Discuss: ${title}` }),
      });
      if (!res.ok) throw new Error("Failed to create conversation");
      const data = await res.json();
      router.push(`/synthesis/${data.id}?contextId=${id}`);
    } catch (err) {
      console.error("Error creating synthesis conversation:", err);
    }
  };

  // Todo checkbox toggle in content
  const handleTodoToggle = (lineIndex: number) => {
    const lines = content.split("\n");
    const line = lines[lineIndex];
    if (line.startsWith("- [x]")) {
      lines[lineIndex] = line.replace("- [x]", "- [ ]");
    } else if (line.startsWith("- [ ]")) {
      lines[lineIndex] = line.replace("- [ ]", "- [x]");
    }
    const newContent = lines.join("\n");
    setContent(newContent);
    saveChanges({ content: newContent });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!spark) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <p className="text-ink-light">Spark not found</p>
      </div>
    );
  }

  const isTodo = sparkType === "todo";
  const isJournal = sparkType === "journal";
  const isReminder = sparkType === "reminder";
  const isNote = sparkType === "note";
  const isCompleted = sparkStatus === "completed";

  const selectedTags = tags.filter((t) => selectedTagIds.includes(t.id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-parchment font-body flex flex-col pb-32 relative"
    >
      {/* Header */}
      <header className="px-6 pt-12 pb-2 bg-parchment flex items-center justify-between sticky top-0 z-10">
        {/* Left side: Back + Type selector */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/sparks")}
            className="p-2 -ml-2 rounded-full hover:bg-parchment-dark text-ink"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          {/* Type Selector */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 font-heading font-semibold text-ink text-2xl py-1 hover:text-primary transition-colors"
            >
              <span className="capitalize">{sparkType}</span>
              <ChevronDown
                className={`w-5 h-5 text-ink-light transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-44 bg-white rounded-lg shadow-md border border-border overflow-hidden z-50">
                {sparkTypes.map((type) => {
                  const isSelected = type.id === sparkType;
                  return (
                    <button
                      key={type.id}
                      onClick={() => handleTypeChange(type.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 font-heading text-base font-medium transition-colors ${
                        isSelected
                          ? "bg-parchment-dark text-primary"
                          : "text-ink hover:bg-parchment"
                      }`}
                    >
                      <span>{type.label}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right side: More menu */}
        <div className="relative">
          <button
            onClick={() => setMoreMenuOpen(!moreMenuOpen)}
            className="text-ink-light hover:text-accent transition-colors"
          >
            <MoreVertical className="w-6 h-6" />
          </button>

          {moreMenuOpen && (
            <div className="fixed top-20 right-6 w-48 bg-white rounded-xl shadow-lg border border-border overflow-hidden z-50">
              <button
                onClick={handleArchive}
                className="w-full flex items-center gap-3 px-4 py-3 font-body text-sm transition-colors hover:bg-parchment-dark text-ink"
              >
                <Archive className="w-4 h-4" />
                <span>Archive Spark</span>
              </button>
              <button
                onClick={handleDuplicate}
                className="w-full flex items-center gap-3 px-4 py-3 font-body text-sm transition-colors hover:bg-parchment-dark text-ink"
              >
                <Copy className="w-4 h-4" />
                <span>Duplicate Spark</span>
              </button>
              <button
                onClick={handleShare}
                className="w-full flex items-center gap-3 px-4 py-3 font-body text-sm transition-colors hover:bg-parchment-dark text-ink"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Spark</span>
              </button>
              <button
                onClick={handleSendToSynthesis}
                className="w-full flex items-center gap-3 px-4 py-3 font-body text-sm transition-colors hover:bg-parchment-dark text-primary"
              >
                <OrbAvatar size="sm" className="w-4 h-4" />
                <span>Send to Synthesis</span>
              </button>
              <button
                onClick={() => {
                  setMoreMenuOpen(false);
                  handleDelete();
                }}
                className="w-full flex items-center gap-3 px-4 py-3 font-body text-sm transition-colors hover:bg-parchment-dark text-accent"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Spark</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Meta Fields */}
      <div className="px-6 mb-3 flex flex-wrap gap-1.5">
        {isTodo && (
          <>
            {spark.dueDate && (
              <button className="flex items-center gap-1 px-2 py-1 bg-accent rounded-full hover:bg-accent-dark transition-colors">
                <Calendar className="w-3 h-3 text-white" />
                <span className="text-[11px] font-medium text-white">
                  Due:{" "}
                  {new Date(spark.dueDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </button>
            )}
            <div className="flex items-center gap-1 px-2 py-1 bg-accent rounded-full">
              <CheckCircle className="w-3 h-3 text-white" />
              <span className="text-[11px] font-medium text-white capitalize">
                {sparkStatus}
              </span>
            </div>
          </>
        )}

        {isReminder && (
          <button className="flex items-center gap-1 px-2 py-1 bg-accent rounded-full">
            <Bell className="w-3 h-3 text-white" />
            <span className="text-[11px] font-medium text-white">
              {spark.reminderTime
                ? `Set for ${new Date(spark.reminderTime).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`
                : "Set reminder"}
            </span>
          </button>
        )}

        {isJournal && (
          <div className="flex items-center gap-2 text-ink-light text-sm font-heading italic">
            <PenLine className="w-4 h-4" />
            <span>{formatJournalDate(spark.createdAt)}</span>
          </div>
        )}
      </div>

      {/* Title (Note mode) */}
      {isNote && (
        <div className="px-6 mb-3">
          <textarea
            className="w-full bg-transparent border-none outline-none resize-none font-heading text-3xl font-semibold text-ink placeholder:text-ink-faint pr-2"
            placeholder="Title"
            rows={2}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleBlur}
          />
        </div>
      )}

      {/* Body */}
      {isJournal ? (
        <div
          className="px-6 min-h-[50vh] relative pt-[33px] journal-lines"
        >
          <textarea
            className="w-full h-[60vh] bg-transparent border-none outline-none resize-none font-body text-lg text-ink leading-[40px] placeholder:text-ink-faint placeholder:opacity-50"
            placeholder="Start writing your entry here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onBlur={handleBlur}
          />
        </div>
      ) : isTodo ? (
        <div className="px-6 min-h-[50vh]">
          <div className="space-y-3">
            {content.split("\n").map((line, index) => {
              const isChecked = line.startsWith("- [x]");
              const isCheckable =
                line.startsWith("- [x]") || line.startsWith("- [ ]");
              const text = line.replace(/^- \[[ x]\]\s*/, "");

              if (!isCheckable && line.trim()) {
                return (
                  <div key={index} className="text-ink text-[16px] leading-relaxed">
                    {text || line}
                  </div>
                );
              }

              if (!isCheckable) return null;

              return (
                <div
                  key={index}
                  className="flex items-start gap-3 group"
                >
                  <div
                    className="flex-shrink-0 mt-0.5 cursor-pointer"
                    onClick={() => handleTodoToggle(index)}
                  >
                    {isChecked ? (
                      <div className="w-5 h-5 rounded border-2 border-primary bg-primary flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-white" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded border-2 border-border-dark bg-white group-hover:border-primary transition-colors" />
                    )}
                  </div>
                  {editingTodoIndex === index ? (
                    <input
                      type="text"
                      className="flex-1 text-[16px] leading-relaxed bg-transparent border-b border-primary outline-none font-body text-ink"
                      value={editingTodoText}
                      onChange={(e) => setEditingTodoText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          const lines = content.split("\n");
                          const prefix = lines[index].startsWith("- [x]") ? "- [x] " : "- [ ] ";
                          lines[index] = prefix + editingTodoText;
                          const newContent = lines.join("\n");
                          setContent(newContent);
                          setEditingTodoIndex(null);
                          saveChanges({ content: newContent });
                        } else if (e.key === "Escape") {
                          setEditingTodoIndex(null);
                        }
                      }}
                      onBlur={() => {
                        const lines = content.split("\n");
                        const prefix = lines[index].startsWith("- [x]") ? "- [x] " : "- [ ] ";
                        lines[index] = prefix + editingTodoText;
                        const newContent = lines.join("\n");
                        setContent(newContent);
                        setEditingTodoIndex(null);
                        saveChanges({ content: newContent });
                      }}
                      autoFocus
                    />
                  ) : (
                    <span
                      className={`flex-1 text-[16px] leading-relaxed cursor-pointer ${isChecked ? "text-ink-faint line-through" : "text-ink"}`}
                      onClick={() => {
                        setEditingTodoIndex(index);
                        setEditingTodoText(text);
                      }}
                    >
                      {text}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {/* Add new todo item */}
          <div className="flex items-start gap-3 mt-4">
            <div className="flex-shrink-0 mt-0.5">
              <div className="w-5 h-5 rounded border-2 border-border bg-white opacity-40" />
            </div>
            <input
              type="text"
              className="flex-1 bg-transparent border-none outline-none font-body text-[16px] text-ink leading-relaxed placeholder:text-ink-faint"
              placeholder="Add new item..."
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newTodoText.trim()) {
                  e.preventDefault();
                  const newLine = `- [ ] ${newTodoText.trim()}`;
                  const newContent = content ? (content.endsWith("\n") ? content + newLine : content + "\n" + newLine) : newLine;
                  setContent(newContent);
                  setNewTodoText("");
                  saveChanges({ content: newContent });
                }
              }}
            />
          </div>
        </div>
      ) : (
        <div className="px-6 min-h-[50vh]">
          <textarea
            className="w-full h-[50vh] bg-transparent border-none outline-none resize-none font-body text-[16px] text-ink leading-relaxed placeholder:text-ink-faint"
            placeholder="Start typing..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onBlur={handleBlur}
          />
        </div>
      )}

      {/* Tags Row */}
      <div className="px-6 mb-4">
        <div className="flex flex-wrap gap-1.5">
          {selectedTags.map((tag) => (
            <TagBadge
              key={tag.id}
              name={tag.name}
              color={tag.color}
              icon={tag.icon}
              onRemove={() => handleTagRemove(tag.id)}
            />
          ))}
          <button
            onClick={() => setTagSelectorOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-primary/80 rounded-full hover:bg-primary transition-colors"
          >
            <Plus className="w-3 h-3 text-white" />
            <span className="text-[11px] font-medium text-white">Add</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="px-6 py-4 bg-parchment border-t border-border flex justify-between items-center">
        <div className="text-xs text-ink-faint flex items-center gap-2">
          <Globe className="w-3 h-3" />
          <span>Last edited {formatLastEdited(spark.updatedAt)}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={handleShare} className="p-2 text-ink-light hover:text-primary">
            <Share2 className="w-5 h-5" />
          </button>
          <button onClick={handleSendToSynthesis} className="p-2 text-primary">
            <OrbAvatar size="sm" className="w-5 h-5" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 text-ink-light hover:text-accent"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </footer>

      <BottomNav />

      {/* Tag Selector Modal */}
      <TagSelector
        open={tagSelectorOpen}
        onClose={() => setTagSelectorOpen(false)}
        tags={tags}
        selectedIds={selectedTagIds}
        onToggle={handleTagToggle}
        onCreateTag={handleCreateTag}
      />

      {/* Backdrops for menus */}
      {(dropdownOpen || moreMenuOpen) && (
        <div
          className="fixed inset-0 z-[5]"
          onClick={() => {
            setDropdownOpen(false);
            setMoreMenuOpen(false);
          }}
        />
      )}

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-32 left-1/2 -translate-x-1/2 bg-ink text-white px-4 py-2 rounded-xl text-sm font-body shadow-lg z-50">
          {toastMessage}
        </div>
      )}
    </motion.div>
  );
}
