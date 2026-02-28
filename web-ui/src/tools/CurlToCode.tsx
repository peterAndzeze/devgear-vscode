import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

interface ParsedCurl {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string | null;
}

function parseCurl(curl: string): ParsedCurl | null {
  const trimmed = curl.trim();
  if (!trimmed.toLowerCase().startsWith("curl")) return null;

  let method = "GET";
  let url = "";
  const headers: Record<string, string> = {};
  let body: string | null = null;

  const extractUrl = (s: string): string | null => {
    const m = s.match(/(?:^|\s)['"]?([^'"\s]+)['"]?/);
    return m ? m[1] : null;
  };

  const lines = trimmed.split(/\s+-/).map((s) => s.trim());
  const first = lines[0];
  const firstUrl = first.replace(/^curl\s+/i, "").replace(/^['"]|['"]$/g, "").trim();
  if (firstUrl && !firstUrl.startsWith("-")) {
    url = firstUrl;
  }

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("X ") || line.startsWith("x ")) {
      method = line.slice(2).trim().toUpperCase();
    } else if (line.startsWith("H ") || line.startsWith("h ") || line.startsWith("header ")) {
      const rest = line.replace(/^[Hh](?:eader)?\s+/i, "").replace(/^['"]|['"]$/g, "");
      const colon = rest.indexOf(":");
      if (colon > 0) {
        const k = rest.slice(0, colon).trim();
        const v = rest.slice(colon + 1).trim();
        headers[k] = v;
      }
    } else if (line.startsWith("d ") || line.startsWith("data ") || line.startsWith("data=raw ")) {
      const rest = line.replace(/^[Dd](?:ata)?(?:\s+|=)?/i, "").replace(/^['"]|['"]$/g, "");
      body = rest;
    } else if (line.startsWith("url ") || line.startsWith("u ")) {
      const rest = line.replace(/^[Uu](?:rl)?\s+/i, "").replace(/^['"]|['"]$/g, "");
      if (rest) url = rest;
    }
  }

  if (!url) {
    const urlMatch = trimmed.match(/(?:curl\s+)(?:-[^\s]+\s+)*['"]?([a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^\s'"]+)['"]?/);
    if (urlMatch) url = urlMatch[1];
  }

  if (!url) return null;
  return { method, url, headers, body };
}

function generatePython(p: ParsedCurl): string {
  const headersStr = Object.entries(p.headers)
    .map(([k, v]) => `    "${k}": "${v.replace(/"/g, '\\"')}"`)
    .join(",\n");
  const bodyPart = p.body
    ? `\n    json=${JSON.stringify(p.body)}  # or data= for form`
    : "";
  return `import requests

url = "${p.url}"
headers = {
${headersStr || "    # no extra headers"}
}${bodyPart}

response = requests.${p.method.toLowerCase()}(url, headers=headers)
print(response.text)
`;
}

function generateJs(p: ParsedCurl): string {
  const headersStr = Object.entries(p.headers)
    .map(([k, v]) => `  "${k}": "${v.replace(/"/g, '\\"')}"`)
    .join(",\n");
  const bodyPart = p.body ? `,\n  body: ${JSON.stringify(p.body)}` : "";
  return `fetch("${p.url}", {
  method: "${p.method}",
  headers: {
${headersStr || "    \"Content-Type\": \"application/json\""}
  }${bodyPart}
})
  .then(res => res.text())
  .then(console.log);
`;
}

function generateJava(p: ParsedCurl): string {
  const headersStr = Object.entries(p.headers)
    .map(([k, v]) => `conn.setRequestProperty("${k}", "${v.replace(/"/g, '\\"')}");`)
    .join("\n");
  const bodyPart = p.body
    ? `
conn.setDoOutput(true);
try (OutputStream os = conn.getOutputStream()) {
    os.write("${p.body.replace(/"/g, '\\"')}".getBytes());
}`
    : "";
  return `URL url = new URL("${p.url}");
HttpURLConnection conn = (HttpURLConnection) url.openConnection();
conn.setRequestMethod("${p.method}");
${headersStr || 'conn.setRequestProperty("Content-Type", "application/json");'}${bodyPart}

int code = conn.getResponseCode();
// read response from conn.getInputStream()
`;
}

function generateGo(p: ParsedCurl): string {
  const headersStr = Object.entries(p.headers)
    .map(([k, v]) => `    req.Header.Set("${k}", "${v.replace(/"/g, '\\"')}")`)
    .join("\n");
  const bodyPart = p.body ? `\n    req.Body = io.NopCloser(strings.NewReader(\`${p.body}\`))` : "";
  return `req, _ := http.NewRequest("${p.method}", "${p.url}", nil)
${headersStr || '    req.Header.Set("Content-Type", "application/json")'}${bodyPart}

client := &http.Client{}
resp, err := client.Do(req)
// defer resp.Body.Close()
`;
}

const LANGS = [
  { id: "python", name: "Python", gen: generatePython },
  { id: "js", name: "JavaScript", gen: generateJs },
  { id: "java", name: "Java", gen: generateJava },
  { id: "go", name: "Go", gen: generateGo },
] as const;

export function CurlToCode() {
  const { t } = useI18n();
  const [curl, setCurl] = useState("");
  const [lang, setLang] = useState<(typeof LANGS)[number]["id"]>("python");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const convert = (langOverride?: (typeof LANGS)[number]["id"]) => {
    setError(null);
    setOutput("");
    const parsed = parseCurl(curl);
    if (!parsed) {
      setError(t("curlToCode.errorParse"));
      return;
    }
    const targetLang = langOverride ?? lang;
    const gen = LANGS.find((l) => l.id === targetLang)?.gen ?? generatePython;
    setOutput(gen(parsed));
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("curlToCode.title")}</h2>
        <p>{t("curlToCode.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("curlToCode.commandLabel")}</label>
        <textarea
          value={curl}
          onChange={(e) => setCurl(e.target.value)}
          onBlur={() => convert()}
          placeholder={t("curlToCode.commandPlaceholder")}
          style={{ fontFamily: "var(--mono)", minHeight: 120 }}
        />
        <div className="row" style={{ alignItems: "center", gap: 8 }}>
          <label className="label" style={{ marginBottom: 0 }}>{t("curlToCode.languageLabel")}</label>
          {LANGS.map((l) => (
            <button
              key={l.id}
              className={lang === l.id ? "btn-primary btn-small" : "btn-secondary btn-small"}
              onClick={() => { setLang(l.id); convert(l.id); }}
            >
              {l.name}
            </button>
          ))}
        </div>
        <button className="btn-primary" onClick={() => convert()} style={{ alignSelf: "flex-start" }}>
          {t("common.convert")}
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
