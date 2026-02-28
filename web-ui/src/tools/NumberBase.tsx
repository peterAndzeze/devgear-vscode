import { useState, useMemo } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

const BASES = [
  { value: 2, labelKey: "numberBase.binary" as const },
  { value: 8, labelKey: "numberBase.octal" as const },
  { value: 10, labelKey: "numberBase.decimal" as const },
  { value: 16, labelKey: "numberBase.hex" as const },
];

function parseNumber(
  str: string,
  base: number
): { valid: boolean; value: number } {
  const trimmed = str.trim();
  if (!trimmed) return { valid: false, value: 0 };
  const parsed = parseInt(trimmed, base);
  if (Number.isNaN(parsed)) return { valid: false, value: 0 };
  return { valid: true, value: parsed };
}

export function NumberBase() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [inputBase, setInputBase] = useState(10);

  const parsed = useMemo(
    () => parseNumber(input, inputBase),
    [input, inputBase]
  );

  const outputs = useMemo(() => {
    if (!parsed.valid) return null;
    return BASES.map((b) => ({
      base: b.value,
      labelKey: b.labelKey,
      value: parsed.value.toString(b.value),
    }));
  }, [parsed]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("numberBase.title")}</h2>
        <p>{t("numberBase.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("common.input")}</label>
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t("numberBase.inputPlaceholder")}
            style={{ fontFamily: "var(--mono)", flex: 1, minWidth: 120 }}
          />
          <select
            value={inputBase}
            onChange={(e) => setInputBase(Number(e.target.value))}
            style={{}}
          >
            {BASES.map((b) => (
              <option key={b.value} value={b.value}>
                {t(b.labelKey)}
              </option>
            ))}
          </select>
        </div>
      </div>
      {outputs && (
        <div className="card col">
          <label className="label">{t("numberBase.resultLabel")}</label>
          <div className="col" style={{ gap: 8 }}>
            {outputs.map((o) => (
              <div
                key={o.base}
                className="row"
                style={{

                  gap: 8,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    width: 60,
                    color: "var(--text-muted)",
                    fontSize: 12,
                  }}
                >
                  {t(o.labelKey)}
                </span>
                <code
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 13,
                    flex: 1,
                  }}
                >
                  {o.value}
                </code>
                <button
                  className="btn-secondary btn-small"
                  onClick={() => copyToClipboard(o.value)}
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
