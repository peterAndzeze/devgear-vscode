import { useState, useMemo } from "react";
import { copyToClipboard } from "../../bridge";
import { useI18n } from "../../i18n";

export interface CheatsheetItem {
  title: string;
  description: string;
  code: string;
  category: string;
}

interface CheatsheetLayoutProps {
  title: string;
  items: CheatsheetItem[];
}

export function CheatsheetLayout({ title, items }: CheatsheetLayoutProps) {
  const { t } = useI18n();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
    );
  }, [items, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, CheatsheetItem[]>();
    for (const item of filtered) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return map;
  }, [filtered]);

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{title}</h2>
        <p>{t("cheatsheet.searchDescription")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("cheatsheet.searchLabel")}</label>
        <input
          type="text"
          placeholder={t("cheatsheet.searchPlaceholder")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ fontFamily: "var(--mono)" }}
        />
      </div>
      <div className="col" style={{ gap: 16 }}>
        {Array.from(grouped.entries()).map(([category, categoryItems]) => (
          <div key={category} className="card col">
            <div
              className="label"
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "var(--primary)",
                marginBottom: 8,
              }}
            >
              {category}
            </div>
            <div className="col" style={{ gap: 12 }}>
              {categoryItems.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  style={{
                    padding: 12,
                    background: "var(--surface)",
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                  }}
                >
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{item.title}</div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--text-muted)",
                      marginBottom: 8,
                    }}
                  >
                    {item.description}
                  </div>
                  <div className="row" style={{ gap: 8, alignItems: "flex-start" }}>
                    <pre
                      style={{
                        margin: 0,
                        flex: 1,
                        padding: 10,
                        background: "var(--bg)",
                        borderRadius: 6,
                        fontSize: 12,
                        fontFamily: "var(--mono)",
                        overflow: "auto",
                      }}
                    >
                      <code>{item.code}</code>
                    </pre>
                    <button
                      className="btn-secondary btn-small"
                      onClick={() => copyToClipboard(item.code)}
                    >
                      {t("common.copy")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
