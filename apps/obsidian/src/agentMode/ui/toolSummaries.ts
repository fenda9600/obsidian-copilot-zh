import { t } from "@/lib/i18n";
import type { LucideIcon } from "lucide-react";
import { Bot, MessageCircleQuestion } from "lucide-react";
import { pickToolIcon } from "@/agentMode/ui/toolIcons";
import type { ToolCallPart } from "@/agentMode/ui/agentTrail";
import { toolUseLabel } from "@/agentMode/session/copilotToolCalls";
import { formatDuration } from "@/lib/duration";
import { humanizeToolName } from "@/lib/toolName";
import { diffTargetPaths, primaryEditTargetPath } from "@/agentMode/session/editTargets";
import { basename } from "@/utils/pathUtils";
import { isAbsolutePath } from "@/utils/vaultPath";

export interface ToolSummaryContext {
  vaultBase: string | null;
}

export interface ToolTarget {
  path: string;
  label: string;
}

export interface ToolSummary {
  icon: LucideIcon;
  collapsedLine: (part: ToolCallPart, ctx?: ToolSummaryContext) => string;
  outcome: (part: ToolCallPart) => string | null;
  expandedDetails?: (part: ToolCallPart) => string | null;
  target?: (part: ToolCallPart, ctx?: ToolSummaryContext) => ToolTarget | null;
}

export function lookupToolSummary(part: ToolCallPart): ToolSummary {
  const base = selectToolSummary(part);
  const label = toolUseLabel(part.copilotTools);
  if (label) return { ...base, collapsedLine: () => label };
  if (!part.mcpServer) return base;
  const server = part.mcpServer;
  return {
    ...base,
    collapsedLine: (p, ctx) => `${server} · ${base.collapsedLine(p, ctx)}`,
  };
}

function selectToolSummary(part: ToolCallPart): ToolSummary {
  // A user's choice remains the visible result even when a late adapter
  // update retains the original tool kind or vendor name.
  // https://github.com/Brevilabs/obsidian-copilot-private/issues/41
  if (part.userResponse) return USER_RESPONSE_SUMMARY;
  if (isSubagentTask(part)) return TASK_SUMMARY;
  if (part.vendorToolName) {
    const v = VENDOR_SUMMARIES[part.vendorToolName];
    if (v) return v;
  }
  if (part.toolKind) {
    const k = KIND_SUMMARIES[part.toolKind];
    if (k) return k;
  }
  return GENERIC_SUMMARY;
}

function isSubagentTask(part: ToolCallPart): boolean {
  if (part.vendorToolName) return false;
  if (part.toolKind && part.toolKind !== "other") return false;
  const input = part.input as { subagent_type?: unknown } | null | undefined;
  return typeof input?.subagent_type === "string";
}

export function pluralize(n: number, singular: string): string {
  return `${n} ${n === 1 ? singular : `${singular}s`}`;
}

function targetFromTitle(part: ToolCallPart): string {
  const title = part.title;
  if (!title) return "…";
  if (part.vendorToolName && title.toLowerCase() === part.vendorToolName.toLowerCase()) return "…";
  return title;
}

function genericToolLabel(part: ToolCallPart): string {
  if (!part.vendorToolName && /\s/.test(part.title)) return part.title;
  const bare = part.vendorToolName ?? part.title;
  return humanizeToolName(bare) || t("Tool call");
}

function firstQuestionText(part: ToolCallPart): string | null {
  const input = part.input as
    | { questions?: Array<{ question?: unknown; header?: unknown }> }
    | null
    | undefined;
  const first = input?.questions?.[0];
  if (!first) return null;
  const header = typeof first.header === "string" ? first.header.trim() : "";
  if (header) return header;
  const question = typeof first.question === "string" ? first.question.trim() : "";
  return question || null;
}

type VerbVars = Readonly<Record<string, string | number>>;

function verb(part: ToolCallPart, progressive: string, past: string, vars?: VerbVars): string {
  return t(part.status === "pending" || part.status === "in_progress" ? progressive : past, vars);
}

