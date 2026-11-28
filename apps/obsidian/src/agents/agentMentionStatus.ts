import { getActiveLocale, t } from "@/lib/i18n";
import type { AgentMention } from "@/agents/agentMentions";

export interface RunningAgentsLine {
  text: string;
  waiting: boolean;
}

function agentsDoing(names: readonly string[], verb: string): string {
  if (names.length >= 4) return t(`{count} teammates are ${verb}`, { count: names.length });
  if (names.length === 1) return t(`{names} is ${verb}`, { names: names[0] });
  const listed =
    getActiveLocale() === "zh"
      ? names.join("、")
      : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
  return t(`{names} are ${verb}`, { names: listed });
}

// The design's wording for the line above the composer: agents waiting on the user come first and turn it orange, and the chat's own tasks are only counted.
// https://github.com/Brevilabs/obsidian-copilot-private/issues/948
export function runningAgentsLine(
  runs: readonly AgentMention[],
  taskCount: number
): RunningAgentsLine {
  const waiting = runs.filter((run) => run.status !== "working");
  const working = runs.filter((run) => run.status === "working");
  const parts = [
    waiting.length === 1 && waiting[0].status === "permission"
      ? t("{name} needs your OK", { name: waiting[0].name })
      : waiting.length > 0
        ? agentsDoing(
            waiting.map((run) => run.name),
            "waiting for you"
          )
        : null,
    working.length > 0
      ? agentsDoing(
          working.map((run) => run.name),
          "working"
        )
      : null,
    taskCount > 0
      ? taskCount === 1
        ? t("1 task")
        : t("{count} tasks", { count: taskCount })
      : null,
  ];
  return {
    text: parts.filter((part) => part !== null).join(" · "),
    waiting: waiting.length > 0,
  };
}
