import { useState } from "react";
import { Terminal, Check, Copy, FileCode } from "lucide-react";

export default function IntegrationStrip() {
  const [activeFramework, setActiveFramework] = useState("nextjs");
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const frameworks = {
    nextjs: {
      name: "Next.js (Edge)",
      badge: "Conceptual Pattern",
      filename: "middleware.ts (conceptual)",
      description:
        "Conceptual edge middleware shape showing how request telemetry headers can be verified before route handlers run.",
      code: `// Conceptual integration pattern (demo reference — no published @nobot package)
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const token = req.headers.get("x-nobot-token");
  if (!token) {
    return NextResponse.json({ verdict: "CHALLENGE_REQUIRED" }, { status: 403 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*", "/login", "/checkout"],
};`,
    },
    express: {
      name: "Node.js (Express)",
      badge: "Conceptual Pattern",
      filename: "server.js (conceptual)",
      description:
        "Conceptual Express middleware validating a client-side telemetry token attached to login or checkout requests.",
      code: `// Conceptual integration pattern (demo reference — no published @nobot package)
import express from "express";

const app = express();

function verifyTelemetryHeader(req, res, next) {
  const token = req.get("x-nobot-token");
  if (!token) {
    return res.status(403).json({ error: "Missing telemetry token" });
  }
  req.nobot = { verified: true };
  next();
}

app.post("/api/auth/login", verifyTelemetryHeader, (req, res) => {
  res.json({ status: "success", verified: req.nobot.verified });
});`,
    },
    react: {
      name: "React (Client Probe)",
      badge: "Browser Signals",
      filename: "useClientProbe.jsx",
      description:
        "Client-side probe pattern collecting webdriver, Canvas, and WebGL signals locally without blocking form submission.",
      code: `// Client-side browser probe pattern (matches this sandbox's local collector)
import { collectClientTelemetry, evaluateClientHeuristics } from "./utils/clientTelemetry";

export function LoginForm() {
  const handleLogin = async (e) => {
    e.preventDefault();
    const telemetry = collectClientTelemetry();
    const verdict = evaluateClientHeuristics(telemetry);
    // Attach verdict/signals to your own backend verification endpoint
    console.log("Local heuristic verdict:", verdict);
  };

  return <form onSubmit={handleLogin}><button type="submit">Log In</button></form>;
}`,
    },
    fastify: {
      name: "Fastify",
      badge: "Conceptual Pattern",
      filename: "app.js (conceptual)",
      description:
        "Conceptual Fastify preHandler hook checking telemetry tokens on high-volume JSON endpoints.",
      code: `// Conceptual integration pattern (demo reference — no published @nobot package)
import Fastify from "fastify";

const server = Fastify({ logger: true });

server.addHook("preHandler", async (request, reply) => {
  if (!request.headers["x-nobot-token"]) {
    return reply.code(403).send({ verdict: "DENIED", reason: "MISSING_TOKEN" });
  }
});

server.post("/api/v1/orders", async () => {
  return { status: "processed" };
});`,
    },
    python: {
      name: "Python (FastAPI)",
      badge: "Conceptual Pattern",
      filename: "main.py (conceptual)",
      description:
        "Conceptual FastAPI dependency pattern enforcing header verification before sensitive handlers execute.",
      code: `# Conceptual integration pattern (demo reference — no published nobot-python package)
from fastapi import FastAPI, Depends, Header, HTTPException

app = FastAPI()

async def verify_telemetry(x_nobot_token: str | None = Header(default=None)):
    if not x_nobot_token:
        raise HTTPException(status_code=403, detail="Telemetry token required")
    return {"verified": True}

@app.post("/api/checkout")
async def checkout(verdict: dict = Depends(verify_telemetry)):
    return {"status": "order_placed", "verified": verdict["verified"]}`,
    },
    script: {
      name: "Vanilla HTML",
      badge: "Conceptual Pattern",
      filename: "index.html (conceptual)",
      description:
        "Conceptual script-tag integration showing how a lightweight browser probe attaches telemetry before form POSTs.",
      code: `<!-- Conceptual integration pattern (example URL — not a live hosted CDN) -->
<script
  src="https://example.com/nobot-client.js"
  data-demo-key="nb_demo_placeholder"
  data-auto-protect-forms="true"
  defer>
</script>`,
    },
  };

  const current = frameworks[activeFramework];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(current.code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section
      id="quickstart"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <Terminal className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>CONCEPTUAL INTEGRATION PATTERNS</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Reference Middleware &amp; Client Probe Blueprints
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Illustrative code patterns showing how passive browser telemetry
          integrates with common frameworks. These snippets are conceptual
          blueprints—no external npm or PyPI SDK packages are published.
        </p>
      </div>

      {/* Framework Selector Tabs */}
      <div
        role="tablist"
        aria-label="Conceptual integration patterns"
        className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-zinc-800 scrollbar-thin"
      >
        {Object.entries(frameworks).map(([key, item]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeFramework === key}
            onClick={() => setActiveFramework(key)}
            className={`px-3 py-2 rounded-md text-xs font-mono whitespace-nowrap transition-all flex items-center gap-2 ${
              activeFramework === key
                ? "bg-zinc-800 text-zinc-100 border border-zinc-700 shadow-sm font-semibold"
                : "bg-zinc-950/60 text-zinc-400 hover:text-zinc-200 border border-transparent hover:border-zinc-800"
            }`}
          >
            <span>{item.name}</span>
            <span
              className={`text-[10px] px-1 py-0.5 rounded border ${
                activeFramework === key
                  ? "bg-emerald-950/80 text-emerald-400 border-emerald-800/80"
                  : "bg-zinc-900 text-zinc-500 border-zinc-800"
              }`}
            >
              {item.badge}
            </span>
          </button>
        ))}
      </div>

      {/* Code Editor Panel */}
      <div className="mt-4 bg-zinc-900/90 border border-zinc-800 rounded-lg overflow-hidden shadow-xl">
        {/* Panel Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-zinc-950 border-b border-zinc-800 font-mono text-xs">
          <div className="flex items-center gap-2 text-zinc-300 min-w-0">
            <FileCode className="w-4 h-4 text-emerald-400 stroke-[1.5] shrink-0" />
            <span className="font-semibold">{current.filename}</span>
            <span className="text-zinc-500 hidden sm:inline">·</span>
            <span className="text-zinc-400 hidden sm:inline truncate">
              {current.description}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-300 hover:text-zinc-100 bg-zinc-900 border border-zinc-800 rounded-md transition-colors shrink-0"
          >
            {copiedSnippet ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 stroke-[1.5]" />
                <span>Copy Snippet</span>
              </>
            )}
          </button>
        </div>

        {/* Blueprint Notice Sub-bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-zinc-950/70 border-b border-zinc-800/80 font-mono text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold">NOTE</span>
            <span className="text-zinc-300">
              Conceptual API Blueprint · Not published to npm or PyPI
            </span>
          </div>
          <span className="text-[11px] text-zinc-500">
            Demo reference only
          </span>
        </div>

        {/* Code Block */}
        <div className="p-4 bg-zinc-950 overflow-x-auto">
          <pre className="text-zinc-200 font-mono text-xs leading-relaxed selection:bg-emerald-500/20">
            <code>{current.code}</code>
          </pre>
        </div>

        {/* Env Variables Callout */}
        <div className="px-4 py-2.5 bg-zinc-950/90 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="text-zinc-500">Placeholder Env:</span>
            <code className="text-zinc-300 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
              NOBOT_DEMO_KEY=nb_demo_placeholder
            </code>
          </div>
          <div className="text-zinc-500 text-[11px]">
            Adaptable to Node.js, Edge runtimes, and ASGI services
          </div>
        </div>
      </div>
    </section>
  );
}
