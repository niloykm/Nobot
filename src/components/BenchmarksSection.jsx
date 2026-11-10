import { 
  Zap
} from "lucide-react";

export default function BenchmarksSection() {
  const comparisonData = [
    {
      provider: "NoBot (Edge)",
      isNoBot: true,
      latency: "4.2ms",
      conversionImpact: "0.0% (Zero loss)",
      scraperCatch: "99.98%",
      bundleSize: "3.8 KB",
      puzzleFriction: "None (Silent)",
      privacyFirst: "Yes (No PII)"
    },
    {
      provider: "Cloudflare Turnstile",
      isNoBot: false,
      latency: "12.0ms",
      conversionImpact: "-1.2%",
      scraperCatch: "94.2%",
      bundleSize: "34.0 KB",
      puzzleFriction: "Occasional box click",
      privacyFirst: "Partial"
    },
    {
      provider: "Google reCAPTCHA v3",
      isNoBot: false,
      latency: "85.0ms",
      conversionImpact: "-4.6%",
      scraperCatch: "78.4%",
      bundleSize: "148.0 KB",
      puzzleFriction: "Silent (Heuristic fallback to v2)",
      privacyFirst: "No (Google Tracking ID)"
    },
    {
      provider: "hCaptcha / Legacy",
      isNoBot: false,
      latency: "140.0ms",
      conversionImpact: "-12.1%",
      scraperCatch: "86.5%",
      bundleSize: "210.0 KB",
      puzzleFriction: "Mandatory visual puzzles",
      privacyFirst: "Third-party ad ecosystem"
    }
  ];

  return (
    <section id="benchmarks" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900">
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <Zap className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>EMPIRICAL BENCHMARKS</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Engineered for Zero Conversion Degradation
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Visual CAPTCHAs cost e-commerce and SaaS applications between 3% and 12% of checkout conversions.
          NoBot&apos;s silent cryptographic edge architecture eliminates the tradeoff between security and revenue.
        </p>
      </div>

      {/* Latency Comparison Visual Bar */}
      <div className="mb-8 p-5 bg-zinc-900/70 border border-zinc-800 rounded-lg">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-4 pb-2 border-b border-zinc-800">
          <span>EDGE VERDICT LATENCY (LOWER IS BETTER)</span>
          <span className="text-emerald-400">Tested across 100,000 synthetic requests</span>
        </div>

        <div className="space-y-3 font-mono text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-zinc-100 font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                NoBot
              </span>
              <span className="text-emerald-400 font-bold tabular-nums">4.2ms</span>
            </div>
            <div className="w-full h-3 bg-zinc-950 rounded overflow-hidden">
              <div className="h-full bg-emerald-500 rounded" style={{ width: "3%" }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1 text-zinc-400">
              <span>Cloudflare Turnstile</span>
              <span className="tabular-nums">12.0ms</span>
            </div>
            <div className="w-full h-3 bg-zinc-950 rounded overflow-hidden">
              <div className="h-full bg-zinc-600 rounded" style={{ width: "8.5%" }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1 text-zinc-400">
              <span>Google reCAPTCHA v3</span>
              <span className="tabular-nums">85.0ms</span>
            </div>
            <div className="w-full h-3 bg-zinc-950 rounded overflow-hidden">
              <div className="h-full bg-amber-600/80 rounded" style={{ width: "60%" }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1 text-zinc-400">
              <span>hCaptcha Visual</span>
              <span className="tabular-nums">140.0ms</span>
            </div>
            <div className="w-full h-3 bg-zinc-950 rounded overflow-hidden">
              <div className="h-full bg-red-600/80 rounded" style={{ width: "100%" }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Benchmark Table */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="bg-zinc-950 border-b border-zinc-800 text-zinc-400">
              <th className="py-3 px-4 font-semibold">Solution</th>
              <th className="py-3 px-4 font-semibold">Edge Latency</th>
              <th className="py-3 px-4 font-semibold">Conversion Impact</th>
              <th className="py-3 px-4 font-semibold">Scraper Catch Rate</th>
              <th className="py-3 px-4 font-semibold">Bundle Size</th>
              <th className="py-3 px-4 font-semibold">User Experience</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/80">
            {comparisonData.map((row) => (
              <tr 
                key={row.provider}
                className={row.isNoBot ? "bg-emerald-950/20 text-zinc-100 font-semibold" : "text-zinc-400 hover:bg-zinc-900/40"}
              >
                <td className="py-3.5 px-4 flex items-center gap-2">
                  {row.isNoBot ? (
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-500 text-zinc-950 font-bold">
                      YOU ARE HERE
                    </span>
                  ) : null}
                  <span>{row.provider}</span>
                </td>
                <td className={`py-3.5 px-4 tabular-nums ${row.isNoBot ? "text-emerald-400 font-bold" : ""}`}>
                  {row.latency}
                </td>
                <td className={`py-3.5 px-4 tabular-nums ${row.isNoBot ? "text-emerald-400 font-bold" : row.conversionImpact.startsWith("-") ? "text-red-400" : ""}`}>
                  {row.conversionImpact}
                </td>
                <td className={`py-3.5 px-4 tabular-nums ${row.isNoBot ? "text-emerald-400 font-bold" : ""}`}>
                  {row.scraperCatch}
                </td>
                <td className={`py-3.5 px-4 tabular-nums ${row.isNoBot ? "text-emerald-400 font-bold" : ""}`}>
                  {row.bundleSize}
                </td>
                <td className="py-3.5 px-4">
                  {row.puzzleFriction}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
