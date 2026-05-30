import { useState } from "react";
import COMBOS_DB from './combos.json';

// ─── Character portrait colours & icons ──────────────────────────────────────
const CHAR_DATA = {
  // MK1 additions
  "Kung Lao":      { bg: ["#2E7D32","#F9A825"], icon: "🎩", label: "KL" },
  "Shang Tsung":   { bg: ["#4A148C","#FF6F00"], icon: "💀", label: "ST" },
  "Kano":          { bg: ["#B71C1C","#37474F"], icon: "🔴", label: "KN" },
  "Ermac":         { bg: ["#1B5E20","#E53935"], icon: "👊", label: "ER" },
  "Quan Chi":      { bg: ["#4A148C","#FFFFFF"], icon: "🔮", label: "QC" },
  "Takeda":        { bg: ["#F57F17","#BF360C"], icon: "⛓️", label: "TK" },
  "Noob Saibot":   { bg: ["#000000","#212121"], icon: "👥", label: "NS" },
  "Cyrax":         { bg: ["#F9A825","#1B5E20"], icon: "🤖", label: "CY" },
  "Sektor":        { bg: ["#B71C1C","#212121"], icon: "🤖", label: "SK" },
  "Omni-Man":      { bg: ["#1A237E","#C62828"], icon: "🦸", label: "OM" },
  "Homelander":    { bg: ["#F9A825","#C62828"], icon: "⚡", label: "HL" },
  "Peacemaker":    { bg: ["#1565C0","#FFFFFF"], icon: "🕊️", label: "PM" },
  // SF6 additions
  "Jamie":         { bg: ["#0D47A1","#FF6F00"], icon: "🥃", label: "JM" },
  "Lily":          { bg: ["#1B5E20","#F9A825"], icon: "🪶", label: "LY" },
  "Honda":         { bg: ["#1A237E","#FFFFFF"], icon: "🏆", label: "HN" },
  "AKI":           { bg: ["#4A148C","#00BCD4"], icon: "🐍", label: "AK" },
  "M. Bison":      { bg: ["#1A237E","#E53935"], icon: "👊", label: "MB" },
  "Terry (SF6)":   { bg: ["#C62828","#FF8F00"], icon: "🐺", label: "TRY" },
  "Mai (SF6)":     { bg: ["#C62828","#FF8F00"], icon: "🦋", label: "MAI" },
  "Elena":         { bg: ["#1B5E20","#F9A825"], icon: "💃", label: "EL" },
  // Tekken 8 additions
  "Alisa":         { bg: ["#E91E63","#F8BBD0"], icon: "🤖", label: "AL" },
  "Feng":          { bg: ["#B71C1C","#37474F"], icon: "🐉", label: "FN" },
  "Dragunov":      { bg: ["#37474F","#B71C1C"], icon: "🎖️", label: "DR" },
  "Yoshimitsu":    { bg: ["#1B5E20","#4A148C"], icon: "⚔️", label: "YS" },
  "Zafina":        { bg: ["#4A148C","#FF8F00"], icon: "🦂", label: "ZF" },
  "Claudio":       { bg: ["#FFFFFF","#1A237E"], icon: "✨", label: "CL" },
  "Lee":           { bg: ["#C0CA33","#37474F"], icon: "💎", label: "LE" },
  "Raven":         { bg: ["#212121","#B71C1C"], icon: "🦅", label: "RV" },
  "Azucena":       { bg: ["#388E3C","#F9A825"], icon: "☕", label: "AZ" },
  "Shaheen":       { bg: ["#1B5E20","#F9A825"], icon: "🌙", label: "SH" },
  "Victor":        { bg: ["#1565C0","#CFB53B"], icon: "🤺", label: "VC" },
  "Kuma":          { bg: ["#795548","#FF8F00"], icon: "🐻", label: "KM" },
  "Panda":         { bg: ["#212121","#FFFFFF"], icon: "🐼", label: "PD" },
  "Eddy":          { bg: ["#1B5E20","#F9A825"], icon: "🥁", label: "ED" },
  "Heihachi":      { bg: ["#212121","#F9A825"], icon: "👴", label: "HH" },
  "Anna":          { bg: ["#880E4F","#F8BBD0"], icon: "🌹", label: "AN" },
  "Lidia":         { bg: ["#FFFFFF","#E53935"], icon: "🗡️", label: "LD" },
  "Clive":         { bg: ["#FF6F00","#212121"], icon: "🔥", label: "CV" },
  "Armor King":    { bg: ["#212121","#6A1B9A"], icon: "👑", label: "AK" },
  "Fahkumram":     { bg: ["#BF360C","#37474F"], icon: "🥊", label: "FK" },
  // DBFZ additions
  "Bardock":       { bg: ["#B71C1C","#FF6F00"], icon: "🔥", label: "BD" },
  "Zamasu":        { bg: ["#4A148C","#FFFFFF"], icon: "👼", label: "ZM" },
  "Gogeta":        { bg: ["#1A237E","#C62828"], icon: "⭐", label: "GG" },
  "Vegito":        { bg: ["#1A237E","#F9A825"], icon: "⚡", label: "VT" },
  "Cooler":        { bg: ["#4A148C","#FFFFFF"], icon: "❄️", label: "CO" },
  "Kefla":         { bg: ["#1B5E20","#F9A825"], icon: "💚", label: "KF" },
  "Goku Black":    { bg: ["#212121","#9C27B0"], icon: "🌹", label: "GB" },
  "Android 21":    { bg: ["#E91E63","#FFFFFF"], icon: "🍬", label: "21" },
  // MK1
  "Scorpion":     { bg: ["#FFB300","#FF6F00"], icon: "💀", label: "SC" },
  "Sub-Zero":     { bg: ["#1565C0","#0D47A1"], icon: "❄️", label: "SZ" },
  "Liu Kang":     { bg: ["#C62828","#B71C1C"], icon: "🔥", label: "LK" },
  "Kitana":       { bg: ["#1976D2","#7B1FA2"], icon: "🪭", label: "KT" },
  "Mileena":      { bg: ["#7B1FA2","#C2185B"], icon: "🦷", label: "ML" },
  "Raiden":       { bg: ["#F9A825","#FFFFFF"], icon: "⚡", label: "RD" },
  "Johnny Cage":  { bg: ["#F9A825","#388E3C"], icon: "🕶️", label: "JC" },
  "Sonya":        { bg: ["#388E3C","#1B5E20"], icon: "🌹", label: "SN" },
  // SF6
  "Ryu":          { bg: ["#C62828","#4A1942"], icon: "👊", label: "RY" },
  "Ken":          { bg: ["#E53935","#F9A825"], icon: "🔥", label: "KN" },
  "Chun-Li":      { bg: ["#1565C0","#F8BBD0"], icon: "🦵", label: "CL" },
  "Cammy":        { bg: ["#2E7D32","#FFD600"], icon: "🎯", label: "CM" },
  "Zangief":      { bg: ["#B71C1C","#37474F"], icon: "💪", label: "ZG" },
  "Guile":        { bg: ["#1565C0","#F9A825"], icon: "🇺🇸", label: "GL" },
  "Luke":         { bg: ["#FF6F00","#37474F"], icon: "🥊", label: "LK" },
  "Juri":         { bg: ["#6A1B9A","#E91E63"], icon: "🦶", label: "JR" },
  // Tekken 8
  "Jin Kazama":   { bg: ["#0D47A1","#212121"], icon: "⚡", label: "JN" },
  "Kazuya":       { bg: ["#212121","#B71C1C"], icon: "😈", label: "KZ" },
  "Paul Phoenix": { bg: ["#FF6F00","#212121"], icon: "✊", label: "PP" },
  "Nina Williams":{ bg: ["#E91E63","#4A148C"], icon: "🌸", label: "NW" },
  "King":         { bg: ["#1B5E20","#FFD600"], icon: "🐆", label: "KG" },
  "Hwoarang":     { bg: ["#C62828","#FF8F00"], icon: "🦵", label: "HW" },
  "Devil Jin":    { bg: ["#4A148C","#212121"], icon: "😈", label: "DJ" },
  "Xiaoyu":       { bg: ["#E91E63","#F8BBD0"], icon: "🌸", label: "XY" },
  // GG Strive
  "Sol Badguy":   { bg: ["#C62828","#FF6F00"], icon: "🗡️", label: "SB" },
  "Ky Kiske":     { bg: ["#1565C0","#F9A825"], icon: "⚔️", label: "KK" },
  "May":          { bg: ["#F06292","#FF8F00"], icon: "⚓", label: "MY" },
  "Faust":        { bg: ["#6D4C41","#37474F"], icon: "🎩", label: "FS" },
  "Millia Rage":  { bg: ["#6A1B9A","#F8BBD0"], icon: "💇", label: "MR" },
  "Zato-1":       { bg: ["#212121","#4A148C"], icon: "🦅", label: "ZT" },
  "Ramlethal":    { bg: ["#FF6F00","#FFFFFF"], icon: "⚔️", label: "RM" },
  "Giovanna":     { bg: ["#1B5E20","#F9A825"], icon: "🐺", label: "GV" },
  // Fatal Fury CotW additions
  "Gato":               { bg: ["#37474F","#B71C1C"], icon: "🥊", label: "GT" },
  "Billy Kane":         { bg: ["#FF6F00","#B71C1C"], icon: "🔥", label: "BK" },
  "Kim Dong Hwan":      { bg: ["#1B5E20","#F9A825"], icon: "⚡", label: "KD" },
  "Marco Rodrigues":    { bg: ["#1565C0","#388E3C"], icon: "🥋", label: "MR" },
  "Preecha":            { bg: ["#BF360C","#1B5E20"], icon: "🥊", label: "PR" },
  "Kain R. Heinlein":   { bg: ["#1A237E","#212121"], icon: "🌑", label: "KN" },
  "Hokutomaru":         { bg: ["#1B5E20","#F9A825"], icon: "🥷", label: "HK" },
  "Salvatore Ganacci":  { bg: ["#880E4F","#FF6F00"], icon: "🎵", label: "SG" },
  "Cristiano Ronaldo":  { bg: ["#C62828","#F9A825"], icon: "⚽", label: "CR" },
  "Andy Bogard":        { bg: ["#FFFFFF","#1565C0"], icon: "🥋", label: "AB" },
  "Joe Higashi":        { bg: ["#FF6F00","#B71C1C"], icon: "🌪️", label: "JH" },
  "Ken Masters (CotW)": { bg: ["#C62828","#FF8F00"], icon: "🔥", label: "KM" },
  "Chun-Li (CotW)":     { bg: ["#1565C0","#F8BBD0"], icon: "🦵", label: "CH" },
  "Mr. Big":            { bg: ["#37474F","#F9A825"], icon: "🎩", label: "MB" },
  "Kim Jae Hoon":       { bg: ["#1B5E20","#FFFFFF"], icon: "🦅", label: "KJ" },
  "Nightmare Geese":    { bg: ["#212121","#B71C1C"], icon: "👹", label: "NG" },
  "Blue Mary":          { bg: ["#1565C0","#F8BBD0"], icon: "🌊", label: "BM" },
  "Wolfgang Krauser":   { bg: ["#4A148C","#212121"], icon: "⚡", label: "WK" },
  // Fatal Fury CotW
  "Terry Bogard":   { bg: ["#e8a020","#c0392b"], icon: "🐺", label: "TRY" },
  "Rock Howard":    { bg: ["#1a237e","#7b1fa2"], icon: "🦅", label: "RCK" },
  "Mai Shiranui":   { bg: ["#c62828","#ff8f00"], icon: "🦋", label: "MAI" },
  "Tizoc":          { bg: ["#1b5e20","#f9a825"], icon: "🦁", label: "TZC" },
  "Hotaru Futaba":  { bg: ["#e91e63","#f8bbd0"], icon: "🌸", label: "HTR" },
  "Kevin Rian":     { bg: ["#1565c0","#37474f"], icon: "🚔", label: "KVN" },
  "Vox Reaper":     { bg: ["#212121","#6a1b9a"], icon: "💀", label: "VOX" },
  "B. Jenet":       { bg: ["#0d47a1","#f9a825"], icon: "🏴‍☠️", label: "BJN" },
  // DBFZ
  "Goku":         { bg: ["#FF8F00","#1565C0"], icon: "🔥", label: "GK" },
  "Vegeta":       { bg: ["#1A237E","#F9A825"], icon: "👑", label: "VG" },
  "Gohan":        { bg: ["#C62828","#FFD600"], icon: "⚡", label: "GH" },
  "Frieza":       { bg: ["#4A148C","#FFFFFF"], icon: "👾", label: "FR" },
  "Cell":         { bg: ["#1B5E20","#F9A825"], icon: "🧬", label: "CL" },
  "Piccolo":      { bg: ["#1B5E20","#C62828"], icon: "👂", label: "PC" },
  "Android 18":   { bg: ["#1565C0","#F8BBD0"], icon: "🤖", label: "18" },
  "Broly":        { bg: ["#1B5E20","#212121"], icon: "💚", label: "BR" },
};

