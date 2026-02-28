import { useState, useEffect, useCallback, useMemo } from "react";
import { I18nContext, createT, type Locale } from "./i18n";
import { JsonFormatter } from "./tools/JsonFormatter";
import { Base64Tool } from "./tools/Base64Tool";
import { TimestampTool } from "./tools/TimestampTool";
import { UuidGenerator } from "./tools/UuidGenerator";
import { PasswordGenerator } from "./tools/PasswordGenerator";
import { UrlCodec } from "./tools/UrlCodec";
import { HtmlEntity } from "./tools/HtmlEntity";
import { YamlFormatter } from "./tools/YamlFormatter";
import { SqlFormatter } from "./tools/SqlFormatter";
import { HashGenerator } from "./tools/HashGenerator";
import { NumberBase } from "./tools/NumberBase";
import { ColorConverter } from "./tools/ColorConverter";
import { TextCounter } from "./tools/TextCounter";
import { TextTransform } from "./tools/TextTransform";
import { RandomGenerator } from "./tools/RandomGenerator";
import { CssUnit } from "./tools/CssUnit";
import { JwtDecoder } from "./tools/JwtDecoder";
import { RegexTester } from "./tools/RegexTester";
import { TextDiff } from "./tools/TextDiff";
import { CronParser } from "./tools/CronParser";
import { UnicodeConverter } from "./tools/UnicodeConverter";
import { HexString } from "./tools/HexString";
import { LoremGenerator } from "./tools/LoremGenerator";
import { JsonCsv } from "./tools/JsonCsv";
import { AesDes } from "./tools/AesDes";
import { SqlToJava } from "./tools/SqlToJava";
import { CurlToCode } from "./tools/CurlToCode";
import { JsonToCode } from "./tools/JsonToCode";
import { SubnetCalc } from "./tools/SubnetCalc";
import { KeyPairGen } from "./tools/KeyPairGen";
import { CssGradient } from "./tools/CssGradient";
import { CssShadow } from "./tools/CssShadow";
import { CssRadius } from "./tools/CssRadius";
import { HttpStatus } from "./tools/HttpStatus";
import { DataRateConverter } from "./tools/DataRateConverter";
import { GitCheatsheet } from "./tools/cheatsheets/GitCheatsheet";
import { DockerCheatsheet } from "./tools/cheatsheets/DockerCheatsheet";
import { LinuxCheatsheet } from "./tools/cheatsheets/LinuxCheatsheet";
import { MysqlCheatsheet } from "./tools/cheatsheets/MysqlCheatsheet";
import { RedisCheatsheet } from "./tools/cheatsheets/RedisCheatsheet";
import { NginxCheatsheet } from "./tools/cheatsheets/NginxCheatsheet";
import { K8sCheatsheet } from "./tools/cheatsheets/K8sCheatsheet";
import { SpringBootCheatsheet } from "./tools/cheatsheets/SpringBootCheatsheet";
import { SpringCloudCheatsheet } from "./tools/cheatsheets/SpringCloudCheatsheet";

interface ToolDef {
  id: string;
  nameKey: string;
  icon: string;
  category: string;
  component: React.FC;
  premium?: boolean;
}

const FREE_TOOL_IDS = new Set([
  "json-formatter", "yaml-formatter", "sql-formatter",
  "base64", "url-codec", "html-entity",
  "timestamp", "number-base", "color-converter", "css-unit",
  "uuid-generator", "password-generator", "hash-generator",
  "text-counter", "text-transform", "random-generator",
  "http-status", "json-csv", "lorem-generator", "unicode-converter",
]);

const CATEGORY_IDS = ["encoding", "formatter", "text", "converter", "generator", "dev", "cheatsheet"];

