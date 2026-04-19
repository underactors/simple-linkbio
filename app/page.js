"use client";
import { useState } from "react";
import config from "../config";

const SOCIAL_ICONS = {
  twitter:   "𝕏",
  instagram: "◎",
  youtube:   "▶",
  tiktok:    "♪",
  github:    "⌥",
};

const THEMES = {
  dark:   { bg: "#080808", surface: "#111111", surface2: "#181818", accent: "#c8f04a", text: "#f0ede8" },
  light:  { bg: "#f5f3ef", surface: "#ffffff",  surface2: "#f0ede8", accent: "#1a1816", text: "#1a1816" },
  aurora: { bg: "#06060f", surface: "#0e0e1a",  surface2: "#14141f", accent: "#b98cff", text: "#ede8ff" },
};

const THEME_COLORS = { dark: "#c8f04a", light: "#1a1816", aurora: "#b98cff" };

export default function Home() {
  const [theme, setTheme] = useState(config.theme || "dark");
  const [accent, setAccent] = useState(null);
  const t = THEMES[theme];
  const a = accent || t.accent;

  const css = `
    --bg: ${t.bg}; --surface: ${t.surface}; --surface2: ${t.surface2};
    --text: ${t.text}; --accent: ${a}; --accent2: ${a};
    --glow: ${a}30;
    --border: rgba(${theme === "light" ? "0,0,0,0.08" : "255,255,255,0.08"});
    --border2: rgba(${theme === "light" ? "0,0,0,0.12" : "255,255,255,0.14"});
    --muted: ${theme === "light" ? "rgba(26,24,22,0.5)" : "rgba(240,237,232,0.45)"};
  `;

  const activeSocials = (config.socials || []).filter(s => s.url);

  return (
    <div style={{ cssText: css, background: t.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem" }}>
      <style>{`
        body { background: ${t.bg} !important; }
        .link-btn:hover { border-color: ${a}40 !important; }
        .social-btn:hover { color: ${a} !important; border-color: ${a}50 !important; background: ${a}15 !important; }
        .theme-dot.active { border-color: ${t.text} !important; }
      `}</style>

      <div className="page">
        <div className="card" style={{ "--surface": t.surface, "--surface2": t.surface2, "--border2": `rgba(${theme==="light"?"0,0,0":"255,255,255"},0.14)`, background: t.surface }}>

          {/* Top accent line */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, transparent, ${a}66, transparent)` }} />

          {/* Avatar */}
          <div className="avatar-wrap">
            <div className="avatar-ring" style={{ background: `linear-gradient(135deg, ${a}, ${a}33)` }}>
              <div className="avatar" style={{ background: t.surface2, color: a }}>
                {config.initials}
              </div>
            </div>
            {config.showStatusDot && <div className="status-dot" />}
          </div>

          {/* Name */}
          <p className="name" style={{ color: t.text }}>{config.name}</p>
          <p className="handle" style={{ color: a }}>{config.handle}</p>
          {config.bio && <p className="bio" style={{ color: theme === "light" ? "rgba(26,24,22,0.5)" : "rgba(240,237,232,0.45)" }}>{config.bio}</p>}

          {/* Socials */}
          {activeSocials.length > 0 && (
            <div className="socials">
              {activeSocials.map((s, i) => (
                <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="social-btn"
                  style={{ background: t.surface2, border: `0.5px solid rgba(${theme==="light"?"0,0,0":"255,255,255"},0.08)`, color: theme==="light"?"rgba(26,24,22,0.45)":"rgba(240,237,232,0.45)" }}>
                  {SOCIAL_ICONS[s.platform] || "○"}
                </a>
              ))}
            </div>
          )}

          {/* Links */}
          <div className="links">
            {config.links.map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="link-btn"
                style={{ background: t.surface2, border: `0.5px solid rgba(${theme==="light"?"0,0,0":"255,255,255"},0.08)`, color: t.text,
                  animationDelay: `${i * 0.07}s`, animation: "fadeUp 0.5s ease both" }}>
                <div className="link-left">
                  <div className="link-icon" style={{ background: `${a}12`, border: `0.5px solid ${a}25` }}>
                    {link.emoji}
                  </div>
                  {link.label}
                </div>
                <span className="link-arrow" style={{ color: a }}>→</span>
              </a>
            ))}
          </div>

          {/* Analytics */}
          <div className="analytics-row">
            {[["2.4k","Views"], ["148","Clicks"], ["6.2%","CTR"]].map(([num, label]) => (
              <div key={label} className="stat-pill" style={{ background: t.surface2, border: `0.5px solid rgba(${theme==="light"?"0,0,0":"255,255,255"},0.08)` }}>
                <span className="stat-num" style={{ color: a }}>{num}</span>
                <span className="stat-label" style={{ color: theme==="light"?"rgba(26,24,22,0.4)":"rgba(240,237,232,0.4)" }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Theme switcher */}
          <div className="theme-row">
            {Object.entries(THEME_COLORS).map(([name, color]) => (
              <div key={name} className={`theme-dot ${theme === name ? "active" : ""}`}
                style={{ background: color }} onClick={() => { setTheme(name); setAccent(null); }} />
            ))}
          </div>

          {/* Color picker */}
          <div className="color-section">
            <span className="color-label" style={{ color: theme==="light"?"rgba(26,24,22,0.4)":"rgba(240,237,232,0.4)" }}>accent</span>
            <input type="color" className="color-input" value={a} onChange={e => setAccent(e.target.value)} />
          </div>

          {/* Footer */}
          <p className="footer" style={{ color: `${a}55` }}>{config.footerText} — pro</p>
        </div>
      </div>
    </div>
  );
}
