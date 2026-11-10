import { 
  ShieldAlert, 
  Terminal, 
  KeyRound, 
  Zap, 
  Activity
} from "lucide-react";

export default function ThreatMatrix() {
  return (
    <section id="threats" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900">
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <ShieldAlert className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>THREAT COVERAGE MATRIX</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Automated Defense Against Weaponized Bot Infrastructure
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Deterministic threat identification without subjective heuristics or intrusive image puzzles.
          Every vector is evaluated in real-time across edge network telemetry.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* Card 1: Headless Scrapers (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 bg-zinc-900/80 border border-zinc-800 rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700 transition-colors">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Headless Scraper &amp; AI Crawler Interception
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    Playwright · Puppeteer · Selenium · Scrapy · curl-impersonate
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-red-950/80 text-red-400 border border-red-800/80">
                BLOCKED AT EDGE
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 mb-4 leading-relaxed">
              Detects automated browsers attempting to scrape proprietary data, pricing, or LLM training sets. 
              Traps CDP (Chrome DevTools Protocol) runtime hooks, fake user-agent overrides, and WebGL shader emulation.
            </p>

            {/* Monospace Inspection Log */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md font-mono text-[11px] space-y-1 text-zinc-400 overflow-x-auto">
              <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1 mb-1">
                <span>[INSPECTOR] cdp_runtime_trap.ts</span>
                <span className="text-emerald-400">EDGE_VERDICT: DROP</span>
              </div>
              <div><span className="text-red-400 font-semibold">[FAIL]</span> window.navigator.webdriver === true</div>
              <div><span className="text-red-400 font-semibold">[FAIL]</span> CDP Runtime.evaluate hooked into ExecutionContext</div>
              <div><span className="text-red-400 font-semibold">[FAIL]</span> WebGL vendor Mesa OffScreen rasterizer detected</div>
              <div><span className="text-zinc-500">[LOG]</span> Action: HTTP 403 Forbidden with sub-2ms signature cache</div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Catch Rate: <span className="text-emerald-400 font-bold tabular-nums">99.98%</span></span>
            <span>Compute Overhead: <span className="text-zinc-200 font-bold tabular-nums">1.4ms</span></span>
          </div>
        </div>

        {/* Card 2: Credential Stuffing & ATO */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700 transition-colors">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                  <KeyRound className="w-4 h-4 text-amber-400 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Credential Stuffing &amp; ATO
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">Account Takeover Botnets</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-300 mb-4 leading-relaxed">
              Blocks distributed attacks rotating across thousands of residential proxy IP addresses. Evaluates keystroke 
              cadence dynamics and login burst entropy.
            </p>

            {/* Telemetry Metric Snippet */}
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md font-mono text-[11px] space-y-1.5">
              <div className="flex justify-between">
                <span className="text-zinc-500">Keystroke variance:</span>
                <span className="text-red-400 tabular-nums">1.8ms (Robotic)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Proxy pool correlation:</span>
                <span className="text-amber-400 tabular-nums">92% AS Subnet</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Mitigation:</span>
                <span className="text-emerald-400">Adaptive Silent PoW</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>False Positives: <span className="text-emerald-400 font-bold tabular-nums">&lt; 0.001%</span></span>
            <span>Zero Lockouts</span>
          </div>
        </div>

        {/* Card 3: Form Spam & Scalper Sniping */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700 transition-colors">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Form Spam &amp; Scalper Bots
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">Checkout &amp; Lead Flooding</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-300 mb-4 leading-relaxed">
              Stops automated ticketing bots, sneaker snipers, and malicious form submissions without frustrating legitimate 
              paying customers with distorted text puzzles.
            </p>

            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-md font-mono text-[11px] space-y-1.5">
              <div className="flex justify-between">
                <span className="text-zinc-500">Mouse curve calculus:</span>
                <span className="text-emerald-400">Shannon Entropy 4.9</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Autofill anomaly:</span>
                <span className="text-zinc-300">Clean DOM dispatch</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Conversion Impact:</span>
                <span className="text-emerald-400 font-bold">0.0% Lost</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Cart Abandonment: <span className="text-emerald-400 font-bold">Zero</span></span>
            <span>Silent Token</span>
          </div>
        </div>

        {/* Card 4: Layer 7 DDoS & API Abuse (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 bg-zinc-900/80 border border-zinc-800 rounded-lg p-5 flex flex-col justify-between hover:border-zinc-700 transition-colors">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-sky-400 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Layer 7 DDoS &amp; API Resource Exhaustion
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    Anycast Edge Throttling · Cryptographic Proof-of-Work
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-sky-950/80 text-sky-400 border border-sky-800/80">
                ANYCAST PROTECTED
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 mb-4 leading-relaxed">
              When an endpoint undergoes sustained volumetric flooding, NoBot issues lightweight WebAssembly 
              cryptographic micro-challenges. Honest clients solve it in under 15ms of spare CPU; automated attack botnets 
              choke under quadratic CPU exhaustion.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 bg-zinc-950 border border-zinc-800 rounded-md font-mono text-xs">
              <div>
                <div className="text-[10px] text-zinc-500">EDGE CAPACITY</div>
                <div className="text-zinc-200 font-bold tabular-nums">85+ Tbps Global</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500">POW COMPUTE (CLIENT)</div>
                <div className="text-emerald-400 font-bold tabular-nums">&lt; 14ms (Invisible)</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500">ATTACKER PENALTY</div>
                <div className="text-red-400 font-bold tabular-nums">10,000x CPU Cost</div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Origin Server Load: <span className="text-emerald-400 font-bold">Unchanged</span></span>
            <span>Global Anycast PoPs: <span className="text-zinc-200 font-bold tabular-nums">310+</span></span>
          </div>
        </div>

      </div>
    </section>
  );
}
