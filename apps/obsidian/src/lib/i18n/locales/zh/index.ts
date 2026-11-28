import { agentCoreZh } from "@/lib/i18n/locales/zh/agentCore";
import { agentUiZh } from "@/lib/i18n/locales/zh/agentUi";
import { chatZh } from "@/lib/i18n/locales/zh/chat";
import { commonZh } from "@/lib/i18n/locales/zh/common";
import { settingsZh } from "@/lib/i18n/locales/zh/settings";
import { teammatesZh } from "@/lib/i18n/locales/zh/teammates";

export const zh: Readonly<Record<string, string>> = Object.freeze({
  ...commonZh,
  ...agentCoreZh,
  ...agentUiZh,
  ...teammatesZh,
  ...chatZh,
  ...settingsZh,
});
