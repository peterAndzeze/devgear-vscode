import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

export function RandomGenerator() {
  const { t } = useI18n();
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(5);
  const [integerOnly, setIntegerOnly] = useState(true);
  const [results, setResults] = useState<number[]>([]);

  const generate = () => {
    const n = Math.max(1, count);
    const list: number[] = [];
    const lo = Math.min(min, max);
    const hi = Math.max(min, max);
    for (let i = 0; i < n; i++) {
      if (integerOnly) {
        list.push(Math.floor(Math.random() * (hi - lo + 1)) + lo);
      } else {
        list.push(Math.random() * (hi - lo) + lo);
      }
    }
    setResults(list);
  };

  const copyAll = () => {
    if (results.length) {
      copyToClipboard(
        results.map((r) => (integerOnly ? r : r.toFixed(4))).join("\n")
      );
    }
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("randomGenerator.title")}</h2>
        <p>{t("randomGenerator.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("randomGenerator.rangeLabel")}</label>
        <div className="row" style={{ gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(Number(e.target.value) || 0)}
            style={{ fontFamily: "var(--mono)", width: 80 }}
          />
          <span style={{ color: "var(--text-muted)" }}>~</span>
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(Number(e.target.value) || 100)}
            style={{ fontFamily: "var(--mono)", width: 80 }}
          />
        </div>
      </div>
      <div className="card col">
        <div className="row" style={{ gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <label className="label" style={{ margin: 0 }}>
            {t("uuidGenerator.count")}
          </label>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(Number(e.target.value) || 5)}
            min={1}
            style={{ fontFamily: "var(--mono)", width: 60 }}
          />
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input
              type="checkbox"
              checked={integerOnly}
              onChange={(e) => setIntegerOnly(e.target.checked)}
            />
            {t("randomGenerator.integerOnly")}
          </label>
          <button className="btn-primary" onClick={generate}>
            {t("common.generate")}
          </button>
          <button
            className="btn-secondary btn-small"
            onClick={copyAll}
            disabled={!results.length}
          >
            {t("common.copyAll")}
          </button>
        </div>
      </div>
      {results.length > 0 && (
        <div className="card col">
          <label className="label">{t("randomGenerator.resultLabel")}</label>
          <div className="col" style={{ gap: 6 }}>
            {results.map((r, i) => (
              <code
                key={`${r}-${i}`}
                style={{ fontFamily: "var(--mono)", fontSize: 12 }}
              >
                {integerOnly ? r : r.toFixed(4)}
              </code>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
