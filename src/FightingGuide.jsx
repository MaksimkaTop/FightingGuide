import { useState, useEffect } from "react";
import COMBOS_DB from './combos/index.js';
import CHAR_DATA from './char_data';
import FIGHTERS_DB from './fighters_db.json'
import TEKKEN8_PORTRAITS from './tekken8_portaits.json'
import MK1_PORTRAITS from './mk1_portraits.json'
import SF6_PORTRAITS from './sf6_portraits.json'
import TEKKEN8_CHAR_DETAILS from './tekken_char_details.json'
import MK1_DRAGON from './de-dragon.webp'
import ICON_HEAT_ENGAGER from './heat-engager.avif'
import ICON_GAUGE_DIMINISHER from './gauge-diminisher.avif'
import ICON_HOMING_ATTACK from './homing-attack.avif'
import ICON_POWER_CRUSH from './power-crush.avif'
import ICON_TORNADO_MOVE from './tornado-move.avif'

const MOVE_ICONS = {
  "heat-engager": ICON_HEAT_ENGAGER,
  "gauge-diminisher": ICON_GAUGE_DIMINISHER,
  "homing-attack": ICON_HOMING_ATTACK,
  "power-crush": ICON_POWER_CRUSH,
  "tornado-move": ICON_TORNADO_MOVE,
};

// ─── PS SVG Icons ─────────────────────────────────────────────────────────────
function PSSquare({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#C084FC" strokeWidth="1.5" fill="#C084FC18" />
      <rect x="7" y="7" width="10" height="10" stroke="#C084FC" strokeWidth="1.8" fill="none" />
    </svg>
  );
}
function PSTriangle({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#34D399" strokeWidth="1.5" fill="#34D39918" />
      <polygon points="12,6 19,18 5,18" stroke="#34D399" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
    </svg>
  );
}
function PSCross({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#60A5FA" strokeWidth="1.5" fill="#60A5FA18" />
      <line x1="7.5" y1="7.5" x2="16.5" y2="16.5" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
      <line x1="16.5" y1="7.5" x2="7.5" y2="16.5" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function PSCircle({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#F87171" strokeWidth="1.5" fill="#F8717118" />
      <circle cx="12" cy="12" r="5" stroke="#F87171" strokeWidth="1.8" fill="none" />
    </svg>
  );
}
function PSBumper({ label, size = 22 }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 36 24" fill="none">
      <rect x="1" y="4" width="34" height="16" rx="5" stroke="#94A3B8" strokeWidth="1.5" fill="#94A3B818" />
      <text x="18" y="16" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Rajdhani',sans-serif" fontWeight="700">{label}</text>
    </svg>
  );
}
function XboxA({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#34D399" strokeWidth="1.5" fill="#34D39918" />
      <text x="12" y="17" textAnchor="middle" fill="#34D399" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">A</text>
    </svg>
  );
}
function XboxB({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#F87171" strokeWidth="1.5" fill="#F8717118" />
      <text x="12" y="17" textAnchor="middle" fill="#F87171" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">B</text>
    </svg>
  );
}
function XboxX({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#60A5FA" strokeWidth="1.5" fill="#60A5FA18" />
      <text x="12" y="17" textAnchor="middle" fill="#60A5FA" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">X</text>
    </svg>
  );
}
function XboxY({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#FBBF24" strokeWidth="1.5" fill="#FBBF2418" />
      <text x="12" y="17" textAnchor="middle" fill="#FBBF24" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">Y</text>
    </svg>
  );
}
function XboxBumper({ label, size = 22 }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 36 24" fill="none">
      <rect x="1" y="4" width="34" height="16" rx="5" stroke="#94A3B8" strokeWidth="1.5" fill="#94A3B818" />
      <text x="18" y="16" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Rajdhani',sans-serif" fontWeight="700">{label}</text>
    </svg>
  );
}
function DirArrow({ dir, size = 20 }) {
  const arrows = { "↑": "M12 17 L12 7 M7 12 L12 7 L17 12", "↓": "M12 7 L12 17 M7 12 L12 17 L17 12", "←": "M17 12 L7 12 M7 12 L12 7 M7 12 L12 17", "→": "M7 12 L17 12 M17 12 L12 7 M17 12 L12 17" };
  const diag = { "↗": "M8 16 L16 8 M10 8 L16 8 L16 14", "↘": "M8 8 L16 16 M10 16 L16 16 L16 10", "↙": "M16 8 L8 16 M8 10 L8 16 L14 16", "↖": "M16 16 L8 8 M8 14 L8 8 L14 8" };
  const d = arrows[dir] || diag[dir];
  if (!d) return <span style={{ fontSize: size * 0.65, color: "#aaa", lineHeight: 1 }}>{dir}</span>;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d={d} stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

// ─── Arcade Numpad Direction ─────────────────────────────────────────────────
// Numpad notation: 7↖ 8↑ 9↗ / 4← 5N 6→ / 1↙ 2↓ 3↘
const DIR_TO_NUM = { "↖": "7", "↑": "8", "↗": "9", "←": "4", "N": "5", "→": "6", "↙": "1", "↓": "2", "↘": "3" };
const NUM_COLORS = {
  "7": "#60A5FA", "8": "#60A5FA", "9": "#60A5FA",
  "4": "#60A5FA", "5": "#555", "6": "#60A5FA",
  "1": "#60A5FA", "2": "#60A5FA", "3": "#60A5FA"
};

function ArcadeDir({ dir, size = 24 }) {
  const num = DIR_TO_NUM[dir] || dir;
  const col = NUM_COLORS[num] || "#aaa";
  // Draw a mini numpad cell with the number and a tiny arrow
  const arrows = { "↑": "▲", "↓": "▼", "←": "◀", "→": "▶", "↗": "▲", "↘": "▼", "↙": "▼", "↖": "▲" };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="1" y="1" width="22" height="22" rx="5" fill={col + "18"} stroke={col} strokeWidth="1.5" />
      <text x="12" y="15" textAnchor="middle" fill={col} fontSize="13"
        fontFamily="'Share Tech Mono',monospace" fontWeight="700">{num}</text>
    </svg>
  );
}

