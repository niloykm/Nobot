import { useState, useEffect } from "react";
import { KeyRound, Terminal, Check, Copy, Zap } from "lucide-react";
import DetectionSandbox from "./DetectionSandbox";
import {
  collectClientTelemetry,
  getInitialTelemetry,
} from "../utils/clientTelemetry";

const REPO_CLONE_COMMAND = "git clone https://github.com/niloykm/Nobot.git";

export default function Hero({ onOpenApiKeyModal }) {
  const [copiedClone, setCopiedClone] = useState(false);
  const [liveTelemetry, setLiveTelemetry] = useState(() =>
    getInitialTelemetry()
  );

  useEffect(() => {
    setLiveTelemetry(collectClientTelemetry());
  }, []);

  const copyCloneCommand = () => {
    navigator.clipboard.writeText(REPO_CLONE_COMMAND);
    setCopiedClone(true);
    setTimeout(() => setCopiedClone(false), 2000);
  };

  return (
    <section className="relative pt-10 sm:pt-16 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Subtle Technical Grid */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-60 pointer-events-none"></div>

      {/* Hero Header Block */}
      <div className="max-w-4xl mx-auto text-center space-y-5 mb-10">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 max-w-full">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-zinc-200 font-medium">
            NoBot Interactive Sandbox
          </span>
          <span className="text-zinc-600 hidden sm:inline">/</span>
          <span className="text-emerald-400 hidden sm:inline">
            Client-Side Heuristic Prototype
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-100 font-sans leading-[1.12]">
          Invisible Bot Detection &amp;{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
            Browser Telemetry Sandbox
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed font-normal">
          Explore passive browser fingerprinting, Canvas/WebGL entropy, pointer
          dynamics, and simulated threat profiles locally in your browser. Zero
          visual CAPTCHAs and zero external telemetry transmission.
        </p>

        {/* Hero Dual Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm font-mono rounded-md shadow-sm transition-all"
          >
            <KeyRound className="w-4 h-4 stroke-[1.5]" />
            <span>Demo API Key</span>
          </button>

          <a
            href="#sandbox"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 hover:border-zinc-700 text-sm font-mono rounded-md transition-all"
          >
            <Zap className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
            <span>Inspect Live Sandbox</span>
          </a>

          {/* Quick Copy Clone Strip */}
          <button
            type="button"
            onClick={copyCloneCommand}
            aria-label="Copy repository clone command"
            className="w-full sm:w-auto max-w-full flex items-center justify-between gap-3 px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-400 hover:text-zinc-200 rounded-md transition-all group"
            title="Click to copy repository clone command"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="w-3.5 h-3.5 shrink-0 text-zinc-500 group-hover:text-zinc-300 stroke-[1.5]" />
              <span className="text-zinc-300 truncate">
                git clone github.com/niloykm/Nobot
              </span>
            </div>
            {copiedClone ? (
              <span className="flex items-center gap-1 shrink-0 text-emerald-400 font-semibold text-[11px]">
                <Check className="w-3.5 h-3.5 stroke-[1.5]" />
                Copied
              </span>
            ) : (
              <Copy className="w-3.5 h-3.5 shrink-0 text-zinc-500 group-hover:text-zinc-300 stroke-[1.5]" />
            )}
          </button>
        </div>

        {/* Grounded Sandbox Metric Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 max-w-4xl mx-auto border-t border-zinc-800/80">
          <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-md text-left">
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-100">
              {liveTelemetry.probeMs.toFixed(1)}ms
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">
              Live Browser Probe Latency (Local)
            </div>
          </div>

          <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-md text-left">
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-400">
              6 Live Signals
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">
              Canvas, WebGL, Pointer &amp; Navigator
            </div>
          </div>

          <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-md text-left">
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-100">
              0 Puzzles
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">
              Zero Visual CAPTCHA Friction
            </div>
          </div>

          <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-md text-left">
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-100">
              4 Scenarios
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">
              1 Live Session + 3 Simulated Threats
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Sandbox Artifact */}
      <div className="mt-8 max-w-5xl mx-auto">
        <DetectionSandbox liveTelemetry={liveTelemetry} />
      </div>
    </section>
  );
}
