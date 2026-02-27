interface OrbAvatarProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  pulse?: boolean;
}

const sizeMap = {
  sm: "w-6 h-6",
  md: "w-10 h-10",
  lg: "w-16 h-16",
  xl: "w-20 h-20",
};

export default function OrbAvatar({
  size = "md",
  className = "",
  pulse = false,
}: OrbAvatarProps) {
  return (
    <div
      className={`rounded-full orb-crystal-sapphire ${sizeMap[size]} ${
        pulse ? "animate-pulse" : ""
      } ${className}`}
    />
  );
}