const ARCADE_DOT_MAP = {
  // PS symbols
  "□": [1, 0, 0, 0],  // LP  (1)
  "△": [0, 1, 0, 0],  // RP  (2)
  "○": [0, 0, 1, 0],  // LK  (3)
  "✕": [0, 0, 0, 1],  // RK  (4)
  "L1": [1, 1, 0, 0],  // LP+RP (1+2)
  "L2": [0, 0, 1, 1],  // LK+RK (3+4)
  "R1": [0, 1, 1, 0],  // RP+LK (2+3)
  "R2": [1, 1, 1, 1],  // All   (1+2+3+4)
  // Tekken notation
  "LP": [1, 0, 0, 0],  // 1
  "RP": [0, 1, 0, 0],  // 2
  "LK": [0, 0, 1, 0],  // 3
  "RK": [0, 0, 0, 1],  // 4
  "LP+RP": [1, 1, 0, 0],  // 1+2
  "LK+RK": [0, 0, 1, 1],  // 3+4
  "RP+LK": [0, 1, 1, 0],  // 2+3
  "LP+RK": [1, 0, 0, 1],  // 1+4
  "LP+LK": [1, 0, 1, 0],  // 1+3
  "RP+RK": [0, 1, 0, 1],  // 2+4
  "LP+RP+LK": [1, 1, 1, 0],
  "LP+RP+RK": [1, 1, 0, 1],
  "LP+RP+LK+RK": [1, 1, 1, 1],
};

const XBOX_DOT_MAP = {
  "X": [1, 0, 0, 0], "Y": [0, 1, 0, 0], "B": [0, 0, 1, 0], "A": [0, 0, 0, 1],
  "LB": [1, 1, 0, 0], "LT": [0, 0, 1, 1], "RB": [0, 1, 1, 0], "RT": [1, 1, 1, 1],
};

function DotGrid({ dots, size = 28 }) {
  // dots = [tl, tr, bl, br]
  const R = size * 0.22;    // dot radius
  const gap = size * 0.24;  // gap between dot centres
  const cx = size / 2;
  const cy = size / 2;
  const positions = [
    [cx - gap, cy - gap],  // top-left
    [cx + gap, cy - gap],  // top-right
    [cx - gap, cy + gap],  // bottom-left
    [cx + gap, cy + gap],  // bottom-right
  ];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      {positions.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={R}
          fill={dots[i] ? "#e03050" : "#cccccc"}
          opacity={dots[i] ? 1 : 0.55}
          stroke="#2a292aff"
          strokeWidth={R * 0.35}
        />
      ))}
    </svg>
  );
}

function ArcadeButton({ label, color, size = 28 }) {
  // If we have a dot map entry, render dot grid; otherwise fallback to label
  const dots = ARCADE_DOT_MAP[label] || XBOX_DOT_MAP[label];
  const style = { display: "inline-flex", transform: "rotate(-15deg)", transformOrigin: "center" };
  if (dots) return <span style={style}><DotGrid dots={dots} size={size} /></span>;
  // Fallback for unknown tokens
  return (
    <span style={style}>
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="12" fill="#333" stroke="#555" strokeWidth="1" />
        <text x="14" y="19" textAnchor="middle" fill="#aaa" fontSize="9"
          fontFamily="'Rajdhani',sans-serif" fontWeight="700">{label}</text>
      </svg>
    </span>
  );
}

