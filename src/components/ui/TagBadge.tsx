import * as Icons from "lucide-react";

interface TagBadgeProps {
  name: string;
  color: string;
  icon?: string;
  onRemove?: () => void;
  compact?: boolean;
}

export default function TagBadge({
  name,
  color,
  icon = "Tag",
  onRemove,
  compact = false,
}: TagBadgeProps) {
  const iconsMap: Record<string, React.ComponentType<{ className?: string }>> = {};
  for (const [key, val] of Object.entries(Icons)) {
    if (typeof val === "function") {
      iconsMap[key] = val as React.ComponentType<{ className?: string }>;
    }
  }
  const IconComponent = iconsMap[icon] ?? Icons.Tag;

  if (compact) {
    return (
      <span
        className="px-2 py-0.5 rounded-full text-[11px] font-medium capitalize text-white"
        style={{ backgroundColor: color }}
      >
        {name}
      </span>
    );
  }

  return (
    <span
      className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:opacity-90 transition-colors"
      style={{ backgroundColor: color }}
    >
      <IconComponent className="w-3 h-3 text-white" />
      <span className="text-[11px] font-medium text-white capitalize">
        {name}
      </span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-0.5 text-white/70 group-hover:text-white"
        >
          <Icons.X className="w-2.5 h-2.5" />
        </button>
      )}
    </span>
  );
}
