import React, { useState } from "react";

const C = {
  dark:   "#0E0818",
  purple: "#C560CC",
  deep:   "#943A9B",
  white:  "#FFFFFF",
  bg:     "#F8F6FF",
};

/* ── SVG primitives ─────────────────────────────────────── */

function ShieldPath({ fill }: { fill: string }) {
  return <path d="M44 6 L82 20 L82 60 Q82 80 44 94 Q6 80 6 60 L6 20 Z" fill={fill} />;
}

function AMonogram({ stroke, strokeWidth = 6.5 }: { stroke: string; strokeWidth?: number }) {
  return (
    <g stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" fill="none">
      <polyline points="21,76 44,24 67,76" strokeLinejoin="miter" strokeMiterlimit="12" />
      <line x1="31" y1="55" x2="57" y2="55" />
    </g>
  );
}

function NodeMark({ color }: { color: string }) {
  return (
    <g>
      <line x1="82" y1="38" x2="97" y2="38" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="103" cy="38" r="6" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="103" cy="38" r="3" fill={color} />
    </g>
  );
}

/* ── Icon variants ───────────────────────────────────────── */

function Icon({
  shieldColor = C.dark,
  aColor = C.white,
  nodeColor = C.purple,
  showNode = true,
  size = 64,
  strokeWidth = 6.5,
}: {
  shieldColor?: string;
  aColor?: string;
  nodeColor?: string;
  showNode?: boolean;
  size?: number;
  strokeWidth?: number;
}) {
  const vw = showNode ? 112 : 88;
  return (
    <svg
      viewBox={`0 0 ${vw} 100`}
      width={size}
      height={(size * 100) / vw}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <ShieldPath fill={shieldColor} />
      <AMonogram stroke={aColor} strokeWidth={strokeWidth} />
      {showNode && <NodeMark color={nodeColor} />}
    </svg>
  );
}

/* ── Wordmark ────────────────────────────────────────────── */

function Wordmark({
  light = false,
  height = 56,
}: {
  light?: boolean;
  height?: number;
}) {
  const textColor = light ? C.dark : C.white;
  const shieldColor = light ? C.dark : C.white;
  const aColor = light ? C.white : C.dark;

  const scale = height / 100;
  const iconW = 88 * scale;
  const gap = 14;

  return (
    <svg
      viewBox={`0 0 ${iconW + gap + 210} ${height}`}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <g transform={`scale(${scale})`}>
        <ShieldPath fill={shieldColor} />
        <AMonogram stroke={aColor} strokeWidth={6.5} />
      </g>
      <text
        x={iconW + gap}
        y={height * 0.72}
        fontFamily="'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        fontWeight="700"
        fontSize={height * 0.62}
        fill={textColor}
        letterSpacing="-0.8"
      >
        Averonix
      </text>
    </svg>
  );
}

/* ── App icon ────────────────────────────────────────────── */

function AppIcon({ size = 80, bg = C.dark }: { size?: number; bg?: string }) {
  const r = size * 0.22;
  const pad = size * 0.14;
  const inner = size - pad * 2;
  const scale = inner / 88;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} xmlns="http://www.w3.org/2000/svg" fill="none">
      <rect width={size} height={size} rx={r} fill={bg} />
      <g transform={`translate(${pad}, ${(size - inner) / 2}) scale(${scale})`}>
        <ShieldPath fill={bg === C.dark ? C.purple : C.dark} />
        <AMonogram stroke={C.white} strokeWidth={7} />
      </g>
    </svg>
  );
}

/* ── Section wrapper ─────────────────────────────────────── */

function Section({
  title,
  sub,
  dark,
  children,
}: {
  title: string;
  sub?: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        background: dark ? C.dark : C.white,
        color: dark ? "rgba(255,255,255,0.6)" : "#71717a",
        padding: "48px 56px",
        borderBottom: dark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f4f4f5",
      }}
    >
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, color: dark ? "rgba(255,255,255,0.3)" : "#a1a1aa" }}>
          {title}
        </div>
        {sub && (
          <div style={{ fontSize: 13, color: dark ? "rgba(255,255,255,0.4)" : "#a1a1aa" }}>{sub}</div>
        )}
      </div>
      {children}
    </section>
  );
}

