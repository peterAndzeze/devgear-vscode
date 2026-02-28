import { useState } from "react";
import { useI18n } from "../i18n";

type DiffLine = { type: "add" | "remove" | "unchanged"; text: string };

function simpleLineDiff(original: string, modified: string): DiffLine[] {
  const origLines = original.split("\n");
  const modLines = modified.split("\n");
  const result: DiffLine[] = [];
  let i = 0;
  let j = 0;

  while (i < origLines.length || j < modLines.length) {
    if (i < origLines.length && j < modLines.length && origLines[i] === modLines[j]) {
      result.push({ type: "unchanged", text: origLines[i] });
      i++;
      j++;
    } else if (j < modLines.length && (i >= origLines.length || !origLines.slice(i).includes(modLines[j]))) {
      result.push({ type: "add", text: modLines[j] });
      j++;
    } else if (i < origLines.length && (j >= modLines.length || !modLines.slice(j).includes(origLines[i]))) {
      result.push({ type: "remove", text: origLines[i] });
      i++;
    } else if (i < origLines.length && j < modLines.length) {
      result.push({ type: "remove", text: origLines[i] });
      result.push({ type: "add", text: modLines[j] });
      i++;
      j++;
    }
  }

  return result;
}

export function TextDiff() {
  const { t } = useI18n();
  const [original, setOriginal] = useState("");
  const [modified, setModified] = useState("");
  const [diffLines, setDiffLines] = useState<DiffLine[]>([]);

  const runDiff = () => {
    setDiffLines(simpleLineDiff(original, modified));
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("textDiff.title")}</h2>
        <p>{t("textDiff.description")}</p>
      </div>
      <div className="row" style={{ gap: 16, flexWrap: "wrap", alignItems: "stretch" }}>
        <div className="card col" style={{ flex: 1, minWidth: 200 }}>
          <label className="label">{t("textDiff.original")}</label>
          <textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            placeholder={t("textDiff.originalPlaceholder")}
            style={{ fontFamily: "var(--mono)", minHeight: 180, flex: 1 }}
          />
        </div>
        <div className="card col" style={{ flex: 1, minWidth: 200 }}>
          <label className="label">{t("textDiff.modified")}</label>
          <textarea
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            placeholder={t("textDiff.modifiedPlaceholder")}
            style={{ fontFamily: "var(--mono)", minHeight: 180, flex: 1 }}
          />
        </div>
      </div>
      <div className="row" style={{ gap: 8 }}>
        <button className="btn-primary" onClick={runDiff}>
          {t("textDiff.compare")}
        </button>
      </div>
      {diffLines.length > 0 && (
        <div className="card col">
          <label className="label">{t("textDiff.resultLabel")}</label>
          <pre
            style={{
              fontFamily: "var(--mono)",
              fontSize: 12,
              overflow: "auto",
              margin: 0,
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              padding: 12,
              background: "var(--surface)",
              borderRadius: 4,
              border: "1px solid var(--border)",
            }}
          >
            {diffLines.map((line, idx) => (
              <div
                key={idx}
                style={{
                  padding: "2px 4px",
                  margin: "1px 0",
                  background:
                    line.type === "add"
                      ? "color-mix(in srgb, var(--success) 25%, transparent)"
                      : line.type === "remove"
                        ? "color-mix(in srgb, var(--error) 25%, transparent)"
                        : "transparent",
                }}
              >
                {line.type === "add" && "+ "}
                {line.type === "remove" && "- "}
                {line.text || " "}
              </div>
            ))}
          </pre>
        </div>
      )}
    </div>
  );
}
