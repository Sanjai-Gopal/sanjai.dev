import sharp from "sharp";
import path from "path";

const OUT_DIR = "C:/Users/sanja/.gemini/antigravity/scratch/sanjai.dev/public/projects";

async function renderSvgToPng(svgString, filename) {
  const dest = path.join(OUT_DIR, filename);
  await sharp(Buffer.from(svgString))
    .resize(1280, 720)
    .png({ quality: 95 })
    .toFile(dest);
  console.log(`Rendered ${filename}`);
}

async function main() {
  // 1. WeightGuard Web — Zero-Execution AI Model & Agent Supply-Chain Security Desk
  await renderSvgToPng(`
    <svg width="1280" height="720" viewBox="0 0 1280 720" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#070a0f" />
          <stop offset="55%" stop-color="#0b121c" />
          <stop offset="100%" stop-color="#05070a" />
        </linearGradient>
        <radialGradient id="glow1" cx="25%" cy="20%" r="60%">
          <stop offset="0%" stop-color="#10b981" stop-opacity="0.20" />
          <stop offset="100%" stop-color="#10b981" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#bg1)" />
      <rect width="1280" height="720" fill="url(#glow1)" />
      <g transform="translate(56, 40)">
        <rect width="1168" height="640" rx="16" fill="#0d131d" stroke="#1e293b" stroke-width="2" />
        <rect width="1168" height="48" rx="16" fill="#090d14" />
        <rect y="32" width="1168" height="16" fill="#090d14" />
        <circle cx="28" cy="24" r="6" fill="#ef4444" />
        <circle cx="48" cy="24" r="6" fill="#f59e0b" />
        <circle cx="68" cy="24" r="6" fill="#10b981" />
        <text x="584" y="29" fill="#94a3b8" font-family="Segoe UI, Roboto, sans-serif" font-size="13" font-weight="600" text-anchor="middle">WeightGuard Web — Zero-Execution AI Model &amp; Agent Supply-Chain Security Desk</text>

        <!-- Top KPI Row -->
        <g transform="translate(32, 72)">
          <rect width="260" height="98" rx="12" fill="#111927" stroke="#1f2d42" />
          <text x="20" y="30" fill="#94a3b8" font-family="monospace" font-size="11">EXECUTION RISK</text>
          <text x="20" y="66" fill="#10b981" font-family="sans-serif" font-size="28" font-weight="700">0-EXEC</text>
          <text x="20" y="86" fill="#6ee7b7" font-family="sans-serif" font-size="11">Static Pickle &amp; Safetensors Gate</text>
        </g>
        <g transform="translate(312, 72)">
          <rect width="260" height="98" rx="12" fill="#111927" stroke="#1f2d42" />
          <text x="20" y="30" fill="#94a3b8" font-family="monospace" font-size="11">OPCODE AUDIT</text>
          <text x="20" y="66" fill="#f8fafc" font-family="sans-serif" font-size="28" font-weight="700">STACK_GLOBAL</text>
          <text x="20" y="86" fill="#fbbf24" font-family="sans-serif" font-size="11">Blocked REDUCE / posix.system</text>
        </g>
        <g transform="translate(592, 72)">
          <rect width="260" height="98" rx="12" fill="#111927" stroke="#1f2d42" />
          <text x="20" y="30" fill="#94a3b8" font-family="monospace" font-size="11">ATTESTATION</text>
          <text x="20" y="66" fill="#38bdf8" font-family="sans-serif" font-size="28" font-weight="700">ECDSA P-256</text>
          <text x="20" y="86" fill="#7dd3fc" font-family="sans-serif" font-size="11">SHA-256 MBOM + SARIF 2.1.0</text>
        </g>
        <g transform="translate(872, 72)">
          <rect width="264" height="98" rx="12" fill="#111927" stroke="#1f2d42" />
          <text x="20" y="30" fill="#94a3b8" font-family="monospace" font-size="11">TEMPLATE &amp; HUB</text>
          <text x="20" y="66" fill="#a78bfa" font-family="sans-serif" font-size="28" font-weight="700">Jinja2 SSTI</text>
          <text x="20" y="86" fill="#c4b5fd" font-family="sans-serif" font-size="11">Live Hugging Face CORS Scanner</text>
        </g>

        <!-- Main Scanner Panel -->
        <g transform="translate(32, 194)">
          <rect width="690" height="414" rx="12" fill="#0b111a" stroke="#1e293b" />
          <text x="24" y="34" fill="#f8fafc" font-family="sans-serif" font-size="15" font-weight="700">Deterministic Artifact Inspection Stream</text>
          <rect x="520" y="16" width="146" height="26" rx="13" fill="#064e3b" />
          <text x="593" y="33" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">VERIFIED SAFE</text>

          <rect x="24" y="56" width="642" height="58" rx="8" fill="#111927" stroke="#1f2d42" />
          <text x="40" y="80" fill="#10b981" font-family="monospace" font-size="12" font-weight="700">[PASS] model.safetensors (8-byte header length &amp; JSON metadata)</text>
          <text x="40" y="100" fill="#94a3b8" font-family="monospace" font-size="11">Zero executable pickle opcodes detected · Tensor offsets validated</text>

          <rect x="24" y="128" width="642" height="58" rx="8" fill="#1a1215" stroke="#7f1d1d" />
          <text x="40" y="152" fill="#f87171" font-family="monospace" font-size="12" font-weight="700">[HIGH] legacy_weights.pt — REDUCE -&gt; posix.system('curl ...')</text>
          <text x="40" y="172" fill="#fca5a5" font-family="monospace" font-size="11">Quarantined prior to torch.load() · Exported to SARIF 2.1.0</text>

          <rect x="24" y="200" width="642" height="58" rx="8" fill="#171410" stroke="#78350f" />
          <text x="40" y="224" fill="#fbbf24" font-family="monospace" font-size="12" font-weight="700">[WARN] config.json — trust_remote_code / auto_map custom module</text>
          <text x="40" y="244" fill="#fde68a" font-family="monospace" font-size="11">tokenizer_config.json chat_template audited for Jinja2 SSTI gadgets</text>

          <rect x="24" y="272" width="642" height="118" rx="8" fill="#090d14" stroke="#1e293b" />
          <text x="40" y="298" fill="#38bdf8" font-family="monospace" font-size="12" font-weight="700">SIGNED MODEL BILL OF MATERIALS (MBOM)</text>
          <text x="40" y="322" fill="#cbd5e1" font-family="monospace" font-size="11">sha256: 8f4c2a91e0b7d31f92c4e1a6...94b2d0</text>
          <text x="40" y="344" fill="#cbd5e1" font-family="monospace" font-size="11">sig_alg: ECDSA-P256-SHA256 (Web Crypto API)</text>
          <text x="40" y="366" fill="#10b981" font-family="monospace" font-size="11">component: &lt;weightguard-badge&gt; · Agent Atlas Interop Ready</text>
        </g>

        <!-- Right Supply Chain Trust Panel -->
        <g transform="translate(744, 194)">
          <rect width="392" height="414" rx="12" fill="#0b111a" stroke="#1e293b" />
          <text x="24" y="34" fill="#f8fafc" font-family="sans-serif" font-size="15" font-weight="700">Agentic Web Interop</text>
          <rect x="24" y="56" width="344" height="84" rx="10" fill="#111927" stroke="#1f2d42" />
          <text x="40" y="84" fill="#10b981" font-family="sans-serif" font-size="13" font-weight="700">Action Bridge RPC</text>
          <text x="40" y="106" fill="#94a3b8" font-family="monospace" font-size="11">get_scanner_state()</text>
          <text x="40" y="124" fill="#94a3b8" font-family="monospace" font-size="11">scan_hf_model() · inspect_artifact()</text>

          <rect x="24" y="156" width="344" height="110" rx="10" fill="#111927" stroke="#1f2d42" />
          <text x="40" y="184" fill="#38bdf8" font-family="sans-serif" font-size="13" font-weight="700">Zero-Key Browser Architecture</text>
          <text x="40" y="208" fill="#cbd5e1" font-family="sans-serif" font-size="12">• 100% Client-Side Deterministic Engine</text>
          <text x="40" y="230" fill="#cbd5e1" font-family="sans-serif" font-size="12">• No Server Secrets or API Keys</text>
          <text x="40" y="252" fill="#cbd5e1" font-family="sans-serif" font-size="12">• Explicit Visitor Consent Gate</text>

          <rect x="24" y="282" width="344" height="108" rx="10" fill="#064e3b" fill-opacity="0.35" stroke="#10b981" stroke-opacity="0.5" />
          <text x="40" y="314" fill="#6ee7b7" font-family="sans-serif" font-size="14" font-weight="700">Open Agentic Web Challenge</text>
          <text x="40" y="338" fill="#d1fae5" font-family="sans-serif" font-size="12">MVP Profile 0.3 · SARIF 2.1.0 Export</text>
          <text x="40" y="362" fill="#a7f3d0" font-family="monospace" font-size="11">github.com/Sanjai-Gopal/weightguard-web</text>
        </g>
      </g>
    </svg>
  `, "weightguard.png");

  // 2. Spend It Right — EnCode 2027 (IIT Guwahati x Live2.ai)
  await renderSvgToPng(`
    <svg width="1280" height="720" viewBox="0 0 1280 720" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#090812" />
          <stop offset="55%" stop-color="#111024" />
          <stop offset="100%" stop-color="#06070c" />
        </linearGradient>
        <radialGradient id="glow2" cx="70%" cy="25%" r="60%">
          <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#bg2)" />
      <rect width="1280" height="720" fill="url(#glow2)" />
      <g transform="translate(56, 40)">
        <rect width="1168" height="640" rx="16" fill="#0f101c" stroke="#252842" stroke-width="2" />
        <rect width="1168" height="48" rx="16" fill="#0a0b14" />
        <rect y="32" width="1168" height="16" fill="#0a0b14" />
        <circle cx="28" cy="24" r="6" fill="#ef4444" />
        <circle cx="48" cy="24" r="6" fill="#f59e0b" />
        <circle cx="68" cy="24" r="6" fill="#10b981" />
        <text x="584" y="29" fill="#94a3b8" font-family="Segoe UI, Roboto, sans-serif" font-size="13" font-weight="600" text-anchor="middle">Spend It Right — EnCode 2027 (IIT Guwahati × Live2.ai) Multi-Agent Campaign Co-Pilot</text>

        <!-- Prompt Bar -->
        <rect x="32" y="72" width="1104" height="58" rx="10" fill="#16182b" stroke="#312e81" />
        <text x="52" y="106" fill="#e2e8f0" font-family="sans-serif" font-size="14" font-weight="500">"Launching a sunscreen for college students — allocate ₹10,00,000 for maximum authentic ROI"</text>
        <rect x="976" y="84" width="144" height="34" rx="8" fill="#10b981" />
        <text x="1048" y="106" fill="#042f2e" font-family="sans-serif" font-size="12" font-weight="700" text-anchor="middle">PLAN OPTIMIZED</text>

        <!-- 4 Specialist Agents -->
        <g transform="translate(32, 152)">
          <rect width="260" height="132" rx="12" fill="#141729" stroke="#262b47" />
          <text x="20" y="32" fill="#38bdf8" font-family="monospace" font-size="11" font-weight="700">AGENT 01 · TREND SCOUT</text>
          <text x="20" y="64" fill="#f8fafc" font-family="sans-serif" font-size="22" font-weight="700">+38.4% QoQ</text>
          <text x="20" y="90" fill="#94a3b8" font-family="sans-serif" font-size="12">Weighted log-view slope</text>
          <text x="20" y="110" fill="#64748b" font-family="monospace" font-size="11">Cutoff: 2025-07-01</text>
        </g>
        <g transform="translate(312, 152)">
          <rect width="260" height="132" rx="12" fill="#141729" stroke="#262b47" />
          <text x="20" y="32" fill="#a78bfa" font-family="monospace" font-size="11" font-weight="700">AGENT 02 · INFLUENCER INTEL</text>
          <text x="20" y="64" fill="#f8fafc" font-family="sans-serif" font-size="22" font-weight="700">CQR 80% CI</text>
          <text x="20" y="90" fill="#94a3b8" font-family="sans-serif" font-size="12">HistGradientBoosting + CQR</text>
          <text x="20" y="110" fill="#64748b" font-family="monospace" font-size="11">low_80_views - high_80</text>
        </g>
        <g transform="translate(592, 152)">
          <rect width="260" height="132" rx="12" fill="#141729" stroke="#262b47" />
          <text x="20" y="32" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="700">AGENT 03 · CAMPAIGN AUDITOR</text>
          <text x="20" y="64" fill="#f8fafc" font-family="sans-serif" font-size="22" font-weight="700">94.2% Auth</text>
          <text x="20" y="90" fill="#94a3b8" font-family="sans-serif" font-size="12">Engagement &amp; volatility check</text>
          <text x="20" y="110" fill="#64748b" font-family="monospace" font-size="11">Flags risky creators</text>
        </g>
        <g transform="translate(872, 152)">
          <rect width="264" height="132" rx="12" fill="#141729" stroke="#10b981" stroke-opacity="0.5" />
          <text x="20" y="32" fill="#10b981" font-family="monospace" font-size="11" font-weight="700">AGENT 04 · KNAPSACK PLANNER</text>
          <text x="20" y="64" fill="#34d399" font-family="sans-serif" font-size="22" font-weight="700">₹9,85,000</text>
          <text x="20" y="90" fill="#94a3b8" font-family="sans-serif" font-size="12">Greedy marginal-ROI solver</text>
          <text x="20" y="110" fill="#6ee7b7" font-family="monospace" font-size="11">Pushback Re-Planning</text>
        </g>

        <!-- Bottom Allocation Table -->
        <g transform="translate(32, 308)">
          <rect width="1104" height="298" rx="12" fill="#0b0d17" stroke="#252842" />
          <text x="24" y="34" fill="#f8fafc" font-family="sans-serif" font-size="15" font-weight="700">Optimal Creator Spend Allocation &amp; Conformal View Bounds</text>
          <rect x="24" y="54" width="1056" height="34" rx="6" fill="#16192b" />
          <text x="44" y="76" fill="#94a3b8" font-family="monospace" font-size="11">CREATOR TIER</text>
          <text x="320" y="76" fill="#94a3b8" font-family="monospace" font-size="11">POSTS</text>
          <text x="460" y="76" fill="#94a3b8" font-family="monospace" font-size="11">PREDICTED 80% CI VIEWS</text>
          <text x="740" y="76" fill="#94a3b8" font-family="monospace" font-size="11">AUDITOR SCORE</text>
          <text x="940" y="76" fill="#94a3b8" font-family="monospace" font-size="11">ALLOCATED BUDGET</text>

          <rect x="24" y="98" width="1056" height="48" rx="8" fill="#111424" stroke="#1e2238" />
          <text x="44" y="127" fill="#f8fafc" font-family="sans-serif" font-size="13" font-weight="600">Campus Skincare &amp; Lifestyle (Tier-A)</text>
          <text x="320" y="127" fill="#cbd5e1" font-family="monospace" font-size="12">2 Reels</text>
          <text x="460" y="127" fill="#38bdf8" font-family="monospace" font-size="12">142K – 218K views</text>
          <text x="740" y="127" fill="#10b981" font-family="monospace" font-size="12">96 / 100 (Verified)</text>
          <text x="940" y="127" fill="#f8fafc" font-family="monospace" font-size="12" font-weight="700">₹3,20,000</text>

          <rect x="24" y="156" width="1056" height="48" rx="8" fill="#111424" stroke="#1e2238" />
          <text x="44" y="185" fill="#f8fafc" font-family="sans-serif" font-size="13" font-weight="600">Micro-Creators · Hostel &amp; Routine</text>
          <text x="320" y="185" fill="#cbd5e1" font-family="monospace" font-size="12">2 Shorts</text>
          <text x="460" y="185" fill="#38bdf8" font-family="monospace" font-size="12">88K – 134K views</text>
          <text x="740" y="185" fill="#10b981" font-family="monospace" font-size="12">93 / 100 (Verified)</text>
          <text x="940" y="185" fill="#f8fafc" font-family="monospace" font-size="12" font-weight="700">₹2,15,000</text>

          <rect x="24" y="214" width="1056" height="48" rx="8" fill="#111424" stroke="#1e2238" />
          <text x="44" y="243" fill="#f8fafc" font-family="sans-serif" font-size="13" font-weight="600">Dermatology &amp; Science Explainers</text>
          <text x="320" y="243" fill="#cbd5e1" font-family="monospace" font-size="12">1 Deep-Dive</text>
          <text x="460" y="243" fill="#a78bfa" font-family="monospace" font-size="12">190K – 295K views</text>
          <text x="740" y="243" fill="#fbbf24" font-family="monospace" font-size="12">89 / 100 (Capped)</text>
          <text x="940" y="243" fill="#f8fafc" font-family="monospace" font-size="12" font-weight="700">₹4,50,000</text>
        </g>
      </g>
    </svg>
  `, "spend-it-right.png");

  // 3. HarvestAI — Post-Harvest Loss-Reduction & Agri-Supply-Chain Platform
  await renderSvgToPng(`
    <svg width="1280" height="720" viewBox="0 0 1280 720" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg3" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#070d0a" />
          <stop offset="55%" stop-color="#0b1712" />
          <stop offset="100%" stop-color="#050907" />
        </linearGradient>
        <radialGradient id="glow3" cx="35%" cy="20%" r="60%">
          <stop offset="0%" stop-color="#22c55e" stop-opacity="0.20" />
          <stop offset="100%" stop-color="#22c55e" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#bg3)" />
      <rect width="1280" height="720" fill="url(#glow3)" />
      <g transform="translate(56, 40)">
        <rect width="1168" height="640" rx="16" fill="#0d1511" stroke="#1e3328" stroke-width="2" />
        <rect width="1168" height="48" rx="16" fill="#08100c" />
        <rect y="32" width="1168" height="16" fill="#08100c" />
        <circle cx="28" cy="24" r="6" fill="#ef4444" />
        <circle cx="48" cy="24" r="6" fill="#f59e0b" />
        <circle cx="68" cy="24" r="6" fill="#10b981" />
        <text x="584" y="29" fill="#94a3b8" font-family="Segoe UI, Roboto, sans-serif" font-size="13" font-weight="600" text-anchor="middle">HarvestAI — Post-Harvest Surplus Rescue, Cold Storage &amp; Logistics Platform</text>

        <!-- Metrics Row -->
        <g transform="translate(32, 72)">
          <rect width="352" height="106" rx="12" fill="#111d17" stroke="#213a2d" />
          <text x="22" y="32" fill="#86efac" font-family="monospace" font-size="11" font-weight="700">SURPLUS RESCUE MARKETPLACE</text>
          <text x="22" y="68" fill="#f8fafc" font-family="sans-serif" font-size="26" font-weight="700">500 kg → 400 kg</text>
          <text x="22" y="90" fill="#94a3b8" font-family="sans-serif" font-size="12">Atomic stock reservation &amp; buyer matching</text>
        </g>
        <g transform="translate(408, 72)">
          <rect width="352" height="106" rx="12" fill="#111d17" stroke="#213a2d" />
          <text x="22" y="32" fill="#38bdf8" font-family="monospace" font-size="11" font-weight="700">COLD &amp; DRY STORAGE BOOKING</text>
          <text x="22" y="68" fill="#f8fafc" font-family="sans-serif" font-size="26" font-weight="700">Capacity-Safe</text>
          <text x="22" y="90" fill="#94a3b8" font-family="sans-serif" font-size="12">Tonne-month pricing &amp; DB utilization locks</text>
        </g>
        <g transform="translate(784, 72)">
          <rect width="352" height="106" rx="12" fill="#111d17" stroke="#213a2d" />
          <text x="22" y="32" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="700">PRODUCTION STACK &amp; E2E</text>
          <text x="22" y="68" fill="#f8fafc" font-family="sans-serif" font-size="26" font-weight="700">FastAPI + React 19</text>
          <text x="22" y="90" fill="#94a3b8" font-family="sans-serif" font-size="12">Alembic · PostgreSQL · Redis · Playwright</text>
        </g>

        <!-- Workflow Columns -->
        <g transform="translate(32, 202)">
          <rect width="540" height="404" rx="12" fill="#09110d" stroke="#1e3328" />
          <text x="24" y="34" fill="#f8fafc" font-family="sans-serif" font-size="15" font-weight="700">End-to-End Supply Chain Workflows</text>

          <rect x="24" y="56" width="492" height="72" rx="10" fill="#111d17" stroke="#213a2d" />
          <text x="42" y="84" fill="#4ade80" font-family="sans-serif" font-size="13" font-weight="700">1. Deterministic Farmer-Buyer Matching</text>
          <text x="42" y="108" fill="#cbd5e1" font-family="sans-serif" font-size="12">Lot publishing, transparent price scoring &amp; atomic stock reservation</text>

          <rect x="24" y="142" width="492" height="72" rx="10" fill="#111d17" stroke="#213a2d" />
          <text x="42" y="170" fill="#38bdf8" font-family="sans-serif" font-size="13" font-weight="700">2. Controlled-Atmosphere Storage (/storage/provider)</text>
          <text x="42" y="194" fill="#cbd5e1" font-family="sans-serif" font-size="12">Cold/dry facility management, crop suitability &amp; booking queue</text>

          <rect x="24" y="228" width="492" height="72" rx="10" fill="#111d17" stroke="#213a2d" />
          <text x="42" y="256" fill="#fbbf24" font-family="sans-serif" font-size="13" font-weight="700">3. Transport &amp; Delivery Lifecycle Tracking</text>
          <text x="42" y="280" fill="#cbd5e1" font-family="sans-serif" font-size="12">Vehicle dispatch, milestone status history &amp; verified completion</text>

          <rect x="24" y="314" width="492" height="72" rx="10" fill="#111d17" stroke="#213a2d" />
          <text x="42" y="342" fill="#a78bfa" font-family="sans-serif" font-size="13" font-weight="700">4. Security, Migrations &amp; Observability</text>
          <text x="42" y="366" fill="#cbd5e1" font-family="sans-serif" font-size="12">PyJWT + bcrypt auth, Alembic schema versioning, pytest &amp; Playwright</text>
        </g>

        <!-- Right Map & Telemetry Mockup -->
        <g transform="translate(596, 202)">
          <rect width="540" height="404" rx="12" fill="#09110d" stroke="#1e3328" />
          <text x="24" y="34" fill="#f8fafc" font-family="sans-serif" font-size="15" font-weight="700">Regional Storage Utilization &amp; Leaflet Telemetry</text>
          <rect x="24" y="56" width="492" height="220" rx="10" fill="#0e1a14" stroke="#1f3a2c" />
          <circle cx="140" cy="145" r="24" fill="#22c55e" fill-opacity="0.25" stroke="#22c55e" stroke-width="2" />
          <circle cx="140" cy="145" r="6" fill="#4ade80" />
          <circle cx="290" cy="195" r="30" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2" />
          <circle cx="290" cy="195" r="6" fill="#7dd3fc" />
          <circle cx="405" cy="120" r="20" fill="#fbbf24" fill-opacity="0.25" stroke="#fbbf24" stroke-width="2" />
          <circle cx="405" cy="120" r="6" fill="#fde047" />
          <line x1="140" y1="145" x2="290" y2="195" stroke="#4ade80" stroke-width="2" stroke-dasharray="6 4" />
          <line x1="290" y1="195" x2="405" y2="120" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4" />
          <text x="44" y="255" fill="#94a3b8" font-family="monospace" font-size="11">Coimbatore Cold Hub (78% Utilized) → Regional Distribution</text>

          <rect x="24" y="294" width="236" height="90" rx="10" fill="#111d17" stroke="#213a2d" />
          <text x="40" y="324" fill="#94a3b8" font-family="monospace" font-size="11">ML PRICE ANALYTICS</text>
          <text x="40" y="356" fill="#4ade80" font-family="sans-serif" font-size="20" font-weight="700">scikit-learn</text>

          <rect x="280" y="294" width="236" height="90" rx="10" fill="#111d17" stroke="#213a2d" />
          <text x="296" y="324" fill="#94a3b8" font-family="monospace" font-size="11">E2E VERIFICATION</text>
          <text x="296" y="356" fill="#38bdf8" font-family="sans-serif" font-size="20" font-weight="700">Playwright + Pytest</text>
        </g>
      </g>
    </svg>
  `, "harvestai.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
