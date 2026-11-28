import { t } from "@/lib/i18n";
import { CODEX_BINARY_NAME, codexBinaryPathPlaceholder } from "@/agentMode/backends/codex/cliSetup";
import { CODEX_MIN_VERSION } from "@/agentMode/backends/codex/codexVersion";
import {
  ManagedBinaryConfigView,
  type ManagedBinaryConfigProps,
} from "@/agentMode/backends/shared/ui/ManagedBinaryConfigView";
import {
  AuthenticationSection,
  type AuthenticationState,
} from "@/agentMode/backends/shared/ui/AuthenticationSection";
import React from "react";

export type {
  ManagedBinarySource as CodexBinarySource,
  ManagedBinaryInfo as CodexManagedInfo,
  ManagedBinaryConfigActions as CodexConfigActions,
} from "@/agentMode/backends/shared/ui/ManagedBinaryConfigView";

export interface CodexConfigViewProps extends ManagedBinaryConfigProps {
  auth: AuthenticationState;
}

export const CodexConfigView: React.FC<CodexConfigViewProps> = (props) => (
  <ManagedBinaryConfigView
    authStatus={props.auth.status}
    {...props}
    title={t("Configure Codex")}
    binaryName={CODEX_BINARY_NAME}
    managedDescription={t("Let Copilot download and update Codex for you.")}
    customDescription={
      <>
        {t("Copilot supports")} <code>@agentclientprotocol/codex-acp</code>{" "}
        {t(
          "{version} or newer. You manage its updates; Auto-detect checks the usual npm locations and your PATH.",
          { version: CODEX_MIN_VERSION }
        )}
      </>
    }
    customPathPlaceholder={codexBinaryPathPlaceholder(process.platform)}
    customPathNotFoundHint={t(
      "A supported {name} adapter was not found. Install your own adapter or choose Managed by Copilot.",
      { name: CODEX_BINARY_NAME }
    )}
    upgradeLabel={t("Update")}
  >
    <AuthenticationSection
      ready={props.state.kind === "ready"}
      unavailableMessage={t("Set up Codex above to sign in.")}
      auth={props.auth}
    />
  </ManagedBinaryConfigView>
);

export { CODEX_PINNED_VERSION } from "@/agentMode/backends/codex/cliSetup";
