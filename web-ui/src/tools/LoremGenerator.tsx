import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

const LOREM_EN = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
  "Curabitur pretium tincidunt lacus nulla facilisi.",
  "Pellentesque habitant morbi tristique senectus et netus.",
  "Vestibulum ante ipsum primis in faucibus orci luctus.",
  "Nulla facilisi integer non velit donec diam neque.",
  "Suspendisse potenti nullam ac tortor vitae purus faucibus.",
];

const LOREM_ZH = [
  "人工智能正在改变我们的生活方式。",
  "技术的发展日新月异，令人目不暇接。",
  "在这个信息爆炸的时代，学习变得尤为重要。",
  "创新是推动社会进步的重要动力。",
  "团队合作能够产生意想不到的效果。",
  "持续学习是保持竞争力的关键。",
  "用户体验决定了产品的成败。",
  "数据驱动决策已成为行业共识。",
  "简洁的设计往往更能打动人心。",
  "跨界融合催生了无数新的可能。",
];

function generateLorem(paragraphs: number, type: "chinese" | "english"): string {
  const sentences = type === "chinese" ? LOREM_ZH : LOREM_EN;
  const result: string[] = [];
  for (let p = 0; p < paragraphs; p++) {
    const numSentences = 3 + Math.floor(Math.random() * 3);
    const para: string[] = [];
    for (let s = 0; s < numSentences; s++) {
      para.push(sentences[Math.floor(Math.random() * sentences.length)]);
    }
    result.push(para.join(" "));
  }
  return result.join("\n\n");
}

export function LoremGenerator() {
  const { t } = useI18n();
  const [paragraphs, setParagraphs] = useState(3);
  const [type, setType] = useState<"chinese" | "english">("chinese");
  const [output, setOutput] = useState("");

  const generate = () => {
    setOutput(generateLorem(paragraphs, type));
  };

  const handleCopy = () => {
    if (output) copyToClipboard(output);
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("loremGenerator.title")}</h2>
        <p>{t("loremGenerator.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("loremGenerator.paragraphsLabel")}</label>
        <input
          type="number"
          min={1}
          max={10}
          value={paragraphs}
          onChange={(e) => setParagraphs(Math.min(10, Math.max(1, Number(e.target.value) || 1)))}
          style={{ fontFamily: "var(--mono)", width: 80 }}
        />
        <label className="label">{t("loremGenerator.typeLabel")}</label>
        <div className="row" style={{ gap: 8 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input
              type="radio"
              name="lorem-type"
              checked={type === "chinese"}
              onChange={() => setType("chinese")}
            />
            {t("loremGenerator.chinese")}
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input
              type="radio"
              name="lorem-type"
              checked={type === "english"}
              onChange={() => setType("english")}
            />
            {t("loremGenerator.english")}
          </label>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn-primary" onClick={generate}>
            {t("common.generate")}
          </button>
          <button className="btn-secondary btn-small" onClick={handleCopy} disabled={!output}>
            {t("common.copy")}
          </button>
        </div>
      </div>
      {output && (
        <div className="card col">
          <label className="label">{t("common.output")}</label>
          <textarea
            value={output}
            readOnly
            style={{ fontFamily: "var(--mono)", minHeight: 180 }}
          />
        </div>
      )}
    </div>
  );
}
