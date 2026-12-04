/**
 * Genuine client-side browser telemetry and heuristic scoring utilities.
 * All signals are measured locally in the user's browser with zero network calls.
 */

function fnv1a64Hex(input) {
  let h1 = 0x811c9dc5;
  let h2 = 0x811c9dc5 ^ 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= code + i;
    h2 = Math.imul(h2, 0x01000193);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, "0");
  const part2 = (h2 >>> 0).toString(16).padStart(8, "0");
  return `${part1}${part2}`;
}

function measureCanvasHash() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 220;
    canvas.height = 48;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return "canvas_unavailable";
    }

    ctx.textBaseline = "top";
    ctx.font = "14px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#09090b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#10b981";
    ctx.fillText("nobot-entropy-probe", 8, 10);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.7)";
    ctx.beginPath();
    ctx.arc(170, 24, 14, 0, Math.PI * 1.65);
    ctx.stroke();

    const dataUrl = canvas.toDataURL();
    if (!dataUrl || dataUrl.length < 32) {
      return "canvas_unavailable";
    }
    return fnv1a64Hex(dataUrl);
  } catch (err) {
    return err instanceof Error ? "canvas_restricted" : "canvas_unavailable";
  }
}

function measureWebGLInfo() {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) {
      return {
        webglVendor: "WebGL unavailable",
        webglRenderer: "WebGL unavailable",
        isSoftwareRenderer: false,
      };
    }

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const rawVendor = debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL)
      : gl.getParameter(gl.VENDOR);
    const rawRenderer = debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER);

    const webglVendor = String(rawVendor || "WebGL masked");
    const webglRenderer = String(rawRenderer || "WebGL masked");
    const combined = `${webglVendor} ${webglRenderer}`;
    const isSoftwareRenderer = /SwiftShader|Mesa|llvmpipe|Software/i.test(
      combined
    );

    return {
      webglVendor,
      webglRenderer,
      isSoftwareRenderer,
    };
  } catch (err) {
    const fallback = err instanceof Error ? "WebGL restricted" : "WebGL unavailable";
    return {
      webglVendor: fallback,
      webglRenderer: fallback,
      isSoftwareRenderer: false,
    };
  }
}

export function getInitialTelemetry() {
  return {
    webdriver: false,
    cores: 0,
    platform: "pending",
    screen: "pending",
    colorDepth: 24,
    devicePixelRatio: 1,
    language: "en",
    timezone: "UTC",
    canvasHash: "pending",
    webglVendor: "pending",
    webglRenderer: "pending",
    isSoftwareRenderer: false,
    probeMs: 0.4,
    navigatorMs: 0.1,
    canvasMs: 0.2,
    webglMs: 0.1,
  };
}

export function collectClientTelemetry() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return getInitialTelemetry();
  }

  const t0 = performance.now();
  const webdriver = Boolean(navigator.webdriver);
  const cores = navigator.hardwareConcurrency || 0;
  const platform = navigator.platform || "unknown";
  const screen = `${window.screen?.width || 0}x${window.screen?.height || 0}`;
  const colorDepth = window.screen?.colorDepth || 24;
  const devicePixelRatio = Number((window.devicePixelRatio || 1).toFixed(2));
  const language = navigator.language || "en";
  let timezone = "UTC";
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    timezone = "UTC";
  }
  const tNav = performance.now();

  const canvasHash = measureCanvasHash();
  const tCanvas = performance.now();

  const webgl = measureWebGLInfo();
  const tWebgl = performance.now();

  const navigatorMs = Math.max(0.05, Number((tNav - t0).toFixed(2)));
  const canvasMs = Math.max(0.05, Number((tCanvas - tNav).toFixed(2)));
  const webglMs = Math.max(0.05, Number((tWebgl - tCanvas).toFixed(2)));
  const probeMs = Math.max(
    0.1,
    Number((navigatorMs + canvasMs + webglMs).toFixed(2))
  );

  return {
    webdriver,
    cores,
    platform,
    screen,
    colorDepth,
    devicePixelRatio,
    language,
    timezone,
    canvasHash,
    webglVendor: webgl.webglVendor,
    webglRenderer: webgl.webglRenderer,
    isSoftwareRenderer: webgl.isSoftwareRenderer,
    probeMs,
    navigatorMs,
    canvasMs,
    webglMs,
  };
}

/**
 * Computes Shannon entropy (bits) across quantized pointer angle & speed deltas.
 * @param {Array<{angle: number, speed: number}>} samples
 * @returns {number}
 */
export function computePointerEntropy(samples) {
  if (!Array.isArray(samples) || samples.length < 4) {
    return 0;
  }

  const buckets = new Map();
  for (const sample of samples) {
    const angleBin = Math.floor(((sample.angle + Math.PI) / (2 * Math.PI)) * 12);
    const speedBin = Math.min(5, Math.floor(sample.speed / 12));
    const key = `${angleBin}:${speedBin}`;
    buckets.set(key, (buckets.get(key) || 0) + 1);
  }

  let entropy = 0;
  const total = samples.length;
  for (const count of buckets.values()) {
    const p = count / total;
    entropy -= p * Math.log2(p);
  }

  return Number(Math.min(5, Math.max(0, entropy)).toFixed(2));
}

/**
 * Deterministically evaluates client-side heuristics from observed browser signals.
 */
export function evaluateClientHeuristics(telemetry, pointerEntropy = 0) {
  let score = 0.04;
  const reasons = [];

  if (telemetry.webdriver) {
    score += 0.55;
    reasons.push("navigator.webdriver === true");
  }
  if (telemetry.isSoftwareRenderer) {
    score += 0.18;
    reasons.push(`Software WebGL renderer (${telemetry.webglRenderer})`);
  }
  if (telemetry.cores > 0 && telemetry.cores <= 1) {
    score += 0.1;
    reasons.push("Single-core hardwareConcurrency");
  }
  if (pointerEntropy >= 1.5) {
    score -= 0.02;
    reasons.push("Natural pointer variance observed");
  }

  const botScore = Number(Math.min(0.99, Math.max(0.02, score)).toFixed(2));

  if (botScore >= 0.6) {
    return {
      botScore,
      verdict: "FLAGGED",
      status: 403,
      action: "CHALLENGE_RECOMMENDED",
      threat: "AUTOMATION_HEURISTIC_FLAGGED",
      reasons,
    };
  }
  if (botScore >= 0.3) {
    return {
      botScore,
      verdict: "REVIEW",
      status: 200,
      action: "PASSIVE_MONITOR",
      threat: "ELEVATED_HEURISTIC_SCORE",
      reasons,
    };
  }
  return {
    botScore,
    verdict: "ALLOW",
    status: 200,
    action: "PERMIT",
    threat: "NONE_DETECTED",
    reasons,
  };
}
