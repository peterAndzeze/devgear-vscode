import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

function toCamelCase(str: string): string {
  return str
    .trim()
    .split(/\s+/)
    .map((word, i) =>
      i === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join("");
}

function toSnakeCase(str: string): string {
  return str
    .trim()
    .replace(/([A-Z])/g, "_$1")
    .replace(/[\s-]+/g, "_")
    .replace(/^_/, "")
    .toLowerCase();
}

function toKebabCase(str: string): string {
  return str
    .trim()
    .replace(/([A-Z])/g, "-$1")
    .replace(/[\s_]+/g, "-")
    .replace(/^-/, "")
    .toLowerCase();
}

function capitalizeWords(str: string): string {
  return str
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function TextTransform() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const transform = (fn: (s: string) => string) => {
    setOutput(fn(input));
  };

  const handleCopy = () => {
    if (output) copyToClipboard(output);
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("textTransform.title")}</h2>
        <p>{t("textTransform.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("textCounter.inputLabel")}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("textCounter.inputPlaceholder")}
          style={{ fontFamily: "var(--mono)", minHeight: 100 }}
        />
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <button className="btn-primary btn-small" onClick={() => transform((s) => s.toUpperCase())}>
            {t("textTransform.uppercase")}
          </button>
          <button className="btn-primary btn-small" onClick={() => transform((s) => s.toLowerCase())}>
            {t("textTransform.lowercase")}
          </button>
          <button className="btn-primary btn-small" onClick={() => transform(capitalizeWords)}>
            {t("textTransform.capitalize")}
          </button>
          <button className="btn-primary btn-small" onClick={() => transform(toCamelCase)}>
            {t("textTransform.camelCase")}
          </button>
          <button className="btn-primary btn-small" onClick={() => transform(toSnakeCase)}>
            {t("textTransform.snakeCase")}
          </button>
          <button className="btn-primary btn-small" onClick={() => transform(toKebabCase)}>
            kebab-case
          </button>
        </div>
      </div>
      {output && (
        <div className="card col">
          <label className="label">{t("common.output")}</label>
          <textarea
            value={output}
            readOnly
            style={{ fontFamily: "var(--mono)", minHeight: 100 }}
          />
          <button className="btn-secondary btn-small" onClick={handleCopy}>
            {t("common.copy")}
          </button>
        </div>
      )}
    </div>
  );
}
