import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

const SQL_KEYWORDS = [
  "SELECT", "FROM", "WHERE", "JOIN", "ON", "ORDER BY", "GROUP BY", "HAVING",
  "INSERT", "UPDATE", "DELETE", "CREATE", "ALTER", "DROP", "SET", "VALUES",
  "AND", "OR", "NOT", "IN", "BETWEEN", "LIKE", "IS", "NULL", "AS", "DISTINCT",
  "LIMIT", "OFFSET", "UNION", "INTO", "TABLE", "INDEX", "LEFT", "RIGHT",
  "INNER", "OUTER", "CROSS", "FULL", "ON", "USING", "ASC", "DESC",
  "CASE", "WHEN", "THEN", "ELSE", "END", "EXISTS", "ALL", "ANY",
  "PRIMARY", "KEY", "FOREIGN", "REFERENCES", "CONSTRAINT", "UNIQUE",
  "DEFAULT", "CHECK", "ADD", "MODIFY", "COLUMN", "RENAME", "TO",
];

function uppercaseKeywords(sql: string): string {
  const words = sql.split(/(\b[\w.]+\b|\s+|[(),;])/);
  const keywordSet = new Set(SQL_KEYWORDS.map((k) => k.toUpperCase()));

  return words
    .map((w) => {
      if (/^\s+$/.test(w) || /^[(),;.]$/.test(w)) return w;
      const upper = w.toUpperCase();
      if (keywordSet.has(upper)) return upper;
      if (keywordSet.has(w.toUpperCase())) return w.toUpperCase();
      return w;
    })
    .join("");
}

function formatSql(sql: string, options: { uppercase: boolean; minify: boolean; addNewlines: boolean }): string {
  let text = sql.trim();
  if (options.minify) {
    text = text.replace(/\s+/g, " ");
  }
  if (options.uppercase) {
    text = uppercaseKeywords(text);
  }
  if (options.minify) {
    return text;
  }
  if (!options.addNewlines) {
    return text;
  }

  text = text.replace(/\s+/g, " ");
  const clauses = ["SELECT", "FROM", "WHERE", "JOIN", "LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "OUTER JOIN", "CROSS JOIN", "FULL JOIN", "ON", "ORDER BY", "GROUP BY", "HAVING", "INSERT INTO", "UPDATE", "DELETE FROM", "SET", "VALUES", "UNION", "UNION ALL"];
  let result = text;

  for (const clause of clauses) {
    const re = new RegExp(`\\b${clause.replace(/\s+/g, "\\s+")}\\b`, "gi");
    result = result.replace(re, (m) => `\n${m.toUpperCase()}`);
  }

  return result
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line)
    .join("\n")
    .trim();
}

export function SqlFormatter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const format = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setOutput("");
      return;
    }
    setOutput(formatSql(input, { uppercase: true, minify: false, addNewlines: true }));
  };

  const minify = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setOutput("");
      return;
    }
    setOutput(formatSql(input, { uppercase: false, minify: true, addNewlines: false }));
  };

  const uppercase = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setOutput("");
      return;
    }
    setOutput(formatSql(input, { uppercase: true, minify: false, addNewlines: false }));
  };

  const handleCopy = () => {
    if (output) {
      copyToClipboard(output);
    }
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("sqlFormatter.title")}</h2>
        <p>{t("sqlFormatter.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("sqlFormatter.inputLabel")}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="SELECT * FROM users WHERE id = 1"
          style={{ fontFamily: "var(--mono)", minHeight: 120 }}
        />
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={format}>
            {t("common.format")}
          </button>
          <button className="btn-primary" onClick={minify}>
            {t("common.minify")}
          </button>
          <button className="btn-secondary" onClick={uppercase}>
            {t("sqlFormatter.uppercase")}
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