function ArcadeArrow({ dir, size = 28 }) {
  const paths = {
    "↑": "M14 22 L14 6 M8 12 L14 6 L20 12",
    "↓": "M14 6 L14 22 M8 16 L14 22 L20 16",
    "←": "M22 14 L6 14 M12 8 L6 14 L12 20",
    "→": "M6 14 L22 14 M16 8 L22 14 L16 20",
    "↗": "M7 17 L17 7 M11 7 L17 7 L17 13",
    "↘": "M7 7 L17 17 M11 17 L17 17 L17 11",
    "↙": "M17 7 L7 17 M7 11 L7 17 L13 17",
    "↖": "M17 17 L7 7 M7 13 L7 7 L13 7",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d={paths[dir] || ""} stroke="white" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function ArcadeSep() {
  return (
    <svg width={14} height={20} viewBox="0 0 14 20" fill="none">
      <polygon points="2,4 12,10 2,16" fill="#22c55e" />
    </svg>
  );
}



function ButtonToken({ token, controlType }) {
  const s = 22;

  // ── Arcade mode ─────────────────────────────────────────────────────────────
  if (controlType === "Arcade") {
    if (token.startsWith("[[ICON:")) {
      const key = token.slice(7, -2);
      const src = MOVE_ICONS[key];
      if (src) return <img src={src} alt={key} title={key} style={{ width: 35, height: 35, objectFit: "contain", verticalAlign: "middle", margin: "0 2px", filter: "drop-shadow(0 0 3px rgba(255,140,0,0.6))" }} />;
      return <span style={{ color: "#16f1f9", fontSize: 11, fontFamily: "monospace" }}>[{key}]</span>;
    }
    if (["↑", "↓", "←", "→", "↗", "↘", "↙", "↖"].includes(token)) return <ArcadeArrow dir={token} size={28} />;
    // Direct lookup in dot map (covers PS symbols, Tekken single and compound buttons)
    if (ARCADE_DOT_MAP[token]) return <ArcadeButton label={token} size={35} />;
    // Handle compound Tekken tokens joined by "+" that aren't pre-defined (e.g. LP+RP+RK)
    if (token.includes("+")) {
      const parts = token.split("+");
      const combined = parts.reduce((acc, p) => {
        const d = ARCADE_DOT_MAP[p];
        if (!d) return acc;
        return acc.map((v, i) => v || d[i] ? 1 : 0);
      }, [0, 0, 0, 0]);
      if (combined.some(v => v)) {
        return (
          <span style={{
            display: "inline-flex",
            transform: "rotate(-15deg)",
            transformOrigin: "center"
          }}>
            <DotGrid dots={combined} size={35} />
          </span>
        );
      }
    }
    if (token === ",") return <ArcadeSep />;
    if (token === "+") return <span style={{ color: "#22c55e", fontSize: 14, fontWeight: 700, margin: "0 2px" }}>+</span>;
    return <span style={{ color: "#aaa", fontSize: 16, fontFamily: "monospace", margin: "0 0px" }}>{token}</span>;
  }

  // ── PS mode ──────────────────────────────────────────────────────────────────
  if (controlType === "PS") {
    if (token === "□") return <PSSquare size={s} />;
    if (token === "△") return <PSTriangle size={s} />;
    if (token === "✕" || token === "X") return <PSCross size={s} />;
    if (token === "○") return <PSCircle size={s} />;
    if (token === "L1") return <PSBumper label="L1" size={s} />;
    if (token === "L2") return <PSBumper label="L2" size={s} />;
    if (token === "R1") return <PSBumper label="R1" size={s} />;
    if (token === "R2") return <PSBumper label="R2" size={s} />;
    // Tekken notation → PS
    const tekkenPS = {
      "LP": <PSSquare size={s} />,
      "RP": <PSTriangle size={s} />,
      "LK": <PSCircle size={s} />,
      "RK": <PSCross size={s} />,
      "LP+RP": <PSBumper label="L1" size={s} />,
      "LK+RK": <PSBumper label="L2" size={s} />,
      "RP+LK": <PSBumper label="R1" size={s} />,
      "LP+RP+LK+RK": <PSBumper label="R2" size={s} />,
    };
    if (tekkenPS[token]) return tekkenPS[token];
  }
  // ── Xbox mode ────────────────────────────────────────────────────────────────
  if (controlType === "Xbox") {
    if (token === "A") return <XboxA size={s} />;
    if (token === "B") return <XboxB size={s} />;
    if (token === "X") return <XboxX size={s} />;
    if (token === "Y") return <XboxY size={s} />;
    if (token === "LB") return <XboxBumper label="LB" size={s} />;
    if (token === "LT") return <XboxBumper label="LT" size={s} />;
    if (token === "RB") return <XboxBumper label="RB" size={s} />;
    if (token === "RT") return <XboxBumper label="RT" size={s} />;
    // Tekken notation → Xbox
    const tekkenXbox = {
      "LP": <XboxX size={s} />,
      "RP": <XboxY size={s} />,
      "LK": <XboxB size={s} />,
      "RK": <XboxA size={s} />,
      "LP+RP": <XboxBumper label="LB" size={s} />,
      "LK+RK": <XboxBumper label="LT" size={s} />,
      "RP+LK": <XboxBumper label="RB" size={s} />,
      "LP+RP+LK+RK": <XboxBumper label="RT" size={s} />,
    };
    if (tekkenXbox[token]) return tekkenXbox[token];
  }
  // ── Move-type icons ([[ICON:xxx]]) ──────────────────────────────────────────
  if (token.startsWith("[[ICON:")) {
    const key = token.slice(7, -2);
    const src = MOVE_ICONS[key];
    if (src) return <img src={src} alt={key} title={key} style={{ width: 20, height: 20, objectFit: "contain", verticalAlign: "middle", margin: "0 2px", filter: "drop-shadow(0 0 3px rgba(255,140,0,0.6))" }} />;
    return <span style={{ color: "#f97316", fontSize: 11, fontFamily: "monospace" }}>[{key}]</span>;
  }
  if (["↑", "↓", "←", "→", "↗", "↘", "↙", "↖"].includes(token)) return <DirArrow dir={token} size={s} />;
  if (token === "~") return <span style={{ color: "#e63b2e", fontSize: 14, fontWeight: 700, margin: "0 1px" }}>~</span>;
  if (token === "+") return <span style={{ color: "#ff8c00", fontSize: 14, fontWeight: 700, margin: "0 1px" }}>+</span>;
  if (token === ",") return <span style={{ color: "#fff", fontSize: 16, margin: "0 4px", fontWeight: 700 }}>,</span>;
  return <span style={{ color: "#eae7e7", fontSize: 16, fontFamily: "monospace", margin: "0 1px" }}>{token}</span>;
}

function tokeniseInput(input) {
  // First extract [[ICON:xxx]] tags as atomic tokens
  const iconRegex = /\[\[ICON:([a-z0-9-]+)\]\]/g;
  const parts = [];
  let last = 0;
  let m;
  while ((m = iconRegex.exec(input)) !== null) {
    if (m.index > last) parts.push({ text: input.slice(last, m.index) });
    parts.push({ icon: m[1] });
    last = m.index + m[0].length;
  }
  if (last < input.length) parts.push({ text: input.slice(last) });

  const tokens = [];
  parts.forEach(part => {
    if (part.icon) { tokens.push(`[[ICON:${part.icon}]]`); return; }
    // Split text on spaces, treat "," as its own token
    const raw = part.text.split(/(\s+|,)/).filter(s => s && s.trim());
    raw.forEach(segment => {
      if (segment === ",") { tokens.push(","); return; }
      const chars = [...segment];
      let buf = "";
      chars.forEach(ch => {
        if (["↑", "↓", "←", "→", "↗", "↘", "↙", "↖"].includes(ch)) {
          if (buf) { tokens.push(buf); buf = ""; }
          tokens.push(ch);
        } else { buf += ch; }
      });
      if (buf) tokens.push(buf);
    });
  });
  return tokens;
}

function ComboInput({ input, controlType }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center", padding: "6px 0" }}>
      {tokeniseInput(input).map((tok, i) => (
        <span key={i} style={{
          display: "inline-flex",
          alignItems: "center",
          ...(controlType === "Arcade" ? { margin: "6px 2px" } : {})
        }}>
          <ButtonToken token={tok} controlType={controlType} />
        </span>
      ))}
    </div>
  );
}

function ComboCard({ combo, controlType, index }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
      border: "1px solid #e63b2e33", borderRadius: 12, padding: "16px 18px", marginBottom: 12,
      position: "relative", overflow: "hidden",
      animation: `fadeSlideIn 0.3s ease ${index * 0.08}s both`
    }}>
      {/* Left accent bar — colored by category */}
      {(() => {
        const catCol = {
          normal: "#94a3b8,#cbd5e1",
          jump: "#3b82f6,#60a5fa",
          throw: "#f97316,#fb923c",
          special: "#8b5cf6,#a78bfa",
          combo: "#e63b2e,#ff8c00",
          fatal_blow: "#eab308,#fbbf24",
          brutality: "#9333ea,#c026d3",
          fatality: "#dc2626,#ff0000",
          super: "#f59e0b,#fbbf24",
          rage: "#ef4444,#f97316",
          overdrive: "#06b6d4,#0ea5e9",

          // Tekken 8 categories
          "Main Techniques": "#e63b2e,#ff8c00",
          "Heat Moves": "#ff8c00,#f59e0b",
          "Rage Moves": "#ef4444,#dc2626",
          "Normal Moves": "#94a3b8,#cbd5e1",
          "Special Moves": "#8b5cf6,#a78bfa",
          "Moves While Crouching": "#3b82f6,#60a5fa",
          "Moves During Sidestep": "#06b6d4,#0ea5e9",
          "Moves While Facing Backward": "#f59e0b,#fbbf24",
          "Moves During Destructive Form": "#d946ef,#f472b6",
          "Moves During Boot": "#10b981,#34d399",
          "Moves During Dual Boot": "#22c55e,#86efac",
          "Moves During Backup": "#6366f1,#818cf8",
          "Throws": "#f97316,#fb923c",
          "Attack Reversals": "#ec4899,#f472b6",
          "Moves While Opponent is Down": "#64748b,#94a3b8"
        };
        const grad = catCol[combo.category] || "#e63b2e,#ff8c00";
        return <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: `linear-gradient(180deg, ${grad})` }} />;
      })()}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, color: "#ff8c00", textTransform: "uppercase", letterSpacing: 1, flex: 1, marginRight: 8 }}>
          {combo.name}
        </span>
        <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
          {/* Category badge */}
          {(() => {
            const cfg = {
              normal: ["Normal", "#94a3b8"],
              jump: ["Jump", "#3b82f6"],
              throw: ["Throw", "#f97316"],
              special: ["Special", "#8b5cf6"],
              combo: ["Combo", "#e63b2e"],
              fatal_blow: ["Fatal Blow", "#eab308"],
              brutality: ["Brutality", "#9333ea"],
              fatality: ["Fatality", "#dc2626"],
              super: ["Super", "#f59e0b"],
              rage: ["Rage", "#ef4444"],
              overdrive: ["OD", "#06b6d4"],
              taunt: ["Taunt", "#22d3ee"],
              breaker: ["Breaker", "#fb7185"],

              // Tekken 8 categories
              "Main Techniques": ["Main", "#e63b2e"],
              "Heat Moves": ["Heat", "#ff8c00"],
              "Rage Moves": ["Rage", "#ef4444"],
              "Normal Moves": ["Normal", "#94a3b8"],
              "Special Moves": ["Special", "#8b5cf6"],
              "Moves While Crouching": ["Crouching", "#3b82f6"],
              "Moves During Sidestep": ["Sidestep", "#06b6d4"],
              "Moves While Facing Backward": ["Backturn", "#f59e0b"],
              "Moves During Destructive Form": ["Destructive", "#d946ef"],
              "Moves During Boot": ["Boot", "#10b981"],
              "Moves During Dual Boot": ["Dual Boot", "#22c55e"],
              "Moves During Backup": ["Backup", "#6366f1"],
              "Throws": ["Throw", "#f97316"],
              "Attack Reversals": ["Reversal", "#ec4899"],
              "Moves While Opponent is Down": ["Ondown", "#64748b"]
            };
            const [label, col] = cfg[combo.category] || [combo.category || "?", "#666"];
            return <span style={{ fontSize: 10, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, padding: "2px 7px", borderRadius: 20, background: col + "22", color: col, border: `1px solid ${col}44` }}>{label}</span>;
          })()}
          {/* Difficulty badge — only for combos */}
          {combo.difficulty && combo.difficulty !== "-" && (
            <span style={{
              fontSize: 10, fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, padding: "2px 7px", borderRadius: 20,
              background: combo.difficulty === "Easy" ? "#2d6a2d" : combo.difficulty === "Medium" ? "#6a4e2d" : "#6a2d2d",
              color: combo.difficulty === "Easy" ? "#6eff6e" : combo.difficulty === "Medium" ? "#ffcc66" : "#ff6666",
            }}>{combo.difficulty}</span>
          )}
        </div>
      </div>
      <ComboInput input={combo.input} controlType={controlType} />
      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 11, color: "#444", marginTop: 2, marginBottom: 6 }}>
        {controlType === "Arcade" && combo.inputNumpad ? combo.inputNumpad : combo.input}
      </div>
      <div style={{ fontSize: 12, color: "#888", fontFamily: "'Rajdhani', sans-serif" }}>
        {combo.damage !== "-" && <>💥 {combo.damage} dmg &nbsp;·&nbsp;</>} {combo.description}
      </div>
    </div>
  );
}

