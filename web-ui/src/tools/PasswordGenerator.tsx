import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

function generatePassword(
  length: number,
  opts: { upper: boolean; lower: boolean; digits: boolean; symbols: boolean }
): string {
  let chars = "";
  if (opts.upper) chars += UPPER;
  if (opts.lower) chars += LOWER;
  if (opts.digits) chars += DIGITS;
  if (opts.symbols) chars += SYMBOLS;
  if (!chars) chars = LOWER + DIGITS;
  const arr = new Uint32Array(length);
  crypto.getRandomValues(arr);
  return Array.from(arr, (n) => chars[n % chars.length]).join("");
}

export function PasswordGenerator() {
  const { t } = useI18n();
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [digits, setDigits] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [count, setCount] = useState(5);
  const [passwords, setPasswords] = useState<string[]>([]);

  const generate = () => {
    const n = Math.min(10, Math.max(1, count));
    const list: string[] = [];
    for (let i = 0; i < n; i++) {
      list.push(
        generatePassword(Math.min(64, Math.max(8, length)), {
          upper,
          lower,
          digits,
          symbols,
        })
      );
    }
    setPasswords(list);
  };

  const copyAll = () => {
    if (passwords.length) copyToClipboard(passwords.join("\n"));
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("passwordGenerator.title")}</h2>
        <p>{t("passwordGenerator.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("passwordGenerator.lengthLabel")}</label>
        <input
          type="range"
          min={8}
          max={64}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{length}</span>
      </div>
      <div className="card col">
        <label className="label">{t("passwordGenerator.charTypesLabel")}</label>
        <div className="row" style={{ gap: 16, flexWrap: "wrap" }}>
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} />
            {t("passwordGenerator.uppercase")}
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input type="checkbox" checked={lower} onChange={(e) => setLower(e.target.checked)} />
            {t("passwordGenerator.lowercase")}
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input type="checkbox" checked={digits} onChange={(e) => setDigits(e.target.checked)} />
            {t("passwordGenerator.digits")}
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} />
            {t("passwordGenerator.symbols")}
          </label>
        </div>
      </div>
      <div className="card col">
        <div className="row" style={{ gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <label className="label" style={{ margin: 0 }}>
            {t("passwordGenerator.countLabel")}
          </label>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(Number(e.target.value) || 5)}
            min={1}
            max={10}
            style={{ fontFamily: "var(--mono)", width: 60 }}
          />
          <button className="btn-primary" onClick={generate}>
            {t("common.generate")}
          </button>
          <button
            className="btn-secondary btn-small"
            onClick={copyAll}
            disabled={!passwords.length}
          >
            {t("common.copyAll")}
          </button>
        </div>
      </div>
      {passwords.length > 0 && (
        <div className="card col">
          <label className="label">{t("passwordGenerator.resultLabel")}</label>
          <div className="col" style={{ gap: 6 }}>
            {passwords.map((p, i) => (
              <div
                key={`${p}-${i}`}
                className="row"
                style={{ gap: 8, alignItems: "center", flexWrap: "wrap" }}
              >
                <code
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 12,
                    flex: 1,
                    wordBreak: "break-all",
                  }}
                >
                  {p}
                </code>
                <button
                  className="btn-secondary btn-small"
                  onClick={() => copyToClipboard(p)}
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
