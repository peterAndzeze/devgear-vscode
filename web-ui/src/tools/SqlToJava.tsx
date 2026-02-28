import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

interface Column {
  name: string;
  type: string;
  nullable?: boolean;
}

const TYPE_MAP: Record<string, string> = {
  VARCHAR: "String",
  CHAR: "String",
  TEXT: "String",
  INT: "Integer",
  INTEGER: "Integer",
  BIGINT: "Long",
  SMALLINT: "Integer",
  TINYINT: "Integer",
  DECIMAL: "BigDecimal",
  NUMERIC: "BigDecimal",
  FLOAT: "Float",
  DOUBLE: "Double",
  REAL: "Double",
  DATETIME: "LocalDateTime",
  TIMESTAMP: "LocalDateTime",
  DATE: "LocalDate",
  TIME: "LocalTime",
  BOOLEAN: "Boolean",
  BOOL: "Boolean",
  BLOB: "byte[]",
  CLOB: "String",
};

function parseSql(sql: string): { tableName: string; columns: Column[] } | null {
  const createMatch = sql.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?[`"]?(\w+)[`"]?\s*\(/i);
  if (!createMatch) return null;
  const tableName = createMatch[1].replace(/[`"]/g, "");

  const parenStart = sql.indexOf("(");
  const parenEnd = sql.lastIndexOf(")");
  if (parenStart === -1 || parenEnd === -1 || parenEnd <= parenStart) return null;

  const body = sql.slice(parenStart + 1, parenEnd);
  const lines = body.split(/,\s*(?=[\w`"])/).map((s) => s.trim());

  const columns: Column[] = [];
  for (const line of lines) {
    const colMatch = line.match(/^[`"]?(\w+)[`"]?\s+(\w+)(?:\([^)]+\))?(?:\s+(NOT\s+NULL|NULL|PRIMARY\s+KEY|UNIQUE|AUTO_INCREMENT|DEFAULT\s+[^,\s]+))*/i);
    if (!colMatch) continue;
    const colName = line.match(/^[`"]?(\w+)[`"]?/i)?.[1];
    if (!colName) continue;
    const typePart = line.slice(colName.length).trim().split(/\s+/)[0];
    const baseType = typePart.replace(/\([^)]*\)/, "").toUpperCase();
    const javaType = TYPE_MAP[baseType] ?? "String";
    const nullable = !/NOT\s+NULL/i.test(line);
    columns.push({ name: colName, type: javaType, nullable });
  }

  return { tableName, columns };
}

function toCamelCase(s: string): string {
  return s.replace(/_([a-z])/gi, (_, c) => c.toUpperCase());
}

function toPascalCase(s: string): string {
  const camel = toCamelCase(s);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

function generateJava(
  tableName: string,
  columns: Column[],
  useJakarta: boolean
): string {
  const pkg = useJakarta ? "jakarta" : "javax";
  const entityName = toPascalCase(tableName);
  const neededImports = new Set<string>();
  for (const col of columns) {
    if (col.type === "BigDecimal") neededImports.add("java.math.BigDecimal");
    if (col.type === "LocalDateTime") neededImports.add("java.time.LocalDateTime");
    if (col.type === "LocalDate") neededImports.add("java.time.LocalDate");
    if (col.type === "LocalTime") neededImports.add("java.time.LocalTime");
  }
  const importLines = neededImports.size > 0
    ? "\nimport " + Array.from(neededImports).join(";\nimport ") + ";\n"
    : "";

  const fieldLines = columns.map((col) => {
    const fieldName = toCamelCase(col.name);
    const nullable = col.nullable ? "" : ", nullable = false";
    return `    @Column(name = "${col.name}"${nullable})\n    private ${col.type} ${fieldName};`;
  });

  return `import lombok.Data;
import ${pkg}.persistence.*;${importLines}

@Data
@Entity
@Table(name = "${tableName}")
public class ${entityName} {

${fieldLines.join("\n\n")}
}
`;
}

export function SqlToJava() {
  const { t } = useI18n();
  const [sql, setSql] = useState("");
  const [output, setOutput] = useState("");
  const [useJakarta, setUseJakarta] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = () => {
    setError(null);
    setOutput("");
    const trimmed = sql.trim();
    if (!trimmed) return;

    const parsed = parseSql(trimmed);
    if (!parsed) {
      setError(t("sqlToJava.errorParse"));
      return;
    }

    setOutput(generateJava(parsed.tableName, parsed.columns, useJakarta));
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("sqlToJava.title")}</h2>
        <p>{t("sqlToJava.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("sqlToJava.sqlLabel")}</label>
        <textarea
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          placeholder={t("sqlToJava.placeholder")}
          style={{ fontFamily: "var(--mono)", minHeight: 180 }}
        />
        <div className="row" style={{ alignItems: "center", gap: 16 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={useJakarta}
              onChange={(e) => setUseJakarta(e.target.checked)}
            />
            <span>{t("sqlToJava.jakartaLabel")}</span>
          </label>
          <span style={{ color: "var(--text-muted)", fontSize: 12 }}>
            {t("sqlToJava.javaxHint")}
          </span>
        </div>
        <button className="btn-primary" onClick={generate} style={{ alignSelf: "flex-start" }}>
          {t("sqlToJava.generateButton")}
        </button>
      </div>
      {error && (
        <div className="card" style={{ color: "var(--error)" }}>
          {error}
        </div>
      )}
      {output && (
        <div className="card col">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
            <label className="label" style={{ marginBottom: 0 }}>{t("common.output")}</label>
            <button
              className="btn-secondary btn-small"
              onClick={() => copyToClipboard(output)}
            >
              {t("common.copy")}
            </button>
          </div>
          <pre
            style={{
              fontFamily: "var(--mono)",
              fontSize: 12,
              overflow: "auto",
              margin: 0,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              background: "var(--bg)",
              padding: 12,
              borderRadius: "var(--radius)",
              border: "1px solid var(--border)",
            }}
          >
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
