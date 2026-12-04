import { useState } from "react";
import { Check, CreditCard, Sliders } from "lucide-react";

export default function PricingSection({ onOpenApiKeyModal }) {
  const [requestVolume, setRequestVolume] = useState(2500000); // 2.5M default

  const calculateCost = (requests) => {
    if (requests <= 100000) return 0;
    if (requests <= 2500000) return 49;
    const overage = requests - 2500000;
    const overageCost = (overage / 1000) * 0.4;
    return Math.round(49 + overageCost);
  };

  const formattedRequests = (val) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
    return `${(val / 1000).toFixed(0)}k`;
  };

  return (
    <section
      id="pricing"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <CreditCard className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>ILLUSTRATIVE PRICING MODEL (DEMO)</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Conceptual Request-Volume Estimator
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Interactive billing model mockup illustrating how per-request tiers
          would scale. NoBot is currently a free open-source client-side
          telemetry sandbox with no paid plans or hosted billing.
        </p>
      </div>

      {/* Interactive Cost Calculator */}
      <div className="mb-12 p-6 bg-zinc-900/80 border border-zinc-800 rounded-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <label
              htmlFor="request-volume-slider"
              className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5"
            >
              <Sliders className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
              Simulated Volume Estimator (Demo)
            </label>
            <div className="text-sm text-zinc-300 mt-1">
              Adjust simulated monthly request volume to preview illustrative
              tier pricing:
            </div>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400 tabular-nums">
              ${calculateCost(requestVolume)}
              <span className="text-xs text-zinc-400 font-normal"> / mo</span>
            </div>
            <div className="text-xs font-mono text-zinc-500">
              {requestVolume <= 100000
                ? "Free sandbox tier range"
                : "$0.0004 / simulated request overage"}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <input
            id="request-volume-slider"
            type="range"
            min="100000"
            max="15000000"
            step="100000"
            value={requestVolume}
            onChange={(e) => setRequestVolume(Number(e.target.value))}
            aria-label="Estimated monthly simulated request volume"
            aria-valuetext={`${formattedRequests(requestVolume)} requests per month`}
            className="w-full h-2 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <div className="flex justify-between text-xs font-mono text-zinc-400">
            <span>100k req/mo</span>
            <span className="text-emerald-400 font-semibold">
              {formattedRequests(requestVolume)} requests
            </span>
            <span>15M req/mo</span>
          </div>
        </div>
      </div>

      {/* 3 Illustrative Tier Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tier 1: Sandbox / Hobby */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-zinc-100">
                Local Sandbox
              </h3>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                Open Source
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              Available today as a client-side browser telemetry prototype.
            </p>
            <div className="text-3xl font-bold font-mono text-zinc-100 mb-6">
              $0 <span className="text-xs text-zinc-500 font-normal">/ month</span>
            </div>

            <ul className="space-y-2.5 text-xs font-mono text-zinc-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Client-side Canvas &amp; WebGL probes</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Pointer entropy &amp; webdriver checks</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>3 simulated threat profiles</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Zero external network telemetry</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>MIT-licensed GitHub source</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="mt-8 w-full py-2.5 px-3 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-mono font-semibold transition-colors border border-zinc-700"
          >
            Preview Demo Key
          </button>
        </div>

        {/* Tier 2: Pro (Conceptual) */}
        <div className="bg-zinc-900 border-2 border-emerald-500/80 rounded-lg p-6 flex flex-col justify-between relative shadow-xl">
          <div className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500 text-zinc-950 uppercase tracking-wider">
            Illustrative Pro Tier
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 mt-1">
              <h3 className="text-lg font-semibold text-zinc-100">
                Pro Concept
              </h3>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800/80">
                Mockup
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              Conceptual model for mid-volume web apps and SaaS storefronts.
            </p>
            <div className="text-3xl font-bold font-mono text-zinc-100 mb-6">
              $49{" "}
              <span className="text-xs text-zinc-500 font-normal">
                / mo (est.)
              </span>
            </div>

            <ul className="space-y-2.5 text-xs font-mono text-zinc-200">
              <li className="flex items-center gap-2 font-semibold text-emerald-300">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>2,500,000 modeled requests</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <span className="text-zinc-500 pl-6 text-[11px]">
                  $0.0004 / req modeled overage
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Multi-domain policy presets</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Custom ASN &amp; header rules</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Webhook verdict payload format</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Configurable threshold tuning</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="mt-8 w-full py-2.5 px-3 rounded-md bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-mono font-bold transition-colors shadow-sm"
          >
            Preview Demo Key
          </button>
        </div>

        {/* Tier 3: Enterprise (Conceptual) */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-zinc-100">
                High-Scale Concept
              </h3>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                Mockup
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              Illustrative high-volume tier for API gateways and custom edge
              rules.
            </p>
            <div className="text-3xl font-bold font-mono text-zinc-100 mb-6">
              $499{" "}
              <span className="text-xs text-zinc-500 font-normal">
                / mo (est.)
              </span>
            </div>

            <ul className="space-y-2.5 text-xs font-mono text-zinc-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>50,000,000 modeled requests</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Dedicated edge policy isolation</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Custom challenge difficulty curves</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>SIEM &amp; audit log streaming</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Custom rate-limit burst windows</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="mt-8 w-full py-2.5 px-3 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-mono font-semibold transition-colors border border-zinc-700"
          >
            Preview Demo Key
          </button>
        </div>
      </div>
    </section>
  );
}
