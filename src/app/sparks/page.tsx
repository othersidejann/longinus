"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  ArrowDownUp,
  XCircle,
  X,
  CheckSquare,
  Calendar,
} from "lucide-react";
import { motion } from "framer-motion";
import BottomNav from "@/components/ui/BottomNav";
import FAB from "@/components/ui/FAB";
import SparkCard from "@/components/sparks/SparkCard";
import FilterDrawer, {
  type Filters,
} from "@/components/sparks/FilterDrawer";
import type { Spark, Tag } from "@/components/sparks/SparkCard";

const defaultFilters: Filters = {
  type: undefined,
  tagIds: [],
  timeRange: undefined,
  sourceType: undefined,
  dateFrom: undefined,
  dateTo: undefined,
};

export default function SparksPage() {
  const router = useRouter();
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest" | "updated" | "alpha">("newest");
  const [showSortMenu, setShowSortMenu] = useState(false);

  const hasActiveFilters =
    !!filters.type ||
    filters.tagIds.length > 0 ||
    !!filters.timeRange ||
    !!filters.sourceType ||
    !!filters.dateFrom ||
    !!filters.dateTo;

  const fetchSparks = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filters.type) params.set("type", filters.type);
      if (searchQuery) params.set("search", searchQuery);
      if (filters.tagIds.length === 1)
        params.set("tag", filters.tagIds[0]);
      if (filters.dateFrom) params.set("dateFrom", filters.dateFrom);
      if (filters.dateTo) params.set("dateTo", filters.dateTo);
      params.set("sort", sortOrder);
      params.set("limit", "50");

      const res = await fetch(`/api/sparks?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch sparks");

      const data = await res.json();
      setSparks(data.sparks);
      setTotal(data.total);
    } catch (err) {
      console.error("Error fetching sparks:", err);
    } finally {
      setLoading(false);
    }
  }, [filters, searchQuery, sortOrder]);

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
    fetchSparks();
    fetchTags();
  }, [fetchSparks, fetchTags]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSparks();
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, fetchSparks]);

  const handleCreateSpark = async () => {
    try {
      const res = await fetch("/api/sparks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "note",
          title: "Untitled Spark",
          content: "",
        }),
      });
      if (!res.ok) throw new Error("Failed to create spark");
      const spark = await res.json();
      router.push(`/sparks/${spark.id}`);
    } catch (err) {
      console.error("Error creating spark:", err);
    }
  };

  const handleApplyFilters = (newFilters: Filters) => {
    setFilters(newFilters);
  };

  const clearAllFilters = () => {
    setFilters(defaultFilters);
    setSearchQuery("");
  };

  const removeTypeFilter = () => {
    setFilters((prev) => ({ ...prev, type: undefined }));
  };

  const removeTagFilter = (tagId: string) => {
    setFilters((prev) => ({
      ...prev,
      tagIds: prev.tagIds.filter((id) => id !== tagId),
    }));
  };

  const removeTimeFilter = () => {
    setFilters((prev) => ({ ...prev, timeRange: undefined }));
  };

  const getTypeLabel = (type: string) => {
    const map: Record<string, string> = {
      note: "Notes",
      todo: "Todos",
      journal: "Journal",
      reminder: "Reminders",
      draft: "Drafts",
    };
    return map[type] ?? type;
  };

  const getTimeLabel = (time: string) => {
    const map: Record<string, string> = {
      today: "Today",
      this_week: "This Week",
      last_7: "Last 7 Days",
      last_30: "Last 30 Days",
    };
    return map[time] ?? time;
  };

  // Filter sparks client-side for multi-tag filtering (API supports single tag only)
  const filteredSparks =
    filters.tagIds.length > 1
      ? sparks.filter((spark) =>
          filters.tagIds.every((tagId) =>
            spark.tags.some((t) => t.id === tagId),
          ),
        )
      : sparks;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-parchment font-body pb-24"
    >
      {/* Filter Drawer */}
      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        onApply={handleApplyFilters}
        tags={tags}
        onSearchChange={setSearchQuery}
      />

      {/* Header */}
      <header className="px-6 pt-12 pb-4 bg-parchment sticky top-0 z-10">
        <div className="flex justify-between items-end mb-4">
          <h1 className="font-heading text-3xl font-semibold text-ink">
            Sparks
          </h1>
          <div className="relative">
            <button
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="text-primary font-medium text-sm flex items-center gap-1"
            >
              <ArrowDownUp className="w-4 h-4" /> Sort
            </button>
            {showSortMenu && (
              <div className="absolute top-full right-0 mt-2 w-40 bg-white rounded-lg shadow-md border border-border overflow-hidden z-50">
                {(
                  [
                    { value: "newest", label: "Newest First" },
                    { value: "oldest", label: "Oldest First" },
                    { value: "updated", label: "Last Updated" },
                    { value: "alpha", label: "Alphabetical" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setSortOrder(opt.value);
                      setShowSortMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-parchment-dark ${
                      sortOrder === opt.value
                        ? "text-primary font-semibold bg-parchment-dark"
                        : "text-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 relative">
            <Search
              className={`w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors ${
                searchQuery ? "text-primary" : "text-ink-faint"
              }`}
            />
            <input
              type="text"
              placeholder="Search notes, todos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-border rounded-xl py-3.5 pl-12 pr-4 text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-3 bg-white rounded-xl border border-border text-ink-light hover:text-primary hover:border-primary transition-colors relative"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {hasActiveFilters && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-white" />
            )}
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="px-6">
        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-3">
            {filters.type && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 rounded-full">
                <CheckSquare className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-medium text-primary">
                  {getTypeLabel(filters.type)}
                </span>
                <button
                  onClick={removeTypeFilter}
                  className="ml-1 text-primary hover:text-primary-dark"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {filters.tagIds.map((tagId) => {
              const tag = tags.find((t) => t.id === tagId);
              if (!tag) return null;
              return (
                <div
                  key={tagId}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: `${tag.color}10` }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: tag.color }}
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: tag.color }}
                  >
                    {tag.name}
                  </span>
                  <button
                    onClick={() => removeTagFilter(tagId)}
                    className="ml-1"
                    style={{ color: tag.color }}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              );
            })}

            {filters.timeRange && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green/10 rounded-full">
                <Calendar className="w-3.5 h-3.5 text-green" />
                <span className="text-xs font-medium text-green">
                  {getTimeLabel(filters.timeRange)}
                </span>
                <button
                  onClick={removeTimeFilter}
                  className="ml-1 text-green"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            <button
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-parchment rounded-full text-ink-light hover:text-primary transition-colors"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Clear All</span>
            </button>
          </div>
        )}

        {/* Results Count */}
        {!loading && (hasActiveFilters || searchQuery) && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-ink-light">
              Showing{" "}
              <span className="font-semibold text-ink">
                {filteredSparks.length}
              </span>{" "}
              sparks
            </p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center h-[40vh]">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredSparks.length === 0 && !searchQuery && !hasActiveFilters && (
          <div className="flex flex-col items-center justify-center h-[50vh] px-8 text-center">
            <div className="w-40 h-40 bg-parchment-dark rounded-full mb-6 flex items-center justify-center border-4 border-white shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
              <span className="text-6xl">📓</span>
            </div>
            <h2 className="font-heading text-2xl font-semibold text-ink mb-3">
              Your Library is Empty
            </h2>
            <p className="font-body text-ink-light mb-6">
              Capture your first thought, idea, or task to get started.
            </p>
          </div>
        )}

        {/* No Results from Search/Filter */}
        {!loading && filteredSparks.length === 0 && (searchQuery || hasActiveFilters) && (
          <div className="flex flex-col items-center justify-center h-[40vh] px-8 text-center">
            <Search className="w-12 h-12 text-ink-faint mb-4" />
            <h2 className="font-heading text-xl font-semibold text-ink mb-2">
              No sparks found
            </h2>
            <p className="font-body text-ink-light text-sm">
              Try adjusting your search or filters.
            </p>
          </div>
        )}

        {/* Spark Cards */}
        {!loading && filteredSparks.length > 0 && (
          <div className="space-y-1">
            {filteredSparks.map((spark, i) => (
              <motion.div
                key={spark.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: i * 0.04 }}
              >
                <SparkCard
                  spark={spark}
                  searchQuery={searchQuery || undefined}
                  onClick={() => router.push(`/sparks/${spark.id}`)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
      <FAB onClick={handleCreateSpark} />

      {/* Backdrop for sort menu */}
      {showSortMenu && (
        <div
          className="fixed inset-0 z-[5]"
          onClick={() => setShowSortMenu(false)}
        />
      )}
    </motion.div>
  );
}
