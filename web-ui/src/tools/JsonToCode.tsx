import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

type LangId = "ts" | "java" | "go" | "python" | "csharp";

function inferType(val: unknown): string {
  if (val === null) return "unknown";
  if (Array.isArray(val)) {
    if (val.length === 0) return "unknown[]";
    const inner = inferType(val[0]);
    return `${inner}[]`;
  }
  if (typeof val === "object") return "object";
  return typeof val;
}

function jsonToTs(obj: unknown, name: string = "Root"): string {
  if (obj === null || typeof obj !== "object") {
    return `export interface ${name} {\n  value: ${typeof obj};\n}`;
  }
  if (Array.isArray(obj)) {
    const inner = obj[0];
    const innerName = name + "Item";
    const innerDef = inner !== undefined && inner !== null && typeof inner === "object" && !Array.isArray(inner)
      ? jsonToTs(inner, innerName)
      : "";
    const type = inner !== undefined ? inferType(inner) : "unknown";
    return (innerDef ? innerDef + "\n\n" : "") + `export interface ${name} {\n  [key: number]: ${type};\n}`;
  }
  const entries = Object.entries(obj as Record<string, unknown>);
  const lines = entries.map(([k, v]) => {
    const optional = v === null || v === undefined ? "?" : "";
    const t = inferType(v);
    let type = t;
    if (t === "object" && v !== null && typeof v === "object" && !Array.isArray(v)) {
      const subName = name + k.charAt(0).toUpperCase() + k.slice(1);
      type = subName;
    } else if (t.endsWith("[]") && Array.isArray(v) && v[0] !== undefined && typeof v[0] === "object" && v[0] !== null && !Array.isArray(v[0])) {
      const subName = name + k.charAt(0).toUpperCase() + k.slice(1).replace(/s$/, "") + "Item";
      type = subName + "[]";
    }
    return `  ${k}${optional}: ${type};`;
  });
  return `export interface ${name} {\n${lines.join("\n")}\n}`;
}

function toPascal(s: string): string {
  return s.replace(/(?:^|_)([a-z])/gi, (_, c) => c.toUpperCase());
}

function jsonToJava(obj: unknown, name: string = "Root"): string {
  if (obj === null || typeof obj !== "object") {
    return `public class ${name} {\n  private ${typeof obj} value;\n}`;
  }
  if (Array.isArray(obj)) {
    const inner = obj[0];
    const type = inner !== undefined ? (typeof inner === "object" && inner !== null ? "Object" : inferType(inner)) : "Object";
    const javaType = type === "number" ? "Double" : type === "boolean" ? "Boolean" : "String";
    return `public class ${name} {\n  private List<${javaType}> items;\n}`;
  }
  const entries = Object.entries(obj as Record<string, unknown>);
  const lines = entries.map(([k, v]) => {
    const javaK = toPascal(k);
    const t = inferType(v);
    let javaType = "String";
    if (t === "number") javaType = "Double";
    else if (t === "boolean") javaType = "Boolean";
    else if (t === "object") javaType = "Object";
    else if (t.endsWith("[]")) javaType = "List<?>";
    return `  private ${javaType} ${javaK};`;
  });
  return `public class ${name} {\n${lines.join("\n")}\n}`;
}

function jsonToGo(obj: unknown, name: string = "Root"): string {
  if (obj === null || typeof obj !== "object") {
    return `type ${name} struct {\n  Value ${typeof obj} \`json:"value"\`\n}`;
  }
  if (Array.isArray(obj)) {
    const inner = obj[0];
    const goType = inner !== undefined ? (typeof inner === "number" ? "float64" : typeof inner === "boolean" ? "bool" : "string") : "interface{}";
    return `type ${name} []${goType}`;
  }
  const entries = Object.entries(obj as Record<string, unknown>);
  const lines = entries.map(([k, v]) => {
    const t = inferType(v);
    let goType = "string";
    if (t === "number") goType = "float64";
    else if (t === "boolean") goType = "bool";
    else if (t === "object") goType = "interface{}";
    else if (t.endsWith("[]")) goType = "[]interface{}";
    return `  ${toPascal(k)} ${goType} \`json:"${k}"\``;
  });
  return `type ${name} struct {\n${lines.join("\n")}\n}`;
}

