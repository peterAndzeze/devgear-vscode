import { useState, useMemo } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

export function CssShadow() {
  const { t } = useI18n();
  const [offsetX, setOffsetX] = useState(4);
  const [offsetY, setOffsetY] = useState(4);
  const [blur, setBlur] = useState(12);
  const [spread, setSpread] = useState(0);
  const [color, setColor] = useState("#00000040");
  const [inset, setInset] = useState(false);

  const css = useMemo(() => {
    const parts = [offsetX, offsetY, blur, spread, color];
    if (inset) parts.unshift("inset");
    return `box-shadow: ${parts.join(" ")};`;
  }, [offsetX, offsetY, blur, spread, color, inset]);

  const previewStyle = useMemo(
    () => ({
      boxShadow: inset
        ? `inset ${offsetX}px ${offsetY}px ${blur}px ${spread}px ${color}`
        : `${offsetX}px ${offsetY}px ${blur}px ${spread}px ${color}`,
    }),
    [offsetX, offsetY, blur, spread, color, inset]
  );

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("cssShadow.title")}</h2>
        <p>{t("cssShadow.description")}</p>
      </div>
      <div className="card col">
        <label className="label">offsetX (-50 ~ 50)</label>
        <input
          type="range"
          min={-50}
          max={50}
          value={offsetX}
          onChange={(e) => setOffsetX(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{offsetX}px</span>
      </div>
      <div className="card col">
        <label className="label">offsetY (-50 ~ 50)</label>
        <input
          type="range"
          min={-50}
          max={50}
          value={offsetY}
          onChange={(e) => setOffsetY(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{offsetY}px</span>
      </div>
      <div className="card col">
        <label className="label">blur (0 ~ 100)</label>
        <input
          type="range"
          min={0}
          max={100}
          value={blur}
          onChange={(e) => setBlur(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{blur}px</span>
      </div>
      <div className="card col">
        <label className="label">spread (-50 ~ 50)</label>
        <input
          type="range"
          min={-50}
          max={50}
          value={spread}
          onChange={(e) => setSpread(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{spread}px</span>
      </div>
      <div className="card col">
        <label className="label">{t("cssShadow.color")}</label>
        <div className="row" style={{ gap: 8, alignItems: "center" }}>
          <input
            type="color"
            value={color.length >= 7 ? color.slice(0, 7) : "#000000"}
            onChange={(e) => {
              const hex = e.target.value;
              const suffix = color.length === 9 ? color.slice(-2) : "40";
              setColor(hex + (suffix !== "ff" ? suffix : ""));
            }}
            style={{ width: 48, height: 32, padding: 0, border: "1px solid var(--border)" }}
          />
          <input
            type="text"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            style={{ fontFamily: "var(--mono)", flex: 1 }}
            placeholder="#00000040"
          />
        </div>
      </div>
      <div className="card col">
        <label className="label">
          <input
            type="checkbox"
            checked={inset}
            onChange={(e) => setInset(e.target.checked)}
          />
          {" "}Inset
        </label>
      </div>
      <div className="card col">
        <label className="label">{t("cssGradient.preview")}</label>
        <div
          style={{
            height: 100,
            borderRadius: 8,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            ...previewStyle,
          }}
        />
      </div>
      <div className="card col">
        <label className="label">{t("cssGradient.generatedCss")}</label>
        <div className="row" style={{ gap: 8, alignItems: "flex-start" }}>
          <pre
            style={{
              margin: 0,
              flex: 1,
              padding: 10,
              background: "var(--bg)",
              borderRadius: 6,
              fontSize: 13,
              fontFamily: "var(--mono)",
              overflow: "auto",
            }}
          >
            <code>{css}</code>
          </pre>
          <button className="btn-primary btn-small" onClick={() => copyToClipboard(css)}>
            {t("cssGradient.copyCss")}
          </button>
        </div>
      </div>
    </div>
  );
}
