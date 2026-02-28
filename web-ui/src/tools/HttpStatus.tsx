import { useState, useMemo } from "react";
import { useI18n } from "../i18n";

interface StatusItem {
  code: number;
  name: string;
  briefKey: string;
  detailKey: string;
}

const STATUS_LIST: StatusItem[] = [
  { code: 100, name: "Continue", briefKey: "httpStatus.s100", detailKey: "httpStatus.s100d" },
  { code: 101, name: "Switching Protocols", briefKey: "httpStatus.s101", detailKey: "httpStatus.s101d" },
  { code: 200, name: "OK", briefKey: "httpStatus.s200", detailKey: "httpStatus.s200d" },
  { code: 201, name: "Created", briefKey: "httpStatus.s201", detailKey: "httpStatus.s201d" },
  { code: 204, name: "No Content", briefKey: "httpStatus.s204", detailKey: "httpStatus.s204d" },
  { code: 301, name: "Moved Permanently", briefKey: "httpStatus.s301", detailKey: "httpStatus.s301d" },
  { code: 302, name: "Found", briefKey: "httpStatus.s302", detailKey: "httpStatus.s302d" },
  { code: 304, name: "Not Modified", briefKey: "httpStatus.s304", detailKey: "httpStatus.s304d" },
  { code: 307, name: "Temporary Redirect", briefKey: "httpStatus.s307", detailKey: "httpStatus.s307d" },
  { code: 308, name: "Permanent Redirect", briefKey: "httpStatus.s308", detailKey: "httpStatus.s308d" },
  { code: 400, name: "Bad Request", briefKey: "httpStatus.s400", detailKey: "httpStatus.s400d" },
  { code: 401, name: "Unauthorized", briefKey: "httpStatus.s401", detailKey: "httpStatus.s401d" },
  { code: 403, name: "Forbidden", briefKey: "httpStatus.s403", detailKey: "httpStatus.s403d" },
  { code: 404, name: "Not Found", briefKey: "httpStatus.s404", detailKey: "httpStatus.s404d" },
  { code: 405, name: "Method Not Allowed", briefKey: "httpStatus.s405", detailKey: "httpStatus.s405d" },
  { code: 408, name: "Request Timeout", briefKey: "httpStatus.s408", detailKey: "httpStatus.s408d" },
  { code: 409, name: "Conflict", briefKey: "httpStatus.s409", detailKey: "httpStatus.s409d" },
  { code: 413, name: "Payload Too Large", briefKey: "httpStatus.s413", detailKey: "httpStatus.s413d" },
  { code: 415, name: "Unsupported Media Type", briefKey: "httpStatus.s415", detailKey: "httpStatus.s415d" },
  { code: 429, name: "Too Many Requests", briefKey: "httpStatus.s429", detailKey: "httpStatus.s429d" },
  { code: 500, name: "Internal Server Error", briefKey: "httpStatus.s500", detailKey: "httpStatus.s500d" },
  { code: 501, name: "Not Implemented", briefKey: "httpStatus.s501", detailKey: "httpStatus.s501d" },
  { code: 502, name: "Bad Gateway", briefKey: "httpStatus.s502", detailKey: "httpStatus.s502d" },
  { code: 503, name: "Service Unavailable", briefKey: "httpStatus.s503", detailKey: "httpStatus.s503d" },
  { code: 504, name: "Gateway Timeout", briefKey: "httpStatus.s504", detailKey: "httpStatus.s504d" },
];

const CATEGORIES = [
  { id: "1xx", labelKey: "httpStatus.cat1xx", min: 100, max: 199 },
  { id: "2xx", labelKey: "httpStatus.cat2xx", min: 200, max: 299 },
  { id: "3xx", labelKey: "httpStatus.cat3xx", min: 300, max: 399 },
  { id: "4xx", labelKey: "httpStatus.cat4xx", min: 400, max: 499 },
  { id: "5xx", labelKey: "httpStatus.cat5xx", min: 500, max: 599 },
];

export function HttpStatus() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return STATUS_LIST;
    return STATUS_LIST.filter(
      (s) =>
        String(s.code).includes(q) ||
        s.name.toLowerCase().includes(q) ||
        t(s.briefKey).toLowerCase().includes(q)
    );
  }, [search]);

  const grouped = useMemo(() => {
    const result: { cat: (typeof CATEGORIES)[0]; items: StatusItem[] }[] = [];
    for (const cat of CATEGORIES) {
      const items = filtered.filter((s) => s.code >= cat.min && s.code <= cat.max);
      if (items.length) result.push({ cat, items });
    }
    return result;
  }, [filtered]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("httpStatus.title")}</h2>
        <p>{t("httpStatus.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("httpStatus.searchLabel")}</label>
        <input
          type="text"
          placeholder={t("httpStatus.searchPlaceholder")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ fontFamily: "var(--mono)" }}
        />
      </div>
      <div className="col" style={{ gap: 16 }}>
        {grouped.map(({ cat, items }) => (
          <div key={cat.id} className="card col">
            <div
              className="label"
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "var(--primary)",
                marginBottom: 8,
              }}
            >
              {t(cat.labelKey)}
            </div>
            <div className="col" style={{ gap: 8 }}>
              {items.map((item) => (
                <div
                  key={item.code}
                  style={{
                    padding: 12,
                    background: "var(--surface)",
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                    cursor: "pointer",
                  }}
                  onClick={() => setExpanded(expanded === item.code ? null : item.code)}
                >
                  <div className="row" style={{ gap: 12, alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: "var(--mono)",
                        fontWeight: 600,
                        minWidth: 48,
                        color:
                          item.code >= 500
                            ? "var(--error)"
                            : item.code >= 400
                            ? "var(--error)"
                            : item.code >= 300
                            ? "var(--primary)"
                            : "var(--success)",
                      }}
                    >
                      {item.code}
                    </span>
                    <span style={{ fontWeight: 600 }}>{item.name}</span>
                    <span style={{ color: "var(--text-muted)", fontSize: 13 }}>
                      {t(item.briefKey)}
                    </span>
                  </div>
                  {expanded === item.code && (
                    <div
                      style={{
                        marginTop: 8,
                        paddingTop: 8,
                        borderTop: "1px solid var(--border)",
                        color: "var(--text-muted)",
                        fontSize: 13,
                      }}
                    >
                      {t(item.detailKey)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