const FIGHTERS_DB = {
  "Mortal Kombat 1": {
    platform: "PS5 / Xbox / PC",
    coverGrad: ["#8B0000","#FF4500","#1a0a00"],
    coverLabel: "MK1",
    coverEmoji: "☠️",
    characters: ["Andy Bogard", "B. Jenet", "Billy Kane", "Blue Mary", "Chun-Li (CotW)", "Cristiano Ronaldo", "Gato", "Hokutomaru", "Hotaru Futaba", "Joe Higashi", "Kain R. Heinlein", "Ken Masters (CotW)", "Kevin Rian", "Kim Dong Hwan", "Kim Jae Hoon", "Mai Shiranui", "Marco Rodrigues", "Mr. Big", "Nightmare Geese", "Preecha", "Rock Howard", "Salvatore Ganacci", "Terry Bogard", "Tizoc", "Vox Reaper", "Wolfgang Krauser"],
  },
  "Street Fighter 6": {
    platform: "PS4/PS5 / Xbox / PC",
    coverGrad: ["#1a1a8c","#e63b2e","#0a0a1a"],
    coverLabel: "SF6",
    coverEmoji: "👊",
    characters: ["AKI", "Akuma", "Blanka", "Cammy", "Chun-Li", "Dee Jay", "Dhalsim", "Ed", "Elena", "Guile", "Honda", "JP", "Jamie", "Juri", "Ken", "Kimberly", "Lily", "Luke", "M. Bison", "Mai (SF6)", "Manon", "Marisa", "Rashid", "Ryu", "Terry (SF6)", "Zangief"],
  },
  "Tekken 8": {
    platform: "PS5 / Xbox / PC",
    coverGrad: ["#0a0a0a","#c0a060","#1a1000"],
    coverLabel: "T8",
    coverEmoji: "⚡",
    characters: ["Alisa", "Anna", "Armor King", "Asuka", "Azucena", "Bryan", "Claudio", "Clive", "Devil Jin", "Dragunov", "Eddy", "Fahkumram", "Feng", "Heihachi", "Hwoarang", "Jack-8", "Jin Kazama", "Jun Kazama", "Kazuya", "King", "Kuma", "Lars", "Law", "Lee", "Leroy", "Lidia", "Lili", "Nina Williams", "Panda", "Paul Phoenix", "Raven", "Reina", "Shaheen", "Steve", "Victor", "Xiaoyu", "Yoshimitsu", "Zafina"],
  },
  "Guilty Gear Strive": {
    platform: "PS4/PS5 / Xbox / PC",
    coverGrad: ["#1a0a2e","#e63b8c","#0a0015"],
    coverLabel: "GGS",
    coverEmoji: "🗡️",
    characters: ["Asuka R#", "Axl Low", "Baiken", "Bedman?", "Bridget", "Chipp", "Elphelt", "Faust", "Giovanna", "Goldlewis", "Happy Chaos", "I-No", "Jack-O", "Ky Kiske", "Leo", "May", "Millia Rage", "Nagoriyuki", "Potemkin", "Queen Dizzy", "Ramlethal", "Sin Kiske", "Sol Badguy", "Testament", "Unika", "Venom", "Zato-1"],
  },
  "Dragon Ball FighterZ": {
    platform: "PS4/PS5 / Xbox / PC / Switch",
    coverGrad: ["#0a1a3e","#ff8c00","#1a0a00"],
    coverLabel: "DBFZ",
    coverEmoji: "🔥",
    characters: ["Adult Gohan", "Android 18", "Android 21", "Bardock", "Beerus", "Broly", "Cell", "Cooler", "Frieza", "Gogeta", "Gohan", "Goku", "Goku Black", "Gotenks", "Hit", "Kefla", "Nappa", "Piccolo", "Trunks", "Vegeta", "Vegito", "Zamasu"],
  },
  "Fatal Fury: City of the Wolves": {
    platform: "PS4/PS5 / Xbox Series / PC",
    coverGrad: ["#0a1520","#e8a020","#3a0a00"],
    coverLabel: "CotW",
    coverEmoji: "🐺",
    characters: ["Andy Bogard", "B. Jenet", "Billy Kane", "Blue Mary", "Chun-Li (CotW)", "Cristiano Ronaldo", "Gato", "Hokutomaru", "Hotaru Futaba", "Joe Higashi", "Kain R. Heinlein", "Ken Masters (CotW)", "Kevin Rian", "Kim Dong Hwan", "Kim Jae Hoon", "Mai Shiranui", "Marco Rodrigues", "Mr. Big", "Nightmare Geese", "Preecha", "Rock Howard", "Salvatore Ganacci", "Terry Bogard", "Tizoc", "Vox Reaper", "Wolfgang Krauser"],
  },
};

