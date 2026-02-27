"use client";

import { usePathname, useRouter } from "next/navigation";
import { Rss, Library, Settings } from "lucide-react";

const tabs = [
  { href: "/feed", label: "Feed", icon: Rss },
  {
    href: "/synthesis",
    label: "Synthesis",
    icon: null, // uses orb
  },
  { href: "/sparks", label: "Sparks", icon: Library },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border px-6 py-3 pb-6 z-50 flex justify-between items-center shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
      {tabs.map((tab) => {
        const isActive = pathname.startsWith(tab.href);
        return (
          <button
            key={tab.href}
            onClick={() => router.push(tab.href)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? "text-primary" : "text-ink-light hover:text-primary"
            }`}
          >
            {tab.icon ? (
              <tab.icon className="w-6 h-6" />
            ) : (
              <div
                className="w-6 h-6 rounded-full orb-crystal-sapphire"
              />
            )}
            <span className="font-body text-xs font-medium">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
