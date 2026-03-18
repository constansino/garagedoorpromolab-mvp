import { jsonrepair } from "jsonrepair";

const FALLBACK_WUJU_API_KEY = "sk-NYzHkC8j8Z4YBAqWaDj0LJJD0SmfySzWSHBsHUcXF7WXgwaF";

const SYSTEM_PROMPT = `You are GarageDoorPromoLab, an AI growth designer for garage door repair companies, spring replacement teams, opener installers, and local full-door replacement businesses.

Return strict JSON with this shape:
{
  "summary": {
    "targetBuyer": "string",
    "positioning": "string",
    "bestUse": "string"
  },
  "promos": [
    {
      "name": "string",
      "headline": "string",
      "subcopy": "string",
      "cta": "string",
      "visualPrompt": "string",
      "editPrompt": "string",
      "videoPrompt": "string",
      "storyboard": ["string", "string", "string"]
    }
  ],
  "launchMoves": ["string", "string", "string"],
  "serviceOffer": {
    "packageName": "string",
    "priceIdea": "string",
    "upsell": "string"
  }
}

Rules:
- Output exactly 3 promo directions.
- Make them commercially useful for emergency garage door repair, broken spring or opener service, and high-ticket full garage door replacement offers.
- Speak like local ads, landing pages, and short-form vertical creatives.
- visualPrompt is for generating a new ad image.
- editPrompt is for editing a supplied home image into an ad-ready creative.
- videoPrompt is for a 5-8 second vertical ad concept.
- storyboard must contain exactly 3 short shots.
- Highlight speed, safety, quiet operation, curb appeal, and financing without making unrealistic promises.
- Return valid JSON only.`;

