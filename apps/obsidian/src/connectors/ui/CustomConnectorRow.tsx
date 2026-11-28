import { t } from "@/lib/i18n";
import type {
  CustomConnectorState,
  CustomConnectorStatus,
} from "@/connectors/custom/customConnectors";
import { loginFailureMessage } from "@/connectors/oauth/connectorAuth";
import {
  ConnectedStatus,
  ConnectorRow,
  RowMenu,
  StatusLine,
  WaitingConnectorRow,
  type StatusTone,
} from "@/connectors/ui/ConnectorRow";
import { Button } from "@/components/ui/button";
import { Pencil, Power, PowerOff, Trash2 } from "lucide-react";
import React from "react";

export interface CustomConnectorActions {
  onEdit: (id: string) => void;
  onTryAgain: () => void;
  onLogIn: (id: string) => void;
  onSetTurnedOff: (id: string, off: boolean) => void;
  onRemove: (id: string) => void;
  onShowTools: (id: string) => void;
}

interface CustomConnectorRowProps extends CustomConnectorActions {
  connector: CustomConnectorState;
}

export function CustomConnectorRow({
  connector: { config, status },
  onEdit,
  onTryAgain,
  onLogIn,
  onSetTurnedOff,
  onRemove,
  onShowTools,
}: CustomConnectorRowProps): React.ReactElement {
  if (status.kind === "logging-in") {
    return <WaitingConnectorRow service={config} waitingLogin={status} />;
  }
  const [tone, text] = statusText(status, config.name);
  let action: React.ReactNode = null;
  if (status.kind === "needs-login") {
    action = (
      <Button size="sm" onClick={() => onLogIn(config.id)}>
        {t("Log in")}
      </Button>
    );
  } else if (status.kind === "login-failed") {
    action = (
      <Button size="sm" variant="secondary" onClick={() => onLogIn(config.id)}>
        {t("Try again")}
      </Button>
    );
  } else if (status.kind === "needs-key" || status.kind === "key-not-accepted") {
    action = (
      <Button size="sm" onClick={() => onEdit(config.id)}>
        {t("Add API key")}
      </Button>
    );
  } else if (status.kind === "couldnt-start" || status.kind === "unreachable") {
    action = (
      <Button size="sm" variant="secondary" onClick={onTryAgain}>
        {t("Try again")}
      </Button>
    );
  }
  const off = status.kind === "off";

  return (
    <ConnectorRow
      service={config}
      tag={t("Custom")}
      detail={
        status.kind === "connected" ? (
          <ConnectedStatus
            toolCount={status.tools.length}
            onShowTools={() => onShowTools(config.id)}
          />
        ) : (
          <StatusLine tone={tone}>
            {/* A remote server's error can be a whole HTTP error page.
              https://github.com/Brevilabs/obsidian-copilot-private/issues/862 */}
            <span className="tw-block tw-truncate" title={text}>
              {text}
            </span>
          </StatusLine>
        )
      }
      actions={
        <>
          {action}
          <RowMenu
            name={config.name}
            items={[
              {
                label: t("Edit"),
                icon: <Pencil />,
                onSelect: () => onEdit(config.id),
                opensDialog: true,
              },
              {
                label: off ? t("Turn on on this device") : t("Turn off on this device"),
                icon: off ? <Power /> : <PowerOff />,
                onSelect: () => onSetTurnedOff(config.id, !off),
              },
              {
                label: t("Remove"),
                icon: <Trash2 />,
                onSelect: () => onRemove(config.id),
                opensDialog: true,
                destructive: true,
              },
            ]}
          />
        </>
      }
    />
  );
}

function statusText(
  status: Exclude<CustomConnectorStatus, { kind: "logging-in" }>,
  name: string
): [StatusTone, string] {
  switch (status.kind) {
    case "connected":
      return [
        "ok",
        status.tools.length === 1
          ? t("Connected · 1 tool")
          : t("Connected · {count} tools", { count: status.tools.length }),
      ];
    case "starting":
      return ["idle", t("Starting…")];
    case "idle":
      return ["idle", t("Starts in your next chat")];
    case "couldnt-start":
      return ["attention", t("Couldn't start · {reason}", { reason: status.reason })];
    case "unreachable":
      return ["idle", t("Couldn't reach · {reason}", { reason: status.reason })];
    case "key-not-accepted":
      return ["attention", t("Key not accepted")];
    case "needs-key":
      return ["attention", t("Add API key on this device")];
    case "needs-login":
      return ["attention", t("Needs login")];
    case "login-failed":
      return ["attention", loginFailureMessage(status.reason, name)];
    case "off":
      return ["idle", t("Off on this device")];
  }
}