// ─── PS SVG Icons ─────────────────────────────────────────────────────────────
function PSSquare({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#C084FC" strokeWidth="1.5" fill="#C084FC18"/>
      <rect x="7" y="7" width="10" height="10" stroke="#C084FC" strokeWidth="1.8" fill="none"/>
    </svg>
  );
}
function PSTriangle({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#34D399" strokeWidth="1.5" fill="#34D39918"/>
      <polygon points="12,6 19,18 5,18" stroke="#34D399" strokeWidth="1.8" fill="none" strokeLinejoin="round"/>
    </svg>
  );
}
function PSCross({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#60A5FA" strokeWidth="1.5" fill="#60A5FA18"/>
      <line x1="7.5" y1="7.5" x2="16.5" y2="16.5" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round"/>
      <line x1="16.5" y1="7.5" x2="7.5" y2="16.5" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
function PSCircle({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#F87171" strokeWidth="1.5" fill="#F8717118"/>
      <circle cx="12" cy="12" r="5" stroke="#F87171" strokeWidth="1.8" fill="none"/>
    </svg>
  );
}
function PSBumper({ label, size = 22 }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 36 24" fill="none">
      <rect x="1" y="4" width="34" height="16" rx="5" stroke="#94A3B8" strokeWidth="1.5" fill="#94A3B818"/>
      <text x="18" y="16" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Rajdhani',sans-serif" fontWeight="700">{label}</text>
    </svg>
  );
}
function XboxA({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#34D399" strokeWidth="1.5" fill="#34D39918"/>
      <text x="12" y="17" textAnchor="middle" fill="#34D399" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">A</text>
    </svg>
  );
}
function XboxB({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#F87171" strokeWidth="1.5" fill="#F8717118"/>
      <text x="12" y="17" textAnchor="middle" fill="#F87171" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">B</text>
    </svg>
  );
}
function XboxX({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#60A5FA" strokeWidth="1.5" fill="#60A5FA18"/>
      <text x="12" y="17" textAnchor="middle" fill="#60A5FA" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">X</text>
    </svg>
  );
}
function XboxY({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#FBBF24" strokeWidth="1.5" fill="#FBBF2418"/>
      <text x="12" y="17" textAnchor="middle" fill="#FBBF24" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">Y</text>
    </svg>
  );
}
function XboxBumper({ label, size = 22 }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 36 24" fill="none">
      <rect x="1" y="4" width="34" height="16" rx="5" stroke="#94A3B8" strokeWidth="1.5" fill="#94A3B818"/>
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
      <path d={d} stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

function ButtonToken({ token, controlType }) {
  const s = 22;
  if (controlType === "PS") {
    if (token === "□") return <PSSquare size={s}/>;
    if (token === "△") return <PSTriangle size={s}/>;
    if (token === "✕" || token === "X") return <PSCross size={s}/>;
    if (token === "○") return <PSCircle size={s}/>;
    if (token === "L1") return <PSBumper label="L1" size={s}/>;
    if (token === "L2") return <PSBumper label="L2" size={s}/>;
    if (token === "R1") return <PSBumper label="R1" size={s}/>;
    if (token === "R2") return <PSBumper label="R2" size={s}/>;
  }
  if (controlType === "Xbox") {
    if (token === "A") return <XboxA size={s}/>;
    if (token === "B") return <XboxB size={s}/>;
    if (token === "X") return <XboxX size={s}/>;
    if (token === "Y") return <XboxY size={s}/>;
    if (token === "LB") return <XboxBumper label="LB" size={s}/>;
    if (token === "LT") return <XboxBumper label="LT" size={s}/>;
    if (token === "RB") return <XboxBumper label="RB" size={s}/>;
    if (token === "RT") return <XboxBumper label="RT" size={s}/>;
  }
  if (["↑","↓","←","→","↗","↘","↙","↖"].includes(token)) return <DirArrow dir={token} size={s}/>;
  if (token === "~") return <span style={{ color: "#e63b2e", fontSize: 14, fontWeight: 700, margin: "0 1px" }}>~</span>;
  if (token === "+") return <span style={{ color: "#ff8c00", fontSize: 14, fontWeight: 700, margin: "0 1px" }}>+</span>;
  return <span style={{ color: "#aaa", fontSize: 13, fontFamily: "monospace", margin: "0 1px" }}>{token}</span>;
}

function tokeniseInput(input) {
  // Split on spaces, treat "," as its own token
  const raw = input.split(/(\s+|,)/).filter(s => s && s.trim());
  const tokens = [];
  raw.forEach(part => {
    if (part === ",") { tokens.push(","); return; }
    const chars = [...part];
    let buf = "";
    chars.forEach(ch => {
      if (["↑","↓","←","→","↗","↘","↙","↖"].includes(ch)) {
        if (buf) { tokens.push(buf); buf = ""; }
        tokens.push(ch);
      } else { buf += ch; }
    });
    if (buf) tokens.push(buf);
  });
  return tokens;
}

function ComboInput({ input, controlType }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center", padding: "6px 0" }}>
      {tokeniseInput(input).map((tok, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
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
        const catCol = { combo:"#e63b2e,#ff8c00", brutality:"#9333ea,#c026d3", fatality:"#dc2626,#ff0000", super:"#f59e0b,#fbbf24", rage:"#ef4444,#f97316", overdrive:"#06b6d4,#0ea5e9" };
        const grad = catCol[combo.category] || "e63b2e,#ff8c00";
        return <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: `linear-gradient(180deg, #${grad})` }} />;
      })()}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, color: "#ff8c00", textTransform: "uppercase", letterSpacing: 1, flex: 1, marginRight: 8 }}>
          {combo.name}
        </span>
        <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
          {/* Category badge */}
          {(() => {
            const cfg = { combo:["Комбо","#e63b2e"], brutality:["Бруталити","#9333ea"], fatality:["Фаталити","#dc2626"], super:["Супер","#f59e0b"], rage:["Rage","#ef4444"], overdrive:["OD","#06b6d4"] };
            const [label, col] = cfg[combo.category] || ["?","#666"];
            return <span style={{ fontSize: 10, fontFamily:"'Rajdhani',sans-serif", fontWeight:700, padding:"2px 7px", borderRadius:20, background: col+"22", color: col, border:`1px solid ${col}44` }}>{label}</span>;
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
      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 11, color: "#444", marginTop: 2, marginBottom: 6 }}>{combo.input}</div>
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
  const id = "gc_" + game.replace(/\s/g,"_");
  return (
    <svg width="60" height="80" viewBox="0 0 60 80" style={{ borderRadius: 8, flexShrink: 0, display: "block" }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor={c0}/>
          <stop offset="60%"  stopColor={c1}/>
          <stop offset="100%" stopColor={c2}/>
        </linearGradient>
      </defs>
      <rect width="60" height="80" rx="8" fill={"url(#"+id+")"}/>
      <line x1="0" y1="20" x2="60" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      <line x1="0" y1="40" x2="60" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      <line x1="0" y1="60" x2="60" y2="60" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      <text x="30" y="38" textAnchor="middle" fontSize="26" dominantBaseline="middle">{info.coverEmoji}</text>
      <rect x="4" y="58" width="52" height="16" rx="4" fill="rgba(0,0,0,0.5)"/>
      <text x="30" y="69" textAnchor="middle" fill="white" fontSize="9"
        fontFamily="Black Ops One,cursive" letterSpacing="1">{info.coverLabel}</text>
    </svg>
  );
}

// ─── Character Portrait — mapped images and SVG fallback ──────────────────────
const TEKKEN8_PORTRAITS = {
  "Alisa": "/avatars/tekken8/Alisa_New.webp",
  "Anna": "/avatars/tekken8/Anna_New.webp",
  "Armor King": "/avatars/tekken8/Armor_King.webp",
  "Asuka": "/avatars/tekken8/Asuka_New.webp",
  "Azucena": "/avatars/tekken8/Azucena_New.webp",
  "Bryan": "/avatars/tekken8/Bryan_Fury_New.webp",
  "Claudio": "/avatars/tekken8/Claudio_Serafino_New.webp",
  "Clive": "/avatars/tekken8/Clive_Render_3.webp",
  "Devil Jin": "/avatars/tekken8/Devil_Jin_New.webp",
  "Dragunov": "/avatars/tekken8/Sergei_Dragunov_New.webp",
  "Eddy": "/avatars/tekken8/Eddy_Render_V2.webp",
  "Fahkumram": "/avatars/tekken8/Fahkumram_New.webp",
  "Feng": "/avatars/tekken8/Feng_Wei_New.webp",
  "Heihachi": "/avatars/tekken8/Heihachi_Render.webp",
  "Hwoarang": "/avatars/tekken8/Hwoarang_New.webp",
  "Jack-8": "/avatars/tekken8/Jack_8_New.webp",
  "Jin Kazama": "/avatars/tekken8/Jin_New.webp",
  "Jun Kazama": "/avatars/tekken8/Jun_Kazama_New.webp",
  "Kazuya": "/avatars/tekken8/Kazuya_Mishima_New.webp",
  "King": "/avatars/tekken8/King_New.webp",
  "Kuma": "/avatars/tekken8/Kuma_New.webp",
  "Lars": "/avatars/tekken8/Lars_Alexandersson_New.webp",
  "Law": "/avatars/tekken8/Marshall_Law_New.webp",
  "Lee": "/avatars/tekken8/Lee_New.webp",
  "Leroy": "/avatars/tekken8/Leroy_Smith_New.webp",
  "Lidia": "/avatars/tekken8/Lidia_New.webp",
  "Lili": "/avatars/tekken8/Lili_New.webp",
  "Xiaoyu": "/avatars/tekken8/Ling_Xiaoyu_New.webp",
  "Nina Williams": "/avatars/tekken8/Nina_Williams_New.webp",
  "Panda": "/avatars/tekken8/Panda_New.webp",
  "Paul Phoenix": "/avatars/tekken8/Paul_Phoenix_New_2.webp",
  "Raven": "/avatars/tekken8/Raven_New.webp",
  "Reina": "/avatars/tekken8/Reina_New.webp",
  "Shaheen": "/avatars/tekken8/Shaheen_New.webp",
  "Steve": "/avatars/tekken8/Steve_Fox_New.webp",
  "Victor": "/avatars/tekken8/Victor_Chevalier_New.webp",
  "Yoshimitsu": "/avatars/tekken8/Yoshimitsu_New.webp",
  "Zafina": "/avatars/tekken8/Zafina_New.webp"
};

function CharPortrait({ char, game, size = 80 }) {
  const imgUrl = game === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : null;
  const d = CHAR_DATA[char] || { bg: ["#1a1a2e","#333"], icon: "🥷", label: char.slice(0,2).toUpperCase() };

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
  const id = "cp_" + char.replace(/\s/g,"_");
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c0}/>
          <stop offset="100%" stopColor={c1}/>
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="12" fill={"url(#"+id+")"}/>
      <line x1="0" y1="80" x2="80" y2="0" stroke="rgba(255,255,255,0.07)" strokeWidth="20"/>
      <text x="40" y="40" textAnchor="middle" dominantBaseline="middle" fontSize="30">{d.icon}</text>
      <rect x="0" y="58" width="80" height="22" fill="rgba(0,0,0,0.5)"/>
      <text x="40" y="72" textAnchor="middle" fill="white" fontSize="11"
        fontFamily="Rajdhani,sans-serif" fontWeight="700" letterSpacing="1">{d.label}</text>
    </svg>
  );
}

