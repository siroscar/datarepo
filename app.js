/* ============================================================
   app.js — rendering + WMS/WFS preview logic.
   You should NOT need to edit this file; all data lives in
   resources.js. (If you want to change map behavior, edit below.)
   ============================================================ */

// ---------- State ----------
let activeCatId   = CATEGORIES[0].id;
let activeSubcat  = "All";
let activeOverlay = null;   // current WMS tile layer on the map

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderTabs();
  renderChips();
  renderCards();
  initMap();
  wireToolbar();
});

// ---------- Tabs ----------
function renderTabs() {
  const bar = document.getElementById("tabBar");
  bar.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const el = document.createElement("div");
    el.className = "tab" + (cat.id === activeCatId ? " active" : "");
    el.textContent = `${cat.icon} ${cat.label}`;
    el.onclick = () => {
      activeCatId = cat.id;
      activeSubcat = "All";
      renderTabs(); renderChips(); renderCards();
    };
    bar.appendChild(el);
  });
}

// ---------- Subcategory chips ----------
function renderChips() {
  const cat = getActiveCat();
  const bar = document.getElementById("chipBar");
  bar.innerHTML = "";
  ["All", ...cat.subcats].forEach(sub => {
    const chip = document.createElement("button");
    chip.className = "chip" + (sub === activeSubcat ? " active" : "");
    chip.textContent = sub;
    chip.onclick = () => { activeSubcat = sub; renderChips(); renderCards(); };
    bar.appendChild(chip);
  });
}

// ---------- Resource cards ----------
function renderCards() {
  const cat  = getActiveCat();
  const q    = document.getElementById("searchBox").value.trim().toLowerCase();
  const grid = document.getElementById("cardGrid");
  grid.innerHTML = "";

  const items = cat.resources.filter(r =>
    (activeSubcat === "All" || r.subcat === activeSubcat) &&
    (!q || r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q))
  );

  document.getElementById("resultCount").textContent =
    `${items.length} item${items.length === 1 ? "" : "s"}`;

  if (!items.length) {
    grid.innerHTML = `<p style="color:var(--muted)">Nothing here yet — add entries in <code>js/resources.js</code>.</p>`;
    return;
  }

  items.forEach(r => grid.appendChild(buildCard(r)));
}

function buildCard(r) {
  const card = document.createElement("div");
  card.className = "card";

  const typeBadge = r.type === "wms" ? `<span class="badge">WMS</span>`
                  : r.type === "wfs" ? `<span class="badge">WFS</span>`
                  : `<span class="badge link-badge">Link</span>`;

  card.innerHTML = `
    <div class="card-title">${r.name} ${typeBadge}</div>
    <div class="card-desc">${r.desc}</div>
    <div class="card-actions">
      <button class="btn small act-open">Open ↗</button>
      ${(r.type === "wms" || r.type === "wfs") ? `<button class="btn small ghost act-preview">Preview on map</button>` : ""}
      <button class="btn small ghost act-copy" title="Copy URL">Copy URL</button>
    </div>`;

  card.querySelector(".act-open").onclick  = () => window.open(r.url, "_blank");
  card.querySelector(".act-copy").onclick  = () => copyText(r.url, card.querySelector(".act-copy"));
  const pv = card.querySelector(".act-preview");
  if (pv) pv.onclick = () => previewOnMap(r);
  return card;
}

// ---------- Map ----------
let map;
function initMap() {
  map = L.map("map").setView([20, 0], 2);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);

  document.getElementById("clearLayerBtn").onclick = clearOverlay;
  document.getElementById("opacitySlider").oninput = e => {
    if (activeOverlay && activeOverlay.setOpacity) activeOverlay.setOpacity(+e.target.value);
  };
}

function setStatus(msg, isError = false) {
  const el = document.getElementById("mapStatus");
  el.textContent = msg;
  el.style.color = isError ? "#f87171" : "var(--muted)";
}

function clearOverlay() {
  if (activeOverlay) { map.removeLayer(activeOverlay); activeOverlay = null; }
  setStatus("Overlay cleared. Pick another resource to preview.");
}

// WMS preview: Leaflet's built-in WMS tile layer
function previewWMS(r) {
  clearOverlay();
  activeOverlay = L.tileLayer.wms(r.endpoint, {
    layers: r.layers,
    format: "image/png",
    transparent: true,
    version: "1.3.0",
    opacity: +document.getElementById("opacitySlider").value,
    attribution: r.name,
  }).addTo(map);
  setStatus(`WMS layer “${r.layers}” loaded from ${r.endpoint}`);
}

// WFS preview: request GeoJSON via GetFeature and draw it
async function previewWFS(r) {
  clearOverlay();
  setStatus(`Fetching WFS features from ${r.endpoint} …`);
  const params = new URLSearchParams({
    service: "WFS", request: "GetFeature",
    typename: r.layers, outputFormat: "application/json", count: "500",
  });
  try {
    const res = await fetch(`${r.endpoint}?${params}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const geojson = await res.json();
    if (!geojson.features || !geojson.features.length) throw new Error("0 features returned");
    activeOverlay = L.geoJSON(geojson, {
      style: { color: "#38bdf8", weight: 1.5, fillOpacity: 0.25 },
      pointToLayer: (f, latlng) => L.circleMarker(latlng, { radius: 4, color: "#38bdf8" }),
      onEachFeature: (f, layer) => {
        if (f.properties) {
          layer.bindPopup(
            Object.entries(f.properties).slice(0, 8)
              .map(([k, v]) => `<b>${k}</b>: ${v}`).join("<br>")
          );
        }
      },
    }).addTo(map);
    map.fitBounds(activeOverlay.getBounds());
    setStatus(`WFS “${r.layers}”: ${geojson.features.length} features drawn (click features for attributes).`);
  } catch (err) {
    setStatus(`WFS failed — likely CORS or wrong layer name. (${err.message}) Try the service in QGIS instead.`, true);
  }
}

function previewOnMap(r) {
  if (r.type === "wms") previewWMS(r);
  else if (r.type === "wfs") previewWFS(r);
}

// ---------- Toolbar extras ----------
function wireToolbar() {
  document.getElementById("searchBox").addEventListener("input", renderCards);

  // "/" focuses search
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
      e.preventDefault();
      document.getElementById("searchBox").focus();
    }
  });

  // Random resource ("Surprise me")
  document.getElementById("randomBtn").onclick = () => {
    const cat = getActiveCat();
    if (!cat.resources.length) return;
    const r = cat.resources[Math.floor(Math.random() * cat.resources.length)];
    window.open(r.url, "_blank");
  };
}

// ---------- Helpers ----------
function getActiveCat() { return CATEGORIES.find(c => c.id === activeCatId); }

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    const old = btn.textContent;
    btn.textContent = "Copied ✓";
    setTimeout(() => (btn.textContent = old), 1200);
  } catch { setStatus("Clipboard blocked by browser.", true); }
}

// ---------- Theme (persisted in localStorage) ----------
function initTheme() {
  const saved = localStorage.getItem("geolinks-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  const btn = document.getElementById("themeBtn");
  btn.textContent = saved === "dark" ? "🌙" : "☀️";
  btn.onclick = () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("geolinks-theme", next);
    btn.textContent = next === "dark" ? "🌙" : "☀️";
  };
}