// ─── Game Cover — pure SVG ────────────────────────────────────────────────────
function GameCover({ game }) {
  const info = FIGHTERS_DB[game];
  const [c0, c1, c2] = info.coverGrad;
  const id = "gc_" + game.replace(/\s/g, "_");

  // Special case for Mortal Kombat 1 - use image
  if (game === "Mortal Kombat 1") {
    return (
      <div style={{ width: 70, height: 70, borderRadius: 8, overflow: "hidden", flexShrink: 0, display: "block" }}>
        <img src={MK1_DRAGON} alt="MK1" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
      </div>
    );
  }

  return (
    <svg width="60" height="80" viewBox="0 0 60 80" style={{ borderRadius: 8, flexShrink: 0, display: "block" }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c0} />
          <stop offset="60%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="60" height="80" rx="8" fill={"url(#" + id + ")"} />
      <line x1="0" y1="20" x2="60" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <line x1="0" y1="40" x2="60" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <line x1="0" y1="60" x2="60" y2="60" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <text x="30" y="38" textAnchor="middle" fontSize="26" dominantBaseline="middle">{info.coverEmoji}</text>
      <rect x="4" y="58" width="52" height="16" rx="4" fill="rgba(0,0,0,0.5)" />
      <text x="30" y="69" textAnchor="middle" fill="white" fontSize="9"
        fontFamily="Black Ops One,cursive" letterSpacing="1">{info.coverLabel}</text>
    </svg>
  );
}

function CharPortrait({ char, game, size = 80 }) {
  const imgUrl = game === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : game === "Mortal Kombat 1" ? MK1_PORTRAITS[char] : game === "Street Fighter 6" ? SF6_PORTRAITS[char] : null;
  const d = CHAR_DATA[char] || { bg: ["#1a1a2e", "#333"], icon: "🥷", label: char.slice(0, 2).toUpperCase() };

  if (imgUrl) {
    return (
      <div style={{
        width: size,
        height: size,
        borderRadius: 12,
        overflow: "hidden",
        border: "1.5px solid rgba(255,255,255,0.15)",
        background: "#050505",
        margin: "0 auto",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        position: "relative"
      }}>
        <img
          src={imgUrl}
          alt={char}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block"
          }}
        />
        {/* Soft overlay on the bottom with label */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          background: "rgba(0,0,0,0.6)",
          padding: "2px 0",
          textAlign: "center"
        }}>
          <span style={{
            color: "white",
            fontSize: 9,
            fontFamily: "Rajdhani,sans-serif",
            fontWeight: 700,
            letterSpacing: 0.5,
            textTransform: "uppercase"
          }}>
            {d.label || char.slice(0, 3)}
          </span>
        </div>
      </div>
    );
  }

  const [c0, c1] = d.bg;
  const id = "cp_" + char.replace(/\s/g, "_");
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c0} />
          <stop offset="100%" stopColor={c1} />
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="12" fill={"url(#" + id + ")"} />
      <line x1="0" y1="80" x2="80" y2="0" stroke="rgba(255,255,255,0.07)" strokeWidth="20" />
      <text x="40" y="40" textAnchor="middle" dominantBaseline="middle" fontSize="30">{d.icon}</text>
      <rect x="0" y="58" width="80" height="22" fill="rgba(0,0,0,0.5)" />
      <text x="40" y="72" textAnchor="middle" fill="white" fontSize="11"
        fontFamily="Rajdhani,sans-serif" fontWeight="700" letterSpacing="1">{d.label}</text>
    </svg>
  );
}



