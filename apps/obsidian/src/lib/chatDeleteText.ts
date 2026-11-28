import { t } from "@/lib/i18n";

interface DeleteTextDescriptor {
  displayName: string;
  agentProductName?: string;
}

function agentName(descriptor: DeleteTextDescriptor): string {
  return descriptor.agentProductName ?? descriptor.displayName;
}

export function describeChatDelete(descriptor: DeleteTextDescriptor | undefined): string {
  return descriptor
    ? t(
        "Delete this chat from Copilot? {agent} may keep its own copy of this conversation on this computer.",
        { agent: agentName(descriptor) }
      )
    : t("Delete this chat from Copilot?");
}

export function formatChatDeleteNotice(descriptor: DeleteTextDescriptor | undefined): string {
  return descriptor
    ? t("Chat deleted from Copilot. {agent} may keep its own copy.", {
        agent: agentName(descriptor),
      })
    : t("Chat deleted from Copilot.");
}

export function describeChatsDelete(
  descriptors: readonly (DeleteTextDescriptor | undefined)[]
): string {
  const question = t("Delete {count} chats from Copilot?", { count: descriptors.length });
  return descriptors.some(Boolean)
    ? `${question} ${t("Their agents may keep their own copies of these conversations on this computer.")}`
    : question;
}

const CHATS_RESULT_TEXT = {
  delete: { done: "deleted from Copilot", failed: "could not be deleted" },
  archive: { done: "archived", failed: "could not be archived" },
} as const;

function countChats(count: number): string {
  return count === 1 ? t("1 chat") : t("{count} chats", { count });
}

export function formatChatsResultNotice(
  action: keyof typeof CHATS_RESULT_TEXT,
  done: number,
  failed: number
): string {
  const text = CHATS_RESULT_TEXT[action];
  return [
    done > 0 && t("{chats} {result}.", { chats: countChats(done), result: t(text.done) }),
    failed > 0 && t("{chats} {result}.", { chats: countChats(failed), result: t(text.failed) }),
  ]
    .filter(Boolean)
    .join(" ");
}
