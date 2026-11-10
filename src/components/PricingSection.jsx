import { useState } from "react";
import { 
  Check, 
  CreditCard, 
  Sliders
} from "lucide-react";

export default function PricingSection({ onOpenApiKeyModal }) {
  const [requestVolume, setRequestVolume] = useState(2500000); // 2.5M default

  const calculateCost = (requests) => {
    if (requests <= 100000) return 0;
    if (requests <= 2500000) return 49;
    const overage = requests - 2500000;
    const overageCost = (overage / 1000) * 0.40;
    return Math.round(49 + overageCost);
  };

  const formattedRequests = (val) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
    return `${(val / 1000).toFixed(0)}k`;
  };

  return (
    <section id="pricing" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900">
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <CreditCard className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>TRANSPARENT DEVELOPER PRICING</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Simple Per-Request Billing. Zero Overage Shocks.
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Start building for free. Scale to billions of requests without hidden enterprise contracts 
          or mandatory sales calls.
        </p>
      </div>

      {/* Interactive Cost Calculator */}
      <div className="mb-12 p-6 bg-zinc-900/80 border border-zinc-800 rounded-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
              Interactive Volume Calculator
            </div>
            <div className="text-sm text-zinc-300 mt-1">
              Estimate your monthly bill based on expected protected request volume:
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400 tabular-nums">
              ${calculateCost(requestVolume)}
              <span className="text-xs text-zinc-400 font-normal"> / mo</span>
            </div>
            <div className="text-xs font-mono text-zinc-500">
              {requestVolume <= 100000 ? "Free tier covered" : `$0.0004 / request overage`}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <input
            type="range"
            min="100000"
            max="15000000"
            step="100000"
            value={requestVolume}
            onChange={(e) => setRequestVolume(Number(e.target.value))}
            className="w-full h-2 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <div className="flex justify-between text-xs font-mono text-zinc-400">
            <span>100k req/mo (Free)</span>
            <span className="text-emerald-400 font-semibold">{formattedRequests(requestVolume)} requests</span>
            <span>15M req/mo</span>
          </div>
        </div>
      </div>

      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Tier 1: Hobbyist */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-zinc-100">Hobbyist</h3>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                Forever Free
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              For indie hackers, developers, and side-projects.
            </p>
            <div className="text-3xl font-bold font-mono text-zinc-100 mb-6">
              $0 <span className="text-xs text-zinc-500 font-normal">/ month</span>
            </div>

            <ul className="space-y-2.5 text-xs font-mono text-zinc-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>100,000 requests / month</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>1 project domain</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Default edge bot heuristic rules</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>WASM PoW challenge engine</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Community Discord support</span>
              </li>
            </ul>
          </div>

          <button
            onClick={onOpenApiKeyModal}
            className="mt-8 w-full py-2.5 px-3 rounded-md bg-zinc-800 hover:bg-zinc-750 text-zinc-100 text-xs font-mono font-semibold transition-colors border border-zinc-700"
          >
            Get Free API Key
          </button>
        </div>

        {/* Tier 2: Pro (Featured) */}
        <div className="bg-zinc-900 border-2 border-emerald-500/80 rounded-lg p-6 flex flex-col justify-between relative shadow-xl">
          <div className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500 text-zinc-950 uppercase tracking-wider">
            Most Popular for Production
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 mt-1">
              <h3 className="text-lg font-semibold text-zinc-100">Pro Developer</h3>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800/80">
                Self-Serve
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              For growing apps, SaaS platforms, and e-commerce stores.
            </p>
            <div className="text-3xl font-bold font-mono text-zinc-100 mb-6">
              $49 <span className="text-xs text-zinc-500 font-normal">/ month</span>
            </div>

            <ul className="space-y-2.5 text-xs font-mono text-zinc-200">
              <li className="flex items-center gap-2 font-semibold text-emerald-300">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>2,500,000 requests included</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <span className="text-zinc-500 pl-6 text-[11px]">$0.0004 / req beyond 2.5M</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Unlimited domains &amp; API keys</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Custom JA4 &amp; ASN firewall rules</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Real-time webhook threat alerts</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>99.99% Edge Uptime SLA</span>
              </li>
            </ul>
          </div>

          <button
            onClick={onOpenApiKeyModal}
            className="mt-8 w-full py-2.5 px-3 rounded-md bg-emerald-500 hover:bg-emerald-450 text-zinc-950 text-xs font-mono font-bold transition-colors shadow-sm"
          >
            Start 14-Day Free Pro Trial
          </button>
        </div>

        {/* Tier 3: Enterprise */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-zinc-100">Enterprise High-Scale</h3>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                High Volume
              </span>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              For top-tier web scale, fintech, and critical infrastructure.
            </p>
            <div className="text-3xl font-bold font-mono text-zinc-100 mb-6">
              $499 <span className="text-xs text-zinc-500 font-normal">/ month</span>
            </div>

            <ul className="space-y-2.5 text-xs font-mono text-zinc-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>50,000,000 requests included</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Dedicated edge compute tenancy</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>Custom PoW difficulty thresholds</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>AWS / Cloudflare Private VPC Peering</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                <span>24/7 Dedicated Slack &amp; PagerDuty</span>
              </li>
            </ul>
          </div>

          <button
            onClick={onOpenApiKeyModal}
            className="mt-8 w-full py-2.5 px-3 rounded-md bg-zinc-800 hover:bg-zinc-750 text-zinc-100 text-xs font-mono font-semibold transition-colors border border-zinc-700"
          >
            Provision Enterprise Tenant
          </button>
        </div>

      </div>
    </section>
  );
}
