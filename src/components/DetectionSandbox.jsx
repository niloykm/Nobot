import { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Check,
  Copy,
  RefreshCw,
  Sliders,
  Activity,
  CornerDownRight,
} from "lucide-react";
import {
  collectClientTelemetry,
  computePointerEntropy,
  evaluateClientHeuristics,
  getInitialTelemetry,
} from "../utils/clientTelemetry";

export default function DetectionSandbox({ liveTelemetry }) {
  const [activeScenario, setActiveScenario] = useState("human"); // "human" | "puppeteer" | "stuffer" | "curl"
  const [activeTab, setActiveTab] = useState("verdict"); // "verdict" | "signals" | "waterfall"
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [localTelemetry, setLocalTelemetry] = useState(
    () => liveTelemetry || getInitialTelemetry()
  );
  const [pointerEntropy, setPointerEntropy] = useState(0);
  const pointerSamplesRef = useRef([]);
  const lastPointerRef = useRef(null);

  useEffect(() => {
    if (liveTelemetry && liveTelemetry.platform !== "pending") {
      setLocalTelemetry(liveTelemetry);
    } else {
      setLocalTelemetry(collectClientTelemetry());
    }
  }, [liveTelemetry]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const handlePointerMove = (event) => {
      const now = performance.now();
      const prev = lastPointerRef.current;
      if (prev) {
        const dx = event.clientX - prev.x;
        const dy = event.clientY - prev.y;
        const dt = Math.max(1, now - prev.t);
        const dist = Math.hypot(dx, dy);
        if (dist >= 1) {
          const angle = Math.atan2(dy, dx);
          const speed = (dist / dt) * 16;
          const samples = pointerSamplesRef.current;
          samples.push({ angle, speed });
          if (samples.length > 64) {
            samples.shift();
          }
          if (samples.length >= 4 && samples.length % 4 === 0) {
            setPointerEntropy(computePointerEntropy(samples));
          }
        }
      }
      lastPointerRef.current = { x: event.clientX, y: event.clientY, t: now };
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const triggerScenario = (scenarioKey) => {
    setIsEvaluating(true);
    setActiveScenario(scenarioKey);
    if (scenarioKey === "human") {
      setLocalTelemetry(collectClientTelemetry());
      setPointerEntropy(computePointerEntropy(pointerSamplesRef.current));
    }
    setTimeout(() => {
      setIsEvaluating(false);
    }, 240);
  };

  const liveHeuristics = evaluateClientHeuristics(localTelemetry, pointerEntropy);
  const liveBadgeColor =
    liveHeuristics.status === 403
      ? "text-red-400 bg-red-950/60 border-red-800/80"
      : liveHeuristics.verdict === "REVIEW"
        ? "text-amber-400 bg-amber-950/60 border-amber-800/80"
        : "text-emerald-400 bg-emerald-950/60 border-emerald-800/80";

  const probeLatencyLabel = `${localTelemetry.probeMs.toFixed(2)}ms`;
  const navPct = Math.max(
    10,
    Math.round((localTelemetry.navigatorMs / Math.max(0.1, localTelemetry.probeMs)) * 100)
  );
  const canvasPct = Math.max(
    15,
    Math.round((localTelemetry.canvasMs / Math.max(0.1, localTelemetry.probeMs)) * 100)
  );
  const webglPct = Math.max(
    10,
    100 - navPct - canvasPct > 0
      ? 100 - navPct - canvasPct
      : Math.round((localTelemetry.webglMs / Math.max(0.1, localTelemetry.probeMs)) * 100)
  );

  const scenarios = {
    human: {
      isLive: true,
      title: "Current Browser Session",
      modeLabel: "Live Browser Probe",
      status: liveHeuristics.status,
      badgeColor: liveBadgeColor,
      verdict: liveHeuristics.verdict,
      botScore: liveHeuristics.botScore,
      latency: probeLatencyLabel,
      thirdCardLabel: "Canvas Entropy Hash",
      thirdCardValue: localTelemetry.canvasHash,
      fourthCardLabel: "Local Probe Latency",
      fourthCardNote: "(Client-side)",
      payload: {
        mode: "LIVE_CLIENT_PROBE",
        simulated: false,
        verdict: liveHeuristics.verdict,
        status: liveHeuristics.status,
        bot_score: liveHeuristics.botScore,
        action: liveHeuristics.action,
        threat_type:
          liveHeuristics.threat === "NONE_DETECTED"
            ? null
            : liveHeuristics.threat,
        reasons: liveHeuristics.reasons,
        signals: {
          webdriver_flag: localTelemetry.webdriver,
          canvas_entropy_hash: localTelemetry.canvasHash,
          webgl_vendor: localTelemetry.webglVendor,
          webgl_renderer: localTelemetry.webglRenderer,
          software_renderer_detected: localTelemetry.isSoftwareRenderer,
          hardware_concurrency: localTelemetry.cores,
          screen_resolution: localTelemetry.screen,
          color_depth: localTelemetry.colorDepth,
          device_pixel_ratio: localTelemetry.devicePixelRatio,
          platform: localTelemetry.platform,
          timezone: localTelemetry.timezone,
          pointer_shannon_entropy_bits: pointerEntropy,
        },
        execution: {
          client_probe_latency_ms: localTelemetry.probeMs,
          navigator_probe_ms: localTelemetry.navigatorMs,
          canvas_probe_ms: localTelemetry.canvasMs,
          webgl_probe_ms: localTelemetry.webglMs,
        },
        note: "Measured locally in your browser. JA4 TLS inspection requires server/edge termination.",
      },
      waterfall: [
        {
          label: "1. Navigator, Screen & Hardware Probe",
          ms: `${localTelemetry.navigatorMs.toFixed(2)}ms`,
          width: `${Math.min(100, navPct)}%`,
          barClass: "bg-zinc-600",
        },
        {
          label: "2. Canvas 2D Sub-Pixel Entropy Hash",
          ms: `${localTelemetry.canvasMs.toFixed(2)}ms`,
          width: `${Math.min(100, canvasPct)}%`,
          barClass: "bg-sky-500/80",
        },
        {
          label: "3. WebGL Vendor/Renderer & Heuristic Score",
          ms: `${localTelemetry.webglMs.toFixed(2)}ms`,
          width: `${Math.min(100, webglPct)}%`,
          barClass: "bg-emerald-500",
        },
      ],
    },
    puppeteer: {
      isLive: false,
      title: "Headless Chromium / Puppeteer",
      modeLabel: "Simulated Profile",
      status: 403,
      badgeColor: "text-red-400 bg-red-950/60 border-red-800/80",
      verdict: "DENIED",
      botScore: 0.98,
      latency: "4.1ms",
      thirdCardLabel: "Simulated JA4 Profile",
      thirdCardValue: "t13d0000h0_sim_cdp_headless",
      fourthCardLabel: "Simulated Latency",
      fourthCardNote: "(Illustrative)",
      payload: {
        mode: "SIMULATED_DEMO_PROFILE",
        simulated: true,
        verdict: "DENIED",
        status: 403,
        bot_score: 0.98,
        action: "DROP_IMMEDIATE",
        threat_type: "HEADLESS_PUPPETEER_CRAWLER",
        simulated_client: {
          ip: "198.51.100.88 (TEST-NET-2)",
          asn: "Simulated Hosting ASN",
          pop: "simulated-edge",
        },
        signals: {
          webdriver_flag: true,
          headless_chrome: true,
          cdp_runtime_hook: true,
          canvas_entropy_hash: "0000000000000000",
          webgl_vendor: "Simulated Mesa OffScreen",
          ja4_signature: "t13d0000h0_sim_cdp_headless",
          pointer_shannon_entropy_bits: 0.0,
        },
        execution: {
          challenge_issued: true,
          illustrative_eval_ms: 4.1,
        },
        rule_triggered: "SIMULATED_RULE_HEADLESS_CDP",
        note: "Illustrative edge-verdict payload simulated locally (no backend API call).",
      },
      waterfall: [
        {
          label: "1. Illustrative Request Intake & Header Parse",
          ms: "0.7ms (sim)",
          width: "17%",
          barClass: "bg-zinc-600",
        },
        {
          label: "2. Illustrative TLS / Client Probe Correlation",
          ms: "1.4ms (sim)",
          width: "34%",
          barClass: "bg-sky-500/80",
        },
        {
          label: "3. Illustrative Policy Rule Evaluation",
          ms: "2.0ms (sim)",
          width: "49%",
          barClass: "bg-red-500/80",
        },
      ],
    },
    stuffer: {
      isLive: false,
      title: "Distributed Credential Stuffer",
      modeLabel: "Simulated Profile",
      status: 429,
      badgeColor: "text-amber-400 bg-amber-950/60 border-amber-800/80",
      verdict: "CHALLENGE_FAILED",
      botScore: 0.94,
      latency: "4.6ms",
      thirdCardLabel: "Simulated JA4 Profile",
      thirdCardValue: "t13d1112h2_sim_spoofed_profile",
      fourthCardLabel: "Simulated Latency",
      fourthCardNote: "(Illustrative)",
      payload: {
        mode: "SIMULATED_DEMO_PROFILE",
        simulated: true,
        verdict: "CHALLENGE_FAILED",
        status: 429,
        bot_score: 0.94,
        action: "EDGE_RATE_LIMIT",
        threat_type: "DISTRIBUTED_CREDENTIAL_STUFFER",
        simulated_client: {
          ip: "203.0.113.5 (TEST-NET-3)",
          asn: "Simulated Proxy Pool ASN",
          pop: "simulated-edge",
        },
        signals: {
          webdriver_flag: false,
          headless_chrome: false,
          residential_proxy_pool: true,
          velocity_burst_rate: "480 req/min/subnet (simulated)",
          keystroke_variance_ms: 3.1,
          ja4_signature: "t13d1112h2_sim_spoofed_profile",
          pointer_shannon_entropy_bits: 0.21,
        },
        execution: {
          challenge_issued: true,
          illustrative_eval_ms: 4.6,
        },
        rule_triggered: "SIMULATED_RULE_LOGIN_BURST_SUBNET",
        note: "Illustrative edge-verdict payload simulated locally (no backend API call).",
      },
      waterfall: [
        {
          label: "1. Illustrative Subnet Velocity Lookup",
          ms: "1.1ms (sim)",
          width: "24%",
          barClass: "bg-zinc-600",
        },
        {
          label: "2. Illustrative Behavioral Cadence Check",
          ms: "1.6ms (sim)",
          width: "35%",
          barClass: "bg-amber-500/80",
        },
        {
          label: "3. Illustrative Rate-Limit Action",
          ms: "1.9ms (sim)",
          width: "41%",
          barClass: "bg-amber-400/80",
        },
      ],
    },
    curl: {
      isLive: false,
      title: "curl-impersonate / Python Requests",
      modeLabel: "Simulated Profile",
      status: 403,
      badgeColor: "text-red-400 bg-red-950/60 border-red-800/80",
      verdict: "DENIED",
      botScore: 0.99,
      latency: "2.9ms",
      thirdCardLabel: "Simulated JA4 Profile",
      thirdCardValue: "t12d0100h0_sim_python_cipher",
      fourthCardLabel: "Simulated Latency",
      fourthCardNote: "(Illustrative)",
      payload: {
        mode: "SIMULATED_DEMO_PROFILE",
        simulated: true,
        verdict: "DENIED",
        status: 403,
        bot_score: 0.99,
        action: "DROP_IMMEDIATE",
        threat_type: "SPOOFED_TLS_CLIENT_JA4",
        simulated_client: {
          ip: "192.0.2.22 (TEST-NET-1)",
          asn: "Simulated Cloud ASN",
          pop: "simulated-edge",
        },
        signals: {
          claimed_browser: "Chrome 133 (simulated header)",
          detected_tls_stack: "Simulated OpenSSL / python-requests",
          ja4_signature: "t12d0100h0_sim_python_cipher",
          ja4_expected: "t13d1516h2_chrome_tls13",
          http2_settings_anomaly: true,
          tcp_window_anomaly: true,
        },
        execution: {
          challenge_issued: false,
          illustrative_eval_ms: 2.9,
        },
        rule_triggered: "SIMULATED_RULE_JA4_MISMATCH",
        note: "Illustrative edge-verdict payload simulated locally (no backend API call).",
      },
      waterfall: [
        {
          label: "1. Illustrative TLS ClientHello Inspection",
          ms: "0.8ms (sim)",
          width: "28%",
          barClass: "bg-sky-500/80",
        },
        {
          label: "2. Illustrative UA vs Cipher Mismatch",
          ms: "1.3ms (sim)",
          width: "45%",
          barClass: "bg-red-500/80",
        },
        {
          label: "3. Illustrative Early Drop Verdict",
          ms: "0.8ms (sim)",
          width: "27%",
          barClass: "bg-zinc-600",
        },
      ],
    },
  };

  const current = scenarios[activeScenario];

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(current.payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayWebdriver = current.isLive
    ? localTelemetry.webdriver
    : Boolean(current.payload.signals?.webdriver_flag);
  const displayCanvasHash = current.isLive
    ? localTelemetry.canvasHash
    : current.payload.signals?.canvas_entropy_hash || "N/A (HTTP client)";
  const displayWebglVendor = current.isLive
    ? localTelemetry.webglRenderer
    : current.payload.signals?.webgl_vendor || "None (No JS Engine)";
  const displayPointerEntropy = current.isLive
    ? pointerEntropy
    : current.payload.signals?.pointer_shannon_entropy_bits ?? 0;

  return (
    <div
      id="sandbox"
      className="w-full bg-zinc-900/90 border border-zinc-800 rounded-lg overflow-hidden shadow-2xl backdrop-blur-sm"
    >
      {/* Top Terminal Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-zinc-950 border-b border-zinc-800 text-xs font-mono">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80 inline-block"></span>
          </div>
          <span className="text-zinc-500 shrink-0">|</span>
          <div className="flex items-center gap-2 text-zinc-300 min-w-0">
            <Terminal className="w-4 h-4 text-emerald-400 stroke-[1.5] shrink-0" />
            <span className="font-semibold text-zinc-200 truncate">
              nobot-telemetry-sandbox
            </span>
            <span className="hidden sm:inline text-zinc-500">
              :: live + simulated telemetry
            </span>
          </div>
        </div>

        {/* Mode & Latency Indicator */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <Activity className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
            <span className="text-zinc-500">Mode:</span>
            <span
              className={`font-mono ${
                current.isLive ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {current.modeLabel}
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
            <span className="text-zinc-500">
              {current.isLive ? "Probe:" : "Simulated:"}
            </span>
            <span className="text-emerald-400 font-mono tabular-nums">
              {current.latency}
            </span>
          </div>
        </div>
      </div>

      {/* Simulation Scenario Buttons */}
      <div className="p-3 sm:p-4 bg-zinc-950/60 border-b border-zinc-800/80">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-semibold flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 stroke-[1.5] text-zinc-400" />
            Telemetry &amp; Threat Simulator
          </span>
          <span className="text-[11px] font-mono text-zinc-500">
            Compare your live browser probe against 3 simulated threat profiles:
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <button
            type="button"
            aria-pressed={activeScenario === "human"}
            onClick={() => triggerScenario("human")}
            className={`flex flex-col text-left p-2.5 rounded-md border text-xs font-mono transition-all ${
              activeScenario === "human"
                ? "bg-zinc-900 border-emerald-500/70 text-zinc-100 shadow-sm"
                : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1 w-full">
              <span className="font-semibold text-zinc-200">
                1. Current Browser Session
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <span className="text-[10px] text-emerald-400/90">
              Live browser probe (Real)
            </span>
          </button>

          <button
            type="button"
            aria-pressed={activeScenario === "puppeteer"}
            onClick={() => triggerScenario("puppeteer")}
            className={`flex flex-col text-left p-2.5 rounded-md border text-xs font-mono transition-all ${
              activeScenario === "puppeteer"
                ? "bg-zinc-900 border-red-500/70 text-zinc-100 shadow-sm"
                : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1 w-full">
              <span className="font-semibold text-zinc-200">
                2. Headless Scraper
              </span>
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
            </div>
            <span className="text-[10px] text-zinc-500">
              Simulated CDP profile
            </span>
          </button>

          <button
            type="button"
            aria-pressed={activeScenario === "stuffer"}
            onClick={() => triggerScenario("stuffer")}
            className={`flex flex-col text-left p-2.5 rounded-md border text-xs font-mono transition-all ${
              activeScenario === "stuffer"
                ? "bg-zinc-900 border-amber-500/70 text-zinc-100 shadow-sm"
                : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1 w-full">
              <span className="font-semibold text-zinc-200">
                3. Credential Stuffer
              </span>
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            </div>
            <span className="text-[10px] text-zinc-500">
              Simulated ATO botnet
            </span>
          </button>

          <button
            type="button"
            aria-pressed={activeScenario === "curl"}
            onClick={() => triggerScenario("curl")}
            className={`flex flex-col text-left p-2.5 rounded-md border text-xs font-mono transition-all ${
              activeScenario === "curl"
                ? "bg-zinc-900 border-red-500/70 text-zinc-100 shadow-sm"
                : "bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1 w-full">
              <span className="font-semibold text-zinc-200">
                4. TLS / JA4 Mismatch
              </span>
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
            </div>
            <span className="text-[10px] text-zinc-500">
              Simulated spoofed client
            </span>
          </button>
        </div>
      </div>

      {/* Telemetry Status Strip */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 border-b border-zinc-800 bg-zinc-900/60">
        <div className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800/80">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">
            Verdict &amp; Status
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className={`px-2 py-0.5 rounded text-xs font-mono font-bold border ${current.badgeColor}`}
            >
              {current.status} {current.verdict}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800/80">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">
            Heuristic Bot Score
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base font-mono font-bold tabular-nums text-zinc-100">
              {current.botScore.toFixed(2)}
            </span>
            <span className="text-[11px] font-mono text-zinc-400">
              (
              {current.botScore < 0.3
                ? "Clean"
                : current.botScore < 0.6
                  ? "Review"
                  : "Flagged"}
              )
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800/80 min-w-0">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">
            {current.thirdCardLabel}
          </div>
          <div
            className="text-xs font-mono text-zinc-300 truncate"
            title={current.thirdCardValue}
          >
            {current.thirdCardValue}
          </div>
        </div>

        <div className="p-2.5 rounded-md bg-zinc-950 border border-zinc-800/80">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">
            {current.fourthCardLabel}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-base font-mono font-bold tabular-nums text-emerald-400">
              {current.latency}
            </span>
            <span className="text-[10px] font-mono text-zinc-500">
              {current.fourthCardNote}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 py-1 sm:py-0 bg-zinc-950/90 text-xs font-mono">
        <div
          role="tablist"
          aria-label="Sandbox inspector views"
          className="flex items-center gap-1 overflow-x-auto max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "verdict"}
            onClick={() => setActiveTab("verdict")}
            className={`px-3 py-2.5 border-b-2 font-medium whitespace-nowrap transition-colors ${
              activeTab === "verdict"
                ? "border-emerald-500 text-zinc-100 bg-zinc-900/50"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Verdict Payload (JSON)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "signals"}
            onClick={() => setActiveTab("signals")}
            className={`px-3 py-2.5 border-b-2 font-medium whitespace-nowrap transition-colors ${
              activeTab === "signals"
                ? "border-emerald-500 text-zinc-100 bg-zinc-900/50"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Telemetry Signals
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "waterfall"}
            onClick={() => setActiveTab("waterfall")}
            className={`px-3 py-2.5 border-b-2 font-medium whitespace-nowrap transition-colors ${
              activeTab === "waterfall"
                ? "border-emerald-500 text-zinc-100 bg-zinc-900/50"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Evaluation Breakdown
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-400 hover:text-zinc-100 bg-zinc-900 border border-zinc-800 rounded-md transition-colors shrink-0"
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
            <span className="text-xs font-mono">
              {current.isLive
                ? "Running local browser telemetry probes..."
                : "Loading simulated threat profile..."}
            </span>
          </div>
        ) : activeTab === "verdict" ? (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-zinc-900 text-[11px] text-zinc-500">
              <span>
                {current.isLive
                  ? `Local Browser Probe · Verdict: ${current.verdict}`
                  : `Simulated Edge Verdict · Header: x-nobot-verdict: ${current.verdict}`}
              </span>
              <span>Content-Type: application/json</span>
            </div>
            <pre className="overflow-x-auto text-zinc-300 leading-relaxed font-mono selection:bg-emerald-500/20 max-h-96">
              <code>{JSON.stringify(current.payload, null, 2)}</code>
            </pre>
          </div>
        ) : activeTab === "signals" ? (
          <div className="space-y-4">
            <div className="text-zinc-400 text-xs">
              {current.isLive
                ? "Live signals measured directly from your browser session (move your pointer to update entropy):"
                : "Simulated threat profile signals (illustrative values for demonstration):"}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between gap-2">
                <div>
                  <div className="text-zinc-300 font-semibold">
                    Navigator WebDriver
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    navigator.webdriver automation flag
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-mono shrink-0 ${
                    displayWebdriver
                      ? "bg-red-950 text-red-400 border border-red-800/80"
                      : "bg-emerald-950 text-emerald-400 border border-emerald-800/80"
                  }`}
                >
                  {displayWebdriver ? "true (FLAGGED)" : "false (CLEAN)"}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between gap-2">
                <div>
                  <div className="text-zinc-300 font-semibold">
                    Canvas 2D Entropy Hash
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    FNV-1a hash of offscreen 2D render
                  </div>
                </div>
                <span className="font-mono text-zinc-300 truncate max-w-[160px]">
                  {displayCanvasHash}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between gap-2">
                <div>
                  <div className="text-zinc-300 font-semibold">
                    WebGL Renderer String
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    GPU / software rasterizer probe
                  </div>
                </div>
                <span
                  className="font-mono text-zinc-300 truncate max-w-[180px]"
                  title={displayWebglVendor}
                >
                  {displayWebglVendor}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between gap-2">
                <div>
                  <div className="text-zinc-300 font-semibold">
                    Pointer Trajectory Entropy
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    Shannon entropy across pointer deltas
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-mono shrink-0 ${
                    displayPointerEntropy >= 1.5
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800/80"
                      : "bg-zinc-900 text-zinc-300 border border-zinc-700"
                  }`}
                >
                  {displayPointerEntropy.toFixed(2)} bits
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between gap-2">
                <div>
                  <div className="text-zinc-300 font-semibold">
                    Timezone &amp; Locale
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    Intl &amp; navigator.language probe
                  </div>
                </div>
                <span className="font-mono text-zinc-300 truncate max-w-[180px]">
                  {current.isLive
                    ? `${localTelemetry.timezone} (${localTelemetry.language})`
                    : "Simulated profile"}
                </span>
              </div>

              <div className="p-2.5 rounded-md bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between gap-2">
                <div>
                  <div className="text-zinc-300 font-semibold">
                    Hardware &amp; Display
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    Logical CPU cores &amp; screen geometry
                  </div>
                </div>
                <span className="font-mono text-zinc-300 tabular-nums">
                  {current.isLive
                    ? `${localTelemetry.cores || "?"} Cores · ${localTelemetry.screen}`
                    : "Simulated host"}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-zinc-400 text-xs">
              {current.isLive
                ? "Measured client-side execution breakdown for local browser probes:"
                : "Simulated edge evaluation timeline (illustrative timings for demo profile):"}
            </div>

            <div className="space-y-2.5 pt-2">
              {current.waterfall.map((stage) => (
                <div key={stage.label}>
                  <div className="flex justify-between gap-2 text-[11px] text-zinc-400 mb-1">
                    <span>{stage.label}</span>
                    <span className="text-zinc-300 font-mono tabular-nums shrink-0">
                      {stage.ms}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded bg-zinc-900 overflow-hidden">
                    <div
                      className={`h-full rounded ${stage.barClass}`}
                      style={{ width: stage.width }}
                    ></div>
                  </div>
                </div>
              ))}

              <div className="pt-2 border-t border-zinc-900 flex flex-wrap justify-between items-center gap-2 text-xs">
                <span className="text-zinc-300 font-semibold">
                  {current.isLive
                    ? "Total Local Probe Duration:"
                    : "Simulated Edge Verdict Duration:"}
                </span>
                <span className="text-emerald-400 font-mono font-bold tabular-nums text-sm">
                  {current.latency}{" "}
                  {current.isLive ? "(Measured Locally)" : "(Illustrative)"}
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
          <span>
            Mode:{" "}
            <span className="text-zinc-300">Client-Side Telemetry Sandbox</span>
          </span>
          <span className="text-zinc-700">|</span>
          <span className="hidden sm:inline">
            Zero External API Calls
          </span>
        </div>
        <div className="text-zinc-400">Local Evaluation Only</div>
      </div>
    </div>
  );
}
