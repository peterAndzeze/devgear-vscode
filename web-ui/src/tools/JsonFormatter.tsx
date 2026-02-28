import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

export function JsonFormatter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const format = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setOutput("");
      setError(null);
      return;
    }
    try {
      const parsed = JSON.parse(trimmed);
      setOutput(JSON.stringify(parsed, null, 2));
      setError(null);
    } catch (e) {
      setOutput("");
      setError(e instanceof Error ? e.message : t("jsonFormatter.invalidJson"));
    }
  };

  const minify = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setOutput("");
      setError(null);
      return;
    }
    try {
      const parsed = JSON.parse(trimmed);
      setOutput(JSON.stringify(parsed));
      setError(null);
    } catch (e) {
      setOutput("");
      setError(e instanceof Error ? e.message : t("jsonFormatter.invalidJson"));
    }
  };

  const handleCopy = () => {
    if (output) {
      copyToClipboard(output);
    }
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("jsonFormatter.title")}</h2>
        <p>{t("jsonFormatter.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("jsonFormatter.inputLabel")}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"key": "value"}'
          style={{ fontFamily: "var(--mono)", minHeight: 160 }}
        />
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={format}>
            {t("common.format")}
          </button>
          <button className="btn-primary" onClick={minify}>
            {t("common.minify")}
          </button>
          <button className="btn-secondary btn-small" onClick={handleCopy} disabled={!output}>
            {t("common.copy")}
          </button>
        </div>
      </div>
      {error && (
        <div className="card" style={{ color: "var(--text-muted)", borderColor: "var(--border)" }}>
          {error}
        </div>
      )}
      {output && (
        <div className="card col">
          <label className="label">{t("common.output")}</label>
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
            <code>{output}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
