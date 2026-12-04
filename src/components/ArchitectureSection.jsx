import { Cpu, CheckCircle2 } from "lucide-react";

export default function ArchitectureSection() {
  const steps = [
    {
      num: "01",
      title: "Client Telemetry Collection",
      badge: "Live in Sandbox",
      desc: "Runs locally in this browser via JavaScript DOM, Canvas 2D, WebGL, and Pointer Events APIs without rendering visual puzzles or transmitting data off-device.",
      signals: [
        "Navigator WebDriver Flag",
        "Canvas 2D FNV-1a Hash",
        "WebGL Vendor & Renderer",
        "Pointer Shannon Entropy",
      ],
    },
    {
      num: "02",
      title: "Deterministic Heuristic Scoring",
      badge: "Live in Sandbox",
      desc: "Combines observed browser properties (automation flags, software renderers, hardware concurrency, and pointer variance) into a transparent [0.02–0.99] score.",
      signals: [
        "Automation Flag Weighting",
        "Software GPU Detection",
        "Pointer Jitter Adjustment",
        "ALLOW / REVIEW / FLAGGED",
      ],
    },
    {
      num: "03",
      title: "Edge TLS & Gateway Enforcement",
      badge: "Conceptual / Simulated",
      desc: "In a full deployment, an edge proxy correlates client signals with transport-level TLS signatures and subnet rate limits. In this sandbox, these stages are simulated locally.",
      signals: [
        "Conceptual TLS Inspection",
        "Simulated IP/ASN Context",
        "Simulated Burst Limits",
        "Illustrative JSON Verdict",
      ],
    },
  ];

  return (
    <section
      id="architecture"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <Cpu className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>REFERENCE ARCHITECTURE</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Sandbox Boundary: Live Browser Probes vs. Conceptual Edge
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Clear separation between the real browser telemetry evaluated live on
          your device and the conceptual server-side stages simulated in the
          threat presets.
        </p>
      </div>

      {/* Network Topology Diagram */}
      <div className="mb-10 p-5 bg-zinc-900/70 border border-zinc-800 rounded-lg overflow-x-auto">
        <div className="min-w-[680px]">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-4 pb-2 border-b border-zinc-800">
            <span>SANDBOX EXECUTION &amp; CONCEPTUAL PIPELINE</span>
            <span className="text-emerald-400 font-mono">
              Steps 1–2 Live in Browser · Steps 3–4 Simulated
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3 text-center font-mono">
            {/* Node 1: Client */}
            <div className="p-3 bg-zinc-950 border border-emerald-800/70 rounded-md">
              <div className="text-[10px] text-emerald-400 uppercase font-semibold">
                Live in Browser
              </div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">
                Signal Collector
              </div>
              <div className="text-[11px] text-zinc-400 mt-2">
                Canvas, WebGL &amp; Navigator
              </div>
              <div className="mt-3 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/80 text-[10px] text-emerald-400">
                Measured Locally
              </div>
            </div>

            {/* Node 2: Heuristic Scorer */}
            <div className="p-3 bg-zinc-950 border border-emerald-800/70 rounded-md">
              <div className="text-[10px] text-emerald-400 uppercase font-semibold">
                Live in Browser
              </div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">
                Heuristic Engine
              </div>
              <div className="text-[11px] text-zinc-400 mt-2">
                Pointer entropy &amp; scoring
              </div>
              <div className="mt-3 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/80 text-[10px] text-emerald-400">
                Real Score Output
              </div>
            </div>

            {/* Node 3: Conceptual Edge */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md">
              <div className="text-[10px] text-amber-400 uppercase font-semibold">
                Simulated Profile
              </div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">
                Edge &amp; TLS Layer
              </div>
              <div className="text-[11px] text-zinc-400 mt-2">
                Mocked JA4 &amp; rate rules
              </div>
              <div className="mt-3 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-amber-300">
                Demo Presets 2–4
              </div>
            </div>

            {/* Node 4: Conceptual Origin */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md">
              <div className="text-[10px] text-zinc-500 uppercase">
                Conceptual Target
              </div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">
                Origin API / App
              </div>
              <div className="text-[11px] text-zinc-400 mt-2">
                Receives verdict header
              </div>
              <div className="mt-3 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
                Illustrative Blueprint
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Step Deep Dive */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map((step) => (
          <div
            key={step.num}
            className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-lg flex flex-col justify-between hover:border-zinc-700 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold font-mono text-emerald-400">
                  {step.num}
                </span>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-950 border border-zinc-800 text-zinc-400">
                  {step.badge}
                </span>
              </div>

              <h3 className="text-base font-semibold text-zinc-100 mb-2">
                {step.title}
              </h3>

              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                {step.desc}
              </p>
            </div>

            <div className="pt-3 border-t border-zinc-800/80 space-y-1.5 font-mono text-[11px]">
              {step.signals.map((sig) => (
                <div key={sig} className="flex items-center gap-1.5 text-zinc-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 stroke-[1.5]" />
                  <span>{sig}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
