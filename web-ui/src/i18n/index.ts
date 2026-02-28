import { createContext, useContext } from "react";
import { zh } from "./zh";
import { en } from "./en";

export type Locale = "zh" | "en";
type DeepStringRecord = { [k: string]: string | DeepStringRecord };

const dicts: Record<Locale, DeepStringRecord> = { zh, en };

export interface I18nContextValue {
  lang: Locale;
  setLang: (l: Locale) => void;
  t: (key: string) => string;
}

export const I18nContext = createContext<I18nContextValue>({
  lang: "zh",
  setLang: () => {},
  t: (k) => k,
});

export function createT(lang: Locale) {
  const dict = dicts[lang] ?? dicts.zh;
  return (key: string): string => {
    const parts = key.split(".");
    let val: any = dict;
    for (const p of parts) {
      val = val?.[p];
      if (val === undefined) return key;
    }
    return typeof val === "string" ? val : key;
  };
}

export function useI18n() {
  return useContext(I18nContext);
}