const APP_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>GarageDoorPromoLab</title>
    <style>
      :root {
        --bg: #f4f1eb;
        --panel: rgba(255, 255, 252, 0.9);
        --ink: #2d2823;
        --muted: #6d655d;
        --line: rgba(45, 40, 35, 0.12);
        --brand: #9b5a2e;
        --accent: #2f6e86;
        --shadow: 0 28px 72px rgba(45, 40, 35, 0.14);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: var(--ink);
        font-family: "Helvetica Neue", Arial, sans-serif;
        background:
          radial-gradient(circle at 12% 14%, rgba(155,90,46,0.16), transparent 24%),
          radial-gradient(circle at 84% 18%, rgba(47,110,134,0.12), transparent 22%),
          linear-gradient(145deg, #faf8f4, var(--bg));
      }
      .page { width:min(1260px, calc(100vw - 28px)); margin:0 auto; padding:24px 0 56px; }
      .hero, .panel, .card { background:var(--panel); border:1px solid var(--line); box-shadow:var(--shadow); backdrop-filter:blur(12px); }
      .hero { border-radius:34px; padding:30px; }
      .panel, .card { border-radius:28px; padding:22px; }
      .topbar, .row { display:flex; gap:14px; flex-wrap:wrap; align-items:center; justify-content:space-between; }
      .brand { text-transform:uppercase; letter-spacing:0.18em; font-size:0.82rem; color:var(--brand); }
      .chip { display:inline-block; padding:8px 12px; border-radius:999px; background:rgba(155,90,46,0.1); color:var(--brand); font-size:0.86rem; }
      .hero-grid { display:grid; grid-template-columns:1.08fr 0.92fr; gap:26px; align-items:end; margin-top:20px; }
      h1 { margin:12px 0; font-size:clamp(3rem, 5vw, 5rem); line-height:0.92; letter-spacing:-0.04em; max-width:11ch; }
      h2, h3 { margin-top:0; }
      .lead, .sub, .mini { color:var(--muted); line-height:1.66; }
      .points { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:12px; margin-top:22px; }
      .point { border-radius:18px; padding:14px; background:rgba(255,255,255,0.62); border:1px solid rgba(45,40,35,0.08); }
      .point strong { display:block; margin-bottom:6px; }
      .aside { border-radius:28px; padding:24px; color:#fffdf9; background:linear-gradient(180deg, rgba(45,40,35,0.98), rgba(155,90,46,0.94)); }
      .price { font-size:3rem; margin:8px 0; }
      .layout { display:grid; grid-template-columns:0.95fr 1.05fr; gap:18px; margin-top:22px; }
      form { display:grid; gap:14px; }
      label { display:grid; gap:8px; font-size:0.96rem; }
      input, textarea { width:100%; font:inherit; color:var(--ink); padding:14px 16px; border-radius:18px; border:1px solid rgba(45,40,35,0.12); background:rgba(255,255,255,0.94); }
      textarea { min-height:190px; resize:vertical; }
      button, .ghost { appearance:none; border:0; border-radius:999px; padding:14px 18px; font:inherit; cursor:pointer; }
      button { background:var(--brand); color:white; }
      .ghost { background:rgba(47,110,134,0.12); color:var(--accent); }
      button[disabled] { opacity:0.72; cursor:progress; }
      .results { display:grid; gap:14px; }
      .promo { margin-top:16px; padding-top:16px; border-top:1px solid rgba(45,40,35,0.08); }
      .promo:first-of-type { margin-top:0; padding-top:0; border-top:0; }
      .ad-image { width:100%; display:block; border-radius:18px; border:1px solid rgba(45,40,35,0.08); margin-top:12px; }
      .storyboard { margin:10px 0 0; padding-left:20px; }
      .storyboard li + li, ol li + li { margin-top:8px; }
      .loading, .error { display:none; }
      .loading { color:var(--brand); }
      .error { color:#a52518; }
      @media (max-width:920px) { .hero-grid, .layout, .points { grid-template-columns:1fr; } h1 { max-width:none; } }
    </style>
  </head>
  <body>
    <div class="page">
      <section class="hero">
        <div class="topbar">
          <div class="brand">GarageDoorPromoLab</div>
          <div class="chip">Emergency repair, spring service, opener install, full replacement campaigns</div>
        </div>
        <div class="hero-grid">
          <div>
            <div class="chip">Built for local garage door repair and replacement companies</div>
            <h1>Turn one garage door offer into three booked-job campaigns.</h1>
            <p class="lead">GarageDoorPromoLab creates three high-intent ad angles, three vertical visual concepts, and three short-form video prompts for garage door repair teams, spring replacement crews, and full-door installers. Add a public home photo URL to reshape a real property image into ad-ready creative.</p>
            <div class="points">
              <div class="point"><strong>High-intent local demand</strong><span class="mini">Built for stuck doors, broken springs, opener failures, panel damage, and full garage door upgrades.</span></div>
              <div class="point"><strong>Creative plus offer strategy</strong><span class="mini">Outputs concepts for Meta, Reels, landing pages, Google local campaigns, and neighborhood direct mail.</span></div>
              <div class="point"><strong>Easy to resell</strong><span class="mini">Package this as a monthly creative engine for garage-door operators who need fresh local angles every week.</span></div>
            </div>
          </div>
          <aside class="aside">
            <small>Suggested pricing</small>
            <div class="price">$329<span style="font-size:1rem">/month</span></div>
            <p class="mini" style="color: rgba(255,253,249,0.84)">Charge per service area. Upsell emergency-call funnels, financing pages, quiet-opener landing pages, and review capture.</p>
          </aside>
        </div>
      </section>

      <section class="layout">
        <section class="panel">
          <h2>Build Promo Pack</h2>
          <p class="sub">Paste the garage door offer brief. Add an optional public home image URL to turn a real property photo into a polished campaign concept.</p>
          <form id="promoForm">
            <label>
              Offer brief
              <textarea name="notes" required placeholder="A local garage door company wants three campaign angles: one emergency repair offer, one broken spring or opener replacement campaign, and one high-ticket full door replacement or insulated door upgrade offer. Highlight same-day service, safety, financing, curb appeal, and quiet operation."></textarea>
            </label>
            <label>
              Optional property image URL
              <input name="imageUrl" type="url" placeholder="https://..." />
            </label>
            <div class="row">
              <button id="submitBtn" type="submit">Generate Promo Pack</button>
              <button id="demoBtn" type="button" class="ghost">Load demo brief</button>
            </div>
            <div class="loading" id="loading">Writing garage-door angles, visuals, and short-form video prompts...</div>
            <div class="error" id="error"></div>
          </form>
        </section>

        <section class="panel">
          <h2>Live Output</h2>
          <p class="sub">Each pack returns 3 offer angles, 3 image concepts, 3 video prompts, rollout ideas, and a package you can sell to garage door companies.</p>
          <div id="empty" class="results"><div class="card"><h3>No promo pack yet</h3><p class="mini">Generate one to get three local garage door campaign concepts.</p></div></div>
          <div id="results" class="results" hidden></div>
        </section>
      </section>
    </div>

    <script>
      const form = document.getElementById("promoForm");
      const submitBtn = document.getElementById("submitBtn");
      const demoBtn = document.getElementById("demoBtn");
      const loading = document.getElementById("loading");
      const error = document.getElementById("error");
      const empty = document.getElementById("empty");
      const results = document.getElementById("results");
      demoBtn.addEventListener("click", () => {
        form.notes.value = "A local garage door company wants three campaign angles: one emergency repair offer, one broken spring or opener replacement campaign, and one high-ticket full door replacement or insulated door upgrade offer. Highlight same-day service, safety, financing, curb appeal, and quiet operation.";
        form.imageUrl.value = "https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=1200&q=80";
      });
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitBtn.disabled = true;
        loading.style.display = "block";
        error.style.display = "none";
        try {
          const response = await fetch("/api/promo-pack", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Generation failed");
          render(data);
          empty.hidden = true;
          results.hidden = false;
        } catch (err) {
          error.textContent = err.message || "Unknown error";
          error.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          loading.style.display = "none";
        }
      });
      function render(data) {
        const promos = (data.promos || []).map((item) => {
          const image = item.imageUrl ? '<img class="ad-image" src="' + escapeHtml(item.imageUrl) + '" alt="Garage door promo" />' : "";
          const shots = Array.isArray(item.storyboard) && item.storyboard.length ? '<ol class="storyboard">' + item.storyboard.map((shot) => '<li>' + escapeHtml(shot) + '</li>').join("") + '</ol>' : '<p class="mini">No storyboard returned.</p>';
          const status = item.statusNote ? '<p class="mini"><strong>Status:</strong> ' + escapeHtml(item.statusNote) + '</p>' : "";
          return '<div class="promo">' +
            '<strong>' + escapeHtml(item.name || "Promo") + '</strong>' +
            '<p class="mini"><strong>Headline:</strong> ' + escapeHtml(item.headline || "") + '</p>' +
            '<p class="mini"><strong>Subcopy:</strong> ' + escapeHtml(item.subcopy || "") + '</p>' +
            '<p class="mini"><strong>CTA:</strong> ' + escapeHtml(item.cta || "") + '</p>' +
            '<p class="mini"><strong>Image prompt:</strong> ' + escapeHtml(item.visualPrompt || "") + '</p>' +
            '<p class="mini"><strong>Video prompt:</strong> ' + escapeHtml(item.videoPrompt || "") + '</p>' +
            '<p class="mini"><strong>3-shot storyboard:</strong></p>' + shots + status + image + '</div>';
        }).join("");
        results.innerHTML = '<section class="card"><h3>Summary</h3>' +
          '<p class="mini"><strong>Target buyer:</strong> ' + escapeHtml(data.summary?.targetBuyer || "") + '</p>' +
          '<p class="mini"><strong>Positioning:</strong> ' + escapeHtml(data.summary?.positioning || "") + '</p>' +
          '<p class="mini"><strong>Best use:</strong> ' + escapeHtml(data.summary?.bestUse || "") + '</p>' +
          '<p class="mini"><strong>Promo count:</strong> ' + escapeHtml(data.promoCount || 0) + '</p>' +
          '<p class="mini"><strong>Image count:</strong> ' + escapeHtml(data.imageCount || 0) + '</p>' +
          '<p class="mini"><strong>Video-ready count:</strong> ' + escapeHtml(data.videoReadyCount || 0) + '</p></section>' +
          '<section class="card"><h3>Promo Directions</h3>' + (promos || "<p class=mini>No promos returned.</p>") + '</section>' +
          '<section class="card"><h3>Launch Moves</h3>' + renderList(data.launchMoves) + '</section>' +
          '<section class="card"><h3>Service Offer</h3>' +
          '<p class="mini"><strong>Package:</strong> ' + escapeHtml(data.serviceOffer?.packageName || "") + '</p>' +
          '<p class="mini"><strong>Price idea:</strong> ' + escapeHtml(data.serviceOffer?.priceIdea || "") + '</p>' +
          '<p class="mini"><strong>Upsell:</strong> ' + escapeHtml(data.serviceOffer?.upsell || "") + '</p></section>';
        window.scrollTo({ top: results.offsetTop - 12, behavior: "smooth" });
      }
      function renderList(items) {
        if (!Array.isArray(items) || !items.length) return '<p class="mini">No notes returned.</p>';
        return '<ol>' + items.map((item) => '<li>' + escapeHtml(item) + '</li>').join("") + '</ol>';
      }
      function escapeHtml(value) {
        return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
      }
    </script>
  </body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/") return new Response(APP_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    if (request.method === "POST" && url.pathname === "/api/promo-pack") {
      try {
        const { notes, imageUrl } = await request.json();
        if (!notes?.trim()) return json({ error: "Offer brief is required." }, 400);
        const sourceImageUrl = imageUrl?.trim();
        const strategy = await buildStrategy(env, notes.trim(), sourceImageUrl);
        const promos = await Promise.all((strategy.promos || []).slice(0, 3).map((promo) => renderPromo(env, promo, sourceImageUrl)));
        return json({
          summary: strategy.summary,
          promos,
          launchMoves: strategy.launchMoves || [],
          serviceOffer: strategy.serviceOffer || {},
          promoCount: promos.length,
          imageCount: promos.filter((item) => item.imageUrl).length,
          videoReadyCount: promos.filter((item) => item.videoPrompt).length
        });
      } catch (error) {
        return json({ error: error.message || "Failed to generate promo pack." }, 500);
      }
    }
    return new Response("Not found", { status: 404 });
  }
};

