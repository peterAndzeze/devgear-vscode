import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

function jsonToCsv(jsonStr: string): string {
  const data = JSON.parse(jsonStr);
  const arr = Array.isArray(data) ? data : [data];
  if (arr.length === 0) return "";

  const headers = Object.keys(arr[0] as object);
  const escape = (v: unknown): string => {
    const s = String(v ?? "");
    return s.includes(",") || s.includes('"') || s.includes("\n")
      ? `"${s.replace(/"/g, '""')}"`
      : s;
  };

  const lines = [
    headers.join(","),
    ...arr.map((row: Record<string, unknown>) =>
      headers.map((h) => escape(row[h])).join(",")
    ),
  ];
  return lines.join("\n");
}

function csvToJson(csvStr: string): string {
  const lines = csvStr.trim().split("\n");
  if (lines.length === 0) return "[]";

  const parseRow = (line: string): string[] => {
    const result: string[] = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if ((c === "," && !inQuotes) || c === "\n") {
        result.push(current);
        current = "";
      } else {
        current += c;
      }
    }
    result.push(current);
    return result;
  };

  const headers = parseRow(lines[0]);
  const rows = lines.slice(1).map((line) => {
    const values = parseRow(line);
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] ?? "";
    });
    return obj;
  });

  return JSON.stringify(rows, null, 2);
}

export function JsonCsv() {
  const { t } = useI18n();
  const [json, setJson] = useState("");
  const [csv, setCsv] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleJsonToCsv = () => {
    setError(null);
    try {
      setCsv(jsonToCsv(json));
    } catch (e) {
      setError(e instanceof Error ? e.message : t("jsonFormatter.invalidJson"));
    }
  };

  const handleCsvToJson = () => {
    setError(null);
    try {
      setJson(csvToJson(csv));
    } catch (e) {
      setError(e instanceof Error ? e.message : t("jsonCsv.invalidCsv"));
    }
  };

  const copyJson = () => json && copyToClipboard(json);
  const copyCsv = () => csv && copyToClipboard(csv);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("jsonCsv.title")}</h2>
        <p>{t("jsonCsv.description")}</p>
      </div>
      <div className="row" style={{ gap: 16, flexWrap: "wrap", alignItems: "stretch" }}>
        <div className="card col" style={{ flex: 1, minWidth: 200 }}>
          <label className="label">JSON</label>
          <textarea
            value={json}
            onChange={(e) => setJson(e.target.value)}
            placeholder='[{"a":1,"b":2},...]'
            style={{ fontFamily: "var(--mono)", minHeight: 160, flex: 1 }}
          />
          <button className="btn-secondary btn-small" onClick={copyJson} disabled={!json}>
            {t("common.copy")}
          </button>
        </div>
        <div className="card col" style={{ flex: 1, minWidth: 200 }}>
          <label className="label">CSV</label>
          <textarea
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            placeholder={'a,b\n1,2'}
            style={{ fontFamily: "var(--mono)", minHeight: 160, flex: 1 }}
          />
          <button className="btn-secondary btn-small" onClick={copyCsv} disabled={!csv}>
            {t("common.copy")}
          </button>
        </div>
      </div>
      <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
        <button className="btn-primary" onClick={handleJsonToCsv}>
          JSON→CSV
        </button>
        <button className="btn-primary" onClick={handleCsvToJson}>
          CSV→JSON
        </button>
      </div>
      {error && (
        <div className="card" style={{ color: "var(--error)" }}>
          {error}
        </div>
      )}
    </div>
  );
}
