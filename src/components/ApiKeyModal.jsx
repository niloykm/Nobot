import { useState, useEffect } from "react";
import { 
  KeyRound, 
  X, 
  Check, 
  Copy, 
  ShieldCheck
} from "lucide-react";

export default function ApiKeyModal({ isOpen, onClose }) {
  const [apiKey, setApiKey] = useState("");
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Generate realistic deterministic mock key
      const randHex = Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10);
      setApiKey(`nb_live_9f82d1c6_${randHex}`);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const curlCommand = `curl -X POST https://api.nobot.dev/v1/verify \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{"client_token": "tok_sample_client_entropy"}'`;

  const copyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const copyCurl = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div 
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
              <h3 className="text-sm font-semibold text-zinc-100 font-sans">
                Provision Developer API Key
              </h3>
              <p className="text-[11px] text-zinc-500 font-mono">
                Instant Sandbox Credentials · 100k requests/mo
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 text-xs">
          <div>
            <label className="block text-zinc-400 mb-1.5 text-[11px] uppercase tracking-wider">
              Your Secret API Key (Keep Confidential)
            </label>
            <div className="flex items-center gap-2 p-2.5 bg-zinc-950 border border-zinc-800 rounded-md">
              <code className="text-emerald-400 font-mono flex-1 truncate text-xs">
                {apiKey}
              </code>
              <button
                onClick={copyKey}
                className="flex items-center gap-1 px-2 py-1 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 rounded border border-zinc-800 text-[11px] transition-colors"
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
              <span>Test Edge Verification via cURL</span>
              <button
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
              <span>Next Steps:</span>
            </div>
            <div>1. Add <code className="text-zinc-200">NOBOT_API_KEY</code> to your `.env.local` or hosting provider.</div>
            <div>2. Import the middleware snippet from the <a href="#quickstart" onClick={onClose} className="text-emerald-400 underline">Quickstart section</a>.</div>
            <div>3. Inspect real-time blocked threats directly in your dashboard or terminal.</div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-zinc-950 border-t border-zinc-800 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-450 text-zinc-950 font-bold rounded-md text-xs font-mono transition-colors"
          >
            Done &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
}