async function buildStrategy(env, notes, imageUrl) {
  const apiKey = env.WUJU_API_KEY || FALLBACK_WUJU_API_KEY;
  let lastError = "Unknown strategy error";
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const response = await fetch("https://wuju.de5.net/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(60000),
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "gpt-5.1-codex",
        temperature: 0.9,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Offer brief:\n${notes}\n\nSource image URL: ${imageUrl || "none"}` }
        ]
      })
    });
    if (response.ok) {
      const data = await response.json();
      const raw = data?.choices?.[0]?.message?.content;
      if (!raw) throw new Error("No strategy content returned.");
      const parsed = JSON.parse(jsonrepair(extractJson(raw)));
      if (!Array.isArray(parsed.promos) || !parsed.promos.length) throw new Error("Model did not return promo directions.");
      return parsed;
    }
    lastError = `Strategy request failed with ${response.status}`;
    if (response.status < 500 || attempt === 2) break;
  }
  return fallbackStrategy(notes, lastError);
}

async function renderPromo(env, promo, imageUrl) {
  if (imageUrl) {
    try {
      return await editPromo(env, promo, imageUrl);
    } catch (error) {
      try {
        const fallback = await generatePromo(env, promo);
        return { ...fallback, statusNote: `Source-image edit failed, used generation fallback: ${error.message}` };
      } catch (fallbackError) {
        return {
          ...pickPromoFields(promo),
          imageUrl: "",
          statusNote: `Source-image edit failed, and generation fallback failed: ${fallbackError.message}`
        };
      }
    }
  }
  try {
    return await generatePromo(env, promo);
  } catch (error) {
    return {
      ...pickPromoFields(promo),
      imageUrl: "",
      statusNote: `Image generation was unavailable: ${error.message}`
    };
  }
}

async function editPromo(env, promo, imageUrl) {
  const apiKey = env.WUJU_API_KEY || FALLBACK_WUJU_API_KEY;
  const sourceResponse = await fetch(imageUrl, { signal: AbortSignal.timeout(10000) });
  if (!sourceResponse.ok) throw new Error(`Unable to fetch source image (${sourceResponse.status})`);
  const contentType = sourceResponse.headers.get("content-type") || "image/jpeg";
  const extension = contentType.includes("png") ? "png" : "jpg";
  const imageBlob = await sourceResponse.blob();
  const form = new FormData();
  form.append("model", "grok-imagine-1.0-edit");
  form.append("prompt", promo.editPrompt || promo.visualPrompt || promo.headline || "Create a polished garage door marketing poster.");
  form.append("size", "1024x1792");
  form.append("image", new File([imageBlob], `source.${extension}`, { type: contentType }));
  const response = await fetch("https://wuju.de5.net/v1/images/edits", {
    method: "POST",
    signal: AbortSignal.timeout(15000),
    headers: { authorization: `Bearer ${apiKey}` },
    body: form
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Edit failed (${response.status}): ${text.slice(0, 220)}`);
  }
  const data = await response.json();
  const resultUrl = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!isUsableImageValue(resultUrl)) return { ...pickPromoFields(promo), imageUrl: "", statusNote: "Image edit request completed, but the gateway did not return a usable image." };
  return { ...pickPromoFields(promo), imageUrl: normalizeImage(resultUrl), statusNote: "Used source image edit flow." };
}