const TEKKEN8_CHAR_DETAILS = {
  "Alisa": {
    title: "Bosconovitch Android",
    country: "Russia",
    style: "High-mobility thruster attacks",
    bio: "An android created by the brilliant Dr. Bosconovitch. She fights with chainsaws and thrusters to protect those she loves."
  },
  "Anna": {
    title: "Cold-Blooded Assassin",
    country: "Ireland",
    style: "Assassination Martial Arts",
    bio: "The younger, rival sister of Nina Williams. She uses lethal strikes and deception to crush her enemies."
  },
  "Armor King": {
    title: "Evil Flower of the Ring",
    country: "Unknown",
    style: "Pro Wrestling",
    bio: "A mysterious masked wrestler who seeks vengeance and thrives in brutal, high-stakes matches."
  },
  "Asuka": {
    title: "Spunky Temple Assistant",
    country: "Japan",
    style: "Kazama Style Traditional Martial Arts",
    bio: "A hot-headed girl who fights to keep the peace in Osaka. Her defensive counters are second to none."
  },
  "Azucena": {
    title: "Coffee Queen",
    country: "Peru",
    style: "Mixed Martial Arts (Striking)",
    bio: "The only daughter of the owner of Ortiz Farm. She fights to promote her family's special coffee blend."
  },
  "Bryan": {
    title: "Harbinger of Chaos",
    country: "USA",
    style: "Kickboxing",
    bio: "A cybernetic zombie cop who lives only for destruction and violence. His heavy punches devastate opponents."
  },
  "Claudio": {
    title: "Banisher of Evil",
    country: "Italy",
    style: "Sirius Exorcism Sorcery",
    bio: "Leader of the Sirius Marksmen. He uses holy starburst energy to purge demonic threats."
  },
  "Clive": {
    title: "Blazing Vanguard",
    country: "Unknown",
    style: "Royal Swordplay",
    bio: "A mysterious newcomer whose fierce and elegant fighting style keeps opponents guessing."
  },
  "Devil Jin": {
    title: "Dark Angel of Death",
    country: "Unknown",
    style: "Advanced Mishima Karate & Devil Gene Powers",
    bio: "Jin Kazama consumed by the Devil Gene. He unleashes laser beams and wings of pure darkness."
  },
  "Dragunov": {
    title: "White Angel of Death",
    country: "Russia",
    style: "Commando Sambo",
    bio: "A silent military officer who executes cold, calculated grapple moves and heavy strikes."
  },
  "Eddy": {
    title: "Indomitable Rhythm",
    country: "Brazil",
    style: "Capoeira",
    bio: "A master of the rhythmic Brazilian martial art Capoeira, combining acrobatic kicks with deceptive dancing."
  },
  "Fahkumram": {
    title: "Titan of Muay Thai",
    country: "Thailand",
    style: "Muay Thai",
    bio: "A towering champion forced to fight to protect his family. His bone-crushing kicks strike with lightning speed."
  },
  "Feng": {
    title: "God Fist",
    country: "China",
    style: "Chinese Martial Arts",
    bio: "A martial arts fanatic obsessed with becoming the strongest warrior on Earth."
  },
  "Heihachi": {
    title: "King of the Iron Fist",
    country: "Japan",
    style: "Mishima Style Fighting Karate",
    bio: "The legendary patriarch of the Mishima Zaibatsu. His devastating electric attacks strike with god-like power."
  },
  "Hwoarang": {
    title: "Blood Talon",
    country: "South Korea",
    style: "Taekwondo",
    bio: "A cocky Taekwondo master who fights using complex, rapid kick combinations."
  },
  "Jack-8": {
    title: "Ultimate Weapon",
    country: "Unknown",
    style: "Brute Force",
    bio: "The newest model of the Jack series androids. He crushes enemies with high-powered heavy cannons."
  },
  "Jin Kazama": {
    title: "Lightning of Fate",
    country: "Japan",
    style: "Traditional Karate",
    bio: "A young warrior seeking to destroy the Mishima bloodline and end the Devil Gene curse."
  },
  "Jun Kazama": {
    title: "Light of Hope",
    country: "Japan",
    style: "Kazama Style Traditional Martial Arts",
    bio: "Jin's mother, who uses pure sacred light and peaceful techniques to purge darkness."
  },
  "Kazuya": {
    title: "Cold-Blooded Overlord",
    country: "Japan",
    style: "Mishima Style Fighting Karate",
    bio: "The ruthless CEO of G Corporation. He commands the Devil Gene to annihilate all opposition."
  },
  "King": {
    title: "Anger of the Beast",
    country: "Mexico",
    style: "Pro Wrestling",
    bio: "A legendary masked priest who wrestles to support orphans around the world."
  },
  "Kuma": {
    title: "Raging Grizzly",
    country: "Japan",
    style: "Heihachi Style Shinken",
    bio: "Heihachi's loyal pet bear and student. He fights using funny but heavy claw attacks."
  },
  "Lars": {
    title: "Lion of the Rebellion",
    country: "Sweden",
    style: "Military Martial Arts",
    bio: "Leader of the Yggdrasil rebel army, fighting to bring peace back to the warring world."
  },
  "Law": {
    title: "Legendary Dragon",
    country: "USA",
    style: "Marshall Martial Arts",
    bio: "A martial artist and restaurant owner who fights to pay off his massive debts."
  },
  "Lee": {
    title: "Silver Demon",
    country: "Japan",
    style: "Martial Arts",
    bio: "An elegant businessman and fighter who values grace and style above all else."
  },
  "Leroy": {
    title: "Grandmaster of Wing Chun",
    country: "USA",
    style: "Wing Chun",
    bio: "A legendary master who cleaned up the streets of New York with elegant rapid punches."
  },
  "Lidia": {
    title: "Prime Minister of Poland",
    country: "Poland",
    style: "Traditional Karate",
    bio: "A noble leader who fights in the tournament to protect her homeland from G Corporation."
  },
  "Lili": {
    title: "Elegant Heiress",
    country: "Monaco",
    style: "Street Fighting & Gymnastics",
    bio: "A wealthy girl who loves street fighting. She views Asuka Kazama as her lifelong rival."
  },
  "Xiaoyu": {
    title: "Dancing Phoenix",
    country: "China",
    style: "Chinese Martial Arts",
    bio: "A cheerful girl who uses agile phoenix stances to evade and strike her opponents."
  },
  "Nina Williams": {
    title: "Silent Assassin",
    country: "Ireland",
    style: "Assassination Martial Arts",
    bio: "A deadly assassin and merc who uses lethal locks and quick strikes to eliminate targets."
  },
  "Panda": {
    title: "Pretty Protector",
    country: "China",
    style: "Heihachi Style Shinken",
    bio: "Xiaoyu's loyal pet panda and bodyguard. She fights using adorable but powerful paw swings."
  },
  "Paul Phoenix": {
    title: "Hot-Blooded American",
    country: "USA",
    style: "Judo & Karate",
    bio: "A tough biker who aims to prove he is the strongest fighter in the universe."
  },
  "Raven": {
    title: "Shadow Agent",
    country: "Unknown",
    style: "Ninjutsu",
    bio: "A secret agent who uses advanced shadow clones and ninjutsu to perform tactical strikes."
  },
  "Reina": {
    title: "Purple Lightning",
    country: "Unknown",
    style: "Taido & Mishima Karate",
    bio: "Meet Reina, the mysterious fighter who uses lightning-quick moves to overwhelm anyone who dares face her. Other than the fact she's a student of the Mishima Polytechnical School, everything else about her is shrouded in mystery."
  },
  "Shaheen": {
    title: "Desert Falcon",
    country: "Saudi Arabia",
    style: "Military Grappling",
    bio: "A bodyguard who seeks justice and truth behind the suspicious death of his close friend."
  },
  "Steve": {
    title: "Counter-Punching Prodigy",
    country: "United Kingdom",
    style: "Boxing",
    bio: "A world-champion boxer who fights using rapid weaving, slips, and heavy counter-hooks."
  },
  "Victor": {
    title: "Refined Founder",
    country: "France",
    style: "Super Spy CQB & Blades",
    bio: "A classy founder of the UN forces. He uses high-tech active swords, pistols, and teleportation."
  },
  "Yoshimitsu": {
    title: "Space Ninja",
    country: "Japan",
    style: "Manji Ninjutsu",
    bio: "Leader of the Manji Clan. He fights using two swords, flying stances, and funny self-healing tricks."
  },
  "Zafina": {
    title: "Stargazer",
    country: "Egypt",
    style: "Ancient Assassination Arts",
    bio: "A spiritual protector who sealed the evil spirit Azazel in her left hand to save the world."
  }
};

