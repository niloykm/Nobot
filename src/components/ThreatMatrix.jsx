import { ShieldAlert, Terminal, KeyRound, Zap, Activity } from "lucide-react";

export default function ThreatMatrix() {
  return (
    <section
      id="threats"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <ShieldAlert className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>THREAT MODEL &amp; DETECTION PATTERNS</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Automated Threat Patterns Modeled in the Sandbox
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Overview of common automated abuse vectors and how passive browser
          heuristics versus server-side network checks classify them. Log
          snippets below are illustrative examples matching the simulator.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Card 1: Headless Scrapers (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 bg-zinc-900/80 border border-zinc-800 rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700 transition-colors">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0">
                  <Terminal className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Headless Browser &amp; Scraper Detection
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    Playwright · Puppeteer · Selenium · Software Renderers
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-red-950/80 text-red-400 border border-red-800/80">
                SIMULATED RULE
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 mb-4 leading-relaxed">
              Identifies automation frameworks through{" "}
              <code className="text-zinc-200">navigator.webdriver</code>,
              software WebGL renderers (such as SwiftShader or Mesa OffScreen),
              and missing pointer entropy—all directly inspectable in this
              sandbox.
            </p>

            {/* Monospace Inspection Log */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md font-mono text-[11px] space-y-1 text-zinc-400 overflow-x-auto">
              <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1 mb-1">
                <span>[SIMULATED LOG] headless_detector.js</span>
                <span className="text-emerald-400">VERDICT: FLAGGED</span>
              </div>
              <div>
                <span className="text-red-400 font-semibold">[SIGNAL]</span>{" "}
                window.navigator.webdriver === true
              </div>
              <div>
                <span className="text-red-400 font-semibold">[SIGNAL]</span>{" "}
                Software WebGL renderer string detected
              </div>
              <div>
                <span className="text-red-400 font-semibold">[SIGNAL]</span>{" "}
                Pointer trajectory entropy === 0.00 bits
              </div>
              <div>
                <span className="text-zinc-500">[DEMO]</span> Simulated action:
                HTTP 403 challenge recommendation
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>
              Signal Scope:{" "}
              <span className="text-emerald-400 font-bold">
                Live in Browser
              </span>
            </span>
            <span>Client-Side Heuristics</span>
          </div>
        </div>

        {/* Card 2: Credential Stuffing & ATO */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700 transition-colors">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0">
                  <KeyRound className="w-4 h-4 text-amber-400 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Credential Stuffing &amp; ATO
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    Simulated Burst Pattern
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-300 mb-4 leading-relaxed">
              Illustrates how high-velocity login bursts and uniform input
              cadence are modeled alongside proxy subnet correlation on backend
              gateways.
            </p>

            {/* Telemetry Metric Snippet */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md font-mono text-[11px] space-y-1.5">
              <div className="flex justify-between">
                <span className="text-zinc-500">Keystroke cadence:</span>
                <span className="text-red-400 tabular-nums">
                  Uniform (Simulated)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Subnet pattern:</span>
                <span className="text-amber-400 tabular-nums">
                  Burst Window
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Modeled response:</span>
                <span className="text-emerald-400">Rate Limit (429)</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>
              Status: <span className="text-amber-400 font-bold">Simulated</span>
            </span>
            <span>Profile #3</span>
          </div>
        </div>

        {/* Card 3: Form Spam & Scalper Sniping */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700 transition-colors">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Form Spam &amp; Interaction Signals
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    Pointer &amp; Canvas Entropy
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-300 mb-4 leading-relaxed">
              Demonstrates passive interaction scoring using live pointer angle
              and velocity Shannon entropy rather than intrusive image-grid
              CAPTCHAs.
            </p>

            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md font-mono text-[11px] space-y-1.5">
              <div className="flex justify-between">
                <span className="text-zinc-500">Pointer calculus:</span>
                <span className="text-emerald-400">Live Shannon Bits</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Canvas probe:</span>
                <span className="text-zinc-300">FNV-1a 64-bit Hash</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Visual puzzles:</span>
                <span className="text-emerald-400 font-bold">None</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>
              Signal Scope:{" "}
              <span className="text-emerald-400 font-bold">Live + Local</span>
            </span>
            <span>Passive Probe</span>
          </div>
        </div>

        {/* Card 4: Spoofed HTTP Clients (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 bg-zinc-900/80 border border-zinc-800 rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700 transition-colors">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4 text-sky-400 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Spoofed HTTP Clients &amp; Transport Fingerprinting
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    Conceptual Edge / TLS Layer · Simulated in Profile #4
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-sky-950/80 text-sky-400 border border-sky-800/80">
                CONCEPTUAL LAYER
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 mb-4 leading-relaxed">
              In production architectures, TLS ClientHello inspection (such as
              JA4) and HTTP/2 frame checks run at the reverse proxy or edge
              terminator—not inside browser JavaScript. Profile #4 simulates how
              a server-side mismatch verdict looks in JSON.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 bg-zinc-950 border border-zinc-800 rounded-md font-mono text-xs">
              <div>
                <div className="text-[10px] text-zinc-500">EXECUTION LAYER</div>
                <div className="text-zinc-200 font-bold">
                  Server / Edge Only
                </div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500">SANDBOX STATUS</div>
                <div className="text-amber-400 font-bold">
                  Simulated Profile
                </div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500">CLIENT PROBES</div>
                <div className="text-emerald-400 font-bold">
                  Active in Browser
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>
              Boundary:{" "}
              <span className="text-sky-400 font-bold">
                Client vs Edge Separation
              </span>
            </span>
            <span>Profile #4</span>
          </div>
        </div>
      </div>
    </section>
  );
}