function CharacterHeaderCard({ game, char }) {
  const imgUrl = game === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : game === "Mortal Kombat 1" ? MK1_PORTRAITS[char] : game === "Street Fighter 6" ? SF6_PORTRAITS[char] : null;
  const d = CHAR_DATA[char] || { bg: ["#1a1a2e", "#333"], icon: "🥷", label: "" };
  const [c0, c1] = d.bg;

  if (!imgUrl) return null;

  const details = (game === "Tekken 8" && TEKKEN8_CHAR_DETAILS[char]) || {
    title: "Legendary Fighter",
    country: "Unknown",
    style: "Unknown",
    bio: `Meet ${char}, a powerful warrior in the world of ${game}. Master their combos and dominate the arena!`
  };

  const accentColor = c0 !== "#FFFFFF" && c0 !== "#ffffff" && c0 !== "#000000" ? c0 : "#e63b2e";

  return (
    <div style={{
      position: "relative",
      width: "100%",
      marginBottom: 24,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 1,
      overflow: "hidden"
    }}>
      {/* Background radial soft light glow based on character's signature color */}
      <div style={{
        position: "absolute",
        top: "10%",
        width: "300px",
        height: "300px",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${accentColor}33 0%, transparent 70%)`,
        filter: "blur(40px)",
        opacity: 0.6,
        zIndex: 0,
        pointerEvents: "none"
      }} />

      {/* Large character render image with no border/sticker background - full width breakout */}
      <div style={{
        position: "relative",
        width: "calc(100% + 40px)",
        marginLeft: "-20px",
        marginRight: "-20px",
        height: "360px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        zIndex: 1,
        overflow: "hidden"
      }}>
        <img
          src={imgUrl}
          alt={char}
          style={{
            width: "100%",
            height: "100%",
            objectFit: game === "Street Fighter 6" ? "contain" : "cover",
            objectPosition: game === "Street Fighter 6" ? "center bottom" : "top",
            display: "block"
          }}
        />
        {/* Transparent bottom gradient to fade character legs into background */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "140px",
          background: "linear-gradient(to bottom, transparent, #0a0a0f 85%)",
          pointerEvents: "none"
        }} />
      </div>

      {/* Info Content Section - matches reference exactly! */}
      <div style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        padding: "0 8px",
        marginTop: "-24px" // pulls text slightly over the fading bottom of the image for that integrated overlap!
      }}>
        {/* Name - huge, condensed, hot pink/signature color */}
        <h1 style={{
          fontFamily: "'Black Ops One', cursive",
          fontSize: "44px",
          color: accentColor,
          textTransform: "uppercase",
          lineHeight: "0.95",
          letterSpacing: "-1px",
          margin: "0 0 6px 0",
          textAlign: "left",
          textShadow: "0 2px 8px rgba(0,0,0,0.8)"
        }}>
          {char}
        </h1>

        {/* Title/Subtitle */}
        <div style={{
          fontSize: "17px",
          fontWeight: "700",
          color: "#fff",
          marginBottom: "14px",
          textAlign: "left",
          fontFamily: "'Rajdhani', sans-serif",
          letterSpacing: "0.5px"
        }}>
          {details.title}
        </div>

        {/* Key-Value Info block */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          marginBottom: "14px",
          textAlign: "left",
          fontFamily: "'Rajdhani', sans-serif"
        }}>
          <div style={{ fontSize: "14px", color: "#fff" }}>
            <span style={{ color: "#888", fontWeight: "600" }}>Country of origin:</span> <span style={{ color: accentColor, fontWeight: "700" }}>{details.country}</span>
          </div>
          <div style={{ fontSize: "14px", color: "#fff" }}>
            <span style={{ color: "#888", fontWeight: "600" }}>Fighting style:</span> <span style={{ color: accentColor, fontWeight: "700" }}>{details.style}</span>
          </div>
        </div>

        {/* Description Bio text */}
        <p style={{
          fontSize: "13.5px",
          color: "#aaa",
          lineHeight: "1.45",
          textAlign: "left",
          fontFamily: "'Rajdhani', sans-serif",
          margin: 0,
          background: "rgba(255, 255, 255, 0.015)",
          borderLeft: `3px solid ${accentColor}`,
          padding: "10px 14px",
          borderRadius: "0 8px 8px 0"
        }}>
          {details.bio}
        </p>
      </div>
    </div>
  );
}


// ─── Main App ─────────────────────────────────────────────────────────────────
export default function FightingGuide() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedChar, setSelectedChar] = useState(null);
  const [controlType, setControlType] = useState("PS");
  const [combos, setCombos] = useState([]);
  const [screen, setScreen] = useState("home");
  const [scrollPosition, setScrollPosition] = useState(0);

  // Load combos instantly from static table — no API call needed
  const loadCombos = (game, character, control) => {
    const raw = (COMBOS_DB[game] && COMBOS_DB[game][character]) || [];
    if (control === "Xbox") {
      const map = { "□": "X", "△": "Y", "○": "B", "✕": "A", "L1": "LB", "L2": "LT", "R1": "RB", "R2": "RT" };
      return raw.map(c => ({
        ...c,
        input: c.input.split(/(\s+|,)/).map(t => map[t] || t).join("")
      }));
    }
    // Arcade: keep PS button symbols (rendered as LP/MP/etc in ButtonToken),
    // but convert arrows to numpad digits in the raw text display
    if (control === "Arcade") {
      const dirMap = { "↖": "7", "↑": "8", "↗": "9", "←": "4", "→": "6", "↙": "1", "↓": "2", "↘": "3" };
      return raw.map(c => ({
        ...c,
        inputNumpad: c.input.split("").map(ch => dirMap[ch] || ch).join(""),
      }));
    }
    return raw;
  };


  const [activeCategory, setActiveCategory] = useState("all");

  // Categories per game
  const GAME_CATS = {
    "Mortal Kombat 1": [
      ["all", "All"],
      ["normal", "Normal"],
      ["jump", "Jump"],
      ["throw", "Throws"],
      ["special", "Special"],
      ["combo", "Combo"],
      ["fatal_blow", "Fatal Blow"],
      ["brutality", "Brutality"],
      ["fatality", "Fatality"]],
    "Street Fighter 6": [
      ["all", "Все"],
      ["combo", "Комбо"],
      ["super", "Суперы"]],
    "Tekken 8": [
      ["all", "Все"],
      ["Main Techniques", "Main Techniques"],
      ["Heat Moves", "Heat Moves"],
      ["Rage Moves", "Rage Moves"],
      ["Normal Moves", "Normal Moves"],
      ["Special Moves", "Special Moves"],
      ["Moves While Crouching", "Moves While Crouching"],
      ["Moves During Sidestep", "Moves During Sidestep"],
      ["Moves While Facing Backward", "Moves While Facing Backward"],
      ["Moves During Destructive Form", "Moves During Destructive Form"],
      ["Moves During Boot", "Moves During Boot"],
      ["Moves During Dual Boot", "Moves During Dual Boot"],
      ["Moves During Backup", "Moves During Backup"],
      ["Throws", "Throws"],
      ["Attack Reversals", "Attack Reversals"],
      ["Moves While Opponent is Down", "Moves While Opponent is Down"]],
    "Guilty Gear Strive": [
      ["all", "Все"],
      ["combo", "Комбо"],
      ["overdrive", "Overdrive"]],
    "Dragon Ball FighterZ": [
      ["all", "Все"],
      ["combo", "Комбо"],
      ["super", "Суперы"]],
    "Fatal Fury: City of the Wolves": [
      ["all", "Все"],
      ["combo", "Комбо"],
      ["rev_art", "REV Arts"],
      ["super", "Супер"]],
  };

  const selectGame = (game) => { setSelectedGame(game); setSelectedChar(null); setCombos([]); setActiveCategory("all"); setScreen("chars"); };
  const selectChar = (char) => {
    setScrollPosition(window.scrollY);
    setSelectedChar(char);
    setCombos(loadCombos(selectedGame, char, controlType));
    setActiveCategory("all");
    setScreen("combos");
  };
  const switchControl = (type) => { setControlType(type); if (selectedChar) setCombos(loadCombos(selectedGame, selectedChar, type)); };

  useEffect(() => {
    if (screen === "combos") {
      window.scrollTo(0, 0);
    } else if (screen === "chars" && scrollPosition > 0) {
      window.scrollTo(0, scrollPosition);
    } else if (screen === "home") {
      window.scrollTo(0, 0);
    }
  }, [screen, scrollPosition]);

  const PSLegend = () => (
    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
      <PSSquare size={20} /><PSTriangle size={20} /><PSCircle size={20} /><PSCross size={20} />
      <PSBumper label="L1" size={20} /><PSBumper label="L2" size={20} />
      <PSBumper label="R1" size={20} /><PSBumper label="R2" size={20} />
    </div>
  );
  const XboxLegend = () => (
    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
      <XboxA size={20} /><XboxB size={20} /><XboxX size={20} /><XboxY size={20} />
      <XboxBumper label="LB" size={20} /><XboxBumper label="LT" size={20} />
      <XboxBumper label="RB" size={20} /><XboxBumper label="RT" size={20} />
    </div>
  );
  const ArcadeLegend = () => (
    <div>
      <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap", marginBottom: 6 }}>
        {/* Dot grids for each button */}
        {[["□", "LP"], ["△", "RP"], ["○", "LK"], ["✕", "RK"], ["L1", "1+2"], ["L2", "3+4"], ["R1", "2+3"], ["R2", "ALL"]].map(([sym, lbl]) => (
          <div key={sym} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
            <ArcadeButton label={sym} size={28} />
            <span style={{ fontSize: 9, color: "#555", fontFamily: "monospace" }}>{lbl}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        {["↑", "↓", "←", "→", "↗", "↘", "↙", "↖"].map(d => (
          <ArcadeArrow key={d} dir={d} size={22} />
        ))}
        <ArcadeSep />
        <span style={{ fontSize: 16, color: "#555", fontFamily: "monospace" }}>= следующий</span>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", fontFamily: "'Rajdhani', sans-serif", color: "#fff", maxWidth: 480, margin: "0 auto" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Black+Ops+One&family=Share+Tech+Mono&display=swap');
        @keyframes fadeSlideIn { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        ::-webkit-scrollbar { width: 4px } ::-webkit-scrollbar-track { background: #111 } ::-webkit-scrollbar-thumb { background: #e63b2e }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(180deg, #0a0a0f 0%, transparent 100%)", padding: "20px 20px 0", position: "sticky", top: 0, zIndex: 10, backdropFilter: "blur(10px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          {screen !== "home" && (
            <button onClick={() => {
              if (screen === "combos") {
                setScreen("chars");
              } else {
                setScrollPosition(0);
                setScreen("home");
              }
            }}
              style={{ background: "none", border: "none", color: "#e63b2e", fontSize: 22, cursor: "pointer", padding: "0 4px 0 0" }}>←</button>
          )}
          <div>
            <div style={{ fontFamily: "'Black Ops One', cursive", fontSize: 22, letterSpacing: 2, color: "#fff", lineHeight: 1 }}>
              FIGHTING<span style={{ color: "#e63b2e" }}>GUIDE</span>
            </div>
            {screen !== "home" && (
              <div style={{ fontSize: 12, color: "#666", letterSpacing: 1 }}>{selectedGame}{selectedChar ? ` · ${selectedChar}` : ""}</div>
            )}
          </div>
        </div>
        <div style={{ display: "flex", background: "#111", borderRadius: 8, padding: 3, marginBottom: 16 }}>
          {["PS", "Xbox", "Arcade"].map(type => (
            <button key={type} onClick={() => switchControl(type)} style={{
              flex: 1, padding: "7px 0", borderRadius: 6, border: "none", cursor: "pointer",
              fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: 1,
              background: controlType === type ? "linear-gradient(135deg, #e63b2e, #ff8c00)" : "transparent",
              color: controlType === type ? "#fff" : "#555", transition: "all 0.2s",
            }}>{type === "PS" ? "PlayStation" : type === "Xbox" ? "Xbox" : "🕹️ Arcade"}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 20px 40px" }}>
        {/* HOME */}
        {screen === "home" && (
          <div>
            <div style={{ color: "#666", fontSize: 13, marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Выбери файтинг</div>
            {Object.entries(FIGHTERS_DB)
              .filter(([game]) => ["Mortal Kombat 1", "Street Fighter 6", "Tekken 8"].includes(game))
              .map(([game, info], i) => (
                <button key={game} onClick={() => selectGame(game)} style={{
                  width: "100%", background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                  border: "1px solid #e63b2e22", borderRadius: 12, padding: "12px 14px",
                  marginBottom: 10, cursor: "pointer", textAlign: "left",
                  display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
                  animation: `fadeSlideIn 0.3s ease ${i * 0.07}s both`, transition: "border-color 0.2s, transform 0.15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#e63b2e99"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#e63b2e22"; e.currentTarget.style.transform = "translateX(0)"; }}
                >
                  {/* Text left */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{game}</div>
                    <div style={{ fontSize: 11, color: "#666" }}>{info.platform}</div>
                  </div>
                  {/* Cover right */}
                  <GameCover game={game} />
                </button>
              ))}
          </div>
        )}

        {/* CHARS */}
        {screen === "chars" && selectedGame && (
          <div>
            <div style={{ color: "#666", fontSize: 13, marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Выбери персонажа</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {FIGHTERS_DB[selectedGame].characters.map((char, i) => {
                const imgUrl = selectedGame === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : selectedGame === "Mortal Kombat 1" ? MK1_PORTRAITS[char] : selectedGame === "Street Fighter 6" ? SF6_PORTRAITS[char] : null;
                const d = CHAR_DATA[char] || { bg: ["#1a1a2e", "#333"], icon: "🥷", label: char.slice(0, 2).toUpperCase() };
                const [c0, c1] = d.bg;

                if (imgUrl) {
                  return (
                    <button key={char} onClick={() => selectChar(char)} style={{
                      position: "relative",
                      aspectRatio: "1 / 1.25",
                      background: "#050505",
                      border: "1px solid #e63b2e22",
                      borderRadius: 12,
                      overflow: "hidden",
                      cursor: "pointer",
                      padding: 0,
                      animation: `fadeSlideIn 0.3s ease ${i * 0.04}s both`,
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.4)"
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = "#e63b2e"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(230,59,46,0.3)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "#e63b2e22"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.4)"; }}
                    >
                      {/* Full card background character image */}
                      <img
                        src={imgUrl}
                        alt={char}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "top center", // perfectly aligns face to top center
                          display: "block"
                        }}
                      />

                      {/* Smooth dark gradient fade at the bottom where name sits */}
                      <div style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        width: "100%",
                        height: "55%",
                        background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.85) 75%, #050505 100%)",
                        pointerEvents: "none",
                        zIndex: 1
                      }} />

                      {/* Full Name at the bottom of the card over gradient */}
                      <div style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "8px",
                        right: "8px",
                        zIndex: 2,
                        fontFamily: "'Rajdhani', sans-serif",
                        fontWeight: 700,
                        fontSize: "13.5px",
                        color: "#fff",
                        textAlign: "center",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        textShadow: "0 2px 5px rgba(0,0,0,0.9)"
                      }}>
                        {char}
                      </div>
                    </button>
                  );
                }

                // Fallback style for other games with no real portraits
                return (
                  <button key={char} onClick={() => selectChar(char)} style={{
                    position: "relative",
                    aspectRatio: "1 / 1.25",
                    background: `linear-gradient(135deg, ${c0}dd, ${c1}dd)`,
                    border: "1px solid #e63b2e22",
                    borderRadius: 12,
                    overflow: "hidden",
                    cursor: "pointer",
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    animation: `fadeSlideIn 0.3s ease ${i * 0.04}s both`,
                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.4)"
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#e63b2e"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${c0}44`; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#e63b2e22"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.4)"; }}
                  >
                    {/* Centered Emoji Icon with drop shadow */}
                    <div style={{ fontSize: "36px", marginBottom: "8px", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>
                      {d.icon}
                    </div>

                    {/* Dark gradient fade backdrop at the bottom */}
                    <div style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      height: "40%",
                      background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.6) 80%)",
                      pointerEvents: "none",
                      zIndex: 1
                    }} />

                    {/* Full Name at the bottom of the card */}
                    <div style={{
                      position: "absolute",
                      bottom: "12px",
                      left: "8px",
                      right: "8px",
                      zIndex: 2,
                      fontFamily: "'Rajdhani', sans-serif",
                      fontWeight: 700,
                      fontSize: "13.5px",
                      color: "#fff",
                      textAlign: "center",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      textShadow: "0 2px 4px rgba(0,0,0,0.8)"
                    }}>
                      {char}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* COMBOS */}
        {screen === "combos" && (
          <div>
            {/* Character Header Card */}
            <CharacterHeaderCard game={selectedGame} char={selectedChar} />

            {/* Button legend */}
            <div style={{ marginBottom: 12, padding: "10px 14px", background: "#111", borderRadius: 10 }}>
              {controlType === "PS" ? <PSLegend /> : controlType === "Xbox" ? <XboxLegend /> : <ArcadeLegend />}
              <div style={{ fontSize: 11, color: "#444", marginTop: 6, fontFamily: "'Share Tech Mono', monospace" }}>, = кансел &nbsp;·&nbsp; + одновременно</div>
            </div>

            {/* Category tabs */}
            {selectedGame && GAME_CATS[selectedGame] && (
              <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
                {GAME_CATS[selectedGame].map(([key, label]) => {
                  const isActive = activeCategory === key;
                  const catColors = {
                    normal: "#94a3b8",
                    jump: "#3b82f6",
                    throw: "#f97316",
                    special: "#8b5cf6",
                    combo: "#e63b2e",
                    fatal_blow: "#eab308",
                    brutality: "#9333ea",
                    fatality: "#dc2626",
                    super: "#f59e0b",
                    rage: "#ef4444",
                    overdrive: "#06b6d4",
                    taunt: "#22d3ee",
                    breaker: "#fb7185",

                    // Tekken 8 categories
                    "Main Techniques": "#e63b2e",
                    "Heat Moves": "#ff8c00",
                    "Rage Moves": "#ef4444",
                    "Normal Moves": "#94a3b8",
                    "Special Moves": "#8b5cf6",
                    "Moves While Crouching": "#3b82f6",
                    "Moves During Sidestep": "#06b6d4",
                    "Moves While Facing Backward": "#f59e0b",
                    "Moves During Destructive Form": "#d946ef",
                    "Moves During Boot": "#10b981",
                    "Moves During Dual Boot": "#22c55e",
                    "Moves During Backup": "#6366f1",
                    "Throws": "#f97316",
                    "Attack Reversals": "#ec4899",
                    "Moves While Opponent is Down": "#64748b"
                  };
                  const col = catColors[key] || "#e63b2e";
                  return (
                    <button key={key} onClick={() => setActiveCategory(key)} style={{
                      flexShrink: 0, padding: "6px 14px", borderRadius: 20, border: `1.5px solid ${isActive ? col : "#333"}`,
                      background: isActive ? col + "22" : "transparent",
                      color: isActive ? col : "#555",
                      fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 13,
                      cursor: "pointer", transition: "all 0.18s", letterSpacing: 0.5,
                    }}>{label}</button>
                  );
                })}
              </div>
            )}

            {/* Filtered combo list */}
            {(() => {
              const filtered = activeCategory === "all" ? combos : combos.filter(c => c.category === activeCategory);
              if (filtered.length === 0) return (
                <div style={{ textAlign: "center", padding: "60px 0", color: "#444" }}>
                  <div style={{ fontSize: 32 }}>📋</div>
                  <div style={{ marginTop: 8, fontFamily: "'Rajdhani',sans-serif" }}>Нет записей в этой категории</div>
                </div>
              );
              return filtered.map((combo, i) => (
                <ComboCard key={i} combo={combo} controlType={controlType} index={i} />
              ));
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
