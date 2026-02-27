"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Database,
  Mic,
  User,
  ChevronRight,
  Zap,
  Upload,
  FileSpreadsheet,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react";
import BottomNav from "@/components/ui/BottomNav";
import { useAuth } from "@/hooks/useAuth";

type Section = "aiConfig" | "dataSources" | "capturePreferences" | "account";

interface UploadResult {
  imported: number;
  errors: string[];
}

export default function SettingsPage() {
  const { loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [expanded, setExpanded] = useState<Section | null>(null);

  // AI Config state
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  // CSV Upload state
  const [feedUploading, setFeedUploading] = useState(false);
  const [feedResult, setFeedResult] = useState<UploadResult | null>(null);
  const [sparksUploading, setSparksUploading] = useState(false);
  const [sparksResult, setSparksResult] = useState<UploadResult | null>(null);
  const feedFileRef = useRef<HTMLInputElement>(null);
  const sparksFileRef = useRef<HTMLInputElement>(null);

  // Capture Preferences state (localStorage)
  const [defaultWidgetType, setDefaultWidgetType] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("longinus-default-widget") || "note";
    }
    return "note";
  });
  const [smartParsing, setSmartParsing] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("longinus-smart-parsing") !== "false";
    }
    return true;
  });

  // Export state
  const [exporting, setExporting] = useState(false);

  function toggleSection(section: Section) {
    setExpanded((prev) => (prev === section ? null : section));
  }

  async function testConnection() {
    setTestingConnection(true);
    setConnectionStatus("idle");
    try {
      const res = await fetch("/api/feed/glance");
      if (res.ok) {
        setConnectionStatus("success");
      } else {
        setConnectionStatus("error");
      }
    } catch {
      setConnectionStatus("error");
    }
    setTestingConnection(false);
  }

  async function uploadCSV(type: "feed" | "sparks", file: File) {
    const setUploading = type === "feed" ? setFeedUploading : setSparksUploading;
    const setResult = type === "feed" ? setFeedResult : setSparksResult;

    setUploading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", type);

      const res = await fetch("/api/upload/csv", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setResult(data);
    } catch (err) {
      setResult({
        imported: 0,
        errors: [err instanceof Error ? err.message : "Upload failed"],
      });
    }
    setUploading(false);
  }

  function handleFileChange(
    type: "feed" | "sparks",
    e: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = e.target.files?.[0];
    if (file) {
      uploadCSV(type, file);
    }
    // Reset the input so the same file can be re-uploaded
    e.target.value = "";
  }

  function updateDefaultWidget(type: string) {
    setDefaultWidgetType(type);
    localStorage.setItem("longinus-default-widget", type);
  }

  function toggleSmartParsing() {
    const newVal = !smartParsing;
    setSmartParsing(newVal);
    localStorage.setItem("longinus-smart-parsing", String(newVal));
  }

  async function exportData() {
    setExporting(true);
    try {
      const res = await fetch("/api/sparks?limit=9999");
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `longinus-export-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export failed:", err);
    }
    setExporting(false);
  }

  async function handleSignOut() {
    await logout();
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-parchment font-body flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  const widgetTypes = ["note", "todo", "journal", "reminder"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-parchment font-body pb-32"
    >
      {/* Header */}
      <header className="px-6 pt-12 pb-6 bg-parchment">
        <h1 className="font-heading text-3xl font-semibold text-ink">
          Settings
        </h1>
      </header>

      {/* Content */}
      <main className="px-0">
        {/* AI Configuration */}
        <div className="mb-6">
          <button
            onClick={() => toggleSection("aiConfig")}
            className="w-full px-6 py-4 flex items-center justify-between cursor-pointer bg-parchment"
          >
            <div className="flex items-center gap-3">
              <Cpu className="w-6 h-6 text-primary" />
              <h3 className="font-heading text-lg font-semibold text-ink">
                AI Configuration
              </h3>
            </div>
            <ChevronRight
              className={`w-5 h-5 text-ink-light transition-transform ${
                expanded === "aiConfig" ? "rotate-90" : ""
              }`}
            />
          </button>
          <AnimatePresence>
          {expanded === "aiConfig" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-b border-border overflow-hidden"
            >
              {/* Model Info */}
              <div className="px-6 py-5 border-b border-border flex justify-between items-center">
                <span className="text-sm font-medium text-ink">
                  Model
                </span>
                <span className="text-sm text-ink-light">
                  Gemini Flash
                </span>
              </div>

              <div className="px-6 py-5 border-b border-border">
                <p className="text-xs text-ink-light">
                  The API key is configured server-side via the
                  GOOGLE_GENERATIVE_AI_API_KEY environment variable.
                </p>
              </div>

              {/* Test Connection Button */}
              <div className="px-6 py-5">
                <button
                  onClick={testConnection}
                  disabled={testingConnection}
                  className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors disabled:opacity-60"
                >
                  {testingConnection ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Zap className="w-4 h-4" />
                  )}
                  {testingConnection ? "Testing..." : "Test Connection"}
                </button>
                {connectionStatus === "success" && (
                  <div className="mt-3 flex items-center gap-2 text-green text-sm">
                    <Check className="w-4 h-4" />
                    Connection successful
                  </div>
                )}
                {connectionStatus === "error" && (
                  <div className="mt-3 flex items-center gap-2 text-accent text-sm">
                    <AlertCircle className="w-4 h-4" />
                    Connection failed. Check your API key.
                  </div>
                )}
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>

        {/* Data Sources */}
        <div className="mb-6">
          <button
            onClick={() => toggleSection("dataSources")}
            className="w-full px-6 py-4 flex items-center justify-between cursor-pointer bg-parchment"
          >
            <div className="flex items-center gap-3">
              <Database className="w-6 h-6 text-primary" />
              <h3 className="font-heading text-lg font-semibold text-ink">
                Data Sources
              </h3>
            </div>
            <ChevronRight
              className={`w-5 h-5 text-ink-light transition-transform ${
                expanded === "dataSources" ? "rotate-90" : ""
              }`}
            />
          </button>
          <AnimatePresence>
          {expanded === "dataSources" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-b border-border overflow-hidden"
            >
              {/* Feed Entries CSV Upload */}
              <div className="px-6 py-5 border-b border-border">
                <div className="flex items-center gap-2 mb-3">
                  <FileSpreadsheet className="w-4 h-4 text-primary" />
                  <span className="font-body font-semibold text-sm text-ink">
                    Feed Entries CSV
                  </span>
                </div>
                <input
                  ref={feedFileRef}
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={(e) => handleFileChange("feed", e)}
                />
                <button
                  onClick={() => feedFileRef.current?.click()}
                  disabled={feedUploading}
                  className="w-full border-2 border-dashed border-border text-ink-light py-4 rounded-xl font-medium hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {feedUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  {feedUploading ? "Uploading..." : "Choose CSV File"}
                </button>
                {feedResult && (
                  <div className="mt-3">
                    <p className="text-sm text-green font-medium">
                      Imported {feedResult.imported} feed entries
                    </p>
                    {feedResult.errors.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {feedResult.errors.slice(0, 5).map((err, i) => (
                          <p
                            key={i}
                            className="text-xs text-accent flex items-start gap-1"
                          >
                            <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                            {err}
                          </p>
                        ))}
                        {feedResult.errors.length > 5 && (
                          <p className="text-xs text-ink-faint">
                            ...and {feedResult.errors.length - 5} more errors
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Sparks CSV Upload */}
              <div className="px-6 py-5">
                <div className="flex items-center gap-2 mb-3">
                  <FileSpreadsheet className="w-4 h-4 text-accent" />
                  <span className="font-body font-semibold text-sm text-ink">
                    Sparks CSV
                  </span>
                </div>
                <input
                  ref={sparksFileRef}
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={(e) => handleFileChange("sparks", e)}
                />
                <button
                  onClick={() => sparksFileRef.current?.click()}
                  disabled={sparksUploading}
                  className="w-full border-2 border-dashed border-border text-ink-light py-4 rounded-xl font-medium hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {sparksUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  {sparksUploading ? "Uploading..." : "Choose CSV File"}
                </button>
                {sparksResult && (
                  <div className="mt-3">
                    <p className="text-sm text-green font-medium">
                      Imported {sparksResult.imported} sparks
                    </p>
                    {sparksResult.errors.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {sparksResult.errors.slice(0, 5).map((err, i) => (
                          <p
                            key={i}
                            className="text-xs text-accent flex items-start gap-1"
                          >
                            <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                            {err}
                          </p>
                        ))}
                        {sparksResult.errors.length > 5 && (
                          <p className="text-xs text-ink-faint">
                            ...and {sparksResult.errors.length - 5} more errors
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>

        {/* Capture Preferences */}
        <div className="mb-6">
          <button
            onClick={() => toggleSection("capturePreferences")}
            className="w-full px-6 py-4 flex items-center justify-between cursor-pointer bg-parchment"
          >
            <div className="flex items-center gap-3">
              <Mic className="w-6 h-6 text-primary" />
              <h3 className="font-heading text-lg font-semibold text-ink">
                Capture Preferences
              </h3>
            </div>
            <ChevronRight
              className={`w-5 h-5 text-ink-light transition-transform ${
                expanded === "capturePreferences" ? "rotate-90" : ""
              }`}
            />
          </button>
          <AnimatePresence>
          {expanded === "capturePreferences" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-b border-border overflow-hidden"
            >
              {/* Default Widget Type */}
              <div className="px-6 py-4 border-b border-border">
                <span className="text-sm text-ink mb-3 block">
                  Default Widget Type
                </span>
                <div className="flex gap-2 flex-wrap">
                  {widgetTypes.map((wt) => (
                    <button
                      key={wt}
                      onClick={() => updateDefaultWidget(wt)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
                        defaultWidgetType === wt
                          ? "bg-primary text-white"
                          : "bg-parchment-dark text-ink-light hover:text-ink"
                      }`}
                    >
                      {wt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Smart Parsing Toggle */}
              <div className="px-6 py-4 flex justify-between items-center">
                <span className="text-sm text-ink">Smart Parsing</span>
                <button
                  onClick={toggleSmartParsing}
                  className={`w-10 h-6 rounded-full relative transition-colors ${
                    smartParsing ? "bg-primary" : "bg-border-dark"
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                      smartParsing ? "right-1" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>

        {/* Account */}
        <div className="mb-6">
          <button
            onClick={() => toggleSection("account")}
            className="w-full px-6 py-4 flex items-center justify-between cursor-pointer bg-parchment"
          >
            <div className="flex items-center gap-3">
              <User className="w-6 h-6 text-primary" />
              <h3 className="font-heading text-lg font-semibold text-ink">
                Account
              </h3>
            </div>
            <ChevronRight
              className={`w-5 h-5 text-ink-light transition-transform ${
                expanded === "account" ? "rotate-90" : ""
              }`}
            />
          </button>
          <AnimatePresence>
          {expanded === "account" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-b border-border overflow-hidden"
            >
              <button
                onClick={exportData}
                disabled={exporting}
                className="w-full text-left px-6 py-4 border-b border-border text-ink hover:bg-parchment-dark transition-colors flex items-center gap-2"
              >
                {exporting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Database className="w-4 h-4 text-ink-light" />
                )}
                {exporting ? "Exporting..." : "Export Data (JSON)"}
              </button>
              <button
                onClick={handleSignOut}
                className="w-full text-left px-6 py-4 text-accent hover:bg-parchment-dark transition-colors"
              >
                Sign Out
              </button>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </main>

      <BottomNav />
    </motion.div>
  );
}