function jsonToPython(obj: unknown, name: string = "Root"): string {
  if (obj === null || typeof obj !== "object") {
    return `@dataclass\nclass ${name}:\n    value: ${typeof obj}`;
  }
  if (Array.isArray(obj)) {
    const inner = obj[0];
    const pyType = inner !== undefined ? (typeof inner === "number" ? "float" : typeof inner === "boolean" ? "bool" : "str") : "Any";
    return `@dataclass\nclass ${name}:\n    items: list[${pyType}]`;
  }
  const entries = Object.entries(obj as Record<string, unknown>);
  const lines = entries.map(([k, v]) => {
    const t = inferType(v);
    let pyType = "str";
    if (t === "number") pyType = "float";
    else if (t === "boolean") pyType = "bool";
    else if (t === "object") pyType = "Any";
    else if (t.endsWith("[]")) pyType = "list[Any]";
    return `    ${k}: ${pyType}`;
  });
  return `@dataclass\nclass ${name}:\n${lines.join("\n")}`;
}

function jsonToCSharp(obj: unknown, name: string = "Root"): string {
  if (obj === null || typeof obj !== "object") {
    return `public class ${name}\n{\n    public ${typeof obj} Value { get; set; }\n}`;
  }
  if (Array.isArray(obj)) {
    const inner = obj[0];
    const csType = inner !== undefined ? (typeof inner === "number" ? "double" : typeof inner === "boolean" ? "bool" : "string") : "object";
    return `public class ${name}\n{\n    public List<${csType}> Items { get; set; }\n}`;
  }
  const entries = Object.entries(obj as Record<string, unknown>);
  const lines = entries.map(([k, v]) => {
    const csK = toPascal(k);
    const t = inferType(v);
    let csType = "string";
    if (t === "number") csType = "double";
    else if (t === "boolean") csType = "bool";
    else if (t === "object") csType = "object";
    else if (t.endsWith("[]")) csType = "List<object>";
    return `    public ${csType} ${csK} { get; set; }`;
  });
  return `public class ${name}\n{\n${lines.join("\n")}\n}`;
}

const LANGS: { id: LangId; name: string; gen: (obj: unknown, name?: string) => string }[] = [
  { id: "ts", name: "TypeScript", gen: (o) => jsonToTs(o, "Root") },
  { id: "java", name: "Java", gen: (o) => jsonToJava(o, "Root") },
  { id: "go", name: "Go", gen: (o) => jsonToGo(o, "Root") },
  { id: "python", name: "Python", gen: (o) => "from dataclasses import dataclass\nfrom typing import Any\n\n" + jsonToPython(o, "Root") },
  { id: "csharp", name: "C#", gen: (o) => jsonToCSharp(o, "Root") },
];

export function JsonToCode() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [lang, setLang] = useState<LangId>("ts");
  const [error, setError] = useState<string | null>(null);

  const generate = (langOverride?: LangId) => {
    setError(null);
    setOutput("");
    const trimmed = input.trim();
    if (!trimmed) return;

    try {
      const obj = JSON.parse(trimmed);
      const targetLang = langOverride ?? lang;
      const gen = LANGS.find((l) => l.id === targetLang)?.gen ?? LANGS[0].gen;
      setOutput(gen(obj));
    } catch {
      setError(t("jsonFormatter.invalidJson"));
    }
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("jsonToCode.title")}</h2>
        <p>{t("jsonToCode.description")}</p>
      </div>
      <div className="card col">
        <label className="label">JSON</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"name": "test", "count": 42}'
          style={{ fontFamily: "var(--mono)", minHeight: 120 }}
        />
        <div className="row" style={{ alignItems: "center", gap: 8 }}>
          <label className="label" style={{ marginBottom: 0 }}>{t("common.language")}</label>
          {LANGS.map((l) => (
            <button
              key={l.id}
              className={lang === l.id ? "btn-primary btn-small" : "btn-secondary btn-small"}
              onClick={() => { setLang(l.id); generate(l.id); }}
            >
              {l.name}
            </button>
          ))}
        </div>
        <button className="btn-primary" onClick={() => generate()} style={{ alignSelf: "flex-start" }}>
          {t("common.generate")}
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
