import { useState, useCallback } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

async function hashText(
  text: string,
  algorithm: "SHA-1" | "SHA-256" | "SHA-512"
): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const buffer = await crypto.subtle.digest(algorithm, data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function HashGenerator() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState<{
    sha1: string;
    sha256: string;
    sha512: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const compute = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setHashes(null);
      return;
    }
    setLoading(true);
    try {
      const [sha1, sha256, sha512] = await Promise.all([
        hashText(trimmed, "SHA-1"),
        hashText(trimmed, "SHA-256"),
        hashText(trimmed, "SHA-512"),
      ]);
      setHashes({ sha1, sha256, sha512 });
    } catch {
      setHashes(null);
    } finally {
      setLoading(false);
    }
  }, [input]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("hashGenerator.title")}</h2>
        <p>{t("hashGenerator.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("common.input")}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onBlur={compute}
          placeholder={t("hashGenerator.inputPlaceholder")}
          style={{ fontFamily: "var(--mono)", minHeight: 100 }}
        />
        <button
          className="btn-primary"
          onClick={compute}
          disabled={loading || !input.trim()}
        >
          {t("hashGenerator.compute")}
        </button>
      </div>
      {hashes && (
        <div className="card col">
          <label className="label">{t("hashGenerator.resultLabel")}</label>
          <div className="col" style={{ gap: 8 }}>
            {[
              { key: "sha1", label: "SHA-1", value: hashes.sha1 },
              { key: "sha256", label: "SHA-256", value: hashes.sha256 },
              { key: "sha512", label: "SHA-512", value: hashes.sha512 },
            ].map(({ key, label, value }) => (
              <div
                key={key}
                className="row"
                style={{ gap: 8, alignItems: "center", flexWrap: "wrap" }}
              >
                <span
                  style={{
                    width: 70,
                    color: "var(--text-muted)",
                    fontSize: 12,
                  }}
                >
                  {label}
                </span>
                <code
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    flex: 1,
                    wordBreak: "break-all",
                  }}
                >
                  {value}
                </code>
                <button
                  className="btn-secondary btn-small"
                  onClick={() => copyToClipboard(value)}
                >
                  {t("common.copy")}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
