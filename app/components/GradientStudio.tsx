"use client";

import { useMemo, useState } from "react";

type GradientMode = "linear" | "radial" | "conic";

function buildGradient(
  mode: GradientMode,
  colors: string[],
  angle: number,
): string {
  const active = colors.filter(Boolean);
  if (active.length < 2) return "";

  if (mode === "radial") {
    return `radial-gradient(circle, ${active.join(", ")})`;
  }

  if (mode === "conic") {
    return `conic-gradient(from ${angle}deg, ${active.join(", ")})`;
  }

  return `linear-gradient(${angle}deg, ${active.join(", ")})`;
}

export default function GradientStudio() {
  const [mode, setMode] = useState<GradientMode>("linear");
  const [colorCount, setColorCount] = useState<2 | 3>(2);
  const [angle, setAngle] = useState(90);
  const [colors, setColors] = useState(["#31d1b4", "#1f3c88", "#f4b400"]);
  const [copied, setCopied] = useState(false);

  const activeColors = colors.slice(0, colorCount);

  const gradientValue = useMemo(
    () => buildGradient(mode, activeColors, angle),
    [mode, activeColors, angle],
  );

  const cssOutput = useMemo(() => {
    const fallback = activeColors[0];
    return `background: ${fallback};\nbackground: ${gradientValue};`;
  }, [activeColors, gradientValue]);

  const previewStyle = useMemo(
    () => ({ background: gradientValue || activeColors[0] }),
    [gradientValue, activeColors],
  );

  const handleColorChange = (index: number, value: string) => {
    setColors((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(cssOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="retro-shell">
      <section className="retro-card">
        <header className="retro-header">
          <h1>Gradient Studio</h1>
          <p>Gradientes precisos para interfaces serias</p>
        </header>

        <div className="retro-bars" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={`bar-${i}`} style={{ animationDelay: `${i * 70}ms` }} />
          ))}
        </div>

        <div className="retro-grid">
          <div className="retro-controls">
            <label>
              Tipo
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as GradientMode)}
              >
                <option value="linear">Linear</option>
                <option value="radial">Radial</option>
                <option value="conic">Conic</option>
              </select>
            </label>

            <label>
              Colores
              <select
                value={colorCount}
                onChange={(e) => setColorCount(Number(e.target.value) as 2 | 3)}
              >
                <option value={2}>2 colores</option>
                <option value={3}>3 colores</option>
              </select>
            </label>

            {mode !== "radial" && (
              <label>
                Angulo ({angle}deg)
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                />
              </label>
            )}

            <div className="retro-color-list">
              {activeColors.map((value, index) => (
                <label key={`color-${index}`}>
                  Color {index + 1}
                  <div className="retro-color-row">
                    <input
                      type="color"
                      value={value}
                      onChange={(e) => handleColorChange(index, e.target.value)}
                    />
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => handleColorChange(index, e.target.value)}
                      maxLength={7}
                    />
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="retro-preview-wrap">
            <div className="retro-preview" style={previewStyle} />
          </div>
        </div>

        <div className="retro-output">
          <label htmlFor="css-output">Salida CSS</label>
          <div className="retro-output-field">
            <textarea id="css-output" value={cssOutput} readOnly />
            <button
              type="button"
              className="retro-copy"
              onClick={copyCss}
              aria-label="Copiar CSS"
              title="Copiar CSS"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 1H6C4.9 1 4 1.9 4 3v12h2V3h10V1zm3 4H10C8.9 5 8 5.9 8 7v14c0 1.1.9 2 2 2h9c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H10V7h9v14z" />
              </svg>
              <span>{copied ? "Copiado" : "Copiar"}</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
