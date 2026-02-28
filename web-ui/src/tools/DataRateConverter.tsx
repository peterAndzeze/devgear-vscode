import { useState, useMemo } from "react";
import { useI18n } from "../i18n";

const BITS_UNITS = ["bps", "Kbps", "Mbps", "Gbps", "Tbps"] as const;
const BYTES_UNITS = ["B/s", "KB/s", "MB/s", "GB/s", "TB/s"] as const;
const ALL_UNITS = [...BITS_UNITS, ...BYTES_UNITS];

const BITS_TO_BPS: Record<string, number> = {
  bps: 1,
  Kbps: 1000,
  Mbps: 1_000_000,
  Gbps: 1_000_000_000,
  Tbps: 1_000_000_000_000,
};

const BYTES_TO_BPS: Record<string, number> = {
  "B/s": 8,
  "KB/s": 8 * 1000,
  "MB/s": 8 * 1_000_000,
  "GB/s": 8 * 1_000_000_000,
  "TB/s": 8 * 1_000_000_000_000,
};

function toBps(value: number, unit: string): number {
  if (BITS_TO_BPS[unit]) return value * BITS_TO_BPS[unit];
  if (BYTES_TO_BPS[unit]) return value * BYTES_TO_BPS[unit];
  return value;
}

function fromBps(bps: number, unit: string): number {
  if (BITS_TO_BPS[unit]) return bps / BITS_TO_BPS[unit];
  if (BYTES_TO_BPS[unit]) return bps / BYTES_TO_BPS[unit];
  return bps;
}

function formatValue(v: number): string {
  if (v === 0) return "0";
  if (Math.abs(v) >= 1e12) return v.toExponential(2);
  if (Math.abs(v) >= 1e9) return v.toFixed(2);
  if (Math.abs(v) >= 1e6) return v.toFixed(2);
  if (Math.abs(v) >= 1e3) return v.toFixed(2);
  if (Math.abs(v) < 0.01 && v !== 0) return v.toExponential(2);
  return v.toFixed(4);
}

export function DataRateConverter() {
  const { t } = useI18n();
  const [value, setValue] = useState(100);
  const [fromUnit, setFromUnit] = useState<(typeof ALL_UNITS)[number]>("Mbps");

  const conversions = useMemo(() => {
    const bps = toBps(value, fromUnit);
    return ALL_UNITS.map((u) => ({
      unit: u,
      value: fromBps(bps, u),
    }));
  }, [value, fromUnit]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("dataRate.title")}</h2>
        <p>{t("dataRate.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("common.input")}</label>
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value) || 0)}
            style={{ fontFamily: "var(--mono)", width: 120 }}
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value as (typeof ALL_UNITS)[number])}
          >
            {ALL_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="card col">
        <label className="label">{t("dataRate.resultLabel")}</label>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: 12,
          }}
        >
          {conversions.map(({ unit, value: v }) => (
            <div
              key={unit}
              style={{
                padding: 12,
                background: "var(--surface)",
                borderRadius: 8,
                border: "1px solid var(--border)",
              }}
            >
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>
                {unit}
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 14 }}>
                {formatValue(v)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
