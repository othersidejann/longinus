"use client";

const TAG_COLORS = {
  primaryBlue: "#2E5A7C",
  accent: "#C46B4A",
  green: "#6B9B7C",
  gray: "#7A7470",
};

interface HeatmapEntry {
  date: string;
  count: number;
  tags: Record<string, number>;
}

interface HeatmapProps {
  entries: HeatmapEntry[];
}

function getDominantTag(tags: Record<string, number>): string | null {
  let maxCount = 0;
  let dominant: string | null = null;
  for (const [tag, count] of Object.entries(tags)) {
    if (count > maxCount) {
      maxCount = count;
      dominant = tag;
    }
  }
  return dominant;
}

function getTagColor(tag: string | null): string | null {
  if (!tag) return null;
  const lower = tag.toLowerCase();
  if (
    lower.includes("work") ||
    lower.includes("professional") ||
    lower.includes("communication")
  )
    return TAG_COLORS.primaryBlue;
  if (lower.includes("urgent") || lower.includes("priority"))
    return TAG_COLORS.accent;
  if (
    lower.includes("personal") ||
    lower.includes("health") ||
    lower.includes("research") ||
    lower.includes("learning")
  )
    return TAG_COLORS.green;
  return TAG_COLORS.gray;
}

function getActivityLevel(count: number): number {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 8) return 3;
  return 4;
}

function getCellColor(level: number, tagColor: string | null): string {
  if (level === 0 || !tagColor) return "#E8E4DF";
  const opacity = 0.3 + level * 0.15;
  return (
    tagColor +
    Math.round(opacity * 255)
      .toString(16)
      .padStart(2, "0")
  );
}

export default function Heatmap({ entries }: HeatmapProps) {
  const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

  // Build a 35-cell grid (5 weeks x 7 days) from the entries
  // Pad entries to fill the grid if needed
  const cells: Array<{ level: number; tagColor: string | null; date: string }> =
    [];

  for (let i = 0; i < 35; i++) {
    if (i < entries.length) {
      const entry = entries[i];
      const dominant = getDominantTag(entry.tags);
      const color = getTagColor(dominant);
      const level = getActivityLevel(entry.count);
      cells.push({ level, tagColor: color, date: entry.date });
    } else {
      cells.push({ level: 0, tagColor: null, date: "" });
    }
  }

  return (
    <div className="mb-6">
      {/* Day labels */}
      <div className="flex gap-1.5 mb-2">
        {dayLabels.map((day, i) => (
          <div key={i} className="w-8 text-center">
            <span className="text-[10px] font-medium text-ink-light">
              {day}
            </span>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell, i) => (
          <div
            key={i}
            className="w-8 h-8 rounded-md transition-transform hover:scale-110 flex items-center justify-center"
            style={{
              backgroundColor: getCellColor(cell.level, cell.tagColor),
              boxShadow:
                cell.level > 0 ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
            title={cell.date ? `${cell.date}: ${entries[i]?.count ?? 0} items` : ""}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-4 flex-wrap">
        <div className="flex items-center gap-1.5">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: TAG_COLORS.primaryBlue }}
          />
          <span className="text-xs text-ink-light">Work</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: TAG_COLORS.accent }}
          />
          <span className="text-xs text-ink-light">Urgent</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: TAG_COLORS.green }}
          />
          <span className="text-xs text-ink-light">Personal</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: TAG_COLORS.gray }}
          />
          <span className="text-xs text-ink-light">Other</span>
        </div>
      </div>
    </div>
  );
}
