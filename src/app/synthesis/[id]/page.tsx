"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { useChat } from "ai/react";
import {
  ArrowLeft,
  Paperclip,
  Send,
  MoreVertical,
  Trash2,
  X,
} from "lucide-react";
import OrbAvatar from "@/components/ui/OrbAvatar";
import ChatBubble from "@/components/synthesis/ChatBubble";
import ContextSelector from "@/components/synthesis/ContextSelector";
import { useAuth } from "@/hooks/useAuth";

interface ConversationData {
  id: string;
  title: string;
  messages: Array<{
    id: string;
    role: "user" | "assistant";
    content: string;
    createdAt: string;
  }>;
}

export default function SynthesisChatPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;

  const [conversation, setConversation] = useState<ConversationData | null>(
    null,
  );
  const [loadingConv, setLoadingConv] = useState(true);
  const [contextOpen, setContextOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contextIds, setContextIds] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading: isStreaming,
    setMessages,
  } = useChat({
    api: `/api/synthesis/${id}/chat`,
    body: { contextIds },
    onFinish: () => {
      // Clear context after sending
      setContextIds([]);
    },
  });

  // Pre-populate context from URL search params
  useEffect(() => {
    const contextId = searchParams.get("contextId");
    if (contextId) {
      setContextIds([contextId]);
    }
  }, [searchParams]);

  // Load conversation data
  useEffect(() => {
    if (authLoading || !user) return;

    fetch(`/api/synthesis/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data: ConversationData) => {
        setConversation(data);
        // Load existing messages into useChat
        if (data.messages.length > 0) {
          setMessages(
            data.messages.map((m) => ({
              id: m.id,
              role: m.role,
              content: m.content,
              createdAt: new Date(m.createdAt),
            })),
          );
        }
      })
      .catch(() => {
        router.push("/synthesis");
      })
      .finally(() => setLoadingConv(false));
  }, [authLoading, user, id, router, setMessages]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  async function handleDelete() {
    if (!confirm("Delete this conversation?")) return;
    await fetch(`/api/synthesis/${id}`, { method: "DELETE" });
    router.push("/synthesis");
  }

  function handleContextSelect(ids: string[]) {
    setContextIds(ids);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    handleSubmit(e);
  }

  if (authLoading || loadingConv) {
    return (
      <div className="min-h-screen bg-parchment font-body flex items-center justify-center">
        <OrbAvatar size="lg" pulse />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment font-body flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-parchment border-b border-border px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => router.push("/synthesis")}
          className="p-2 hover:bg-parchment-dark rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-ink" />
        </button>

        <h1 className="font-heading text-lg font-semibold text-ink flex-1 truncate">
          {conversation?.title || "Conversation"}
        </h1>

        <button
          onClick={() => setContextOpen(true)}
          className={`p-2 rounded-full transition-colors ${
            contextIds.length > 0
              ? "bg-primary/10 text-primary"
              : "hover:bg-parchment-dark text-ink-light"
          }`}
        >
          <Paperclip className="w-5 h-5" />
          {contextIds.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-white text-[10px] rounded-full flex items-center justify-center font-bold">
              {contextIds.length}
            </span>
          )}
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-parchment-dark rounded-full transition-colors"
          >
            <MoreVertical className="w-5 h-5 text-ink-light" />
          </button>

          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.12)] border border-border z-50 min-w-[160px] py-1">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    handleDelete();
                  }}
                  className="w-full px-4 py-3 text-left font-body text-sm text-accent hover:bg-parchment flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Messages area */}
      <main className="flex-1 overflow-y-auto px-4 py-6 pb-24">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <OrbAvatar size="lg" className="mb-4" />
            <h3 className="font-heading text-lg font-semibold text-ink mb-2">
              Start a Conversation
            </h3>
            <p className="font-body text-ink-light text-center max-w-xs">
              Ask me anything about your notes, todos, or feed entries. You can
              attach context using the paperclip icon.
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={{
              role: msg.role as "user" | "assistant",
              content: msg.content,
              createdAt: msg.createdAt
                ? new Date(msg.createdAt).toISOString()
                : undefined,
            }}
          />
        ))}

        {/* Thinking indicator */}
        {isStreaming &&
          messages.length > 0 &&
          messages[messages.length - 1].role === "user" && (
            <div className="flex justify-start mb-6">
              <div className="bg-parchment-dark border border-border px-5 py-4 rounded-2xl rounded-tl-sm flex items-center gap-3 shadow-sm">
                <OrbAvatar size="sm" pulse />
                <span className="font-body text-sm text-ink-light italic">
                  Thinking...
                </span>
              </div>
            </div>
          )}

        <div ref={messagesEndRef} />
      </main>

      {/* Context badge */}
      {contextIds.length > 0 && (
        <div className="px-4 pb-1">
          <div className="bg-primary/10 text-primary text-xs font-body font-medium px-3 py-1.5 rounded-full inline-flex items-center gap-1">
            {contextIds.length} item{contextIds.length !== 1 && "s"} attached
            <button
              onClick={() => setContextIds([])}
              className="ml-1 hover:text-primary-dark"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Input bar */}
      <div className="sticky bottom-0 bg-parchment p-3 border-t border-border z-20">
        <form
          onSubmit={onSubmit}
          className="max-w-lg mx-auto bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.08)] flex items-center p-1.5 border border-border"
        >
          <button
            type="button"
            onClick={() => setContextOpen(true)}
            className="p-2 text-ink-light hover:text-primary transition-colors rounded-full hover:bg-parchment-dark flex items-center justify-center"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Write a letter to your data..."
            className="flex-1 bg-transparent border-none outline-none font-body text-ink px-3 py-2 placeholder:text-ink-faint"
          />

          <button
            type="submit"
            disabled={!input.trim() || isStreaming}
            className="p-2 h-10 hover:bg-parchment-dark rounded-xl transition-colors flex items-center justify-center relative disabled:opacity-40"
          >
            <div className="w-8 h-8 rounded-full orb-crystal-sapphire" />
            <Send className="w-4 h-4 text-white absolute" />
          </button>
        </form>
      </div>

      {/* Context selector sheet */}
      <ContextSelector
        open={contextOpen}
        onClose={() => setContextOpen(false)}
        onSelect={handleContextSelect}
      />
    </div>
  );
}
