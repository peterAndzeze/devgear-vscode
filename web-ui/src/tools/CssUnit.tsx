import { useState, useMemo } from "react";
import { useI18n } from "../i18n";

export function CssUnit() {
  const { t } = useI18n();
  const [value, setValue] = useState(16);
  const [fromUnit, setFromUnit] = useState<"px" | "rem" | "em" | "vw" | "pt">("px");
  const [baseFontSize, setBaseFontSize] = useState(16);
  const [viewportWidth, setViewportWidth] = useState(1920);

  const conversions = useMemo(() => {
    let px: number;
    switch (fromUnit) {
      case "px":
        px = value;
        break;
      case "rem":
      case "em":
        px = value * baseFontSize;
        break;
      case "vw":
        px = (value / 100) * viewportWidth;
        break;
      case "pt":
        px = value * (96 / 72);
        break;
      default:
        px = value;
    }
    const rem = px / baseFontSize;
    const em = rem;
    const vw = (px / viewportWidth) * 100;
    const pt = px * (72 / 96);
    return { px, rem, em, vw, pt };
  }, [value, fromUnit, baseFontSize, viewportWidth]);

  const units = [
    { key: "px", label: "px", value: conversions.px },
    { key: "rem", label: "rem", value: conversions.rem },
    { key: "em", label: "em", value: conversions.em },
    { key: "vw", label: "vw", value: conversions.vw },
    { key: "pt", label: "pt", value: conversions.pt },
  ];

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("cssUnit.title")}</h2>
        <p>{t("cssUnit.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("common.input")}</label>
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value) || 0)}
            style={{ fontFamily: "var(--mono)", width: 100 }}
          />
          <select
            value={fromUnit}
            onChange={(e) =>
              setFromUnit(e.target.value as "px" | "rem" | "em" | "vw" | "pt")
            }
          >
            <option value="px">px</option>
            <option value="rem">rem</option>
            <option value="em">em</option>
            <option value="vw">vw</option>
            <option value="pt">pt</option>
          </select>
        </div>
      </div>
      <div className="card col">
        <label className="label">{t("cssUnit.baseFontLabel")}</label>
        <input
          type="number"
          value={baseFontSize}
          onChange={(e) => setBaseFontSize(Number(e.target.value) || 16)}
          style={{ fontFamily: "var(--mono)", width: 100 }}
        />
      </div>
      <div className="card col">
        <label className="label">{t("cssUnit.viewportLabel")}</label>
        <input
          type="number"
          value={viewportWidth}
          onChange={(e) => setViewportWidth(Number(e.target.value) || 1920)}
          style={{ fontFamily: "var(--mono)", width: 100 }}
        />
      </div>
      <div className="card col">
        <label className="label">{t("cssUnit.resultLabel")}</label>
        <div className="col" style={{ gap: 8 }}>
          {units.map((u) => (
            <div
              key={u.key}
              className="row"
              style={{ gap: 8, alignItems: "center" }}
            >
              <span
                style={{
                  width: 40,
                  color: "var(--text-muted)",
                  fontSize: 12,
                }}
              >
                {u.label}
              </span>
              <code style={{ fontFamily: "var(--mono)", fontSize: 13 }}>
                {u.value.toFixed(4)}
              </code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
