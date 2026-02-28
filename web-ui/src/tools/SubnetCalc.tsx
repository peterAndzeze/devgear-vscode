import { useState, useMemo } from "react";
import { useI18n } from "../i18n";

function ipToNum(ip: string): number | null {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return null;
  let n = 0;
  for (const p of parts) {
    const v = parseInt(p, 10);
    if (isNaN(v) || v < 0 || v > 255) return null;
    n = (n << 8) | v;
  }
  return n >>> 0;
}

function numToIp(n: number): string {
  return [
    (n >>> 24) & 0xff,
    (n >>> 16) & 0xff,
    (n >>> 8) & 0xff,
    n & 0xff,
  ].join(".");
}

interface SubnetResult {
  valid: boolean;
  network?: string;
  broadcast?: string;
  subnetMask?: string;
  wildcard?: string;
  totalHosts?: number;
  usableHosts?: number;
  firstUsable?: string;
  lastUsable?: string;
  error?: string;
}

function calcSubnet(input: string, t: (key: string) => string): SubnetResult {
  const trimmed = input.trim();
  if (!trimmed) return { valid: false, error: t("subnetCalc.errorInput") };

  const slash = trimmed.indexOf("/");
  const ipPart = slash >= 0 ? trimmed.slice(0, slash).trim() : trimmed;
  const cidrPart = slash >= 0 ? trimmed.slice(slash + 1).trim() : "";

  const ipNum = ipToNum(ipPart);
  if (ipNum === null) return { valid: false, error: t("subnetCalc.errorInvalidIp") };

  let prefix = 0;
  if (cidrPart) {
    prefix = parseInt(cidrPart, 10);
    if (isNaN(prefix) || prefix < 0 || prefix > 32) {
      return { valid: false, error: t("subnetCalc.errorCidrRange") };
    }
  } else {
    return { valid: false, error: t("subnetCalc.errorCidrPrefix") };
  }

  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (ipNum & mask) >>> 0;
  const broadcast = network | (~mask >>> 0);
  const totalHosts = Math.pow(2, 32 - prefix);
  const usableHosts = Math.max(0, totalHosts - 2);
  const firstUsable = prefix >= 31 ? network : network + 1;
  const lastUsable = prefix >= 31 ? broadcast : broadcast - 1;

  return {
    valid: true,
    network: numToIp(network),
    broadcast: numToIp(broadcast),
    subnetMask: numToIp(mask),
    wildcard: numToIp(~mask >>> 0),
    totalHosts,
    usableHosts,
    firstUsable: numToIp(firstUsable),
    lastUsable: numToIp(lastUsable),
  };
}

export function SubnetCalc() {
  const { t } = useI18n();
  const [input, setInput] = useState("192.168.1.0/24");

  const result = useMemo(() => calcSubnet(input, t), [input, t]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("subnetCalc.title")}</h2>
        <p>{t("subnetCalc.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("subnetCalc.inputLabel")}</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="192.168.1.0/24"
          style={{ fontFamily: "var(--mono)" }}
        />
      </div>
      {result.error && (
        <div className="card" style={{ color: "var(--error)" }}>
          {result.error}
        </div>
      )}
      {result.valid && (
        <div className="card col">
          <label className="label">{t("subnetCalc.resultLabel")}</label>
          <div className="col" style={{ gap: 8 }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{t("subnetCalc.network")}</span>
              <code style={{ fontFamily: "var(--mono)" }}>{result.network}</code>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{t("subnetCalc.broadcast")}</span>
              <code style={{ fontFamily: "var(--mono)" }}>{result.broadcast}</code>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{t("subnetCalc.subnetMask")}</span>
              <code style={{ fontFamily: "var(--mono)" }}>{result.subnetMask}</code>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{t("subnetCalc.wildcard")}</span>
              <code style={{ fontFamily: "var(--mono)" }}>{result.wildcard}</code>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{t("subnetCalc.totalHosts")}</span>
              <code style={{ fontFamily: "var(--mono)" }}>{result.totalHosts}</code>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{t("subnetCalc.usableHosts")}</span>
              <code style={{ fontFamily: "var(--mono)" }}>{result.usableHosts}</code>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{t("subnetCalc.firstUsable")}</span>
              <code style={{ fontFamily: "var(--mono)" }}>{result.firstUsable}</code>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{t("subnetCalc.lastUsable")}</span>
              <code style={{ fontFamily: "var(--mono)" }}>{result.lastUsable}</code>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