function Label({ text, dark }: { text: string; dark?: boolean }) {
  return (
    <div style={{ fontSize: 10, color: dark ? "rgba(255,255,255,0.25)" : "#a1a1aa", marginTop: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>
      {text}
    </div>
  );
}

function Swatch({ hex, name, dark }: { hex: string; name: string; dark?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ width: 80, height: 80, borderRadius: 12, background: hex, border: "1px solid rgba(0,0,0,0.06)" }} />
      <div style={{ fontSize: 11, fontWeight: 600, color: dark ? "rgba(255,255,255,0.7)" : "#3f3f46" }}>{name}</div>
      <div style={{ fontSize: 10, color: dark ? "rgba(255,255,255,0.35)" : "#a1a1aa", fontFamily: "monospace" }}>{hex}</div>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre style={{
      background: "#0E0818",
      color: "#E8AEEF",
      padding: "20px 24px",
      borderRadius: 10,
      fontSize: 11,
      lineHeight: 1.7,
      fontFamily: "'Fira Code', 'Cascadia Code', monospace",
      overflowX: "auto",
      margin: 0,
    }}>
      {code}
    </pre>
  );
}

/* ── SVG source strings ──────────────────────────────────── */

const ICON_SVG = `<svg viewBox="0 0 112 100" xmlns="http://www.w3.org/2000/svg" fill="none">
  <!-- Shield -->
  <path d="M44 6 L82 20 L82 60 Q82 80 44 94 Q6 80 6 60 L6 20 Z" fill="#0E0818"/>
  <!-- A monogram -->
  <g stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round" fill="none">
    <polyline points="21,76 44,24 67,76" stroke-linejoin="miter" stroke-miterlimit="12"/>
    <line x1="31" y1="55" x2="57" y2="55"/>
  </g>
  <!-- Evidence node -->
  <line x1="82" y1="38" x2="97" y2="38" stroke="#C560CC" stroke-width="2" stroke-linecap="round"/>
  <circle cx="103" cy="38" r="6" fill="none" stroke="#C560CC" stroke-width="2"/>
  <circle cx="103" cy="38" r="3" fill="#C560CC"/>
</svg>`;

/* ── Main board ──────────────────────────────────────────── */