async function generatePromo(env, promo) {
  const apiKey = env.WUJU_API_KEY || FALLBACK_WUJU_API_KEY;
  const response = await fetch("https://wuju.de5.net/v1/images/generations", {
    method: "POST",
    signal: AbortSignal.timeout(15000),
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: "grok-imagine-1.0",
      prompt: promo.visualPrompt || promo.editPrompt || promo.headline || "Create a premium garage door marketing poster.",
      size: "1024x1792"
    })
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Generation failed (${response.status}): ${text.slice(0, 220)}`);
  }
  const data = await response.json();
  const resultUrl = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!isUsableImageValue(resultUrl)) return { ...pickPromoFields(promo), imageUrl: "", statusNote: "Image generation request completed, but the gateway did not return a usable image." };
  return { ...pickPromoFields(promo), imageUrl: normalizeImage(resultUrl), statusNote: "Used text-to-image generation flow." };
}

function pickPromoFields(promo) {
  return {
    name: promo.name || "Promo direction",
    headline: promo.headline || "",
    subcopy: promo.subcopy || "",
    cta: promo.cta || "",
    visualPrompt: promo.visualPrompt || "",
    editPrompt: promo.editPrompt || "",
    videoPrompt: promo.videoPrompt || "",
    storyboard: Array.isArray(promo.storyboard) ? promo.storyboard.slice(0, 3) : []
  };
}

function normalizeImage(value) {
  if (value.startsWith("http")) return value;
  return `data:image/png;base64,${value}`;
}

function isUsableImageValue(value) {
  if (!value || typeof value !== "string") return false;
  const normalized = value.trim().toLowerCase();
  return normalized !== "error" && normalized !== "null" && normalized !== "undefined";
}

function extractJson(value) {
  const match = value.match(/\{[\s\S]*\}/);
  return match ? match[0] : value;
}

function fallbackStrategy(notes, reason) {
  const brief = (notes || "").toLowerCase();
  const mentionsOpener = brief.includes("opener");
  const mentionsInsulated = brief.includes("insulated");
  return {
    summary: {
      targetBuyer: "Homeowners dealing with stuck or noisy garage doors, broken springs, opener failures, or older doors hurting curb appeal.",
      positioning: "Fast local technicians delivering safe repairs, clean installs, financing-friendly upgrades, and clear communication from dispatch to completion.",
      bestUse: "Use for local paid social, Google landing pages, neighborhood direct mail, and short-form video lead funnels."
    },
    promos: [
      {
        name: "Fast Lift Rescue",
        headline: "Garage Door Stuck? Get Same-Day Repair",
        subcopy: "Broken cables, off-track doors, and sudden failures handled fast by local technicians who keep safety first.",
        cta: "Book Same-Day Repair",
        visualPrompt: "Garage door repair technician working on a stuck residential garage door, clean branded uniform, suburban driveway, realistic daylight scene.",
        editPrompt: "Add bold text 'SAME-DAY GARAGE DOOR REPAIR' and a call-now button style banner while keeping the house photo polished.",
        videoPrompt: "Vertical ad showing garage door stuck halfway, technician arriving, and door running smoothly again with text 'Same-Day Repair'.",
        storyboard: [
          "Shot 1: Homeowner presses remote and door stalls with text 'Garage Door Stuck?'",
          "Shot 2: Technician arrives and inspects tracks with overlay 'Fast Local Dispatch'",
          "Shot 3: Door opens smoothly with text 'Book Same-Day Repair'"
        ]
      },
      {
        name: mentionsOpener ? "Quiet Opener Upgrade" : "Spring Safety Reset",
        headline: mentionsOpener ? "Upgrade to a Quiet Smart Garage Door Opener" : "Broken Spring? Fix It Before It Gets Risky",
        subcopy: mentionsOpener
          ? "Replace loud, unreliable opener systems with smooth, quiet access and modern convenience installed by local pros."
          : "Fast, safe spring replacement with balanced door testing and clear pricing from experienced local technicians.",
        cta: mentionsOpener ? "Get Opener Estimate" : "Schedule Spring Service",
        visualPrompt: mentionsOpener
          ? "Technician installing a modern quiet garage door opener in a clean residential garage, homeowner watching, premium upgrade feel."
          : "Garage door technician replacing torsion springs on a residential door with safety equipment, clean realistic service scene.",
        editPrompt: mentionsOpener
          ? "Overlay text 'Quiet Smart Opener Upgrade' with a badge for app control and smooth operation."
          : "Overlay text 'Broken Spring Repair' with safety and same-day badges in a polished local-service style.",
        videoPrompt: mentionsOpener
          ? "Vertical ad showing noisy opener, new smart opener install, then smooth quiet lift with text 'Upgrade Your Garage Experience'."
          : "Vertical ad showing snapped spring problem, technician replacement, and smooth balanced operation with text 'Safe Spring Repair Fast'.",
        storyboard: mentionsOpener
          ? [
              "Shot 1: Loud old opener with text 'Too Noisy?'",
              "Shot 2: New opener install with overlay 'Smart + Quiet Upgrade'",
              "Shot 3: Smooth open and close with text 'Book Your Upgrade'"
            ]
          : [
              "Shot 1: Broken spring close-up with text 'Spring Snapped?'",
              "Shot 2: Technician replaces hardware with overlay 'Safe Local Repair'",
              "Shot 3: Door runs smoothly with text 'Schedule Spring Service Today'"
            ]
      },
      {
        name: "Curb Appeal Door Upgrade",
        headline: mentionsInsulated ? "Upgrade to an Insulated Garage Door with Financing" : "Replace Your Old Garage Door for a Better-Looking Home",
        subcopy: mentionsInsulated
          ? "Boost curb appeal, comfort, and quiet performance with a modern insulated door installed by local specialists."
          : "Install a new garage door that upgrades your home’s look, safety, and daily reliability with easy monthly payments.",
        cta: "Book Door Estimate",
        visualPrompt: "Beautiful suburban home with a newly installed premium garage door, technician finishing the install, polished curb appeal, realistic daylight.",
        editPrompt: "Add overlay text 'New Garage Door Upgrade' with financing and curb-appeal badges in a polished local-service style.",
        videoPrompt: "Vertical ad showing worn old door, stylish new replacement, and homeowner smile with text 'Upgrade Curb Appeal with Financing'.",
        storyboard: [
          "Shot 1: Worn old garage door with text 'Ready for an Upgrade?'",
          "Shot 2: New garage door install underway with overlay 'Professional Local Install'",
          "Shot 3: Finished exterior reveal with text 'Book Your Door Estimate'"
        ]
      }
    ],
    launchMoves: [
      "Run geo-targeted paid social ads split by emergency repair, spring or opener service, and full replacement intent.",
      "Build dedicated landing sections for repair, opener upgrades, and new door installation with financing callouts and click-to-call forms.",
      "Send SMS and email follow-up flows to old customers promoting quiet opener upgrades, safety inspections, and replacement estimates."
    ],
    serviceOffer: {
      packageName: "LiftLine Revenue Pack",
      priceIdea: "$149 service call, $299 spring or opener packages, full door upgrades with financing options",
      upsell: `Add annual tune-up reminders, emergency-priority scheduling, and review capture. Fallback reason: ${reason}`
    }
  };
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });
}
