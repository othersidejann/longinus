"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronDown,
  Filter,
  Calendar,
  Tag as TagIcon,
  Check,
  Sun,
  CalendarDays,
  CalendarClock,
  ArrowRight,
  Loader2,
} from "lucide-react";
import type { Tag } from "./SparkCard";
import OrbAvatar from "@/components/ui/OrbAvatar";
import CalendarPicker from "./CalendarPicker";

export interface Filters {
  type?: string;
  tagIds: string[];
  timeRange?: string;
  sourceType?: string;
  dateFrom?: string;
  dateTo?: string;
}

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: Filters;
  onApply: (f: Filters) => void;
  tags: Tag[];
  onSearchChange?: (q: string) => void;
}

const typeOptions = [
  { value: undefined, label: "All Sparks" },
  { value: "note", label: "Notes" },
  { value: "todo", label: "Todos" },
  { value: "journal", label: "Journal" },
  { value: "draft", label: "Drafts" },
];

const timePresets = [
  { value: "today", label: "Today", icon: Sun },
  { value: "this_week", label: "This Week", icon: CalendarDays },
  { value: "last_7", label: "Last 7 Days", icon: Calendar },
  { value: "last_30", label: "Last 30 Days", icon: CalendarClock },
];

export default function FilterDrawer({
  open,
  onClose,
  filters,
  onApply,
  tags,
  onSearchChange,
}: FilterDrawerProps) {
  const [localFilters, setLocalFilters] = useState<Filters>(filters);
  const [typeExpanded, setTypeExpanded] = useState(true);
  const [tagsExpanded, setTagsExpanded] = useState(true);
  const [timeExpanded, setTimeExpanded] = useState(true);
  const [smartFilterOpen, setSmartFilterOpen] = useState(false);
  const [smartQuery, setSmartQuery] = useState("");
  const [smartLoading, setSmartLoading] = useState(false);

  // Sync local state when drawer opens
  useEffect(() => {
    if (open) {
      setLocalFilters(filters);
    }
  }, [open, filters]);

  const handleClose = () => {
    onClose();
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const toggleType = (value: string | undefined) => {
    setLocalFilters((prev) => ({
      ...prev,
      type: prev.type === value ? undefined : value,
    }));
  };

  const toggleTag = (tagId: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      tagIds: prev.tagIds.includes(tagId)
        ? prev.tagIds.filter((id) => id !== tagId)
        : [...prev.tagIds, tagId],
    }));
  };

  const setTimeRange = (value: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      timeRange: prev.timeRange === value ? undefined : value,
      dateFrom: undefined,
      dateTo: undefined,
    }));
  };

  const handleCalendarChange = (from: string | undefined, to: string | undefined) => {
    setLocalFilters((prev) => ({
      ...prev,
      dateFrom: from,
      dateTo: to,
      timeRange: undefined,
    }));
  };

  const handleSmartFilter = async () => {
    if (!smartQuery.trim()) return;
    setSmartLoading(true);
    try {
      const res = await fetch("/api/sparks/smart-filter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: smartQuery }),
      });
      if (!res.ok) throw new Error("Smart filter failed");
      const data = await res.json();

      const newFilters: Filters = {
        type: data.type || undefined,
        tagIds: data.tagIds || [],
        timeRange: data.timeRange || undefined,
        sourceType: undefined,
        dateFrom: undefined,
        dateTo: undefined,
      };
      onApply(newFilters);
      if (data.search && onSearchChange) {
        onSearchChange(data.search);
      }
      setSmartQuery("");
      setSmartFilterOpen(false);
      onClose();
    } catch (err) {
      console.error("Smart filter error:", err);
    } finally {
      setSmartLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
    <div className="fixed inset-0 z-[60] flex items-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-black/40"
        onClick={handleClose}
      />

      {/* Drawer */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative w-full bg-parchment rounded-t-3xl max-h-[80vh] overflow-y-auto shadow-[0_-8px_32px_rgba(0,0,0,0.12)]"
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1.5 bg-border rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 pb-3 border-b border-border">
          <h2 className="font-heading text-xl font-semibold text-ink">
            Filters
          </h2>
          <button
            onClick={handleClose}
            className="text-ink-light hover:text-primary transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Filter Sections */}
        <div className="p-4 space-y-4">
          {/* Type Filter */}
          <div>
            <button
              className="flex items-center justify-between w-full mb-2"
              onClick={() => setTypeExpanded(!typeExpanded)}
            >
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                <span className="font-body font-semibold text-ink text-sm">
                  Type
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-ink-light transition-transform ${typeExpanded ? "rotate-180" : ""}`}
              />
            </button>
            {typeExpanded && (
              <div className="space-y-0.5">
                {typeOptions.map((option) => {
                  const isSelected = localFilters.type === option.value;
                  return (
                    <button
                      key={option.label}
                      onClick={() => toggleType(option.value)}
                      className="w-full flex items-center justify-between px-2 py-2 rounded-lg transition-colors hover:bg-white/50"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                            isSelected
                              ? "bg-primary border-primary"
                              : "border-border"
                          }`}
                        >
                          {isSelected && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <span
                          className={`text-xs font-medium ${isSelected ? "text-primary" : "text-ink"}`}
                        >
                          {option.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Tags Filter */}
          <div>
            <button
              className="flex items-center justify-between w-full mb-2"
              onClick={() => setTagsExpanded(!tagsExpanded)}
            >
              <div className="flex items-center gap-2">
                <TagIcon className="w-4 h-4 text-primary" />
                <span className="font-body font-semibold text-ink text-sm">
                  Tags
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-ink-light transition-transform ${tagsExpanded ? "rotate-180" : ""}`}
              />
            </button>
            {tagsExpanded && (
              <div className="space-y-0.5">
                {tags.map((tag) => {
                  const isSelected = localFilters.tagIds.includes(tag.id);
                  return (
                    <button
                      key={tag.id}
                      onClick={() => toggleTag(tag.id)}
                      className="w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-colors hover:bg-white/50"
                    >
                      <div
                        className="w-4 h-4 rounded-md border-2 flex items-center justify-center flex-shrink-0"
                        style={{
                          borderColor: isSelected ? tag.color : "#E8E4DF",
                        }}
                      >
                        {isSelected && (
                          <Check
                            className="w-3 h-3"
                            style={{ color: tag.color }}
                          />
                        )}
                      </div>
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: tag.color }}
                      />
                      <span className="text-xs font-medium text-ink capitalize">
                        {tag.name}
                      </span>
                    </button>
                  );
                })}
                {tags.length === 0 && (
                  <p className="text-xs text-ink-faint px-2 py-2">
                    No tags created yet
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Time Range Filter */}
          <div>
            <button
              className="flex items-center justify-between w-full mb-2"
              onClick={() => setTimeExpanded(!timeExpanded)}
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-green" />
                <span className="font-body font-semibold text-ink text-sm">
                  Time Range
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-ink-light transition-transform ${timeExpanded ? "rotate-180" : ""}`}
              />
            </button>
            {timeExpanded && (
              <div className="space-y-3">
                <CalendarPicker
                  dateFrom={localFilters.dateFrom}
                  dateTo={localFilters.dateTo}
                  onChange={handleCalendarChange}
                />
                <div className="grid grid-cols-2 gap-1.5">
                {timePresets.map((preset) => {
                  const isSelected = localFilters.timeRange === preset.value;
                  return (
                    <button
                      key={preset.value}
                      onClick={() => setTimeRange(preset.value)}
                      className={`flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-medium rounded-lg transition-all ${
                        isSelected
                          ? "bg-green text-white shadow-sm"
                          : "bg-white border border-border text-ink hover:border-green hover:bg-parchment-dark"
                      }`}
                    >
                      <preset.icon className="w-3.5 h-3.5" />
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
                </div>
              </div>
            )}
          </div>

          {/* Smart Filter */}
          <div className="px-4 pb-4">
            {!smartFilterOpen ? (
              <button
                onClick={() => setSmartFilterOpen(true)}
                className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl text-primary border-2 border-primary hover:bg-primary/5 transition-colors"
              >
                <OrbAvatar size="sm" />
                <span className="font-body font-semibold">Smart Filter</span>
              </button>
            ) : (
              <div className="border-2 border-primary rounded-2xl p-3">
                <div className="flex items-center gap-2 mb-2">
                  <OrbAvatar size="sm" />
                  <span className="font-body text-sm font-semibold text-primary">
                    AI Smart Filter
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="e.g. show me urgent todos from this week"
                    value={smartQuery}
                    onChange={(e) => setSmartQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && smartQuery.trim()) {
                        handleSmartFilter();
                      }
                    }}
                    className="flex-1 bg-parchment border border-border rounded-lg py-2 px-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary font-body"
                    disabled={smartLoading}
                  />
                  <button
                    onClick={handleSmartFilter}
                    disabled={!smartQuery.trim() || smartLoading}
                    className="p-2 bg-primary text-white rounded-lg disabled:opacity-40 hover:bg-primary-dark transition-colors"
                  >
                    {smartLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Apply Button */}
        <div className="px-4 pb-6">
          <button
            onClick={handleApply}
            className="w-full bg-primary text-white font-body font-semibold py-3 rounded-xl hover:bg-primary-dark transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
}
