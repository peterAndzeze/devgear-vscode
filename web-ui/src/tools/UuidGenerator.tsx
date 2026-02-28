import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

function generateUuid(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function UuidGenerator() {
  const { t } = useI18n();
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);

  const generate = () => {
    const n = Math.min(20, Math.max(1, count));
    const list: string[] = [];
    for (let i = 0; i < n; i++) {
      let u = generateUuid();
      if (uppercase) u = u.toUpperCase();
      list.push(u);
    }
    setUuids(list);
  };

  const copyAll = () => {
    if (uuids.length) copyToClipboard(uuids.join("\n"));
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("uuidGenerator.title")}</h2>
        <p>{t("uuidGenerator.description")}</p>
      </div>
      <div className="card col">
        <div className="row" style={{ gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <label className="label" style={{ margin: 0 }}>
            {t("uuidGenerator.count")}
          </label>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(Number(e.target.value) || 5)}
            min={1}
            max={20}
            style={{ fontFamily: "var(--mono)", width: 60 }}
          />
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
            />
            {t("uuidGenerator.uppercase")}
          </label>
          <button className="btn-primary" onClick={generate}>
            {t("uuidGenerator.generate")}
          </button>
          <button
            className="btn-secondary btn-small"
            onClick={copyAll}
            disabled={!uuids.length}
          >
            {t("common.copyAll")}
          </button>
        </div>
      </div>
      {uuids.length > 0 && (
        <div className="card col">
          <label className="label">{t("uuidGenerator.resultLabel")}</label>
          <div className="col" style={{ gap: 6 }}>
            {uuids.map((u, i) => (
              <div
                key={`${u}-${i}`}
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
                  {u}
                </code>
                <button
                  className="btn-secondary btn-small"
                  onClick={() => copyToClipboard(u)}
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
