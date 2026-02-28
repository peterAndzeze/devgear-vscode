import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

const ENTITY_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function encodeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ENTITY_MAP[c] ?? c);
}

function decodeHtml(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'");
}

export function HtmlEntity() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);

  const encode = () => setOutput(encodeHtml(input));

  const decode = () => setOutput(decodeHtml(input));

  const swap = () => {
    setInput(output);
    setOutput(input);
  };

  const handleCopy = () => {
    if (output) {
      copyToClipboard(output);
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 1500);
    }
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("htmlEntity.title")}</h2>
        <p>{t("htmlEntity.description")}</p>
      </div>
      <div className="row">
        <div className="card col">
          <label className="label">{t("common.input")}</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t("common.inputPlaceholder")}
            style={{ fontFamily: "var(--mono)" }}
          />
        </div>
        <div className="card col">
          <label className="label">{t("common.output")}</label>
          <textarea
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            placeholder={t("common.resultPlaceholder")}
            readOnly
            style={{ fontFamily: "var(--mono)" }}
          />
        </div>
      </div>
      <div className="row" style={{ alignItems: "center", gap: 8 }}>
        <button className="btn-primary" onClick={encode}>
          {t("common.encode")}
        </button>
        <button className="btn-primary" onClick={decode}>
          {t("common.decode")}
        </button>
        <button className="btn-secondary" onClick={swap}>
          {t("common.swap")}
        </button>
        <button className="btn-secondary btn-small" onClick={handleCopy} disabled={!output}>
          {t("common.copyOutput")}
        </button>
        {copyFeedback && <span className="copy-feedback">{t("common.copied")}</span>}
      </div>
    </div>
  );
}