function fileChangeVerb(
  part: ToolCallPart,
  progressive: string,
  past: string,
  negated: string,
  vars?: VerbVars
): string {
  // A failed, denied or stopped file change leaves the note untouched, so the label
  // must not claim it happened.
  // https://github.com/Brevilabs/obsidian-copilot-private/issues/691
  return part.status === "failed" || part.status === "cancelled"
    ? t(negated, vars)
    : verb(part, progressive, past, vars);
}

function createsNewFile(part: ToolCallPart): boolean {
  const diffs = (part.output ?? []).filter((o) => o.type === "diff");
  return diffs.length > 0 && diffs.every((o) => o.oldText === null);
}

function fileTarget(part: ToolCallPart, ctx?: ToolSummaryContext): ToolTarget | null {
  const path = primaryEditTargetPath(
    { locations: part.locations, input: part.input, diffPaths: diffTargetPaths(part.output) },
    ctx?.vaultBase ?? null
  );
  if (!path) return null;
  const name = basename(path);
  if (!isAbsolutePath(path)) return { path, label: name };
  return { path, label: name ? `…/${name}` : "…" };
}

function skillNameFromInput(part: ToolCallPart): string | null {
  const input = part.input as { skill?: unknown } | null | undefined;
  const skill = input?.skill;
  if (typeof skill !== "string") return null;
  const trimmed = skill.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function queryFromInput(part: ToolCallPart): string | null {
  const input = part.input as
    | { query?: unknown; pattern?: unknown; q?: unknown }
    | null
    | undefined;
  for (const k of ["query", "pattern", "q"] as const) {
    const v = input?.[k];
    if (typeof v === "string" && v.length > 0) return v;
  }
  return null;
}

function diffStats(part: ToolCallPart): { added: number; removed: number } {
  let added = 0;
  let removed = 0;
  for (const o of part.output ?? []) {
    if (o.type !== "diff") continue;
    if (o.oldText !== null) {
      removed += o.oldText.split("\n").length;
    }
    added += o.newText.split("\n").length;
  }
  return { added, removed };
}

function approxTokens(part: ToolCallPart): number {
  let chars = 0;
  for (const o of part.output ?? []) {
    if (o.type === "text") chars += o.text.length;
  }
  return Math.round(chars / 4);
}

const READ_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "Read" }),
  collapsedLine: (p, ctx) =>
    verb(p, "Reading {target}", "Read {target}", {
      target: fileTarget(p, ctx)?.label ?? targetFromTitle(p),
    }),
  outcome: (p) => {
    const tokens = approxTokens(p);
    return tokens > 0 ? t("~{count} tokens", { count: formatTokens(tokens) }) : null;
  },
  target: fileTarget,
};

const LIST_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "LS" }),
  collapsedLine: (p, ctx) => {
    const folder = fileTarget(p, ctx)?.label;
    return folder
      ? verb(p, "Listing {target}", "Listed {target}", { target: folder })
      : verb(p, "Listing vault root", "Listed vault root");
  },
  outcome: () => null,
};

const EDIT_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "Edit" }),
  collapsedLine: (p, ctx) => {
    const diffPathCount = diffTargetPaths(p.output).length;
    const target =
      diffPathCount > 1
        ? t("{count} files", { count: diffPathCount })
        : (fileTarget(p, ctx)?.label ?? t("files"));
    return fileChangeVerb(
      p,
      "Editing {target}",
      "Edited {target}",
      createsNewFile(p) ? "Didn't create {target}" : "Didn't edit {target}",
      { target }
    );
  },
  outcome: (p) => {
    const { added, removed } = diffStats(p);
    if (added === 0 && removed === 0) return null;
    return t("+{added} / −{removed} lines", { added, removed });
  },
  target: (p, ctx) => (diffTargetPaths(p.output).length > 1 ? null : fileTarget(p, ctx)),
};

const BASH_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "Bash" }),
  collapsedLine: (p) => {
    const input = p.input as { command?: unknown; description?: unknown } | null | undefined;
    if (typeof input?.description === "string" && input.description.length > 0) {
      return input.description;
    }
    if (typeof input?.command === "string") {
      const cmd = input.command.length > 60 ? input.command.slice(0, 60) + "…" : input.command;
      return verb(p, "Running {target}", "Ran {target}", { target: `\`${cmd}\`` });
    }
    return verb(p, "Running {target}", "Ran {target}", { target: targetFromTitle(p) });
  },
  outcome: () => null,
  expandedDetails: (p) => {
    const input = p.input as { command?: unknown; description?: unknown } | null | undefined;
    if (typeof input?.command !== "string" || input.command.length === 0) return null;
    if (typeof input.description === "string" && input.description.length > 0) {
      return `# ${input.description}\n${input.command}`;
    }
    return input.command;
  },
};

