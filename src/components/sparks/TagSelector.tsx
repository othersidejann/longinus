"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Check,
  Tag as TagLucide,
  Briefcase,
  User,
  Star,
  AlertCircle,
  Book,
  Heart,
  Rocket,
} from "lucide-react";
import * as Icons from "lucide-react";
import type { Tag } from "./SparkCard";

interface TagSelectorProps {
  open: boolean;
  onClose: () => void;
  tags: Tag[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  onCreateTag: (tag: { name: string; color: string; icon: string }) => void;
}

const presetColors = [
  "#2E5A7C",
  "#C46B4A",
  "#4A7A9C",
  "#6B9B7C",
  "#B8765A",
  "#7A7470",
];

const presetIcons = [
  { id: "Tag", icon: TagLucide },
  { id: "Briefcase", icon: Briefcase },
  { id: "User", icon: User },
  { id: "Star", icon: Star },
  { id: "AlertCircle", icon: AlertCircle },
  { id: "Book", icon: Book },
  { id: "Heart", icon: Heart },
  { id: "Rocket", icon: Rocket },
];

export default function TagSelector({
  open,
  onClose,
  tags,
  selectedIds,
  onToggle,
  onCreateTag,
}: TagSelectorProps) {
  const [createExpanded, setCreateExpanded] = useState(false);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState(presetColors[0]);
  const [newIcon, setNewIcon] = useState("Tag");

  const handleCreate = () => {
    if (!newName.trim()) return;
    onCreateTag({
      name: newName.trim(),
      color: newColor,
      icon: newIcon,
    });
    setNewName("");
    setNewColor(presetColors[0]);
    setNewIcon("Tag");
    setCreateExpanded(false);
  };

  return (
    <AnimatePresence>
      {open && (
    <div className="fixed inset-0 z-[60] flex flex-col justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-ink/40"
        onClick={onClose}
      />

      {/* Sheet */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-6 relative z-40 max-h-[75vh] overflow-y-auto"
      >
        {/* Handle bar */}
        <div className="w-12 h-1 bg-border rounded-full mx-auto mb-5" />

        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-heading text-lg font-semibold text-ink">
            Select Tags
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-parchment-dark rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-ink-light" />
          </button>
        </div>

        {/* Tag Grid */}
        <div className="mb-6 flex flex-wrap gap-2">
          {tags.map((tag) => {
            const isSelected = selectedIds.includes(tag.id);
            const TagIcon = (
              Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>
            )[tag.icon] ?? Icons.Tag;
            return (
              <button
                key={tag.id}
                onClick={() => onToggle(tag.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all hover:opacity-90 ${
                  isSelected ? "opacity-100" : "opacity-60"
                }`}
                style={{ backgroundColor: tag.color }}
              >
                <TagIcon className="w-3.5 h-3.5 text-white" />
                <span className="text-[12px] font-medium text-white capitalize">
                  {tag.name}
                </span>
                {isSelected && <Check className="w-3 h-3 text-white ml-0.5" />}
              </button>
            );
          })}
          {tags.length === 0 && (
            <p className="text-sm text-ink-faint">
              No tags yet. Create your first one below.
            </p>
          )}
        </div>

        {/* Create New Tag Section */}
        <div className="border-t border-border pt-5">
          {!createExpanded ? (
            <button
              onClick={() => setCreateExpanded(true)}
              className="w-full flex items-center justify-center gap-2 py-3 text-primary font-body text-sm font-medium hover:bg-parchment rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Tag</span>
            </button>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-body text-xs font-semibold text-ink-light uppercase tracking-wider">
                  Create New Tag
                </h4>
                <button
                  onClick={() => setCreateExpanded(false)}
                  className="p-1.5 hover:bg-parchment-dark rounded-lg transition-colors text-ink-light"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tag Name Input */}
              <div className="mb-3">
                <input
                  type="text"
                  placeholder="Tag name..."
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-parchment border border-border rounded-lg py-2.5 px-3 text-[14px] text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary font-body"
                />
              </div>

              {/* Color & Icon Pickers */}
              <div className="space-y-3 mb-4">
                {/* Color Picker */}
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-ink-light w-12">Color</span>
                  <div className="flex gap-2 flex-1">
                    {presetColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewColor(color)}
                        className={`w-7 h-7 rounded-full border-2 transition-all hover:scale-105 ${
                          newColor === color
                            ? "border-ink scale-105"
                            : "border-white"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Icon Picker */}
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-ink-light w-12">Icon</span>
                  <div className="flex gap-1.5 flex-1 justify-between">
                    {presetIcons.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setNewIcon(option.id)}
                        className={`p-1.5 rounded-lg border-2 transition-all hover:bg-parchment-dark ${
                          newIcon === option.id
                            ? "border-primary bg-parchment-dark"
                            : "border-border"
                        }`}
                      >
                        <option.icon
                          className={`w-4 h-4 ${newIcon === option.id ? "text-primary" : "text-ink-light"}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Create Button */}
              <button
                onClick={handleCreate}
                disabled={!newName.trim()}
                className="w-full bg-primary text-white font-body py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-3.5 h-3.5" />
                Create Tag
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
}
