import { ShieldCheck, ExternalLink } from "lucide-react";
import GithubIcon from "./GithubIcon";

export default function Footer({ onOpenApiKeyModal }) {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400 text-xs font-mono">
      {/* Top Status Bar */}
      <div className="border-b border-zinc-900 bg-zinc-950/80 px-4 sm:px-6 lg:px-8 py-3 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-zinc-200 font-medium">
            Client-Side Telemetry Sandbox Active
          </span>
          <span className="text-zinc-700">|</span>
          <span className="text-emerald-400">Local Browser Evaluation</span>
        </div>

        <div className="flex items-center gap-3 text-zinc-500 flex-wrap">
          <span>React 19</span>
          <span>·</span>
          <span>Vite</span>
          <span>·</span>
          <span>Tailwind CSS v4</span>
          <span>·</span>
          <a
            href="https://github.com/niloykm/Nobot"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-zinc-200 flex items-center gap-1"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>v1.0.0</span>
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
            <span className="font-semibold text-zinc-100 text-sm tracking-tight">
              NoBot
            </span>
          </div>
          <p className="text-zinc-500 leading-relaxed text-[11px] mb-4">
            Interactive client-side bot-detection and browser telemetry sandbox
            demonstrating passive signal probes and simulated threat profiles.
          </p>
          <div className="text-[10px] text-zinc-600">
            Client-Side Prototype · No Telemetry Sent Externally
          </div>
        </div>

        <div>
          <div className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">
            Conceptual Patterns
          </div>
          <ul className="space-y-2 text-[11px]">
            <li>
              <a
                href="#quickstart"
                className="hover:text-zinc-200 transition-colors"
              >
                Edge Middleware Blueprint
              </a>
            </li>
            <li>
              <a
                href="#quickstart"
                className="hover:text-zinc-200 transition-colors"
              >
                Client Hook Pattern
              </a>
            </li>
            <li>
              <a
                href="#quickstart"
                className="hover:text-zinc-200 transition-colors"
              >
                Express Guard Pattern
              </a>
            </li>
            <li>
              <a
                href="#quickstart"
                className="hover:text-zinc-200 transition-colors"
              >
                Fastify Pre-Handler Pattern
              </a>
            </li>
            <li>
              <a
                href="#quickstart"
                className="hover:text-zinc-200 transition-colors"
              >
                FastAPI Dependency Pattern
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">
            Sandbox Sections
          </div>
          <ul className="space-y-2 text-[11px]">
            <li>
              <a
                href="#sandbox"
                className="hover:text-zinc-200 transition-colors"
              >
                Live Telemetry Inspector
              </a>
            </li>
            <li>
              <a
                href="#threats"
                className="hover:text-zinc-200 transition-colors"
              >
                Threat Model Matrix
              </a>
            </li>
            <li>
              <a
                href="#architecture"
                className="hover:text-zinc-200 transition-colors"
              >
                Reference Architecture
              </a>
            </li>
            <li>
              <a
                href="#benchmarks"
                className="hover:text-zinc-200 transition-colors"
              >
                Approach Comparison
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="hover:text-zinc-200 transition-colors"
              >
                Volume Estimator (Demo)
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">
            Resources &amp; Source
          </div>
          <ul className="space-y-2 text-[11px]">
            <li>
              <button
                type="button"
                onClick={onOpenApiKeyModal}
                className="text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Preview Demo API Key &rarr;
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
            <li>
              <span className="text-zinc-500">Live Canvas &amp; WebGL Probe</span>
            </li>
            <li>
              <span className="text-zinc-500">Pointer Entropy Calculus</span>
            </li>
            <li>
              <span className="text-zinc-500">Simulated Edge Verdicts</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal / Copyright */}
      <div className="border-t border-zinc-900 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-zinc-500 text-[11px]">
        <div>
          &copy; {new Date().getFullYear()} NoBot Sandbox. Open-Source
          Prototype by Niloy Kumar Mohonta.
        </div>
        <div className="flex items-center gap-4">
          <span>Built with React 19, Vite &amp; Tailwind CSS v4</span>
        </div>
      </div>
    </footer>
  );
}
