import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

export function Base64Tool() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);

  const encode = () => {
    try {
      const encoded = btoa(
        new TextEncoder().encode(input).reduce((acc, byte) => acc + String.fromCharCode(byte), "")
      );
      setOutput(encoded);
    } catch {
      setOutput("");
    }
  };

  const decode = () => {
    try {
      const decoded = new TextDecoder().decode(
        Uint8Array.from(atob(input), (c) => c.charCodeAt(0))
      );
      setOutput(decoded);
    } catch {
      setOutput("");
    }
  };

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
        <h2>{t("base64.title")}</h2>
        <p>{t("base64.description")}</p>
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
