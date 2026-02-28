import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

export function UnicodeConverter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);

  const toUnicode = () => {
    const result: string[] = [];
    for (let i = 0; i < input.length; i++) {
      const code = input.codePointAt(i)!;
      if (code <= 0xffff) {
        result.push(`\\u${code.toString(16).padStart(4, "0")}`);
      } else {
        const high = ((code - 0x10000) >> 10) + 0xd800;
        const low = ((code - 0x10000) & 0x3ff) + 0xdc00;
        result.push(
          `\\u${high.toString(16).padStart(4, "0")}\\u${low.toString(16).padStart(4, "0")}`
        );
        i++;
      }
    }
    setOutput(result.join(""));
  };

  const fromUnicode = () => {
    try {
      const result = input.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) =>
        String.fromCodePoint(parseInt(hex, 16))
      );
      setOutput(result);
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
        <h2>{t("unicodeConverter.title")}</h2>
        <p>{t("unicodeConverter.description")}</p>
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
        <button className="btn-primary" onClick={toUnicode}>
          {t("unicodeConverter.toUnicode")}
        </button>
        <button className="btn-primary" onClick={fromUnicode}>
          {t("unicodeConverter.fromUnicode")}
        </button>
        <button className="btn-secondary btn-small" onClick={handleCopy} disabled={!output}>
          {t("common.copyOutput")}
        </button>
        {copyFeedback && <span className="copy-feedback">{t("common.copied")}</span>}
      </div>
    </div>
  );
}
