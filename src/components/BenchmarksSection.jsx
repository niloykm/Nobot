import { Zap } from "lucide-react";

export default function BenchmarksSection() {
  const comparisonData = [
    {
      approach: "NoBot Client Sandbox",
      isNoBot: true,
      userFriction: "Zero visual puzzles",
      signalScope: "Navigator, Canvas, WebGL, pointer entropy",
      executionModel: "100% local browser prototype",
      privacyApproach: "No external requests or PII",
      status: "Live Interactive Demo",
    },
    {
      approach: "Managed Invisible Challenges",
      isNoBot: false,
      userFriction: "Mostly silent; occasional checkbox",
      signalScope: "Edge TLS + JS challenge + IP reputation",
      executionModel: "Cloud edge proxy + external script",
      privacyApproach: "Vendor-managed session tokens",
      status: "Production SaaS Category",
    },
    {
      approach: "Score-Based JS Widgets",
      isNoBot: false,
      userFriction: "Silent unless score triggers fallback",
      signalScope: "Behavioral scoring + account cookies",
      executionModel: "Third-party script + siteverify API",
      privacyApproach: "Cross-site behavioral telemetry",
      status: "Production SaaS Category",
    },
    {
      approach: "Legacy Visual CAPTCHAs",
      isNoBot: false,
      userFriction: "Mandatory image/text puzzles",
      signalScope: "Interactive puzzle completion",
      executionModel: "Blocking modal widget + server verify",
      privacyApproach: "Varies by provider",
      status: "Legacy UX Pattern",
    },
  ];

  return (
    <section
      id="benchmarks"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <Zap className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>APPROACH COMPARISON · ILLUSTRATIVE</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Passive Telemetry vs. Visual CAPTCHA Approaches
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Qualitative architectural comparison illustrating how passive browser
          telemetry differs from managed challenge services and legacy visual
          CAPTCHAs. No fabricated throughput or conversion numbers are claimed.
        </p>
      </div>

      {/* Qualitative Approach Comparison Table */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="bg-zinc-950 border-b border-zinc-800 text-zinc-400">
              <th className="py-3 px-4 font-semibold">Approach</th>
              <th className="py-3 px-4 font-semibold">User Friction</th>
              <th className="py-3 px-4 font-semibold">Signal Scope</th>
              <th className="py-3 px-4 font-semibold">Execution Model</th>
              <th className="py-3 px-4 font-semibold">Privacy Model</th>
              <th className="py-3 px-4 font-semibold">Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/80">
            {comparisonData.map((row) => (
              <tr
                key={row.approach}
                className={
                  row.isNoBot
                    ? "bg-emerald-950/20 text-zinc-100 font-semibold"
                    : "text-zinc-400 hover:bg-zinc-900/40"
                }
              >
                <td className="py-3.5 px-4 flex items-center gap-2 whitespace-nowrap">
                  {row.isNoBot ? (
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-500 text-zinc-950 font-bold">
                      SANDBOX
                    </span>
                  ) : null}
                  <span>{row.approach}</span>
                </td>
                <td
                  className={`py-3.5 px-4 ${
                    row.isNoBot ? "text-emerald-400" : ""
                  }`}
                >
                  {row.userFriction}
                </td>
                <td className="py-3.5 px-4">{row.signalScope}</td>
                <td className="py-3.5 px-4">{row.executionModel}</td>
                <td className="py-3.5 px-4">{row.privacyApproach}</td>
                <td className="py-3.5 px-4 whitespace-nowrap">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
