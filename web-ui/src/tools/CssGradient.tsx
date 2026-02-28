import { useState, useMemo } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

export function CssGradient() {
  const { t } = useI18n();
  const [startColor, setStartColor] = useState("#3b82f6");
  const [endColor, setEndColor] = useState("#8b5cf6");
  const [angle, setAngle] = useState(90);
  const [gradientType, setGradientType] = useState<"linear" | "radial">("linear");

  const css = useMemo(() => {
    if (gradientType === "linear") {
      return `background: linear-gradient(${angle}deg, ${startColor}, ${endColor});`;
    }
    return `background: radial-gradient(circle, ${startColor}, ${endColor});`;
  }, [startColor, endColor, angle, gradientType]);

  const previewStyle = useMemo(
    () => ({
      background:
        gradientType === "linear"
          ? `linear-gradient(${angle}deg, ${startColor}, ${endColor})`
          : `radial-gradient(circle, ${startColor}, ${endColor})`,
    }),
    [startColor, endColor, angle, gradientType]
  );

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("cssGradient.title")}</h2>
        <p>{t("cssGradient.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("cssGradient.typeLabel")}</label>
        <div className="row" style={{ gap: 8 }}>
          <button
            className={gradientType === "linear" ? "btn-primary" : "btn-secondary"}
            onClick={() => setGradientType("linear")}
          >
            {t("cssGradient.linear")}
          </button>
          <button
            className={gradientType === "radial" ? "btn-primary" : "btn-secondary"}
            onClick={() => setGradientType("radial")}
          >
            {t("cssGradient.radial")}
          </button>
        </div>
      </div>
      <div className="card col">
        <label className="label">{t("cssGradient.startColor")}</label>
        <div className="row" style={{ gap: 8, alignItems: "center" }}>
          <input
            type="color"
            value={startColor}
            onChange={(e) => setStartColor(e.target.value)}
            style={{ width: 48, height: 32, padding: 0, border: "1px solid var(--border)" }}
          />
          <input
            type="text"
            value={startColor}
            onChange={(e) => setStartColor(e.target.value)}
            style={{ fontFamily: "var(--mono)", flex: 1 }}
          />
        </div>
      </div>
      <div className="card col">
        <label className="label">{t("cssGradient.endColor")}</label>
        <div className="row" style={{ gap: 8, alignItems: "center" }}>
          <input
            type="color"
            value={endColor}
            onChange={(e) => setEndColor(e.target.value)}
            style={{ width: 48, height: 32, padding: 0, border: "1px solid var(--border)" }}
          />
          <input
            type="text"
            value={endColor}
            onChange={(e) => setEndColor(e.target.value)}
            style={{ fontFamily: "var(--mono)", flex: 1 }}
          />
        </div>
      </div>
      {gradientType === "linear" && (
        <div className="card col">
          <label className="label">{t("cssGradient.angleLabel")}</label>
          <div className="row" style={{ gap: 8, alignItems: "center" }}>
            <input
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              style={{ flex: 1 }}
            />
            <span style={{ fontFamily: "var(--mono)", minWidth: 40 }}>{angle}°</span>
          </div>
        </div>
      )}
      <div className="card col">
        <label className="label">{t("cssGradient.preview")}</label>
        <div
          style={{
            height: 120,
            borderRadius: 8,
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
