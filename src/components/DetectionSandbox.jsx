import { useState, useEffect } from "react";
import { 
  Terminal, 
  Check, 
  Copy, 
  RefreshCw, 
  Sliders, 
  Activity, 
  CornerDownRight
} from "lucide-react";

export default function DetectionSandbox() {
  const [activeScenario, setActiveScenario] = useState("human"); // "human" | "puppeteer" | "stuffer" | "curl"
  const [activeTab, setActiveTab] = useState("verdict"); // "verdict" | "signals" | "waterfall"
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [clientInfo, setClientInfo] = useState({
    cores: 8,
    platform: "Linux x86_64",
    screen: "1920x1080",
    depth: 24,
    webdriver: false,
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36"
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setClientInfo({
        cores: navigator.hardwareConcurrency || 8,
        platform: navigator.platform || "x86_64",
        screen: `${window.screen?.width || 1920}x${window.screen?.height || 1080}`,
        depth: window.screen?.colorDepth || 24,
        webdriver: navigator.webdriver || false,
        userAgent: navigator.userAgent || "Mozilla/5.0 (Browser)"
      });
    }
  }, []);

  const triggerScenario = (scenarioKey) => {
    setIsEvaluating(true);
    setActiveScenario(scenarioKey);
    setTimeout(() => {
      setIsEvaluating(false);
    }, 280);
  };

  const scenarios = {
    human: {
      title: "Legitimate Browser (Current Session)",
      tag: "Verified Human",
      status: 200,
      badgeColor: "text-emerald-400 bg-emerald-950/60 border-emerald-800/80",
      verdict: "ALLOW",
      botScore: 0.02,
      latency: "3.8ms",
      threat: "NONE_DETECTED",
      signalsSummary: "Natural mouse micro-jitter, valid WebGL float entropy, consistent TLS 1.3 JA4 signature.",
      payload: {
        verdict: "ALLOW",
        status: 200,
        bot_score: 0.02,
        action: "PERMIT",
        threat_type: null,
        client: {
          ip: "198.51.100.42",
          asn: "AS15169 (Google LLC)",
          country: "US",
          pop: "iad-1 (Ashburn Edge)"
        },
        signals: {
          webdriver_flag: false,
          headless_chrome: false,
          cdp_runtime_hook: false,
          canvas_entropy_hash: "a4f891b920e83120",
          webgl_vendor: "Google Inc. (NVIDIA / ANGLE)",
          audio_context_entropy: "0.0039129",
          ja4_signature: "t13d1516h2_8daaf6152771_0271d1e67a03",
          mouse_jitter_shannon_entropy: 4.82,
          keystroke_variance_ms: 84.2
        },
        execution: {
          challenge_issued: false,
          pow_computation_ms: 0,
          edge_eval_latency_ms: 3.8
        },
        request_id: "req_live_79a2f1b0a3",
        timestamp: new Date().toISOString()
      }
    },
    puppeteer: {
      title: "Headless Chromium / Puppeteer",
      tag: "Scraper Blocked",
      status: 403,
      badgeColor: "text-red-400 bg-red-950/60 border-red-800/80",
      verdict: "DENIED",
      botScore: 0.98,
      latency: "4.1ms",
      threat: "AUTOMATED_SCRAPER_HEADLESS",
      signalsSummary: "navigator.webdriver = true, DevTools CDP Runtime hooks injected, zero mouse entropy.",
      payload: {
        verdict: "DENIED",
        status: 403,
        bot_score: 0.98,
        action: "DROP_IMMEDIATE",
        threat_type: "HEADLESS_PUPPETEER_CRAWLER",
        client: {
          ip: "45.142.214.88",
          asn: "AS200052 (Hosting Solutions LLC)",
          country: "DE",
          pop: "fra-1 (Frankfurt Edge)"
        },
        signals: {
          webdriver_flag: true,
          headless_chrome: true,
          cdp_runtime_hook: true,
          canvas_entropy_hash: "0000000000000000",
          webgl_vendor: "Brian Paul / Mesa OffScreen",
          audio_context_entropy: "0.0000000",
          ja4_signature: "t13d0000h0_bad87a1239ab_cdp_headless",
          mouse_jitter_shannon_entropy: 0.00,
          keystroke_variance_ms: 0.0
        },
        execution: {
          challenge_issued: true,
          pow_computation_ms: null,
          edge_eval_latency_ms: 4.1
        },
        rule_triggered: "RULE_BLOCK_AUTOMATION_HEADLESS_CDP",
        request_id: "req_block_99d14ea17b",
        timestamp: new Date().toISOString()
      }
    },
    stuffer: {
      title: "Distributed Credential Stuffer",
      tag: "ATO Botnet Blocked",
      status: 429,
      badgeColor: "text-amber-400 bg-amber-950/60 border-amber-800/80",
      verdict: "CHALLENGE_FAILED",
      botScore: 0.94,
      latency: "4.6ms",
      threat: "CREDENTIAL_STUFFING_VELOCITY",
      signalsSummary: "High-velocity rotating residential proxies, anomalous login cadence (<15ms per field).",
      payload: {
        verdict: "CHALLENGE_FAILED",
        status: 429,
        bot_score: 0.94,
        action: "EDGE_RATE_LIMIT",
        threat_type: "DISTRIBUTED_CREDENTIAL_STUFFER",
        client: {
          ip: "185.220.101.5",
          asn: "AS9009 (M247 Ltd / Proxy Node)",
          country: "NL",
          pop: "ams-1 (Amsterdam Edge)"
        },
        signals: {
          webdriver_flag: false,
          headless_chrome: false,
          cdp_runtime_hook: false,
          residential_proxy_pool: true,
          velocity_burst_rate: "480 req/min/subnet",
          keystroke_variance_ms: 3.1,
          ja4_signature: "t13d1112h2_spoofed_profile",
          mouse_jitter_shannon_entropy: 0.21
        },
        execution: {
          challenge_issued: true,
          pow_computation_ms: "TIMED_OUT",
          edge_eval_latency_ms: 4.6
        },
        rule_triggered: "RULE_RATE_LIMIT_LOGIN_BURST_SUBNET",
        request_id: "req_block_33a76ef109",
        timestamp: new Date().toISOString()
      }
    },
    curl: {
      title: "curl-impersonate / Python Requests",
      tag: "TLS Mismatch Dropped",
      status: 403,
      badgeColor: "text-red-400 bg-red-950/60 border-red-800/80",
      verdict: "DENIED",
      botScore: 0.99,
      latency: "2.9ms",
      threat: "TLS_JA4_SIGNATURE_MISMATCH",
      signalsSummary: "User-Agent spoofed Chrome, but JA4 TLS cipher suite & TCP window size revealed raw Python.",
      payload: {
        verdict: "DENIED",
        status: 403,
        bot_score: 0.99,
        action: "DROP_IMMEDIATE",
        threat_type: "SPOOFED_TLS_CLIENT_JA4",
        client: {
          ip: "162.243.160.22",
          asn: "AS14061 (DigitalOcean LLC)",
          country: "US",
          pop: "nyc-1 (New York Edge)"
        },
        signals: {
          claimed_browser: "Chrome 133 on macOS",
          detected_tls_stack: "OpenSSL 3.0.2 / python-requests",
          ja4_signature: "t12d0100h0_python_raw_cipher",
          ja4_expected: "t13d1516h2_chrome_tls13",
          http2_settings_anomaly: true,
          tcp_window_anomaly: true
        },
        execution: {
          challenge_issued: false,
          pow_computation_ms: 0,
          edge_eval_latency_ms: 2.9
        },
        rule_triggered: "RULE_JA4_FINGERPRINT_STRICT_MISMATCH",
        request_id: "req_drop_11f4bc0992",
        timestamp: new Date().toISOString()
      }
    }
  };

  const current = scenarios[activeScenario];

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(current.payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      id="sandbox" 
      className="w-full bg-zinc-900/90 border border-zinc-800 rounded-lg overflow-hidden shadow-2xl backdrop-blur-sm"
    >
      {/* Top Terminal Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-zinc-950 border-b border-zinc-800 text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80 inline-block"></span>
          </div>
          <span className="text-zinc-500">|</span>
          <div className="flex items-center gap-2 text-zinc-300">
            <Terminal className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
            <span className="font-semibold text-zinc-200">nobot-edge-inspector</span>
            <span className="hidden sm:inline text-zinc-500">:: live visitor telemetry</span>
          </div>
        </div>

        {/* Global Edge Node Indicator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <Activity className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
            <span className="text-zinc-500">Anycast PoP:</span>
            <span className="text-zinc-200 font-mono">iad-1</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
            <span className="text-zinc-500">Latency:</span>
            <span className="text-emerald-400 font-mono tabular-nums">{current.latency}</span>
          </div>
        </div>
      </div>

      {/* Simulation Scenario Buttons */}
      <div className="p-3 sm:p-4 bg-zinc-950/60 border-b border-zinc-800/80">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-semibold flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 stroke-[1.5] text-zinc-400" />
            Live Threat Simulator
          </span>
          <span className="text-[11px] font-mono text-zinc-500">
            Select a visitor profile to trigger live edge evaluation:
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <button
            onClick={() => triggerScenario("human")}
            className={`flex flex-col text-left p-2.5 rounded-md border text-xs font-mono transition-all ${
              activeScenario === "human"
                ? "bg-zinc-900 border-emerald-500/70 text-zinc-100 shadow-sm"
                : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-zinc-200">1. Legitimate Browser</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <span className="text-[10px] text-zinc-500">Your live session (Human)</span>
          </button>

          <button
            onClick={() => triggerScenario("puppeteer")}
            className={`flex flex-col text-left p-2.5 rounded-md border text-xs font-mono transition-all ${
              activeScenario === "puppeteer"
                ? "bg-zinc-900 border-red-500/70 text-zinc-100 shadow-sm"
                : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-zinc-200">2. Headless Scraper</span>
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
            </div>
            <span className="text-[10px] text-zinc-500">Puppeteer / Playwright CDP</span>
          </button>

          <button
            onClick={() => triggerScenario("stuffer")}
            className={`flex flex-col text-left p-2.5 rounded-md border text-xs font-mono transition-all ${
              activeScenario === "stuffer"
                ? "bg-zinc-900 border-amber-500/70 text-zinc-100 shadow-sm"
                : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-zinc-200">3. Credential Stuffer</span>
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            </div>
            <span className="text-[10px] text-zinc-500">Residential botnet ATO</span>
          </button>

          <button
            onClick={() => triggerScenario("curl")}
            className={`flex flex-col text-left p-2.5 rounded-md border text-xs font-mono transition-all ${
              activeScenario === "curl"
                ? "bg-zinc-900 border-red-500/70 text-zinc-100 shadow-sm"
                : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-zinc-200">4. TLS / JA4 Mismatch</span>
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
            </div>
            <span className="text-[10px] text-zinc-500">Python requests spoof</span>
          </button>
        </div>
      </div>

      {/* Telemetry Status Strip */}
      <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-3 border-b border-zinc-800 bg-zinc-900/60">
        <div className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800/80">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">Verdict &amp; Status</div>
          <div className="flex items-center gap-1.5">
            <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold border ${current.badgeColor}`}>
              {current.status} {current.verdict}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800/80">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">Bot Probability Score</div>
          <div className="flex items-center gap-2">
            <span className="text-base font-mono font-bold tabular-nums text-zinc-100">
              {current.botScore.toFixed(2)}
            </span>
            <span className="text-[11px] font-mono text-zinc-400">
              ({current.botScore < 0.1 ? "Clean" : current.botScore < 0.6 ? "Suspect" : "Hostile"})
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800/80">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">JA4 TLS Fingerprint</div>
          <div className="text-xs font-mono text-zinc-300 truncate" title={current.payload.signals?.ja4_signature || ""}>
            {current.payload.signals?.ja4_signature || "t13d1516h2_8daaf..."}
          </div>
        </div>

        <div className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800/80">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">Engine Overhead</div>
          <div className="flex items-center gap-1.5">
            <span className="text-base font-mono font-bold tabular-nums text-emerald-400">
              {current.latency}
            </span>
            <span className="text-[10px] font-mono text-zinc-500">(&lt; 5ms SLA)</span>
          </div>
        </div>
      </div>

      {/* Tabs Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 bg-zinc-950/90 text-xs font-mono">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab("verdict")}
            className={`px-3 py-2.5 border-b-2 font-medium transition-colors ${
              activeTab === "verdict"
                ? "border-emerald-500 text-zinc-100 bg-zinc-900/50"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Raw Edge Response (JSON)
          </button>
          <button
            onClick={() => setActiveTab("signals")}
            className={`px-3 py-2.5 border-b-2 font-medium transition-colors ${
              activeTab === "signals"
                ? "border-emerald-500 text-zinc-100 bg-zinc-900/50"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Passive Signals Matrix (120+)
          </button>
          <button
            onClick={() => setActiveTab("waterfall")}
            className={`px-3 py-2.5 border-b-2 font-medium transition-colors ${
              activeTab === "waterfall"
                ? "border-emerald-500 text-zinc-100 bg-zinc-900/50"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Network Waterfall (&lt; 5ms)
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-400 hover:text-zinc-100 bg-zinc-900 border border-zinc-800 rounded-md transition-colors"
          title="Copy JSON Payload"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Copy JSON</span>
            </>
          )}
        </button>
      </div>

      {/* Tab Contents */}
      <div className="p-4 bg-zinc-950 font-mono text-xs">
        {isEvaluating ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-zinc-400">
            <RefreshCw className="w-5 h-5 text-emerald-400 animate-spin stroke-[1.5]" />
            <span className="text-xs font-mono">Evaluating client telemetry against Anycast Edge rules...</span>
          </div>
        ) : activeTab === "verdict" ? (
          <div>
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-900 text-[11px] text-zinc-500">
              <span>HTTP/2 Response · Header: x-nobot-verdict: {current.verdict}</span>
              <span>Content-Type: application/json</span>
            </div>
            <pre className="overflow-x-auto text-zinc-300 leading-relaxed font-mono selection:bg-emerald-500/20 max-h-96">
              <code>{JSON.stringify(current.payload, null, 2)}</code>
            </pre>
          </div>
        ) : activeTab === "signals" ? (
          <div className="space-y-4">
            <div className="text-zinc-400 text-xs">
              Client environmental entropy evaluated dynamically without user challenges:
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-zinc-300 font-semibold">Navigator WebDriver</div>
                  <div className="text-[10px] text-zinc-500">Headless CDP automation flag</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                  current.payload.signals?.webdriver_flag 
                    ? "bg-red-950 text-red-400 border border-red-800/80" 
                    : "bg-emerald-950 text-emerald-400 border border-emerald-800/80"
                }`}>
                  {current.payload.signals?.webdriver_flag ? "true (FLAGGED)" : "false (CLEAN)"}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-zinc-300 font-semibold">Canvas Shader Hash</div>
                  <div className="text-[10px] text-zinc-500">Sub-pixel rendering noise entropy</div>
                </div>
                <span className="font-mono text-zinc-300">
                  {current.payload.signals?.canvas_entropy_hash || "99.8% valid"}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-zinc-300 font-semibold">WebGL Vendor String</div>
                  <div className="text-[10px] text-zinc-500">GPU driver authenticity</div>
                </div>
                <span className="font-mono text-zinc-300 truncate max-w-[180px]">
                  {current.payload.signals?.webgl_vendor || "ANGLE (NVIDIA)"}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-zinc-300 font-semibold">Mouse Trajectory Entropy</div>
                  <div className="text-[10px] text-zinc-500">Micro-jitter curve calculus</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                  (current.payload.signals?.mouse_jitter_shannon_entropy || 0) > 1.0
                    ? "bg-emerald-950 text-emerald-400 border border-emerald-800/80"
                    : "bg-red-950 text-red-400 border border-red-800/80"
                }`}>
                  {current.payload.signals?.mouse_jitter_shannon_entropy !== undefined 
                    ? `${current.payload.signals.mouse_jitter_shannon_entropy} bits`
                    : "0.0 bits (Linear)"}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-zinc-300 font-semibold">AudioContext Dynamics</div>
                  <div className="text-[10px] text-zinc-500">DSP audio oscillator fingerprint</div>
                </div>
                <span className="font-mono text-zinc-300">
                  {current.payload.signals?.audio_context_entropy || "Valid Float32"}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-zinc-300 font-semibold">Hardware Concurrency</div>
                  <div className="text-[10px] text-zinc-500">CPU logical cores reported</div>
                </div>
                <span className="font-mono text-zinc-300 tabular-nums">
                  {clientInfo.cores} Cores · {clientInfo.screen}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-zinc-400 text-xs">
              End-to-end edge evaluation timeline for request <span className="text-zinc-200">{current.payload.request_id}</span>:
            </div>
            
            <div className="space-y-2.5 pt-2">
              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                  <span>1. Anycast Routing &amp; DNS Resolution</span>
                  <span className="text-zinc-300 font-mono tabular-nums">0.6ms</span>
                </div>
                <div className="w-full h-2 rounded bg-zinc-900 overflow-hidden">
                  <div className="h-full bg-zinc-700 rounded" style={{ width: "15%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                  <span>2. TLS Handshake &amp; JA4 Fingerprint Extraction</span>
                  <span className="text-zinc-300 font-mono tabular-nums">1.2ms</span>
                </div>
                <div className="w-full h-2 rounded bg-zinc-900 overflow-hidden">
                  <div className="h-full bg-sky-500/80 rounded" style={{ width: "30%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                  <span>3. WASM Behavioral Scoring &amp; Heuristic Evaluation</span>
                  <span className="text-zinc-300 font-mono tabular-nums">2.0ms</span>
                </div>
                <div className="w-full h-2 rounded bg-zinc-900 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded" style={{ width: "50%" }}></div>
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-900 flex justify-between items-center text-xs">
                <span className="text-zinc-300 font-semibold">Total Edge Verdict Latency:</span>
                <span className="text-emerald-400 font-mono font-bold tabular-nums text-sm">
                  {current.latency} (Zero DOM Blocking)
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Diagnostic Bar */}
      <div className="px-4 py-2.5 bg-zinc-950/80 border-t border-zinc-800 text-[11px] font-mono text-zinc-500 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CornerDownRight className="w-3.5 h-3.5 text-zinc-600 stroke-[1.5]" />
          <span>Active Policy: <span className="text-zinc-300">block-headless-cdp-v1</span></span>
          <span className="text-zinc-700">|</span>
          <span className="hidden sm:inline">Fail Mode: <span className="text-zinc-300">open-with-fallback</span></span>
        </div>
        <div className="text-zinc-400">
          HTTP/2 0-RTT Session Resumption Enabled
        </div>
      </div>
    </div>
  );
}
