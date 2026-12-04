import { useState, useEffect } from "react";
import {
  KeyRound,
  X,
  Check,
  Copy,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

const DEMO_API_KEY = "nb_demo_NON_FUNCTIONAL_SANDBOX_KEY_0000";

export default function ApiKeyModal({ isOpen, onClose }) {
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const curlCommand = `# Illustrative request format (non-functional demo endpoint)
curl -X POST https://api.example.com/v1/verify \\
  -H "Authorization: Bearer ${DEMO_API_KEY}" \\
  -H "Content-Type: application/json" \\
  -d '{"client_token": "tok_demo_client_entropy"}'`;

  const copyKey = () => {
    navigator.clipboard.writeText(DEMO_API_KEY);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const copyCurl = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-api-key-title"
        className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl overflow-hidden font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-zinc-950 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center">
              <KeyRound className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
            </div>
            <div>
              <h3
                id="demo-api-key-title"
                className="text-sm font-semibold text-zinc-100 font-sans"
              >
                Demo API Key Preview (Non-Functional)
              </h3>
              <p className="text-[11px] text-zinc-500 font-mono">
                Static placeholder credential · Client-side sandbox only
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 text-xs">
          <div className="p-3 rounded-md bg-amber-950/30 border border-amber-800/60 text-amber-200 flex items-start gap-2.5 text-[11px] leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 stroke-[1.5]" />
            <span>
              <strong>Non-functional demo key:</strong> NoBot runs strictly as a
              client-side telemetry sandbox without a live backend API or
              published SDK packages.
            </span>
          </div>

          <div>
            <label
              htmlFor="demo-api-key-input"
              className="block text-zinc-400 mb-1.5 text-[11px] uppercase tracking-wider"
            >
              Non-Functional Demo Placeholder Key
            </label>
            <div className="flex items-center gap-2 p-2 bg-zinc-950 border border-zinc-800 rounded-md">
              <input
                id="demo-api-key-input"
                type="text"
                readOnly
                value={DEMO_API_KEY}
                className="flex-1 bg-transparent text-emerald-400 font-mono text-xs focus:outline-none min-w-0"
              />
              <button
                type="button"
                onClick={copyKey}
                className="flex items-center gap-1 px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded border border-zinc-800 text-[11px] transition-colors shrink-0"
              >
                {copiedKey ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-zinc-400 mb-1.5 text-[11px] uppercase tracking-wider">
              <span>Illustrative Request Format (cURL)</span>
              <button
                type="button"
                onClick={copyCurl}
                className="text-zinc-400 hover:text-zinc-200 text-[10px]"
              >
                {copiedCurl ? "Copied Command" : "Copy cURL"}
              </button>
            </div>
            <pre className="p-3 bg-zinc-950 border border-zinc-800 rounded-md text-zinc-300 overflow-x-auto text-[11px] leading-relaxed">
              <code>{curlCommand}</code>
            </pre>
          </div>

          <div className="p-3 bg-zinc-950/60 border border-zinc-800/80 rounded-md space-y-1 text-[11px] text-zinc-400">
            <div className="flex items-center gap-1.5 text-zinc-300 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
              <span>Sandbox Notes:</span>
            </div>
            <div>
              1. Inspect real browser Canvas, WebGL, and pointer telemetry in
              the{" "}
              <a
                href="#sandbox"
                onClick={onClose}
                className="text-emerald-400 underline"
              >
                Live Sandbox
              </a>
              .
            </div>
            <div>
              2. Review conceptual integration patterns in the{" "}
              <a
                href="#quickstart"
                onClick={onClose}
                className="text-emerald-400 underline"
              >
                Patterns section
              </a>
              .
            </div>
            <div>
              3. All checks run locally in-browser with zero external API calls.
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-zinc-950 border-t border-zinc-800 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-md text-xs font-mono transition-colors"
          >
            Done &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
}
