import { useState, useMemo } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

export function CssRadius() {
  const { t } = useI18n();
  const [allSame, setAllSame] = useState(true);
  const [topLeft, setTopLeft] = useState(8);
  const [topRight, setTopRight] = useState(8);
  const [bottomRight, setBottomRight] = useState(8);
  const [bottomLeft, setBottomLeft] = useState(8);

  const syncAll = (v: number) => {
    setTopLeft(v);
    setTopRight(v);
    setBottomRight(v);
    setBottomLeft(v);
  };

  const handleTopLeft = (v: number) => {
    setTopLeft(v);
    if (allSame) syncAll(v);
  };
  const handleTopRight = (v: number) => {
    setTopRight(v);
    if (allSame) syncAll(v);
  };
  const handleBottomRight = (v: number) => {
    setBottomRight(v);
    if (allSame) syncAll(v);
  };
  const handleBottomLeft = (v: number) => {
    setBottomLeft(v);
    if (allSame) syncAll(v);
  };

  const css = useMemo(() => {
    if (topLeft === topRight && topRight === bottomRight && bottomRight === bottomLeft) {
      return `border-radius: ${topLeft}px;`;
    }
    return `border-radius: ${topLeft}px ${topRight}px ${bottomRight}px ${bottomLeft}px;`;
  }, [topLeft, topRight, bottomRight, bottomLeft]);

  const previewStyle = useMemo(
    () => ({
      borderTopLeftRadius: topLeft,
      borderTopRightRadius: topRight,
      borderBottomRightRadius: bottomRight,
      borderBottomLeftRadius: bottomLeft,
    }),
    [topLeft, topRight, bottomRight, bottomLeft]
  );

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("cssRadius.title")}</h2>
        <p>{t("cssRadius.description")}</p>
      </div>
      <div className="card col">
        <label className="label">
          <input
            type="checkbox"
            checked={allSame}
            onChange={(e) => {
              setAllSame(e.target.checked);
              if (e.target.checked) syncAll(topLeft);
            }}
          />
          {" "}{t("cssRadius.allSame")}
        </label>
      </div>
      <div className="card col">
        <label className="label">top-left (0-100)</label>
        <input
          type="range"
          min={0}
          max={100}
          value={topLeft}
          onChange={(e) => handleTopLeft(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{topLeft}px</span>
      </div>
      <div className="card col">
        <label className="label">top-right (0-100)</label>
        <input
          type="range"
          min={0}
          max={100}
          value={topRight}
          onChange={(e) => handleTopRight(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{topRight}px</span>
      </div>
      <div className="card col">
        <label className="label">bottom-right (0-100)</label>
        <input
          type="range"
          min={0}
          max={100}
          value={bottomRight}
          onChange={(e) => handleBottomRight(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{bottomRight}px</span>
      </div>
      <div className="card col">
        <label className="label">bottom-left (0-100)</label>
        <input
          type="range"
          min={0}
          max={100}
          value={bottomLeft}
          onChange={(e) => handleBottomLeft(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{bottomLeft}px</span>
      </div>
      <div className="card col">
        <label className="label">{t("cssRadius.preview")}</label>
        <div
          style={{
            height: 100,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            ...previewStyle,
          }}
        />
      </div>
      <div className="card col">
        <label className="label">{t("cssRadius.generatedCss")}</label>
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
            {t("common.copy")}
          </button>
        </div>
      </div>
    </div>
  );
}