const TOOLS: ToolDef[] = [
  { id: "base64", nameKey: "tool.base64", icon: "B64", category: "encoding", component: Base64Tool },
  { id: "url-codec", nameKey: "tool.urlCodec", icon: "%", category: "encoding", component: UrlCodec },
  { id: "html-entity", nameKey: "tool.htmlEntity", icon: "&&", category: "encoding", component: HtmlEntity },
  { id: "jwt-decoder", nameKey: "tool.jwtDecoder", icon: "🔑", category: "encoding", component: JwtDecoder, premium: true },
  { id: "aes-des", nameKey: "tool.aesDes", icon: "🔐", category: "encoding", component: AesDes, premium: true },
  { id: "unicode-converter", nameKey: "tool.unicode", icon: "U", category: "encoding", component: UnicodeConverter },
  { id: "hex-string", nameKey: "tool.hexString", icon: "0x", category: "encoding", component: HexString },
  { id: "json-formatter", nameKey: "tool.jsonFormatter", icon: "{ }", category: "formatter", component: JsonFormatter },
  { id: "yaml-formatter", nameKey: "tool.yamlFormatter", icon: "Y{}", category: "formatter", component: YamlFormatter },
  { id: "sql-formatter", nameKey: "tool.sqlFormatter", icon: "DB", category: "formatter", component: SqlFormatter },
  { id: "text-counter", nameKey: "tool.textCounter", icon: "Aa", category: "text", component: TextCounter },
  { id: "text-transform", nameKey: "tool.textTransform", icon: "aA", category: "text", component: TextTransform },
  { id: "text-diff", nameKey: "tool.textDiff", icon: "±", category: "text", component: TextDiff, premium: true },
  { id: "lorem-generator", nameKey: "tool.loremGenerator", icon: "T", category: "text", component: LoremGenerator },
  { id: "timestamp", nameKey: "tool.timestamp", icon: "⏱", category: "converter", component: TimestampTool },
  { id: "number-base", nameKey: "tool.numberBase", icon: "0x", category: "converter", component: NumberBase },
  { id: "color-converter", nameKey: "tool.colorConverter", icon: "🎨", category: "converter", component: ColorConverter },
  { id: "css-unit", nameKey: "tool.cssUnit", icon: "px", category: "converter", component: CssUnit },
  { id: "css-gradient", nameKey: "tool.cssGradient", icon: "〰", category: "converter", component: CssGradient, premium: true },
  { id: "css-shadow", nameKey: "tool.cssShadow", icon: "◐", category: "converter", component: CssShadow, premium: true },
  { id: "css-radius", nameKey: "tool.cssRadius", icon: "◐", category: "converter", component: CssRadius, premium: true },
  { id: "data-rate", nameKey: "tool.dataRate", icon: "↻", category: "converter", component: DataRateConverter, premium: true },
  { id: "json-csv", nameKey: "tool.jsonCsv", icon: "⇄", category: "converter", component: JsonCsv },
  { id: "sql-to-java", nameKey: "tool.sqlToJava", icon: "J", category: "converter", component: SqlToJava, premium: true },
  { id: "curl-to-code", nameKey: "tool.curlToCode", icon: "→", category: "converter", component: CurlToCode, premium: true },
  { id: "json-to-code", nameKey: "tool.jsonToCode", icon: "{}", category: "converter", component: JsonToCode, premium: true },
  { id: "uuid-generator", nameKey: "tool.uuidGenerator", icon: "ID", category: "generator", component: UuidGenerator },
  { id: "password-generator", nameKey: "tool.passwordGenerator", icon: "🔐", category: "generator", component: PasswordGenerator },
  { id: "hash-generator", nameKey: "tool.hashGenerator", icon: "#", category: "generator", component: HashGenerator },
  { id: "random-generator", nameKey: "tool.randomGenerator", icon: "🎲", category: "generator", component: RandomGenerator },
  { id: "keypair-gen", nameKey: "tool.keypairGen", icon: "🔑", category: "generator", component: KeyPairGen, premium: true },
  { id: "regex-tester", nameKey: "tool.regexTester", icon: ".*", category: "dev", component: RegexTester, premium: true },
  { id: "cron-parser", nameKey: "tool.cronParser", icon: "⏰", category: "dev", component: CronParser, premium: true },
  { id: "subnet-calc", nameKey: "tool.subnetCalc", icon: "🌐", category: "dev", component: SubnetCalc, premium: true },
  { id: "http-status", nameKey: "tool.httpStatus", icon: "📡", category: "dev", component: HttpStatus },
  { id: "cheatsheet-git", nameKey: "tool.cheatsheetGit", icon: "G", category: "cheatsheet", component: GitCheatsheet, premium: true },
  { id: "cheatsheet-docker", nameKey: "tool.cheatsheetDocker", icon: "D", category: "cheatsheet", component: DockerCheatsheet, premium: true },
  { id: "cheatsheet-linux", nameKey: "tool.cheatsheetLinux", icon: "L", category: "cheatsheet", component: LinuxCheatsheet, premium: true },
  { id: "cheatsheet-mysql", nameKey: "tool.cheatsheetMysql", icon: "M", category: "cheatsheet", component: MysqlCheatsheet, premium: true },
  { id: "cheatsheet-redis", nameKey: "tool.cheatsheetRedis", icon: "R", category: "cheatsheet", component: RedisCheatsheet, premium: true },
  { id: "cheatsheet-nginx", nameKey: "tool.cheatsheetNginx", icon: "N", category: "cheatsheet", component: NginxCheatsheet, premium: true },
  { id: "cheatsheet-k8s", nameKey: "tool.cheatsheetK8s", icon: "K", category: "cheatsheet", component: K8sCheatsheet, premium: true },
  { id: "cheatsheet-springboot", nameKey: "tool.cheatsheetSpringBoot", icon: "S", category: "cheatsheet", component: SpringBootCheatsheet, premium: true },
  { id: "cheatsheet-springcloud", nameKey: "tool.cheatsheetSpringCloud", icon: "☁", category: "cheatsheet", component: SpringCloudCheatsheet, premium: true },
];

