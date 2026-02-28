import { useState, useMemo } from "react";
import { useI18n } from "../i18n";

export function RegexTester() {
  const { t } = useI18n();
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState({ g: true, i: false, m: false, s: false });
  const [testStr, setTestStr] = useState("");

  const flagStr = useMemo(
    () =>
      ["g", "i", "m", "s"]
        .filter((f) => flags[f as keyof typeof flags])
        .join(""),
    [flags]
  );

  const { matches, highlighted, matchCount } = useMemo(() => {
    if (!pattern.trim() || !testStr) {
      return { matches: [], highlighted: testStr, matchCount: 0 };
    }
    try {
      const re = new RegExp(pattern, flagStr || "g");
      const m = [...testStr.matchAll(re)];
      const matches = m.map((match) => ({
        full: match[0],
        index: match.index!,
        groups: match.slice(1),
      }));

      if (matches.length === 0) {
        return { matches: [], highlighted: testStr, matchCount: 0 };
      }

      const parts: { text: string; highlight: boolean }[] = [];
      let lastEnd = 0;
      for (const match of matches) {
        if (match.index > lastEnd) {
          parts.push({
            text: testStr.slice(lastEnd, match.index),
            highlight: false,
          });
        }
        parts.push({ text: match.full, highlight: true });
        lastEnd = match.index + match.full.length;
      }
      if (lastEnd < testStr.length) {
        parts.push({ text: testStr.slice(lastEnd), highlight: false });
      }

      const highlighted = (
        <span>
          {parts.map((p, i) =>
            p.highlight ? (
              <span
                key={i}
                style={{
                  background: "color-mix(in srgb, var(--primary) 30%, transparent)",
                  padding: "0 2px",
                  borderRadius: 2,
                }}
              >
                {p.text}
              </span>
            ) : (
              <span key={i}>{p.text}</span>
            )
          )}
        </span>
      );

      return { matches, highlighted, matchCount: matches.length };
    } catch {
      return { matches: [], highlighted: testStr, matchCount: 0 };
    }
  }, [pattern, flagStr, testStr]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("regexTester.title")}</h2>
        <p>{t("regexTester.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("regexTester.patternLabel")}</label>
        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="\d+|\w+"
          style={{ fontFamily: "var(--mono)", width: "100%" }}
        />
        <label className="label">{t("regexTester.flagsLabel")}</label>
        <div className="row" style={{ gap: 12 }}>
          {(["g", "i", "m", "s"] as const).map((f) => (
            <label key={f} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <input
                type="checkbox"
                checked={flags[f]}
                onChange={(e) => setFlags((prev) => ({ ...prev, [f]: e.target.checked }))}
              />
              {f}
            </label>
          ))}
        </div>
      </div>
      <div className="card col">
        <label className="label">{t("regexTester.testStringLabel")}</label>
        <textarea
          value={testStr}
          onChange={(e) => setTestStr(e.target.value)}
          placeholder={t("regexTester.testPlaceholder")}
          style={{ fontFamily: "var(--mono)", minHeight: 120 }}
        />
      </div>
      {pattern && testStr && (
        <div className="card col">
          <label className="label">
            {t("regexTester.matchResult")} ({matchCount})
          </label>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 12,
              padding: 12,
              background: "var(--surface)",
              borderRadius: 4,
              border: "1px solid var(--border)",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
            }}
          >
            {highlighted}
          </div>
          {matches.length > 0 && (
            <div className="col" style={{ gap: 8, marginTop: 12 }}>
              <label className="label">{t("regexTester.matchDetails")}</label>
              {matches.map((m, i) => (
                <div
                  key={i}
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    color: "var(--text-muted)",
                  }}
                >
                  #{i + 1}: &quot;{m.full}&quot; @ {m.index}
                  {m.groups.length > 0 && ` [${m.groups.join(", ")}]`}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
