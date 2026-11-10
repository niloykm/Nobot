import { 
  ShieldCheck, 
  ExternalLink
} from "lucide-react";
import GithubIcon from "./GithubIcon";

export default function Footer({ onOpenApiKeyModal }) {
  return (
    <footer className="border-t border-zinc-850 bg-zinc-950 text-zinc-400 text-xs font-mono">
      {/* Top Status Bar */}
      <div className="border-b border-zinc-900 bg-zinc-950/80 px-4 sm:px-6 lg:px-8 py-3 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-zinc-200 font-medium">All 310+ Global Edge PoPs Operational</span>
          <span className="text-zinc-700">|</span>
          <span className="text-emerald-400 tabular-nums">p99 &lt; 4.2ms</span>
        </div>

        <div className="flex items-center gap-4 text-zinc-500">
          <span>JA4 DB: v2026.11</span>
          <span>·</span>
          <span>Argon2id WASM: v1.8</span>
          <span>·</span>
          <a 
            href="https://github.com/niloykm/Nobot" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-zinc-200 flex items-center gap-1"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>v2.4.1</span>
          </a>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
            </div>
            <span className="font-semibold text-zinc-100 text-sm tracking-tight">NoBot</span>
          </div>
          <p className="text-zinc-500 leading-relaxed text-[11px] mb-4">
            Zero-friction bot detection and threat mitigation for web apps, APIs, and e-commerce platforms.
          </p>
          <div className="text-[10px] text-zinc-600">
            SOC2 Type II Certified · Zero PII Storage · GDPR Ready
          </div>
        </div>

        <div>
          <div className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">
            Developer SDKs
          </div>
          <ul className="space-y-2 text-[11px]">
            <li><a href="#quickstart" className="hover:text-zinc-200 transition-colors">@nobot/next (Edge Middleware)</a></li>
            <li><a href="#quickstart" className="hover:text-zinc-200 transition-colors">@nobot/react (Client Hook)</a></li>
            <li><a href="#quickstart" className="hover:text-zinc-200 transition-colors">@nobot/node (Express &amp; Connect)</a></li>
            <li><a href="#quickstart" className="hover:text-zinc-200 transition-colors">@nobot/fastify</a></li>
            <li><a href="#quickstart" className="hover:text-zinc-200 transition-colors">nobot-python (FastAPI &amp; Flask)</a></li>
          </ul>
        </div>

        <div>
          <div className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">
            Architecture &amp; Docs
          </div>
          <ul className="space-y-2 text-[11px]">
            <li><a href="#sandbox" className="hover:text-zinc-200 transition-colors">Real-Time Telemetry Inspector</a></li>
            <li><a href="#threats" className="hover:text-zinc-200 transition-colors">Threat Coverage Bento</a></li>
            <li><a href="#architecture" className="hover:text-zinc-200 transition-colors">WASM Cryptographic PoW</a></li>
            <li><a href="#benchmarks" className="hover:text-zinc-200 transition-colors">Empirical Latency Benchmarks</a></li>
            <li><a href="#pricing" className="hover:text-zinc-200 transition-colors">Request Calculator</a></li>
          </ul>
        </div>

        <div>
          <div className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">
            Security &amp; Standards
          </div>
          <ul className="space-y-2 text-[11px]">
            <li>
              <button onClick={onOpenApiKeyModal} className="text-emerald-400 hover:text-emerald-300 transition-colors">
                Generate API Key &rarr;
              </button>
            </li>
            <li>
              <a 
                href="https://github.com/niloykm/Nobot" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-zinc-200 transition-colors flex items-center gap-1"
              >
                <span>GitHub Source</span>
                <ExternalLink className="w-3 h-3 stroke-[1.5]" />
              </a>
            </li>
            <li><span className="text-zinc-500">JA4 Fingerprint Database</span></li>
            <li><span className="text-zinc-500">OpenAPI 3.1 Schema</span></li>
            <li><span className="text-zinc-500">Edge PoP SLA (99.99%)</span></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal / Copyright */}
      <div className="border-t border-zinc-900 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-zinc-500 text-[11px]">
        <div>
          &copy; {new Date().getFullYear()} NoBot Technologies Inc. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <span>Engineered with WebAssembly &amp; Anycast Edge Routing</span>
        </div>
      </div>
    </footer>
  );
}
