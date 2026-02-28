import { useState, useMemo } from "react";
import { useI18n } from "../i18n";

export function TextCounter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");

  const stats = useMemo(() => {
    const text = input;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const words = text.trim()
      ? text.trim().split(/\s+/).filter(Boolean).length
      : 0;
    const lines = text ? text.split(/\n/).length : 0;
    const paragraphs = text.trim()
      ? text.trim().split(/\n\s*\n/).filter(Boolean).length
      : 0;
    const chineseChars = (text.match(/[\u4e00-\u9fff]/g) || []).length;

    return {
      chars,
      charsNoSpaces,
      words,
      lines,
      paragraphs,
      chineseChars,
    };
  }, [input]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("textCounter.title")}</h2>
        <p>{t("textCounter.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("textCounter.inputLabel")}</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("textCounter.inputPlaceholder")}
          style={{ fontFamily: "var(--mono)", minHeight: 180 }}
        />
      </div>
      <div className="card col">
        <label className="label">{t("textCounter.statsLabel")}</label>
        <div className="row" style={{ gap: 16, flexWrap: "wrap" }}>
          <div className="col" style={{ gap: 4 }}>
            <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{t("textCounter.chars")}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 18 }}>{stats.chars}</span>
          </div>
          <div className="col" style={{ gap: 4 }}>
            <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{t("textCounter.charsNoSpaces")}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 18 }}>{stats.charsNoSpaces}</span>
          </div>
          <div className="col" style={{ gap: 4 }}>
            <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{t("textCounter.words")}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 18 }}>{stats.words}</span>
          </div>
          <div className="col" style={{ gap: 4 }}>
            <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{t("textCounter.lines")}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 18 }}>{stats.lines}</span>
          </div>
          <div className="col" style={{ gap: 4 }}>
            <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{t("textCounter.paragraphs")}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 18 }}>{stats.paragraphs}</span>
          </div>
          <div className="col" style={{ gap: 4 }}>
            <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{t("textCounter.chineseChars")}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 18 }}>{stats.chineseChars}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
