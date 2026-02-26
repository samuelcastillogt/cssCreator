"use client";

import { useMemo, useState } from "react";

type Entry = { key: string; value: string | number };

const unsupportedProps = new Set([
  "box-shadow",
  "text-shadow",
  "filter",
  "backdrop-filter",
  "animation",
  "transition",
]);

const defaultCss = `.panel {
  background-color: #10151f;
  color: #e9edf5;
  padding: 24px 16px;
  border-radius: 12px;
  margin: 12px 8px;
  font-size: 16px;
}`;

function toCamelCase(prop: string): string {
  return prop.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
}

function normalizeScalar(value: string): string | number {
  const pxMatch = value.match(/^(-?\d*\.?\d+)px$/i);
  if (pxMatch) {
    return Number(pxMatch[1]);
  }

  const numericMatch = value.match(/^(-?\d*\.?\d+)$/);
  if (numericMatch) {
    return Number(numericMatch[1]);
  }

  return value;
}

function expandBoxModel(property: string, rawValue: string): Entry[] | null {
  const tokens = rawValue
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length <= 1) {
    return null;
  }

  const values = tokens.map((token) => normalizeScalar(token));

  const getValue = (index: number) => values[index] ?? values[0];
  const [top, right, bottom, left] = (() => {
    switch (tokens.length) {
      case 2:
        return [getValue(0), getValue(1), getValue(0), getValue(1)];
      case 3:
        return [getValue(0), getValue(1), getValue(2), getValue(1)];
      default:
        return [getValue(0), getValue(1), getValue(2), getValue(3)];
    }
  })();

  return [
    { key: `${property}Top`, value: top },
    { key: `${property}Right`, value: right },
    { key: `${property}Bottom`, value: bottom },
    { key: `${property}Left`, value: left },
  ];
}

function stringifyEntries(entries: Entry[]): string {
  if (!entries.length) {
    return "{}";
  }

  const lines = entries.map(({ key, value }) => {
    const formattedValue =
      typeof value === "number" ? value : `'${String(value).replace(/'/g, "\\'")}'`;
    return `${key}: ${formattedValue},`;
  });

  return `{
    ${lines.join("\n    ")}
  }`;
}

function convertCssToStyleSheet(input: string) {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!input.trim()) {
    return { styleName: "root", styleBlock: "{}", errors: ["Ingresa reglas CSS para iniciar"], warnings };
  }

  const selectorMatch = input.match(/([.#]?[A-Za-z0-9_-]+)\s*\{/);
  const styleName = selectorMatch ? selectorMatch[1].replace(/^[.#]/, "") || "root" : "root";

  const blockMatch = input.match(/\{([\s\S]*?)\}/);
  const block = blockMatch ? blockMatch[1] : input;

  const rawLines = block
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split(/;/)
    .map((line) => line.trim())
    .filter(Boolean);

  const entries: Entry[] = [];

  rawLines.forEach((line) => {
    const colonIndex = line.indexOf(":");
    if (colonIndex === -1) {
      errors.push(`No se reconoce la declaración: "${line}"`);
      return;
    }

    const rawProp = line.slice(0, colonIndex).trim().toLowerCase();
    const rawValue = line.slice(colonIndex + 1).trim();

    if (!rawProp) {
      return;
    }

    if (unsupportedProps.has(rawProp)) {
      warnings.push(`Propiedad no soportada en React Native: ${rawProp}`);
      return;
    }

    if (/%/.test(rawValue)) {
      warnings.push(`Los porcentajes no tienen equivalencia directa: ${rawProp}: ${rawValue}`);
    }

    if ((rawProp === "margin" || rawProp === "padding") && /\s/.test(rawValue.trim())) {
      const expanded = expandBoxModel(rawProp, rawValue);
      if (expanded) {
        entries.push(...expanded);
        return;
      }
    }

    const property = toCamelCase(rawProp);
    const value = normalizeScalar(rawValue);
    entries.push({ key: property, value });
  });

  return {
    styleName,
    styleBlock: stringifyEntries(entries),
    errors,
    warnings,
  };
}

export default function ReactNativeConverter() {
  const [cssInput, setCssInput] = useState(defaultCss);
  const [copied, setCopied] = useState(false);

  const conversion = useMemo(() => convertCssToStyleSheet(cssInput), [cssInput]);

  const output = `import { StyleSheet } from "react-native";\n\nexport const styles = StyleSheet.create({\n  ${conversion.styleName}: ${conversion.styleBlock}\n});`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="retro-shell">
      <section className="retro-card converter-card">
        <header className="retro-header">
          <h1>CSS a React Native</h1>
          <p>Convierte declaraciones clásicas en estructuras StyleSheet.create</p>
        </header>

        <div className="converter-grid">
          <div className="converter-panel">
            <label htmlFor="css-input">CSS de origen</label>
            <textarea
              id="css-input"
              value={cssInput}
              onChange={(event) => setCssInput(event.target.value)}
              spellCheck={false}
            />
            <div className="converter-hint">
              Pega reglas simples (propiedad: valor;) o incluye la clase completa. Las unidades en px se transforman a
              números.
            </div>
          </div>

          <div className="converter-panel">
            <label htmlFor="rn-output">Salida StyleSheet</label>
            <pre id="rn-output" className="converter-output">
              {output}
            </pre>
            <button type="button" className="retro-copy converter-copy" onClick={handleCopy}>
              {copied ? "Copiado" : "Copiar"}
            </button>
          </div>
        </div>

        {(conversion.errors.length > 0 || conversion.warnings.length > 0) && (
          <div className="converter-messages" role="status">
            {conversion.errors.map((error) => (
              <p key={`error-${error}`} className="converter-error">
                {error}
              </p>
            ))}
            {conversion.warnings.map((warning) => (
              <p key={`warning-${warning}`} className="converter-warning">
                {warning}
              </p>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
