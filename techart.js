/* World Tech Atlas: drawings for entries with no free photo, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    code: h => `<rect x="44" y="28" width="132" height="96" rx="10" fill="#151a24" stroke="hsl(${h} 60% 55%)" stroke-width="3"/><circle cx="58" cy="40" r="3" fill="#ff5f57"/><circle cx="68" cy="40" r="3" fill="#febc2e"/><circle cx="78" cy="40" r="3" fill="#28c840"/><text x="110" y="92" text-anchor="middle" font-size="40" font-weight="800" fill="hsl(${h} 70% 65%)" font-family="Consolas, monospace">&lt;/&gt;</text>`,
    window: h => `<rect x="40" y="30" width="140" height="94" rx="8" fill="#eef2f7" stroke="#7d8a99" stroke-width="3"/><rect x="40" y="30" width="140" height="16" rx="8" fill="hsl(${h} 60% 50%)"/>${[[54, 58], [92, 58], [130, 58], [54, 90], [92, 90]].map(([x, y]) => `<rect x="${x}" y="${y}" width="30" height="22" rx="4" fill="hsl(${(h + x) % 360} 55% 60%)"/>`).join("")}`,
    apps: h => [0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${62 + c * 34}" y="${26 + r * 34}" width="28" height="28" rx="8" fill="hsl(${(h + (r * 3 + c) * 40) % 360} 65% 55%)"/>`).join("")).join(""),
    globe: h => `<circle cx="110" cy="74" r="46" fill="#1d3a5f" stroke="hsl(${h} 70% 60%)" stroke-width="3"/><ellipse cx="110" cy="74" rx="20" ry="46" fill="none" stroke="hsl(${h} 70% 60%)" stroke-width="2"/><path d="M64 74h92M70 52h80M70 96h80" stroke="hsl(${h} 70% 60%)" stroke-width="2"/>${[[80, 48], [140, 60], [98, 102], [130, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffd166"/>`).join("")}<path d="M80 48L140 60L130 96L98 102z" fill="none" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="3 3"/>`,
    phone: h => `<rect x="84" y="20" width="52" height="108" rx="10" fill="#1d2027" stroke="#5b6370" stroke-width="3"/><rect x="89" y="30" width="42" height="84" rx="4" fill="hsl(${h} 60% 55%)"/><circle cx="110" cy="121" r="3" fill="#5b6370"/><rect x="102" y="24" width="16" height="3" rx="1.5" fill="#5b6370"/>`,
    laptop: h => `<rect x="58" y="34" width="104" height="66" rx="5" fill="#1d2027" stroke="#5b6370" stroke-width="3"/><rect x="64" y="40" width="92" height="54" fill="hsl(${h} 55% 55%)"/><path d="M40 104h140l-10 12H50z" fill="#9aa4b2"/>`,
    console: h => `<path d="M60 70q0-20 20-20h60q20 0 20 20l8 30q4 18-12 18q-8 0-16-12H88q-8 12-16 12q-16 0-12-18z" fill="#2c313c" stroke="#5b6370" stroke-width="3"/><path d="M82 72v14M75 79h14" stroke="#e8edf3" stroke-width="4" stroke-linecap="round"/>${[[136, 72, "#ff5f57"], [146, 80, "#28c840"], [126, 80, "#5ab4ff"], [136, 88, "#febc2e"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join("")}`,
    chip: h => `<rect x="70" y="36" width="80" height="80" rx="6" fill="#1d2027" stroke="#3a3f4a" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${76 + i * 15}" y="26" width="5" height="10" fill="#c9a24a"/><rect x="${76 + i * 15}" y="116" width="5" height="10" fill="#c9a24a"/><rect x="60" y="${42 + i * 15}" width="10" height="5" fill="#c9a24a"/><rect x="150" y="${42 + i * 15}" width="10" height="5" fill="#c9a24a"/>`).join("")}<rect x="88" y="54" width="44" height="44" rx="3" fill="hsl(${h} 50% 40%)"/>`,
    bulb: h => `<path d="M110 28a32 32 0 0 1 18 58v12H92V86a32 32 0 0 1 18-58z" fill="#ffd166" stroke="#c89b1a" stroke-width="3"/><path d="M98 98h24v8H98zM100 108h20v6h-20z" fill="#9aa4b2"/><path d="M104 70l6 8 6-8" fill="none" stroke="#c89b1a" stroke-width="2.5"/>${[[66, 46], [154, 46], [60, 74], [160, 74]].map(([x, y]) => `<path d="M${x} ${y}l${x < 110 ? -10 : 10} ${y < 60 ? -6 : 0}" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>`).join("")}`,
    file: h => `<path d="M72 24h52l24 24v80H72z" fill="#eef2f7" stroke="#7d8a99" stroke-width="3"/><path d="M124 24v24h24" fill="#cfd8e3" stroke="#7d8a99" stroke-width="3"/><rect x="82" y="88" width="56" height="22" rx="4" fill="hsl(${h} 60% 50%)"/><path d="M84 60h40M84 70h50" stroke="#9aa4b2" stroke-width="3"/>`,
    net: h => `${[[60, 50], [60, 98], [110, 40], [110, 74], [110, 108], [160, 74]].map(([x, y], i, a) => (i < 2 ? [2, 3, 4].map(j => `<path d="M${x} ${y}L${a[j][0]} ${a[j][1]}" stroke="#7d8a99" stroke-width="1.5"/>`).join("") : i < 5 ? `<path d="M${x} ${y}L160 74" stroke="#7d8a99" stroke-width="1.5"/>` : "")).join("")}${[[60, 50], [60, 98], [110, 40], [110, 74], [110, 108], [160, 74]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="hsl(${(h + i * 30) % 360} 65% 55%)"/>`).join("")}`,
    robot: h => `<rect x="80" y="36" width="60" height="44" rx="10" fill="#c9d1db" stroke="#5b6370" stroke-width="3"/><circle cx="98" cy="58" r="7" fill="hsl(${h} 80% 55%)"/><circle cx="122" cy="58" r="7" fill="hsl(${h} 80% 55%)"/><path d="M110 36V24" stroke="#5b6370" stroke-width="3"/><circle cx="110" cy="22" r="4" fill="#ff5f57"/><rect x="88" y="84" width="44" height="38" rx="6" fill="#aab4c0" stroke="#5b6370" stroke-width="3"/><path d="M88 94H70M132 94h18" stroke="#5b6370" stroke-width="6" stroke-linecap="round"/>`,
    bug: h => `<ellipse cx="110" cy="80" rx="26" ry="34" fill="#c0392b" stroke="#6e1a12" stroke-width="3"/><path d="M110 46v68" stroke="#6e1a12" stroke-width="3"/><circle cx="110" cy="44" r="12" fill="#2c2c2c"/>${[-1, 1].map(s => [60, 80, 100].map(y => `<path d="M${110 + s * 24} ${y}l${s * 20} ${y < 80 ? -8 : y > 80 ? 8 : 0}" stroke="#2c2c2c" stroke-width="4" stroke-linecap="round"/>`).join("")).join("")}<path d="M102 34l-8-10M118 34l8-10" stroke="#2c2c2c" stroke-width="3"/>`,
    tower: h => `<rect x="80" y="24" width="60" height="104" fill="hsl(${h} 30% 35%)"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${86 + (i % 3) * 18}" y="${32 + Math.floor(i / 3) * 22}" width="12" height="14" fill="#bcd7ea" opacity=".85"/>`).join("")}<rect x="102" y="110" width="16" height="18" fill="#2c313c"/><rect x="60" y="64" width="20" height="64" fill="hsl(${h} 30% 28%)"/><rect x="140" y="80" width="22" height="48" fill="hsl(${h} 30% 28%)"/>`
  };
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "")).toLowerCase();
    if (k === "lang" || k === "coder") return "code";
    if (k === "os") return "window";
    if (k === "software") return /browser/.test(t) ? "globe" : "apps";
    if (k === "online") return "globe";
    if (k === "device") return /console|playstation|xbox|nintendo|game boy|switch|sega|atari/.test(t) ? "console" : /phone|iphone|galaxy|pixel|nokia|android/.test(t) ? "phone" : "laptop";
    if (k === "chip") return "chip";
    if (k === "invention" || k === "inventor") return "bulb";
    if (k === "standard") return "file";
    if (k === "algo") return /model|gpt|neural|learning|llm|ai\b/.test(t) ? "net" : "net";
    if (k === "robot") return "robot";
    if (k === "malware") return "bug";
    if (k === "company") return "tower";
    return "chip";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#e8f0ff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.TechArt = { draw, E };
})();
