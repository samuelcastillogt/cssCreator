"use client";

import { useMemo, useState } from "react";

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const normalized =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;

  if (normalized.length !== 6) return `rgba(0, 0, 0, ${alpha})`;

  const value = Number.parseInt(normalized, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
}

export default function BoxShadowStudio() {
  const [offsetX, setOffsetX] = useState(16);
  const [offsetY, setOffsetY] = useState(18);
  const [blur, setBlur] = useState(30);
  const [spread, setSpread] = useState(-4);
  const [opacity, setOpacity] = useState(0.38);
  const [lightOpacity, setLightOpacity] = useState(0.8);
  const [radius, setRadius] = useState(20);
  const [distance, setDistance] = useState(14);
  const [shadowColor, setShadowColor] = useState("#123052");
  const [surfaceColor, setSurfaceColor] = useState("#d4dbe4");
  const [inset, setInset] = useState(false);
  const [neumorphism, setNeumorphism] = useState(false);
  const [copied, setCopied] = useState(false);

  const boxShadowValue = useMemo(() => {
    const insetPrefix = inset ? "inset " : "";

    if (neumorphism) {
      const shadowDark = `${insetPrefix}${distance}px ${distance}px ${blur}px ${hexToRgba(shadowColor, opacity)}`;
      const shadowLight = `${insetPrefix}${-distance}px ${-distance}px ${blur}px rgba(255, 255, 255, ${lightOpacity.toFixed(2)})`;
      return `${shadowLight}, ${shadowDark}`;
    }

    return `${insetPrefix}${offsetX}px ${offsetY}px ${blur}px ${spread}px ${hexToRgba(shadowColor, opacity)}`;
  }, [
    blur,
    distance,
    inset,
    lightOpacity,
    neumorphism,
    offsetX,
    offsetY,
    opacity,
    shadowColor,
    spread,
  ]);

  const cssOutput = useMemo(
    () =>
      `background: ${surfaceColor};\nborder-radius: ${radius}px;\nbox-shadow: ${boxShadowValue};`,
    [boxShadowValue, radius, surfaceColor],
  );

  const previewStyle = useMemo(
    () => ({
      background: surfaceColor,
      borderRadius: `${radius}px`,
      boxShadow: boxShadowValue,
    }),
    [boxShadowValue, radius, surfaceColor],
  );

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
          <h1>Box Shadow Studio</h1>
          <p>Sombras consistentes listas para producción</p>
        </header>

        <div className="retro-bars" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={`shadow-bar-${i}`} style={{ animationDelay: `${i * 65}ms` }} />
          ))}
        </div>

        <div className="retro-grid">
          <div className="retro-controls">
            <label className="retro-inline-toggle">
              <input
                type="checkbox"
                checked={neumorphism}
                onChange={(e) => setNeumorphism(e.target.checked)}
              />
              Neomorfismo
            </label>

            <label className="retro-inline-toggle">
              <input
                type="checkbox"
                checked={inset}
                onChange={(e) => setInset(e.target.checked)}
              />
              Inset
            </label>

            {!neumorphism && (
              <>
                <label>
                  Offset X ({offsetX}px)
                  <input
                    type="range"
                    min={-80}
                    max={80}
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                  />
                </label>

                <label>
                  Offset Y ({offsetY}px)
                  <input
                    type="range"
                    min={-80}
                    max={80}
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                  />
                </label>

                <label>
                  Spread ({spread}px)
                  <input
                    type="range"
                    min={-40}
                    max={60}
                    value={spread}
                    onChange={(e) => setSpread(Number(e.target.value))}
                  />
                </label>
              </>
            )}

            {neumorphism && (
              <label>
                Distancia ({distance}px)
                <input
                  type="range"
                  min={4}
                  max={40}
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                />
              </label>
            )}

            <label>
              Blur ({blur}px)
              <input
                type="range"
                min={0}
                max={120}
                value={blur}
                onChange={(e) => setBlur(Number(e.target.value))}
              />
            </label>

            <label>
              Opacidad sombra ({opacity.toFixed(2)})
              <input
                type="range"
                min={0.05}
                max={1}
                step={0.01}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
              />
            </label>

            {neumorphism && (
              <label>
                Luz ({lightOpacity.toFixed(2)})
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.01}
                  value={lightOpacity}
                  onChange={(e) => setLightOpacity(Number(e.target.value))}
                />
              </label>
            )}

            <label>
              Radius ({radius}px)
              <input
                type="range"
                min={0}
                max={54}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
              />
            </label>

            <div className="retro-color-list">
              <label>
                Color sombra
                <div className="retro-color-row">
                  <input
                    type="color"
                    value={shadowColor}
                    onChange={(e) => setShadowColor(e.target.value)}
                  />
                  <input
                    type="text"
                    value={shadowColor}
                    onChange={(e) => setShadowColor(e.target.value)}
                    maxLength={7}
                  />
                </div>
              </label>

              <label>
                Color superficie
                <div className="retro-color-row">
                  <input
                    type="color"
                    value={surfaceColor}
                    onChange={(e) => setSurfaceColor(e.target.value)}
                  />
                  <input
                    type="text"
                    value={surfaceColor}
                    onChange={(e) => setSurfaceColor(e.target.value)}
                    maxLength={7}
                  />
                </div>
              </label>
            </div>
          </div>

          <div className="retro-preview-wrap">
            <div className="shadow-preview-stage">
              <div className="shadow-preview-box" style={previewStyle} />
            </div>
          </div>
        </div>

        <div className="retro-output">
          <label htmlFor="shadow-css-output">Salida CSS</label>
          <div className="retro-output-field">
            <textarea id="shadow-css-output" value={cssOutput} readOnly />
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
