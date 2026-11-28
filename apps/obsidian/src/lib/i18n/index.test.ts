import { getActiveLocale, isUiLanguage, resolveLocale, setActiveLocale, t } from "@/lib/i18n";

jest.mock("@/lib/i18n/locales/zh", () => ({
  zh: {
    Save: "保存",
    "Deleted {count} notes": "已删除 {count} 条笔记",
  },
}));

describe("i18n", () => {
  afterEach(() => {
    setActiveLocale("en");
  });

  describe("isUiLanguage()", () => {
    it("accepts auto, en and zh and rejects anything else", () => {
      expect(isUiLanguage("auto")).toBe(true);
      expect(isUiLanguage("en")).toBe(true);
      expect(isUiLanguage("zh")).toBe(true);
      expect(isUiLanguage("fr")).toBe(false);
      expect(isUiLanguage(undefined)).toBe(false);
    });
  });

  describe("resolveLocale()", () => {
    it("follows Obsidian's interface language when the setting is auto", () => {
      expect(resolveLocale("auto", "zh-cn")).toBe("zh");
      expect(resolveLocale("auto", "zh-TW")).toBe("zh");
      expect(resolveLocale("auto", "fr")).toBe("en");
      expect(resolveLocale("auto", "en")).toBe("en");
    });

    it("uses the chosen language regardless of Obsidian's interface language", () => {
      expect(resolveLocale("en", "zh-cn")).toBe("en");
      expect(resolveLocale("zh", "en")).toBe("zh");
    });
  });

  describe("setActiveLocale()", () => {
    it("changes the locale that getActiveLocale reports", () => {
      expect(getActiveLocale()).toBe("en");
      setActiveLocale("zh");
      expect(getActiveLocale()).toBe("zh");
    });
  });

  describe("t()", () => {
    it("returns the English text unchanged when the interface is English", () => {
      expect(t("Save")).toBe("Save");
    });

    it("returns the Chinese translation when the interface is Chinese", () => {
      setActiveLocale("zh");
      expect(t("Save")).toBe("保存");
    });

    it("falls back to the English text when no translation exists", () => {
      setActiveLocale("zh");
      expect(t("Untranslated label")).toBe("Untranslated label");
    });

    it("fills named placeholders in either language", () => {
      expect(t("Deleted {count} notes", { count: 3 })).toBe("Deleted 3 notes");
      setActiveLocale("zh");
      expect(t("Deleted {count} notes", { count: 3 })).toBe("已删除 3 条笔记");
    });

    it("leaves braces without a matching value untouched", () => {
      expect(t("Use {} or {name}", { other: "x" })).toBe("Use {} or {name}");
    });
  });
});