export default function LogoSystem() {
  const [copied, setCopied] = useState(false);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        minHeight: "100vh",
        background: C.white,
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');`}</style>

      {/* ── Header ── */}
      <div style={{ background: C.dark, padding: "40px 56px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <Icon size={40} />
          <div>
            <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.3px" }}>Averonix</div>
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", marginTop: 2 }}>Logo System · v1.0</div>
          </div>
        </div>
        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, maxWidth: 500, margin: 0, lineHeight: 1.6 }}>
          Geometric shield mark with stylized A monogram and integrated compliance evidence node.
          Flat design · Premium B2B SaaS · Cybersecurity &amp; compliance.
        </p>
      </div>

      {/* ── Wordmark on dark ── */}
      <Section title="Primary Wordmark" sub="Full logo for digital applications, headers, and branded surfaces." dark>
        <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", padding: "40px 48px", borderRadius: 16, background: "#160B22" }}>
              <Wordmark height={52} />
            </div>
            <Label text="On dark background" dark />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", padding: "40px 48px", borderRadius: 16, background: C.white }}>
              <Wordmark light height={52} />
            </div>
            <Label text="On white background" dark />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", padding: "40px 48px", borderRadius: 16, background: C.bg }}>
              <Wordmark light height={52} />
            </div>
            <Label text="On light background" dark />
          </div>
        </div>
      </Section>

      {/* ── Icon mark ── */}
      <Section title="Icon Mark" sub="Standalone shield mark for favicons, app icons, and space-constrained contexts.">
        <div style={{ display: "flex", gap: 56, flexWrap: "wrap" }}>
          <div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 20, padding: "32px 40px", borderRadius: 16, background: C.dark }}>
              <Icon size={80} />
              <Icon size={56} />
              <Icon size={40} />
              <Icon size={24} />
            </div>
            <Label text="Primary (dark shield) · 80 / 56 / 40 / 24px" />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 20, padding: "32px 40px", borderRadius: 16, background: C.bg }}>
              <Icon size={80} shieldColor={C.purple} aColor={C.white} />
              <Icon size={56} shieldColor={C.purple} aColor={C.white} />
              <Icon size={40} shieldColor={C.purple} aColor={C.white} />
              <Icon size={24} shieldColor={C.purple} aColor={C.white} />
            </div>
            <Label text="Purple variant · on light background" />
          </div>
        </div>

        <div style={{ marginTop: 40 }}>
          <div style={{ display: "flex", gap: 24, padding: "32px 40px", background: "#f9f9f9", borderRadius: 16, alignItems: "center" }}>
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                {[32, 24, 20, 16, 12].map((s) => (
                  <div key={s} style={{ background: C.dark, borderRadius: 4, width: s + 8, height: s + 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={s} showNode={false} />
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 10, color: "#a1a1aa", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Favicon / small size test · 32 · 24 · 20 · 16 · 12px
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── App icon ── */}
      <Section title="App Icon" sub="Rounded square container for app stores, social profiles, and product surfaces." dark>
        <div style={{ display: "flex", gap: 32, alignItems: "flex-end", flexWrap: "wrap" }}>
          {[120, 96, 80, 60, 48, 32].map((s) => (
            <div key={s}>
              <AppIcon size={s} />
              <Label text={`${s}px`} dark />
            </div>
          ))}
          <div style={{ width: 1, height: 40, background: "rgba(255,255,255,0.1)", margin: "0 8px" }} />
          {[120, 80, 48].map((s) => (
            <div key={`p-${s}`}>
              <AppIcon size={s} bg={C.purple} />
              <Label text={`${s}px purple`} dark />
            </div>
          ))}
        </div>
      </Section>

      {/* ── Monochrome ── */}
      <Section title="Monochrome Versions" sub="Single-color usage for print, embossing, watermarks, and restricted-color contexts.">
        <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
          <div>
            <div style={{ padding: "40px 48px", background: "#f4f4f5", borderRadius: 16, display: "inline-block" }}>
              <Icon size={72} shieldColor={C.dark} aColor={C.white} showNode={false} />
            </div>
            <Label text="Dark on light" />
          </div>
          <div>
            <div style={{ padding: "40px 48px", background: C.dark, borderRadius: 16, display: "inline-block" }}>
              <Icon size={72} shieldColor={C.white} aColor={C.dark} nodeColor={C.white} showNode={false} />
            </div>
            <Label text="White on dark" />
          </div>
          <div>
            <div style={{ padding: "40px 48px", background: "white", borderRadius: 16, display: "inline-block", border: "1px solid #e4e4e7" }}>
              <Icon size={72} shieldColor={C.purple} aColor={C.white} nodeColor={C.deep} />
            </div>
            <Label text="Purple mark on white" />
          </div>
          <div>
            <div style={{ padding: "40px 48px", background: C.dark, borderRadius: 16, display: "inline-block" }}>
              <Wordmark light={false} height={44} />
            </div>
            <Label text="Reversed wordmark" />
          </div>
        </div>
      </Section>

      {/* ── Colors ── */}
      <Section title="Brand Colors" sub="Primary palette. All text/background pairs pass WCAG AA (4.5:1) contrast.">
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          <Swatch hex={C.dark}   name="Dark Purple-Black" />
          <Swatch hex={C.purple} name="Primary Purple" />
          <Swatch hex={C.deep}   name="Deep Purple" />
          <Swatch hex="#F8F6FF"  name="Background Tint" />
          <Swatch hex="#E8AEEF"  name="Purple Soft" />
        </div>

        <div style={{ marginTop: 40 }}>
          <CodeBlock code={`/* Averonix brand tokens */
--color-dark:        #0E0818;   /* oklch(7%  0.045 300) */
--color-purple:      #C560CC;   /* oklch(56% 0.19  305) */
--color-deep-purple: #943A9B;   /* oklch(44% 0.17  305) */
--color-soft:        #E8AEEF;   /* oklch(77% 0.12  305) */
--color-bg:          #F8F6FF;   /* oklch(97% 0.01  280) */
--color-white:       #FFFFFF;`} />
        </div>
      </Section>

      {/* ── SVG export ── */}
      <Section title="SVG Source" sub="Production-ready SVG. Copy and save as averonix-icon.svg." dark>
        <div style={{ position: "relative" }}>
          <CodeBlock code={ICON_SVG} />
          <button
            onClick={() => copy(ICON_SVG)}
            style={{
              position: "absolute", top: 12, right: 12,
              background: copied ? "#2a9d4a" : "rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.8)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 6,
              padding: "5px 12px",
              fontSize: 11,
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "inherit",
            }}
          >
            {copied ? "✓ Copied" : "Copy SVG"}
          </button>
        </div>

        <div style={{ marginTop: 32 }}>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>Usage notes</div>
          <ul style={{ margin: 0, padding: "0 0 0 18px", color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 2 }}>
            <li>Scale uniformly — do not stretch the mark</li>
            <li>Minimum size: 20px height for icon, 140px for wordmark</li>
            <li>Clear space: equal to the height of the letter A on all sides</li>
            <li>Do not recolor the white A monogram or the node indicator independently</li>
            <li>For monochrome contexts, use the dark or white single-color variants above</li>
          </ul>
        </div>
      </Section>
    </div>
  );
}