const SEARCH_VAULT_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "Grep" }),
  collapsedLine: (p) => {
    const v = verb(p, "Searching vault", "Searched vault");
    const q = queryFromInput(p);
    return q ? `${v} · "${q}"` : `${v} · ${targetFromTitle(p)}`;
  },
  outcome: () => null,
};

const WEB_SEARCH_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "WebSearch" }),
  collapsedLine: (p) => {
    const v = verb(p, "Searching web", "Searched web");
    const q = queryFromInput(p);
    return q ? `${v} · "${q}"` : `${v} · ${targetFromTitle(p)}`;
  },
  outcome: () => null,
};

const WEB_FETCH_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "WebFetch" }),
  collapsedLine: (p) => {
    const input = p.input as { url?: unknown } | null | undefined;
    const target = typeof input?.url === "string" ? input.url : targetFromTitle(p);
    return verb(p, "Fetching {target}", "Fetched {target}", { target });
  },
  outcome: () => null,
};

const TASK_SUMMARY: ToolSummary = {
  icon: Bot,
  collapsedLine: (p) => {
    const input = p.input as
      | { description?: unknown; subagent_type?: unknown; prompt?: unknown }
      | null
      | undefined;
    const agent = typeof input?.subagent_type === "string" ? input.subagent_type : null;
    const desc =
      typeof input?.description === "string" && input.description.length > 0
        ? input.description
        : typeof input?.prompt === "string"
          ? input.prompt.slice(0, 60)
          : targetFromTitle(p);
    return `${agent ?? t("Sub-agent")} · "${desc}"`;
  },
  outcome: (p) => {
    const progress = p.progress;
    if (!progress) return null;
    const bits: string[] = [];
    if ((p.status === "pending" || p.status === "in_progress") && progress.description?.trim()) {
      bits.push(progress.description.trim());
    }
    if (progress.toolUses !== undefined) {
      bits.push(
        progress.toolUses === 1 ? t("1 tool") : t("{count} tools", { count: progress.toolUses })
      );
    }
    if (progress.durationMs !== undefined) bits.push(formatDuration(progress.durationMs));
    return bits.length > 0 ? bits.join(" · ") : null;
  },
};

const TODO_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "TodoWrite" }),
  collapsedLine: (p) => verb(p, "Updating task list", "Updated task list"),
  outcome: (p) => {
    const input = p.input as { todos?: unknown[] } | null | undefined;
    const n = Array.isArray(input?.todos) ? input.todos.length : 0;
    if (n === 0) return null;
    return n === 1 ? t("1 task") : t("{count} tasks", { count: n });
  },
};

const EXIT_PLAN_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "ExitPlanMode" }),
  collapsedLine: (p) => verb(p, "Proposing plan", "Proposed plan"),
  outcome: () => null,
};

const ASK_USER_QUESTION_SUMMARY: ToolSummary = {
  icon: MessageCircleQuestion,
  collapsedLine: (p) => {
    const q = firstQuestionText(p);
    return q
      ? `${verb(p, "Asking", "Asked")}: "${q}"`
      : verb(p, "Asking a question", "Asked a question");
  },
  outcome: () => null,
};

const SKILL_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ vendorToolName: "Skill" }),
  collapsedLine: (p) => {
    const name = skillNameFromInput(p);
    return name
      ? verb(p, "Running skill {name}", "Ran skill {name}", { name })
      : verb(p, "Running a skill", "Ran a skill");
  },
  outcome: () => null,
  expandedDetails: (p) => {
    const input = p.input as { args?: unknown } | null | undefined;
    return typeof input?.args === "string" && input.args.length > 0 ? input.args : null;
  },
};

