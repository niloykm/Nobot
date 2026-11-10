import { 
  Cpu, 
  CheckCircle2
} from "lucide-react";

export default function ArchitectureSection() {
  const steps = [
    {
      num: "01",
      title: "Passive Signal Ingestion",
      latency: "1.2ms",
      badge: "Browser & Edge",
      desc: "Captures 120+ client telemetry vectors without rendering intrusive DOM overlays or blocking the JavaScript main thread. Samples WebGL shader float precision, AudioContext oscillator decay, and hardware core counts.",
      signals: ["WebGL Shader Float Hash", "Canvas 2D Sub-pixel Noise", "AudioContext Dynamic Drift", "Navigator WebDriver Status"]
    },
    {
      num: "02",
      title: "Zero-Visual PoW Challenge",
      latency: "2.1ms",
      badge: "WebAssembly",
      desc: "If initial entropy score falls into a suspicious gray-zone, NoBot dispatches a lightweight cryptographic micro-puzzle. Legitimate browsers compute it in milliseconds in a background WebWorker; massive automated bot farms suffer exponential CPU penalties.",
      signals: ["Argon2id Micro-Difficulty", "Dynamic Salt Rotation", "Zero Visual Interaction", "Memory-Hard Verification"]
    },
    {
      num: "03",
      title: "Sub-5ms Anycast Edge Verdict",
      latency: "0.8ms",
      badge: "Global Edge PoPs",
      desc: "Worldwide Anycast edge nodes correlate client JA4 TLS signatures against real-time threat intelligence. Injects an immutable cryptographic token (x-nobot-verdict) allowing or denying requests before they reach your origin backends.",
      signals: ["JA4/JA4H Fingerprint Match", "BGP / ASN Reputation", "Subnet Burst Token Bucket", "Instant HTTP 403 / 200 Verdict"]
    }
  ];

  return (
    <section id="architecture" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900">
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <Cpu className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>HOW IT WORKS</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Deterministic Defense Pipeline: Client to Edge to Origin
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Eliminate user friction entirely. Traditional CAPTCHAs offload security work onto your legitimate customers.
          NoBot operates silently in the network transport and browser telemetry layer.
        </p>
      </div>

      {/* SVG Network Architecture Diagram */}
      <div className="mb-10 p-5 bg-zinc-900/70 border border-zinc-800 rounded-lg overflow-x-auto">
        <div className="min-w-[700px]">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-4 pb-2 border-b border-zinc-800">
            <span>NETWORK TOPOLOGY &amp; DECISION PIPELINE</span>
            <span className="text-emerald-400 font-mono tabular-nums">p99 End-to-End Latency: 4.1ms</span>
          </div>

          <div className="grid grid-cols-4 gap-3 text-center font-mono">
            {/* Node 1: Client */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md">
              <div className="text-[10px] text-zinc-500 uppercase">Incoming Session</div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">Client Browser</div>
              <div className="text-[11px] text-zinc-400 mt-2">Passive entropy harvest (1.2ms)</div>
              <div className="mt-3 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
                0% DOM Blocking
              </div>
            </div>

            {/* Node 2: Anycast Edge */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md relative">
              <div className="text-[10px] text-emerald-400 uppercase font-semibold">Anycast Edge</div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">TLS &amp; JA4 Layer</div>
              <div className="text-[11px] text-zinc-400 mt-2">TCP window &amp; cipher sort (1.1ms)</div>
              <div className="mt-3 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/80 text-[10px] text-emerald-400">
                310+ Global PoPs
              </div>
            </div>

            {/* Node 3: WASM Engine */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md">
              <div className="text-[10px] text-sky-400 uppercase font-semibold">Evaluation Core</div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">WASM PoW Verdict</div>
              <div className="text-[11px] text-zinc-400 mt-2">Heuristic &amp; proof verify (1.4ms)</div>
              <div className="mt-3 px-2 py-0.5 rounded bg-sky-950/60 border border-sky-800/80 text-[10px] text-sky-400">
                Cryptographic Token
              </div>
            </div>

            {/* Node 4: Origin */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md">
              <div className="text-[10px] text-zinc-500 uppercase">Protected Backend</div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">Origin API / App</div>
              <div className="text-[11px] text-zinc-400 mt-2">Clean traffic only (0.4ms)</div>
              <div className="mt-3 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
                req.nobot.verified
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
                <span className="text-xl font-bold font-mono text-emerald-400">{step.num}</span>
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
