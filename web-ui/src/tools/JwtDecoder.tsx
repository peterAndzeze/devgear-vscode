import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

interface DecodedResult {
  header: object;
  payload: object;
  exp?: number;
}

function base64UrlDecode(str: string): string {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function decodeJwt(token: string): DecodedResult | null {
  const parts = token.trim().split(".");
  if (parts.length !== 3) return null;
  try {
    const headerRaw = base64UrlDecode(parts[0]);
    const payloadRaw = base64UrlDecode(parts[1]);
    const header = JSON.parse(headerRaw);
    const payload = JSON.parse(payloadRaw);
    const exp = typeof payload.exp === "number" ? payload.exp : undefined;
    return { header, payload, exp };
  } catch {
    return null;
  }
}

function formatExpiration(exp: number, t: (key: string) => string): string {
  const date = new Date(exp * 1000);
  const now = Date.now();
  const diff = exp * 1000 - now;
  const isPast = diff < 0;
  const abs = Math.abs(diff);
  const mins = Math.floor(abs / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  let relative = "";
  if (days > 0) relative = `${days} ${t("jwtDecoder.days")}`;
  else if (hours > 0) relative = `${hours} ${t("jwtDecoder.hours")}`;
  else if (mins > 0) relative = `${mins} ${t("jwtDecoder.minutes")}`;
  else relative = t("jwtDecoder.lessThanMinute");
  return `${date.toISOString()} (${isPast ? t("jwtDecoder.expired") + " " : ""}${relative}${isPast ? t("jwtDecoder.ago") : t("jwtDecoder.fromNow")})`;
}

export function JwtDecoder() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [decoded, setDecoded] = useState<DecodedResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const decode = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setDecoded(null);
      setError(null);
      return;
    }
    const result = decodeJwt(trimmed);
    if (result) {
      setDecoded(result);
      setError(null);
    } else {
      setDecoded(null);
      setError(t("jwtDecoder.invalidFormat"));
    }
  };

  const handleCopy = (text: string) => {
    copyToClipboard(text);
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("jwtDecoder.title")}</h2>
        <p>{t("jwtDecoder.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("jwtDecoder.tokenLabel")}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("jwtDecoder.tokenPlaceholder")}
          style={{ fontFamily: "var(--mono)" }}
        />
        <button className="btn-primary" onClick={decode} style={{ alignSelf: "flex-start" }}>
          {t("common.decode")}
        </button>
      </div>
      {error && (
        <div className="card" style={{ color: "var(--error)" }}>
          {error}
        </div>
      )}
      {decoded && (
        <div className="row">
          <div className="card col">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <h2 style={{ fontSize: 14, margin: 0 }}>Header</h2>
              <button
                className="btn-secondary btn-small"
                onClick={() => handleCopy(JSON.stringify(decoded.header, null, 2))}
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
                wordBreak: "break-all",
              }}
            >
              {JSON.stringify(decoded.header, null, 2)}
            </pre>
          </div>
          <div className="card col">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <h2 style={{ fontSize: 14, margin: 0 }}>Payload</h2>
              <button
                className="btn-secondary btn-small"
                onClick={() => handleCopy(JSON.stringify(decoded.payload, null, 2))}
              >
                {t("common.copy")}
              </button>
            </div>
            {decoded.exp !== undefined && (
              <div style={{ marginBottom: 8, color: "var(--text-muted)", fontSize: 11 }}>
                {t("jwtDecoder.expiration")} {formatExpiration(decoded.exp, t)}
              </div>
            )}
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
              {JSON.stringify(decoded.payload, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
