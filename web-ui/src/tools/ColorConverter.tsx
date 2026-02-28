import { useState, useMemo } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = hex.replace(/^#/, "").match(/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return null;
  return {
    r: parseInt(m[1], 16),
    g: parseInt(m[2], 16),
    b: parseInt(m[3], 16),
  };
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function ColorConverter() {
  const { t } = useI18n();
  const [input, setInput] = useState("#ff6600");

  const parsed = useMemo(() => {
    const rgb = hexToRgb(input);
    if (!rgb) return null;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    return {
      hex: input.startsWith("#") ? input : `#${input}`,
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    };
  }, [input]);

  const validHex = parsed?.hex ?? "#000000";

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("colorConverter.title")}</h2>
        <p>{t("colorConverter.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("colorConverter.hexLabel")}</label>
        <div className="row" style={{ gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="#ff6600"
            style={{ fontFamily: "var(--mono)", flex: 1, minWidth: 120 }}
          />
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 4,
              backgroundColor: validHex,
              border: "1px solid var(--border)",
            }}
          />
        </div>
      </div>
      {parsed && (
        <div className="card col">
          <label className="label">{t("colorConverter.resultLabel")}</label>
          <div className="col" style={{ gap: 8 }}>
            {[
              { key: "hex", label: "HEX", value: parsed.hex },
              { key: "rgb", label: "RGB", value: parsed.rgb },
              { key: "hsl", label: "HSL", value: parsed.hsl },
            ].map(({ key, label, value }) => (
              <div
                key={key}
                className="row"
                style={{ gap: 8, alignItems: "center", flexWrap: "wrap" }}
              >
                <span
                  style={{
                    width: 40,
                    color: "var(--text-muted)",
                    fontSize: 12,
                  }}
                >
                  {label}
                </span>
                <code style={{ fontFamily: "var(--mono)", fontSize: 13, flex: 1 }}>
                  {value}
                </code>
                <button
                  className="btn-secondary btn-small"
                  onClick={() => copyToClipboard(value)}
                >
                  {t("common.copy")}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
