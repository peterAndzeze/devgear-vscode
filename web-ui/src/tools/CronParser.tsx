import { useState, useMemo } from "react";
import { useI18n } from "../i18n";

const PRESET_KEYS = [
  "presetEveryMin",
  "presetEveryHour",
  "presetDaily",
  "presetWeekly",
  "presetMonthly",
  "presetEvery5Min",
  "presetWorkday",
] as const;

const PRESET_EXPRS = [
  "* * * * *",
  "0 * * * *",
  "0 0 * * *",
  "0 9 * * 1",
  "0 0 1 * *",
  "*/5 * * * *",
  "0 9-18 * * 1-5",
];

const FIELD_NAMES_ZH = ["分钟", "小时", "日", "月", "周"];
const FIELD_NAMES_EN = ["Minute", "Hour", "Day", "Month", "Weekday"];
const MONTH_NAMES_ZH = ["", "一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
const MONTH_NAMES_EN = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEK_NAMES_ZH = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const WEEK_NAMES_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function parseCronField(
  field: string,
  min: number,
  max: number,
  isEn: boolean,
  names?: string[]
): string {
  const v = field.trim();
  const every = isEn ? "every" : "每";
  if (!v) return "?";
  if (v === "*") return every + (names ? ` ${names[0]}` : "");
  if (v.startsWith("*/")) {
    const step = parseInt(v.slice(2), 10);
    return `${every} ${step}${names ? ` ${names[0]}` : ""}`;
  }
  if (v.includes("-")) {
    const [a, b] = v.split("-").map((x) => parseInt(x.trim(), 10));
    const to = isEn ? " to " : " 到 ";
    return `${a}${to}${b}` + (names ? ` (${names[a]} - ${names[b]})` : "");
  }
  if (v.includes(",")) {
    const parts = v.split(",").map((x) => x.trim());
    return parts.join(isEn ? ", " : "、");
  }
  const n = parseInt(v, 10);
  return names ? `${n} (${names[n]})` : String(n);
}

function describeCron(expr: string, lang: string): string {
  const isEn = lang === "en";
  const parts = expr.trim().split(/\s+/);
  const fieldNames = isEn ? FIELD_NAMES_EN : FIELD_NAMES_ZH;
  const monthNames = isEn ? MONTH_NAMES_EN : MONTH_NAMES_ZH;
  const weekNames = isEn ? WEEK_NAMES_EN : WEEK_NAMES_ZH;
  if (parts.length < 5) return isEn ? "Need 5 fields: min hour day month weekday" : "需要 5 个字段：分 时 日 月 周";

  const [min, hour, day, month, week] = parts;
  const desc: string[] = [];

  desc.push(fieldNames[0] + ": " + parseCronField(min, 0, 59, isEn));
  desc.push(fieldNames[1] + ": " + parseCronField(hour, 0, 23, isEn));
  desc.push(fieldNames[2] + ": " + parseCronField(day, 1, 31, isEn));
  desc.push(fieldNames[3] + ": " + parseCronField(month, 1, 12, isEn, monthNames));
  desc.push(fieldNames[4] + ": " + parseCronField(week, 0, 6, isEn, weekNames));

  return desc.join(isEn ? "; " : "；");
}

function expandCronField(field: string, min: number, max: number): number[] {
  const v = field.trim();
  if (v === "*") {
    return Array.from({ length: max - min + 1 }, (_, i) => min + i);
  }
  if (v.startsWith("*/")) {
    const step = parseInt(v.slice(2), 10);
    const out: number[] = [];
    for (let i = min; i <= max; i += step) out.push(i);
    return out;
  }
  if (v.includes("-")) {
    const [a, b] = v.split("-").map((x) => parseInt(x.trim(), 10));
    const out: number[] = [];
    for (let i = a; i <= b; i++) out.push(i);
    return out;
  }
  if (v.includes(",")) {
    return v.split(",").map((x) => parseInt(x.trim(), 10));
  }
  return [parseInt(v, 10)];
}

function getNextRuns(expr: string, count: number): Date[] {
  const parts = expr.trim().split(/\s+/);
  if (parts.length < 5) return [];

  const mins = expandCronField(parts[0], 0, 59);
  const hours = expandCronField(parts[1], 0, 23);
  const days = expandCronField(parts[2], 1, 31);
  const months = expandCronField(parts[3], 1, 12);
  const weeks = expandCronField(parts[4], 0, 6);

  const now = new Date();
  const results: Date[] = [];
  let checked = 0;
  const maxCheck = 10000;

  for (let y = now.getFullYear(); results.length < count && checked < maxCheck; y++) {
    for (const m of months) {
      if (results.length >= count) break;
      for (const d of days) {
        if (results.length >= count) break;
        const date = new Date(y, m - 1, d);
        if (date.getMonth() !== m - 1) continue;
        const w = date.getDay();
        if (weeks.length < 7 && !weeks.includes(w)) continue;
        for (const h of hours) {
          for (const min of mins) {
            const candidate = new Date(y, m - 1, d, h, min, 0, 0);
            if (candidate > now && !results.some((r) => r.getTime() === candidate.getTime())) {
              results.push(candidate);
              if (results.length >= count) break;
            }
            checked++;
          }
        }
      }
    }
  }

  return results.slice(0, count).sort((a, b) => a.getTime() - b.getTime());
}

export function CronParser() {
  const { t, lang } = useI18n();
  const [expr, setExpr] = useState("0 9 * * 1-5");

  const description = useMemo(() => {
    try {
      return describeCron(expr, lang);
    } catch {
      return t("cronParser.invalidExpr");
    }
  }, [expr, lang, t]);

  const nextRuns = useMemo(() => {
    try {
      return getNextRuns(expr, 5);
    } catch {
      return [];
    }
  }, [expr]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("cronParser.title")}</h2>
        <p>{t("cronParser.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("cronParser.exprLabel")}</label>
        <input
          type="text"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          placeholder="0 9 * * 1-5"
          style={{ fontFamily: "var(--mono)", width: "100%" }}
        />
      </div>
      <div className="card col">
        <label className="label">{t("cronParser.presetsLabel")}</label>
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          {PRESET_KEYS.map((key, i) => (
            <button
              key={PRESET_EXPRS[i]}
              className="btn-secondary btn-small"
              onClick={() => setExpr(PRESET_EXPRS[i])}
            >
              {t(`cronParser.${key}`)}
            </button>
          ))}
        </div>
      </div>
      <div className="card col">
        <label className="label">{t("cronParser.readableLabel")}</label>
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: 12,
            color: "var(--text)",
            whiteSpace: "pre-wrap",
          }}
        >
          {description}
        </div>
      </div>
      {nextRuns.length > 0 && (
        <div className="card col">
          <label className="label">{t("cronParser.nextRunsLabel")}</label>
          <div className="col" style={{ gap: 4 }}>
            {nextRuns.map((d, i) => (
              <div key={i} style={{ fontFamily: "var(--mono)", fontSize: 12 }}>
                {d.toLocaleString(lang === "en" ? "en-US" : "zh-CN")}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
