import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

export function HexString() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);

  const toHex = () => {
    try {
      const bytes = new TextEncoder().encode(input);
      const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
      setOutput(hex);
    } catch {
      setOutput("");
    }
  };

  const fromHex = () => {
    try {
      const cleaned = input.replace(/\s/g, "");
      if (cleaned.length % 2 !== 0) {
        setOutput("");
        return;
      }
      const bytes = new Uint8Array(cleaned.length / 2);
      for (let i = 0; i < bytes.length; i++) {
        bytes[i] = parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
      }
      setOutput(new TextDecoder().decode(bytes));
    } catch {
      setOutput("");
    }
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
        <h2>{t("hexString.title")}</h2>
        <p>{t("hexString.description")}</p>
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
        <button className="btn-primary" onClick={toHex}>
          {t("hexString.toHex")}
        </button>
        <button className="btn-primary" onClick={fromHex}>
          {t("hexString.fromHex")}
        </button>
        <button className="btn-secondary btn-small" onClick={handleCopy} disabled={!output}>
          {t("common.copyOutput")}
        </button>
        {copyFeedback && <span className="copy-feedback">{t("common.copied")}</span>}
      </div>
    </div>
  );
}
