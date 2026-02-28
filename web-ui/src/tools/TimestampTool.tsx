import { useState, useEffect } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

function formatDate(ts: number): string {
  return new Date(ts).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function TimestampTool() {
  const { t } = useI18n();
  const [currentTs, setCurrentTs] = useState(Date.now());
  const [input, setInput] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => setCurrentTs(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const convert = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setResult(null);
      setError(null);
      return;
    }
    setError(null);
    const num = Number(trimmed);
    if (!Number.isNaN(num)) {
      const ts = num < 1e12 ? num * 1000 : num;
      setResult(formatDate(ts));
      return;
    }
    const date = new Date(trimmed);
    if (!Number.isNaN(date.getTime())) {
      setResult(String(date.getTime()));
      return;
    }
    setResult(null);
    setError(t("timestamp.parseError"));
  };

  const setCurrentTimestamp = () => {
    setInput(String(Date.now()));
    setResult(formatDate(Date.now()));
    setError(null);
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("timestamp.title")}</h2>
        <p>{t("timestamp.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("timestamp.currentLabel")}</label>
        <div
          className="row"
          style={{ gap: 8, alignItems: "center", flexWrap: "wrap" }}
        >
          <span style={{ fontFamily: "var(--mono)", fontSize: 14 }}>
            {currentTs}
          </span>
          <button
            className="btn-secondary btn-small"
            onClick={() => copyToClipboard(String(currentTs))}
          >
            {t("common.copy")}
          </button>
        </div>
      </div>
      <div className="card col">
        <label className="label">{t("timestamp.inputLabel")}</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("timestamp.inputLabel")}
          style={{ fontFamily: "var(--mono)" }}
        />
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={setCurrentTimestamp}>
            {t("timestamp.currentButton")}
          </button>
          <button className="btn-primary" onClick={convert}>
            {t("common.convert")}
          </button>
          <button
            className="btn-secondary btn-small"
            onClick={() => result && copyToClipboard(result)}
            disabled={!result}
          >
            {t("common.copy")}
          </button>
        </div>
      </div>
      {error && (
        <div
          className="card"
          style={{ color: "var(--text-muted)", borderColor: "var(--border)" }}
        >
          {error}
        </div>
      )}
      {result && !error && (
        <div className="card col">
          <label className="label">{t("timestamp.result")}</label>
          <pre
            style={{
              fontFamily: "var(--mono)",
              fontSize: 12,
              overflow: "auto",
              margin: 0,
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
            }}
          >
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}
