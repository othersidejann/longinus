import OrbAvatar from "@/components/ui/OrbAvatar";

interface ChatBubbleProps {
  message: {
    role: "user" | "assistant";
    content: string;
    createdAt?: string;
  };
}

function formatTime(dateStr?: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex mb-6 ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] p-5 rounded-2xl shadow-sm relative ${
          isUser
            ? "bg-white border-2 border-primary rounded-tr-sm"
            : "bg-parchment-dark rounded-tl-sm border border-border"
        }`}
      >
        {!isUser && (
          <div className="absolute -top-3 -left-3 border-2 border-parchment rounded-full">
            <OrbAvatar size="sm" />
          </div>
        )}
        <p
          className="font-body text-[15px] leading-relaxed text-ink whitespace-pre-wrap"
        >
          {message.content}
        </p>
        {message.createdAt && (
          <p
            className={`font-body text-xs mt-2 ${
              isUser ? "text-ink-faint text-right" : "text-ink-faint"
            }`}
          >
            {formatTime(message.createdAt)}
          </p>
        )}
      </div>
    </div>
  );
}
