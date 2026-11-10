import { useState } from "react";
import { 
  KeyRound, 
  Terminal, 
  Check, 
  Copy, 
  Zap
} from "lucide-react";
import DetectionSandbox from "./DetectionSandbox";

export default function Hero({ onOpenApiKeyModal }) {
  const [copiedInstall, setCopiedInstall] = useState(false);

  const copyInstallCommand = () => {
    navigator.clipboard.writeText("pnpm add @nobot/sdk");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  return (
    <section className="relative pt-10 sm:pt-16 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Subtle Technical Grid */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-60 pointer-events-none"></div>

      {/* Hero Header Block */}
      <div className="max-w-4xl mx-auto text-center space-y-5 mb-10">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-zinc-200 font-medium">NoBot Engine v2.4</span>
          <span className="text-zinc-600">/</span>
          <span className="text-emerald-400">Zero Visual CAPTCHA Overhead</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-100 font-sans leading-[1.12]">
          Invisible Bot Detection &amp;{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
            Automated Threat Mitigation
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed font-normal">
          Block scrapers, credential stuffers, and automated API abuse with sub-10ms browser fingerprinting, 
          JA4 TLS inspection, and cryptographic proof-of-work. Zero friction. Zero visual puzzles.
        </p>

        {/* Hero Dual Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={onOpenApiKeyModal}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-450 text-zinc-950 font-semibold text-sm font-mono rounded-md shadow-sm transition-all"
          >
            <KeyRound className="w-4 h-4 stroke-[1.5]" />
            <span>Get Free API Key</span>
          </button>

          <a
            href="#sandbox"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-200 border border-zinc-800 hover:border-zinc-700 text-sm font-mono rounded-md transition-all"
          >
            <Zap className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
            <span>Test Live Sandbox</span>
          </a>

          {/* Quick Copy Install Strip */}
          <button
            onClick={copyInstallCommand}
            className="w-full sm:w-auto flex items-center justify-between gap-3 px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-400 hover:text-zinc-200 rounded-md transition-all group"
            title="Click to copy package install command"
          >
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300 stroke-[1.5]" />
              <span className="text-zinc-300">pnpm add @nobot/sdk</span>
            </div>
            {copiedInstall ? (
              <span className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                <Check className="w-3.5 h-3.5 stroke-[1.5]" />
                Copied
              </span>
            ) : (
              <Copy className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300 stroke-[1.5]" />
            )}
          </button>
        </div>

        {/* Quantitative Metric Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 max-w-4xl mx-auto border-t border-zinc-800/80">
          <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-md text-left">
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-100">&lt; 4.2ms</div>
            <div className="text-xs text-zinc-400 mt-0.5">Global Edge Latency (p95)</div>
          </div>

          <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-md text-left">
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-400">99.98%</div>
            <div className="text-xs text-zinc-400 mt-0.5">Headless Scraper Catch Rate</div>
          </div>

          <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-md text-left">
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-100">0 Puzzles</div>
            <div className="text-xs text-zinc-400 mt-0.5">Zero Human CAPTCHA Friction</div>
          </div>

          <div className="p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-md text-left">
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-zinc-100">5.2B+</div>
            <div className="text-xs text-zinc-400 mt-0.5">Protected Requests / Mo</div>
          </div>
        </div>
      </div>

      {/* Interactive Sandbox Artifact */}
      <div className="mt-8 max-w-5xl mx-auto">
        <DetectionSandbox />
      </div>
    </section>
  );
}