function CharacterHeaderCard({ game, char }) {
  const imgUrl = game === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : null;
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
            objectFit: "cover",
            objectPosition: "top",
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

  // Load combos instantly from static table — no API call needed
  const loadCombos = (game, character, control) => {
    const raw = (COMBOS_DB[game] && COMBOS_DB[game][character]) || [];
    // PS uses □△○✕  Xbox maps: □→X  △→Y  ○→B  ✕→A  L1→LB L2→LT R1→RB R2→RT
    if (control === "Xbox") {
      const map = {"□":"X","△":"Y","○":"B","✕":"A","L1":"LB","L2":"LT","R1":"RB","R2":"RT"};
      return raw.map(c => ({
        ...c,
        input: c.input.split(/(\s+|,)/).map(t => map[t] || t).join("")
      }));
    }
    return raw;
  };


  const [activeCategory, setActiveCategory] = useState("all");

  // Categories per game
  const GAME_CATS = {
    "Mortal Kombat 1":     [["all","Все"],["combo","Комбо"],["brutality","Бруталити"],["fatality","Фаталити"]],
    "Street Fighter 6":    [["all","Все"],["combo","Комбо"],["super","Супер-арты"]],
    "Tekken 8":            [["all","Все"],["combo","Комбо"],["rage","Rage Art"]],
    "Guilty Gear Strive":  [["all","Все"],["combo","Комбо"],["overdrive","Overdrive"]],
    "Dragon Ball FighterZ":[["all","Все"],["combo","Комбо"],["super","Суперы"]],
    "Fatal Fury: City of the Wolves":[["all","Все"],["combo","Комбо"],["rev_art","REV Arts"],["super","Супер"]],
  };

  const selectGame = (game) => { setSelectedGame(game); setSelectedChar(null); setCombos([]); setActiveCategory("all"); setScreen("chars"); };
  const selectChar = (char) => { setSelectedChar(char); setCombos(loadCombos(selectedGame, char, controlType)); setActiveCategory("all"); setScreen("combos"); };
  const switchControl = (type) => { setControlType(type); if (selectedChar) setCombos(loadCombos(selectedGame, selectedChar, type)); };

  const PSLegend = () => (
    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
      <PSSquare size={20}/><PSTriangle size={20}/><PSCircle size={20}/><PSCross size={20}/>
      <PSBumper label="L1" size={20}/><PSBumper label="L2" size={20}/>
      <PSBumper label="R1" size={20}/><PSBumper label="R2" size={20}/>
    </div>
  );
  const XboxLegend = () => (
    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
      <XboxA size={20}/><XboxB size={20}/><XboxX size={20}/><XboxY size={20}/>
      <XboxBumper label="LB" size={20}/><XboxBumper label="LT" size={20}/>
      <XboxBumper label="RB" size={20}/><XboxBumper label="RT" size={20}/>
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
            <button onClick={() => setScreen(screen === "combos" ? "chars" : "home")}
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
          {["PS", "Xbox"].map(type => (
            <button key={type} onClick={() => switchControl(type)} style={{
              flex: 1, padding: "7px 0", borderRadius: 6, border: "none", cursor: "pointer",
              fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: 1,
              background: controlType === type ? "linear-gradient(135deg, #e63b2e, #ff8c00)" : "transparent",
              color: controlType === type ? "#fff" : "#555", transition: "all 0.2s",
            }}>{type === "PS" ? "PlayStation" : "Xbox"}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 20px 40px" }}>
        {/* HOME */}
        {screen === "home" && (
          <div>
            <div style={{ color: "#666", fontSize: 13, marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Выбери файтинг</div>
            {Object.entries(FIGHTERS_DB).map(([game, info], i) => (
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
                const imgUrl = selectedGame === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : null;
                const d = CHAR_DATA[char] || { bg: ["#1a1a2e","#333"], icon: "🥷", label: char.slice(0,2).toUpperCase() };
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
              {controlType === "PS" ? <PSLegend /> : <XboxLegend />}
              <div style={{ fontSize: 11, color: "#444", marginTop: 6, fontFamily: "'Share Tech Mono', monospace" }}>, = кансел &nbsp;·&nbsp; + одновременно</div>
            </div>

            {/* Category tabs */}
            {selectedGame && GAME_CATS[selectedGame] && (
              <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 2 }}>
                {GAME_CATS[selectedGame].map(([key, label]) => {
                  const isActive = activeCategory === key;
                  const catColors = { combo: "#e63b2e", brutality: "#9333ea", fatality: "#dc2626", super: "#f59e0b", rage: "#ef4444", overdrive: "#06b6d4" };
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