const VENDOR_SUMMARIES: Record<string, ToolSummary> = {
  Read: READ_SUMMARY,
  Edit: EDIT_SUMMARY,
  MultiEdit: EDIT_SUMMARY,
  Write: EDIT_SUMMARY,
  Bash: BASH_SUMMARY,
  Glob: SEARCH_VAULT_SUMMARY,
  Grep: SEARCH_VAULT_SUMMARY,
  WebSearch: WEB_SEARCH_SUMMARY,
  WebFetch: WEB_FETCH_SUMMARY,
  Task: TASK_SUMMARY,
  Agent: TASK_SUMMARY,
  TodoWrite: TODO_SUMMARY,
  ExitPlanMode: EXIT_PLAN_SUMMARY,
  AskUserQuestion: ASK_USER_QUESTION_SUMMARY,
  LS: LIST_SUMMARY,
  Skill: SKILL_SUMMARY,
};

const KIND_SEARCH_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ toolKind: "search" }),
  collapsedLine: (p) => {
    const v = verb(p, "Searching", "Searched");
    const q = queryFromInput(p);
    return q ? `${v} · "${q}"` : `${v} · ${targetFromTitle(p)}`;
  },
  outcome: () => null,
};
const KIND_EXECUTE_SUMMARY: ToolSummary = {
  ...BASH_SUMMARY,
  icon: pickToolIcon({ toolKind: "execute" }),
};
const KIND_FETCH_SUMMARY: ToolSummary = {
  ...WEB_FETCH_SUMMARY,
  icon: pickToolIcon({ toolKind: "fetch" }),
};
const KIND_DELETE_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ toolKind: "delete" }),
  collapsedLine: (p, ctx) =>
    fileChangeVerb(p, "Deleting {target}", "Deleted {target}", "Didn't delete {target}", {
      target: fileTarget(p, ctx)?.label ?? targetFromTitle(p),
    }),
  outcome: () => null,
};
const KIND_MOVE_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ toolKind: "move" }),
  collapsedLine: (p, ctx) =>
    verb(p, "Moving {target}", "Moved {target}", {
      target: fileTarget(p, ctx)?.label ?? targetFromTitle(p),
    }),
  outcome: () => null,
};
const KIND_SWITCH_MODE_SUMMARY: ToolSummary = {
  ...EXIT_PLAN_SUMMARY,
  icon: pickToolIcon({ toolKind: "switch_mode" }),
};
const KIND_THINK_SUMMARY: ToolSummary = {
  icon: pickToolIcon({ toolKind: "think" }),
  collapsedLine: (p) => verb(p, "Thinking", "Thought"),
  outcome: () => null,
};

const KIND_SUMMARIES: Record<string, ToolSummary> = {
  read: READ_SUMMARY,
  edit: EDIT_SUMMARY,
  search: KIND_SEARCH_SUMMARY,
  execute: KIND_EXECUTE_SUMMARY,
  fetch: KIND_FETCH_SUMMARY,
  delete: KIND_DELETE_SUMMARY,
  move: KIND_MOVE_SUMMARY,
  switch_mode: KIND_SWITCH_MODE_SUMMARY,
  think: KIND_THINK_SUMMARY,
};

const GENERIC_SUMMARY: ToolSummary = {
  icon: pickToolIcon({}),
  collapsedLine: (p) => genericToolLabel(p),
  outcome: () => null,
};

const USER_RESPONSE_SUMMARY: ToolSummary = {
  icon: MessageCircleQuestion,
  collapsedLine: (part) => part.userResponse!,
  outcome: () => null,
};

function formatTokens(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function extractSubAgentInputPrompt(part: ToolCallPart): string | null {
  const input = part.input as { prompt?: unknown } | null | undefined;
  const prompt = input?.prompt;
  if (typeof prompt !== "string") return null;
  const trimmed = prompt.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function extractSubAgentReturnText(part: ToolCallPart): string | null {
  if (!part.output) return null;
  const textChunks = part.output.filter((o) => o.type === "text") as { text: string }[];
  if (textChunks.length === 0) return null;
  const joined = textChunks.map((c) => c.text).join("\n");
  const m = joined.match(/<task_result>([\s\S]*?)<\/task_result>/);
  const result = m ? m[1].trim() : joined.trim();
  if (!result) return null;
  const prompt = extractSubAgentInputPrompt(part);
  if (prompt && prompt === result) return null;
  return result;
}
