import { useState } from "react";
import { 
  Terminal, 
  Check, 
  Copy, 
  FileCode
} from "lucide-react";

export default function IntegrationStrip() {
  const [activeFramework, setActiveFramework] = useState("nextjs");
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);

  const frameworks = {
    nextjs: {
      name: "Next.js (Edge)",
      badge: "Edge Runtime",
      install: "pnpm add @nobot/next",
      filename: "middleware.ts",
      description: "Intercept and challenge bots at the edge before route handlers or React Server Components execute.",
      code: `import { nobotMiddleware } from "@nobot/next";

export default nobotMiddleware({
  apiKey: process.env.NOBOT_API_KEY!,
  blockAction: "deny",       // "deny" (403) or "challenge" (silent PoW)
  rateLimitPerMinute: 120,   // Per-IP burst threshold
});

export const config = {
  matcher: ["/api/:path*", "/login", "/checkout"],
};`
    },
    express: {
      name: "Node.js (Express)",
      badge: "Middleware",
      install: "npm install @nobot/node",
      filename: "server.js",
      description: "Drop-in Express middleware that attaches bot telemetry to req.nobot with automated IP filtering.",
      code: `import express from "express";
import { nobot } from "@nobot/node";

const app = express();

app.use(nobot({
  secretKey: process.env.NOBOT_SECRET_KEY,
  onError: (req, res, threat) => {
    return res.status(403).json({ error: "Access Denied", reason: threat.type });
  }
}));

app.post("/api/auth/login", (req, res) => {
  // Safe: Human score verified (req.nobot.botScore < 0.15)
  res.json({ status: "success", verified: true });
});`
    },
    react: {
      name: "React (Client SDK)",
      badge: "Zero-Visual PoW",
      install: "pnpm add @nobot/react",
      filename: "App.tsx",
      description: "Drop-in provider and client hook to generate lightweight cryptographic tokens for form submissions.",
      code: `import { NoBotProvider, useBotProtection } from "@nobot/react";

function LoginForm() {
  const { getVerificationToken, isEvaluating } = useBotProtection();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getVerificationToken(); // < 15ms WebAssembly PoW
    await fetch("/api/login", {
      method: "POST",
      headers: { "x-nobot-token": token },
      body: JSON.stringify({ email: "user@domain.com" })
    });
  };

  return <form onSubmit={handleLogin}><button type="submit">Log In</button></form>;
}`
    },
    fastify: {
      name: "Fastify",
      badge: "High Throughput",
      install: "pnpm add @nobot/fastify",
      filename: "app.ts",
      description: "Asynchronous Fastify preHandler hook optimized for high-QPS JSON microservices.",
      code: `import Fastify from "fastify";
import nobotPlugin from "@nobot/fastify";

const server = Fastify({ logger: true });

server.register(nobotPlugin, {
  apiKey: process.env.NOBOT_API_KEY,
  strictJA4: true, // Block clients with spoofed TLS signatures
});

server.post("/api/v1/orders", async (request, reply) => {
  return { status: "processed", clientId: request.nobot.requestId };
});`
    },
    python: {
      name: "Python (FastAPI)",
      badge: "ASGI Middleware",
      install: "pip install nobot-python",
      filename: "main.py",
      description: "FastAPI / Starlette ASGI middleware with async redis caching and JA4 signature verification.",
      code: `from fastapi import FastAPI, Depends, HTTPException
from nobot import NoBotGuard, BotThreat

app = FastAPI()
nobot = NoBotGuard(api_key=os.getenv("NOBOT_API_KEY"))

@app.post("/api/checkout")
async def checkout(verdict: dict = Depends(nobot.verify)):
    if verdict["bot_score"] > 0.60:
        raise HTTPException(status_code=403, detail="Automated Bot Detected")
    return {"status": "order_placed", "latency": verdict["latency_ms"]}`
    },
    script: {
      name: "Vanilla HTML / CDN",
      badge: "Drop-in Script",
      install: "<!-- Drop in HTML <head> -->",
      filename: "index.html",
      description: "A single 3.8 KB async script tag that automatically protects all standard HTML form posts.",
      code: `<!-- Place anywhere in your <head> or right before </body> -->
<script 
  src="https://cdn.nobot.dev/v1/nobot.min.js" 
  data-site-key="nb_pk_live_891e4a2bc" 
  data-auto-protect-forms="true"
  async 
  defer>
</script>`
    }
  };

  const current = frameworks[activeFramework];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(current.code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const handleCopyInstall = () => {
    navigator.clipboard.writeText(current.install);
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  return (
    <section id="quickstart" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900">
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3">
          <Terminal className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>ZERO INTEGRATION FRICTION</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 font-sans">
          Deploy Bot Protection in Five Lines of Code
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-2">
          Drop NoBot into your edge runtime, API gateway, or client application. Native bindings for Next.js, 
          Node.js, Fastify, Python, and vanilla HTML.
        </p>
      </div>

      {/* Framework Selector Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-zinc-800 scrollbar-thin">
        {Object.entries(frameworks).map(([key, item]) => (
          <button
            key={key}
            onClick={() => setActiveFramework(key)}
            className={`px-3 py-2 rounded-md text-xs font-mono whitespace-nowrap transition-all flex items-center gap-2 ${
              activeFramework === key
                ? "bg-zinc-800 text-zinc-100 border border-zinc-700 shadow-sm font-semibold"
                : "bg-zinc-950/60 text-zinc-400 hover:text-zinc-200 border border-transparent hover:border-zinc-800"
            }`}
          >
            <span>{item.name}</span>
            <span className={`text-[10px] px-1 py-0.2 rounded border ${
              activeFramework === key
                ? "bg-emerald-950/80 text-emerald-400 border-emerald-800/80"
                : "bg-zinc-900 text-zinc-500 border-zinc-800"
            }`}>
              {item.badge}
            </span>
          </button>
        ))}
      </div>

      {/* Code Editor Panel */}
      <div className="mt-4 bg-zinc-900/90 border border-zinc-800 rounded-lg overflow-hidden shadow-xl">
        {/* Panel Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-zinc-950 border-b border-zinc-800 font-mono text-xs">
          <div className="flex items-center gap-2 text-zinc-300">
            <FileCode className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
            <span className="font-semibold">{current.filename}</span>
            <span className="text-zinc-500">·</span>
            <span className="text-zinc-400 hidden sm:inline">{current.description}</span>
          </div>

          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-300 hover:text-zinc-100 bg-zinc-900 border border-zinc-800 rounded-md transition-colors"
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

        {/* Install Command Sub-bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-zinc-950/70 border-b border-zinc-800/80 font-mono text-xs text-zinc-400">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-emerald-400 font-bold">$</span>
            <span className="text-zinc-200">{current.install}</span>
          </div>
          <button
            onClick={handleCopyInstall}
            className="text-[11px] text-zinc-500 hover:text-zinc-300 ml-2 whitespace-nowrap"
          >
            {copiedInstall ? "Copied" : "Copy command"}
          </button>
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
            <span className="text-zinc-500">Config:</span>
            <code className="text-zinc-300 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
              NOBOT_API_KEY=nb_live_9f82d1c6...
            </code>
          </div>
          <div className="text-zinc-500 text-[11px]">
            Compatible with Cloudflare Workers, Vercel Edge, AWS Lambda@Edge, Fastly
          </div>
        </div>
      </div>
    </section>
  );
}
