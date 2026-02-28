import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

function prettyPrintYaml(text: string): string {
  const lines = text.split(/\r?\n/);
  const result: string[] = [];
  const indentSize = 2;

  for (const line of lines) {
    const trimmed = line.trimEnd();
    if (trimmed === "") {
      result.push("");
      continue;
    }
    const leading = line.match(/^(\s*)/)?.[1] ?? "";
    const indentChars = leading.replace(/\t/g, "  ").length;
    const levels = Math.floor(indentChars / 2);
    const newIndent = " ".repeat(levels * indentSize);
    result.push(newIndent + trimmed);
  }

  return result.join("\n");
}

export function YamlFormatter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const format = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setOutput("");
      return;
    }
    setOutput(prettyPrintYaml(input));
  };

  const handleCopy = () => {
    if (output) {
      copyToClipboard(output);
    }
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("yamlFormatter.title")}</h2>
        <p>{t("yamlFormatter.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("yamlFormatter.inputLabel")}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="key: value"
          style={{ fontFamily: "var(--mono)", minHeight: 120 }}
        />
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={format}>
            {t("common.format")}
          </button>
          <button className="btn-secondary btn-small" onClick={handleCopy} disabled={!output}>
            {t("common.copy")}
          </button>
        </div>
      </div>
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
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