function detectLang(): Locale {
  const w = window as any;
  if (w.ideLanguage === "en") return "en";
  if (w.ideLanguage === "zh") return "zh";
  return navigator.language.startsWith("zh") ? "zh" : "en";
}

function detectInitialTool(): string {
  return (window as any).__initialTool || "json-formatter";
}

export default function App() {
  const [lang, setLang] = useState<Locale>(detectLang);
  const [activeTool, setActiveTool] = useState(detectInitialTool);
  const [search, setSearch] = useState("");

  const t = useMemo(() => createT(lang), [lang]);
  const ctxValue = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  const handleNavigate = useCallback((toolId: string) => {
    if (TOOLS.find((td) => td.id === toolId)) setActiveTool(toolId);
  }, []);

  useEffect(() => {
    window.navigateToTool = handleNavigate;
    (window as any).setLanguage = (l: string) => {
      if (l === "en" || l === "zh") setLang(l);
    };
    return () => {
      window.navigateToTool = undefined;
      (window as any).setLanguage = undefined;
    };
  }, [handleNavigate]);

  const filtered = search.trim()
    ? TOOLS.filter((td) => t(td.nameKey).toLowerCase().includes(search.toLowerCase()) || td.id.includes(search.toLowerCase()))
    : TOOLS;

  const current = TOOLS.find((td) => td.id === activeTool) || TOOLS[0];
  const ToolComponent = current.component;

  return (
    <I18nContext.Provider value={ctxValue}>
      <nav className="sidebar">
        <div className="sidebar-header">
          <span>⚡</span> DevGear
        </div>
        <div className="sidebar-search">
          <input
            type="text"
            placeholder={t("sidebar.searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {CATEGORY_IDS.map((catId) => {
            const catTools = filtered.filter((td) => td.category === catId);
            if (catTools.length === 0) return null;
            return (
              <div key={catId} className="sidebar-group">
                <div className="sidebar-group-title">{t(`category.${catId}`)}</div>
                {catTools.map((tool) => (
                  <div
                    key={tool.id}
                    className={`sidebar-item ${activeTool === tool.id ? "active" : ""}`}
                    onClick={() => { setActiveTool(tool.id); setSearch(""); }}
                  >
                    <span className="icon">{tool.icon}</span>
                    {t(tool.nameKey)}
                    {tool.premium && <span className="premium-badge">PRO</span>}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        <div className="sidebar-footer">
          <button
            className="lang-toggle"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            title={lang === "zh" ? "Switch to English" : "切换到中文"}
          >
            🌐 {lang === "zh" ? "EN" : "中文"}
          </button>
          <a
            className="feedback-link"
            href="https://github.com/peterAndzeze/devgear-vscode/issues"
            target="_blank"
            rel="noopener noreferrer"
            title={lang === "zh" ? "反馈建议" : "Feedback"}
          >
            💬
          </a>
        </div>
      </nav>
      <main className="main-content">
        <ToolComponent />
      </main>
    </I18nContext.Provider>
  );
}
