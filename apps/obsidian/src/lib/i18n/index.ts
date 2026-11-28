import { zh } from "@/lib/i18n/locales/zh";

export type UiLanguage = "auto" | "en" | "zh";

export type ActiveLocale = "en" | "zh";

type TranslationVars = Readonly<Record<string, string | number>>;

export const UI_LANGUAGES: readonly UiLanguage[] = Object.freeze(["auto", "en", "zh"]);

let activeLocale: ActiveLocale = "en";

export function isUiLanguage(value: unknown): value is UiLanguage {
  return typeof value === "string" && (UI_LANGUAGES as readonly string[]).includes(value);
}

export function resolveLocale(language: UiLanguage, obsidianLocale: string): ActiveLocale {
  const effective = language === "auto" ? obsidianLocale : language;
  return effective.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function setActiveLocale(locale: ActiveLocale): void {
  activeLocale = locale;
}

export function getActiveLocale(): ActiveLocale {
  return activeLocale;
}

function interpolate(template: string, vars: TranslationVars): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : placeholder
  );
}

export function t(text: string, vars?: TranslationVars): string {
  const template = activeLocale === "zh" ? (zh[text] ?? text) : text;
  return vars ? interpolate(template, vars) : template;
}
