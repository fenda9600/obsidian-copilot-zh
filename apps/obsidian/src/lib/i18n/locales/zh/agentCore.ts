export const agentCoreZh: Readonly<Record<string, string>> = {
  "This skill is duplicated in {count} agent folders. Editing one copy would silently diverge from the others. Migrate it to your shared folder first to enable edits.":
    "此技能在 {count} 个智能体文件夹中存在副本。编辑其中一份会与其他副本悄然不一致。请先将其迁移到共享文件夹，再进行编辑。",
  "Could not enable {agent}: {message}": "无法启用 {agent}：{message}",
  "Could not disable {agent}: {message}": "无法禁用 {agent}：{message}",
  "Could not remove {name} from {agent}: {message}": "无法从 {agent} 移除 {name}：{message}",
  "Removed {name} from {agent} project folder; still active in {survivors}.":
    "已从 {agent} 项目文件夹移除 {name}；它在 {survivors} 中仍然生效。",
  "More actions": "更多操作",
  "More actions for {name}": "{name} 的更多操作",
  "Edit SKILL.md": "编辑 SKILL.md",
  "Properties…": "属性…",
  "Reveal in vault": "在仓库中显示",
  "Delete…": "删除…",
  "in {path}": "位于 {path}",
  "mirrored in {paths}": "镜像于 {paths}",
  "Enabled for {agent}": "已为 {agent} 启用",
  "Disabled for {agent} · click to enable": "已为 {agent} 禁用 · 点击启用",
  "Migrate to shared folder": "迁移到共享文件夹",
  "manual only": "仅手动调用",
  "hidden from slash menu": "不在斜杠菜单中显示",
  "Could not migrate {name}: {message}": "无法迁移 {name}：{message}",
  "Moved {name} to {folder}/ and enabled {agent}.":
    "已将 {name} 移至 {folder}/，并启用了 {agent}。",
  "Moved {name} to {folder}/ and disabled {agent}.":
    "已将 {name} 移至 {folder}/，并禁用了 {agent}。",
  "Could not merge {name}: {message}": "无法合并 {name}：{message}",
  "Merged {name} into {folder}/.": "已将 {name} 合并到 {folder}/。",
  Move: "移动",
  Delete: "删除",
  "Not create": "不创建",
  Create: "创建",
  "any shortcuts (no agents enabled).": "任何快捷方式（未启用任何智能体）。",
  "(identical duplicate)": "（完全相同的副本）",
  "(shortcut to the new location)": "（指向新位置的快捷方式）",
  'The name "{name}" is already taken in your shared folder. The migrated skill will be named "{resolvedName}".':
    "共享文件夹中已有名为“{name}”的技能。迁移后的技能将命名为“{resolvedName}”。",
  "Copilot will:": "Copilot 将会：",
  "Don't ask again for future migrations": "以后迁移时不再询问",
  Cancel: "取消",
  'Move "{name}" to share with {agent}?': "移动“{name}”以便与 {agent} 共享？",
  "another agent": "其他智能体",
  "this agent": "此智能体",
  agent: "智能体",
  'Consolidate "{name}" and share with {agent}?': "整合“{name}”并与 {agent} 共享？",
  'Move "{name}" to your shared folder before disabling {agent}?':
    "禁用 {agent} 之前，先将“{name}”移到共享文件夹？",
  'Consolidate "{name}" into your shared folder?': "将“{name}”整合到共享文件夹？",
  "This skill currently lives only in your {source} project folder.\nTo enable it for {target}, Copilot needs to move it to a shared location\nso both agents stay in sync.":
    "此技能目前只存放在 {source} 项目文件夹中。\n要为 {target} 启用它，Copilot 需要把它移到共享位置，\n让两个智能体保持同步。",
  "The same skill is currently duplicated in {folders}:": "同一技能目前在{folders}中存在副本：",
  "This skill currently lives only in:": "此技能目前只存放在：",
  "The same skill is currently duplicated in:": "同一技能目前在以下位置存在副本：",
  "You can still edit the skill exactly as before — there's just one copy now,\nso changes are visible to both agents immediately.":
    "你仍可以像以前一样编辑此技能——只是现在只有一份副本，\n所做的更改会立即对两个智能体生效。",
  "After this, edits to the skill are visible to all {count} agents.":
    "完成后，对此技能的编辑会对全部 {count} 个智能体可见。",
  "If you disable {source}, the file has nowhere to live in its project folder.\nCopilot can preserve it by moving the skill to your shared skills folder with\nno agents enabled — you can toggle agents back on any time, or delete it later\nfrom the Skills tab.":
    "如果禁用 {source}，该文件在其项目文件夹中将无处存放。\nCopilot 可以把此技能移到共享技能文件夹中保留下来，且不启用任何智能体——\n你可以随时重新启用智能体，或稍后在“技能”标签页中删除它。",
  "Editing, renaming, or deleting one copy would silently diverge from the others.\nCopilot can consolidate them into a single shared location, with a shortcut in\neach agent folder so all agents still see the skill.\n\nAfter this, your edits stay in sync across all agents automatically.":
    "编辑、重命名或删除其中一份副本，会与其他副本悄然不一致。\nCopilot 可以把它们整合到一个共享位置，并在每个智能体文件夹中\n创建快捷方式，让所有智能体仍能看到此技能。\n\n完成后，你的编辑会在所有智能体之间自动保持同步。",
  "Move and enable {target}": "移动并启用 {target}",
  "Move and disable {target}": "移动并禁用 {target}",
  Consolidate: "整合",
  "two project folders": "两个项目文件夹",
  "three project folders": "三个项目文件夹",
  "{count} project folders": " {count} 个项目文件夹",
  "1 skill could not be loaded": "1 个技能无法加载",
  "{count} skills could not be loaded": "{count} 个技能无法加载",
  "The skills have format errors.": "这些技能存在格式错误。",
  "View details": "查看详情",
  "Fix all with agent": "全部交给智能体修复",
  "Fix with agent": "交给智能体修复",
  "Open SKILL.md": "打开 SKILL.md",
  "Show in folder": "在文件夹中显示",
  "No skills are loaded yet. Choose View details above to repair a SKILL.md. When it loads successfully, it will move into the loaded list.":
    "尚未加载任何技能。请选择上方的“查看详情”来修复 SKILL.md。加载成功后，它会移入已加载列表。",
  "No skills yet": "还没有技能",
  "Skills you create or save into your shared folder show up here. Skills under":
    "你在共享文件夹中创建或保存的技能会显示在这里。位于",
  ", or": " 或",
  "show up here automatically too.": "中的技能也会自动显示在这里。",
  "shared home": "共享位置",
  "Disable {name}": "禁用 {name}",
  "Enable {name}": "启用 {name}",
  "Built-in skills": "内置技能",
  "No built-in skills match your search.": "没有与搜索匹配的内置技能。",
  Disabled: "已禁用",
  "Set up {agent} to enable": "设置 {agent} 后即可启用",
  "{name} for {agent}": "{agent} 的 {name}",
  "Disable skill": "禁用技能",
  "Enable skill": "启用技能",
  "View SKILL.md (read-only)": "查看 SKILL.md（只读）",
  "{name} content (read-only)": "{name} 内容（只读）",
  "A skill with this name already exists in Your skills. Your file is kept unchanged.":
    "“你的技能”中已有同名技能，你的文件保持不变。",
  "Could not update {name}: {message}": "无法更新 {name}：{message}",
  "Some skill links could not be updated. Check folder permissions.":
    "部分技能链接无法更新，请检查文件夹权限。",
  "Failed to delete {name}: {message}": "删除 {name} 失败：{message}",
  Skills: "技能",
  "Skills are saved instructions your agents can follow - things like “review a diff” or “write a release note”. Skills you put under your shared folder, or directly inside an agent’s own skills folder, show up here automatically.":
    "技能是保存下来、供智能体遵循的指令，例如“审查差异”或“撰写发布说明”。放在共享文件夹中、或直接放在某个智能体自己的技能文件夹中的技能，会自动显示在这里。",
  "Search skills…": "搜索技能…",
  "Search skills": "搜索技能",
  "{count} loaded": "已加载 {count} 个",
  "Your skills": "你的技能",
  "No skills match “{query}”.": "没有与“{query}”匹配的技能。",
  "Turn on Windows Developer Mode to share skills with your agents.":
    "请开启 Windows 开发者模式，以便与智能体共享技能。",
  "Copilot shares a skill by adding a shortcut to each agent’s skills folder, and Windows allows that only for admins or with Developer Mode (Settings → Privacy & security → For developers). Until then, turning a skill on for an agent is saved, but the agent can’t see the skill.":
    "Copilot 通过在每个智能体的技能文件夹中添加快捷方式来共享技能，而 Windows 只允许管理员或开启开发者模式（设置 → 隐私和安全性 → 开发者选项）时这样做。在此之前，为智能体启用技能的设置会被保存，但智能体看不到该技能。",
  "This vault is inside {brand}.": "此仓库位于 {brand} 中。",
  "Sync can break the links Copilot uses to share skills with agents. If a skill disappears from an agent after a sync, turn it off and on again here.":
    "同步可能会破坏 Copilot 用来与智能体共享技能的链接。如果同步后某个技能从智能体中消失，请在这里将其关闭后重新开启。",
  Dismiss: "关闭",
  "Writes to": "写入到",
  Name: "名称",
  "A skill named “{name}” already exists.": "已存在名为“{name}”的技能。",
  "Lowercase, hyphenated. This is what users type after":
    "小写字母，用连字符分隔。这是用户在聊天中",
  "in chat.": "之后输入的内容。",
  Description: "描述",
  "Allowed tools": "允许的工具",
  "Model override": "覆盖模型",
  "Don't let Claude invoke this on its own": "不允许 Claude 自行调用",
  "Hide from slash menu": "在斜杠菜单中隐藏",
  Save: "保存",
  "Properties · {name}": "属性 · {name}",
  "Claude Code only": "仅限 Claude Code",
  "Name is required.": "名称为必填项。",
  "Name must be at most {max} characters.": "名称最多 {max} 个字符。",
  "Lowercase a–z, 0–9, and hyphens only — no leading, trailing, or consecutive hyphens.":
    "只能使用小写字母 a–z、数字 0–9 和连字符，不能以连字符开头或结尾，也不能连续使用连字符。",
  "Description is required.": "描述为必填项。",
  "Description must be at most {max} characters.": "描述最多 {max} 个字符。",
  "This removes the skill folders from your project. Vault sync / git is the only rollback path.":
    "这会从项目中移除这些技能文件夹。只能通过仓库同步或 git 回滚。",
  "This removes the skill folder from your project. Vault sync / git is the only rollback path.":
    "这会从项目中移除该技能文件夹。只能通过仓库同步或 git 回滚。",
  "This removes the canonical copy and every agent symlink. Vault sync / git is the only rollback path.":
    "这会移除主副本以及所有智能体的符号链接。只能通过仓库同步或 git 回滚。",
  "Will remove:": "将移除：",
  "project SKILL.md and supporting files": "项目中的 SKILL.md 及相关文件",
  "SKILL.md and supporting files": "SKILL.md 及相关文件",
  shortcut: "快捷方式",
  "Delete skill": "删除技能",
  "Delete {name}?": "删除 {name}？",
  "Skill name is invalid.": "技能名称无效。",
  "A skill with that name already exists.": "已存在同名技能。",
  "Skill is not project-managed.": "该技能不由项目管理。",
  "Vault has no on-disk path on this platform.": "在此平台上，仓库没有磁盘路径。",
  "Permission denied while creating a skill link.": "创建技能链接时权限被拒绝。",
  "Edit project": "编辑项目",
  "Archive project": "归档项目",
  "Delete project": "删除项目",
  "See every chat at a glance, grouped into Pinned, Projects and Recents":
    "一眼看清所有聊天，并按“已置顶”“项目”和“最近”分组",
  "Keep each Project's chats together in its own folder": "将每个项目的聊天集中放在各自的文件夹中",
  "Spot which chats are running, waiting for you, or have a new result":
    "轻松发现哪些聊天正在运行、在等你处理，或有了新结果",
  "Pin, archive, search and reorder chats without leaving your conversation":
    "无需离开当前对话，即可置顶、归档、搜索和重新排序聊天",
  "Copilot Navigator keeps all your chats in one sidebar, so long-running work stays easy to find and manage.":
    "Copilot 导航器把你的所有聊天集中在一个侧边栏中，长时间运行的工作也便于查找和管理。",
  "The Copilot Navigator sidebar lifts out of the Obsidian workspace, fills with pinned chats, projects and recent chats, then a chat finishes and another gets pinned":
    "Copilot 导航器侧边栏从 Obsidian 工作区中浮现，填入已置顶的聊天、项目和最近的聊天，随后一个聊天完成，另一个聊天被置顶",
  "Copilot Navigator is a preview for Supporters": "Copilot 导航器是面向支持者的预览功能",
  "Your preview access ended": "你的预览权限已结束",
  "Copilot Navigator is a preview for Supporters. Your chats are still under Recent chats in Copilot Chat.":
    "Copilot 导航器是面向支持者的预览功能。你的聊天仍保留在 Copilot 聊天的“最近聊天”中。",
  "See plans": "查看方案",
  Close: "关闭",
  "Failed to start a new chat. Please try again.": "无法开始新聊天，请重试。",
  "Failed to open project. Please try again.": "无法打开项目，请重试。",
  "Could not shut down chat: {message}": "无法关闭聊天：{message}",
  "Try again.": "请重试。",
  "Copilot Chat is not initialized.": "Copilot 聊天尚未初始化。",
  "New chat in {name}": "在 {name} 中新建聊天",
  "Hide chats in {name}": "隐藏 {name} 中的聊天",
  "Show chats in {name}": "显示 {name} 中的聊天",
  "position {index} of {total}": "第 {index} 个位置，共 {total} 个",
  "Picked up {name}.": "已拿起 {name}。",
  "{name} is over {position}.": "{name} 位于{position}上方。",
  "{name} was dropped at {position}.": "{name} 已放置到{position}。",
  "{name} was dropped.": "{name} 已放下。",
  "Moving {name} was cancelled.": "已取消移动 {name}。",
  "Show more": "显示更多",
  "Search chats": "搜索聊天",
  "Sidebar options": "侧边栏选项",
  "View archived": "查看已归档",
  "Search chats...": "搜索聊天...",
  Pinned: "已置顶",
  Projects: "项目",
  "New project": "新建项目",
  Recents: "最近",
  Responding: "正在回复",
  "Waiting for permission": "等待授权",
  "Unread result": "有未读结果",
  Running: "运行中",
  "Unpin chat": "取消置顶聊天",
  "Pin chat": "置顶聊天",
  "Archive chat": "归档聊天",
  "Copilot Navigator": "Copilot 导航器",
  Done: "完成",
  Authentication: "身份验证",
  "Checking…": "检查中…",
  "Signed in": "已登录",
  "Not signed in": "未登录",
  "Signed in as {label}.": "已登录为 {label}。",
  "Signing out…": "正在退出登录…",
  "Sign out": "退出登录",
  "Sign-out didn't complete. Try again.": "退出登录未完成，请重试。",
  "Sign in with your browser": "使用浏览器登录",
  "Sign in using a terminal instead": "改用终端登录",
  Configure: "配置",
  Copied: "已复制",
  Copy: "复制",
  "Signed in.": "已登录。",
  "Finish signing in in your browser.": "请在浏览器中完成登录。",
  "Sign-in didn't complete. Try again.": "登录未完成，请重试。",
  "Open sign-in page": "打开登录页面",
  "Signing in…": "正在登录…",
  "Try again": "重试",
  "Checking sign-in…": "正在检查登录状态…",
  "Sign in": "登录",
  "Cancel sign-in": "取消登录",
  Ready: "就绪",
  "Incompatible version": "版本不兼容",
  Error: "错误",
  "Sign in required": "需要登录",
  "Not set up": "未设置",
  "Update required": "需要更新",
  "Managed by Copilot": "由 Copilot 管理",
  "My own installation": "我自己的安装",
  Platform: "平台",
  Version: "版本",
  "v{version} (pinned)": "v{version}（固定版本）",
  Location: "位置",
  Reinstall: "重新安装",
  "Reinstall & use managed": "重新安装并使用托管版本",
  "Download & install": "下载并安装",
  Uninstall: "卸载",
  "{name} installation source": "{name} 安装来源",
  "Your own binary is currently in use. Copilot's managed downloads are still on this computer. Reinstall to switch to Managed by Copilot, or uninstall to free up space.":
    "当前正在使用你自己的可执行文件。Copilot 托管的下载文件仍保留在这台电脑上。重新安装即可切换为“由 Copilot 管理”，或卸载以释放空间。",
  "Your own binary is currently in use. Download and install the managed copy to switch to Managed by Copilot.":
    "当前正在使用你自己的可执行文件。下载并安装托管版本即可切换为“由 Copilot 管理”。",
  "The Copilot-managed binary is currently in use. Apply your own binary path below to switch to it.":
    "当前正在使用 Copilot 托管的可执行文件。在下方应用你自己的可执行文件路径即可切换。",
  "Copilot is tested with the version managed by Copilot. Other versions may not work correctly. We recommend Managed by Copilot.":
    "Copilot 已针对由 Copilot 管理的版本进行测试，其他版本可能无法正常工作。建议使用“由 Copilot 管理”。",
  "Path is required.": "路径为必填项。",
  "{name} not found on PATH. Install it or paste a custom path manually.":
    "在 PATH 中未找到 {name}。请先安装，或手动粘贴自定义路径。",
  "Found {name} at {path}": "已在 {path} 找到 {name}",
  "Auto-detect": "自动检测",
  Clear: "清除",
  Apply: "应用",
  "Searched:": "已搜索：",
  "Environment variables": "环境变量",
  "Set values for {name}, like": "为 {name} 设置变量值，例如",
  or: "或",
  ".": "。",
  value: "值",
  "Remove variable": "移除变量",
  "Name must start with a letter or underscore and contain only letters, digits, and underscores.":
    "名称必须以字母或下划线开头，且只能包含字母、数字和下划线。",
  "Add variable": "添加变量",
  "Show extended thinking": "显示扩展思考",
  "Show the model's reasoning as it works. Uses more tokens.":
    "在模型工作时显示其推理过程。会消耗更多 token。",
  "Let Claude use your Chrome browser. Requires the":
    "允许 Claude 使用你的 Chrome 浏览器。需要安装",
  "Claude in Chrome extension": "Claude in Chrome 扩展",
  "Auto memory": "自动记忆",
  "Let Claude remember what it learns about you and this vault in later chats.":
    "让 Claude 在之后的聊天中记住它了解到的关于你和此仓库的信息。",
  Default: "默认",
  On: "开启",
  Off: "关闭",
  "Memory files": "记忆文件",
  "Manage what Claude remembers for this vault's chats.":
    "管理 Claude 在此仓库的聊天中记住的内容。",
  Open: "打开",
  Auto: "自动",
  "Accept edits": "接受编辑",
  "Bypass permissions": "绕过权限",
  "Auto mode permissions": "自动模式权限",
  "Auto lets Claude judge each request and still ask about risky ones, Accept edits auto-approves file edits only, and Bypass permissions skips every check.":
    "“自动”让 Claude 自行判断每个请求，遇到有风险的请求仍会询问；“接受编辑”只自动批准文件编辑；“绕过权限”会跳过所有检查。",
  "Configure Claude": "配置 Claude",
  "Claude Code installation": "Claude Code 安装",
  "Copilot uses Claude Code installed on this computer. Auto-detect looks in the usual install locations.":
    "Copilot 会使用这台电脑上安装的 Claude Code。“自动检测”会在常见的安装位置中查找。",
  "Claude Code wasn't found. Install it with the command below, then select Auto-detect again.":
    "未找到 Claude Code。请用下方命令安装，然后再次选择“自动检测”。",
  "Install Claude Code": "安装 Claude Code",
  "Set up a supported version of Claude Code above to sign in.":
    "请先在上方设置受支持版本的 Claude Code，然后再登录。",
  "Claude CLI path saved.": "Claude CLI 路径已保存。",
  "Claude CLI override cleared. Auto-detection will be used.":
    "已清除 Claude CLI 路径覆盖，将使用自动检测。",
  "Could not verify the installed Claude Code version. Copilot requires Claude Code {minVersion} or newer.":
    "无法验证已安装的 Claude Code 版本。Copilot 需要 Claude Code {minVersion} 或更高版本。",
  "Could not read the installed Claude Code version. Copilot requires Claude Code {minVersion} or newer.":
    "无法读取已安装的 Claude Code 版本。Copilot 需要 Claude Code {minVersion} 或更高版本。",
  "Claude Code {version} is not supported. Copilot requires Claude Code {minVersion} or newer.":
    "不支持 Claude Code {version}。Copilot 需要 Claude Code {minVersion} 或更高版本。",
  "Update the binary at the saved path, or clear the override to use an auto-detected installation.":
    "请更新已保存路径处的可执行文件，或清除路径覆盖以使用自动检测到的安装。",
  "Update it with the install command below, then reopen this dialog.":
    "请使用下方的安装命令进行更新，然后重新打开此对话框。",
  "{file} changed while saving. Reload approved rules and try again.":
    "保存时 {file} 已被更改。请重新加载已批准的规则后重试。",
  "{file} no longer has a permissions.allow list. Reload approved rules before restoring.":
    "{file} 中已没有 permissions.allow 列表。请先重新加载已批准的规则，再进行恢复。",
  "The server set in your Claude Code settings": "你在 Claude Code 设置中指定的服务器",
  "Claude CLI not found. Install with: {command}, or set agentMode.claudeCli.path in settings.":
    "未找到 Claude CLI。请使用 {command} 安装，或在设置中配置 agentMode.claudeCli.path。",
  "Anthropic models, billed to your Claude Code subscription. Runs the claude CLI already on your machine.":
    "使用 Anthropic 模型，费用计入你的 Claude Code 订阅。会运行你电脑上已安装的 claude CLI。",
  Unavailable: "不可用",
  "Codex adapter path saved.": "Codex 适配器路径已保存。",
  "Codex adapter path cleared.": "Codex 适配器路径已清除。",
  "Couldn't clear the custom path: {message}": "无法清除自定义路径：{message}",
  "Codex adapter uninstalled (freed {size}).": "Codex 适配器已卸载（释放了 {size}）。",
  "Couldn't uninstall the Codex adapter: {message}": "无法卸载 Codex 适配器：{message}",
  "Remove all Copilot-managed Codex adapter downloads ({size})? Your own binary and Codex login are kept.":
    "要移除所有由 Copilot 管理的 Codex 适配器下载文件（{size}）吗？你自己的可执行文件和 Codex 登录信息会保留。",
  "Uninstall Codex adapter": "卸载 Codex 适配器",
  "Couldn't inspect Codex downloads: {message}": "无法检查 Codex 下载文件：{message}",
  "Configure Codex": "配置 Codex",
  "Let Copilot download and update Codex for you.": "让 Copilot 为你下载和更新 Codex。",
  "Copilot supports": "Copilot 支持",
  "{version} or newer. You manage its updates; Auto-detect checks the usual npm locations and your PATH.":
    "{version} 或更高版本。更新需由你自行管理；“自动检测”会检查常见的 npm 位置和你的 PATH。",
  "A supported {name} adapter was not found. Install your own adapter or choose Managed by Copilot.":
    "未找到受支持的 {name} 适配器。请安装你自己的适配器，或选择“由 Copilot 管理”。",
  Update: "更新",
  "Set up Codex above to sign in.": "请先在上方设置 Codex，然后再登录。",
  "Connecting to {name} download…": "正在连接 {name} 下载…",
  "Downloading {name} — {received} / {total}": "正在下载 {name} — {received} / {total}",
  "Extracting {name}…": "正在解压 {name}…",
  "Verifying {name}…": "正在验证 {name}…",
  "Activating {name}…": "正在激活 {name}…",
  "{name} ready.": "{name} 已就绪。",
  "{label} {seconds}s elapsed": "{label} 已用时 {seconds} 秒",
  "Codex adapter": "Codex 适配器",
  "bundled Codex runtime": "内置的 Codex 运行时",
  "Starting…": "正在启动…",
  "Configuring…": "正在配置…",
  "{name} updated to {version}.": "{name} 已更新到 {version}。",
  "{name} could not update. Your runtime selection was kept; retry from Configure.":
    "{name} 无法更新。你的运行时选择已保留；请在“配置”中重试。",
  "Your own binary is now in use, but Copilot could not remove its managed downloads: {message}":
    "现已使用你自己的可执行文件，但 Copilot 无法移除其托管的下载文件：{message}",
  "{name} has invalid version metadata. Configure a valid installation.":
    "{name} 的版本元数据无效。请配置有效的安装。",
  "{name} v{version} is not supported. Copilot requires {name} v{minVersion} or newer.":
    "不支持 {name} v{version}。Copilot 需要 {name} v{minVersion} 或更高版本。",
  "{name} is not installed. Configure an installation.": "未安装 {name}。请配置一个安装。",
  "A {name} setup operation is already running.": "{name} 的设置操作已在进行中。",
  "Unsafe {name} download redirect.": "{name} 下载重定向不安全。",
  "{name} download failed: HTTP {status}": "{name} 下载失败：HTTP {status}",
  "{name} download stalled. Check your network and retry.": "{name} 下载停滞。请检查网络后重试。",
  "{name} download size unknown.": "{name} 下载大小未知。",
  "{name} download size mismatch.": "{name} 下载大小不匹配。",
  "{name} download checksum mismatch.": "{name} 下载校验和不匹配。",
  "Could not resolve your home directory for the managed Codex adapter.":
    "无法为托管的 Codex 适配器解析你的主目录。",
  "The bundled Codex runtime could not start.": "内置的 Codex 运行时无法启动。",
  "The Codex adapter did not report version {version}.": "Codex 适配器没有报告版本 {version}。",
  "The configured Codex adapter is not supported. Install {packageName} {minVersion} or newer, then run Auto-detect again.":
    "不支持当前配置的 Codex 适配器。请安装 {packageName} {minVersion} 或更高版本，然后再次运行“自动检测”。",
  "Node.js was not found. Install Node.js, restart Obsidian, then run Codex Auto-detect again.":
    "未找到 Node.js。请安装 Node.js 并重启 Obsidian，然后再次运行 Codex 的“自动检测”。",
  "CODEX_PATH names {path}, which Copilot cannot run directly. Point CODEX_PATH at codex.exe or Codex's bin\\codex.js instead.":
    "CODEX_PATH 指向 {path}，Copilot 无法直接运行它。请将 CODEX_PATH 指向 codex.exe 或 Codex 的 bin\\codex.js。",
  "Network access to {host} ({protocol})": "访问 {host} 的网络（{protocol}）",
  "Codex couldn't validate the changed rules, so the file was left as it was. {detail}":
    "Codex 无法验证更改后的规则，因此文件保持原样。{detail}",
  "The rules file changed. Reload approved rules before changing this rule.":
    "规则文件已更改。请先重新加载已批准的规则，再更改此规则。",
  "Codex's rule marker could not be written.": "无法写入 Codex 的规则标记。",
  "Install Codex before removing its approved rules.": "请先安装 Codex，然后再移除其已批准的规则。",
  "The removed rule changed. Reload approved rules before restoring it.":
    "已移除的规则发生了更改。请先重新加载已批准的规则，再恢复它。",
  "Codex does not support {target}.": "Codex 不支持 {target}。",
  "Invalid Codex release manifest.": "Codex 发布清单无效。",
  "Not enough disk space to download and unpack Codex while keeping your current installation.":
    "磁盘空间不足，无法在保留当前安装的同时下载并解压 Codex。",
  "Install Codex before signing in.": "请先安装 Codex，然后再登录。",
  "Codex isn't set up. Install or detect it in Settings → Copilot → Basic → Agents.":
    "Codex 尚未设置。请在“设置 → Copilot → 基础 → 智能体”中安装或检测它。",
  "The server set in OPENAI_BASE_URL": "OPENAI_BASE_URL 中指定的服务器",
  "Covers what this option names, until this chat ends. Start a new chat to undo.":
    "适用于此选项所指的内容，直到本次聊天结束。开始新聊天即可撤销。",
  "Saved to rules/default.rules in your Codex home (~/.codex by default) for all later Codex chats. Delete it there to undo.":
    "保存到 Codex 主目录（默认 ~/.codex）中的 rules/default.rules，对之后所有 Codex 聊天生效。在那里删除即可撤销。",
  "Block Always": "始终阻止",
  "Allow Always": "始终允许",
  "OpenAI models, billed to your ChatGPT subscription. Runs the codex-acp adapter on your machine.":
    "使用 OpenAI 模型，费用计入你的 ChatGPT 订阅。会在你的电脑上运行 codex-acp 适配器。",
  Plan: "计划",
  "OpenCode v{version} installed.": "OpenCode v{version} 已安装。",
  "OpenCode uninstalled (freed {size}).": "OpenCode 已卸载（释放了 {size}）。",
  "OpenCode uninstalled.": "OpenCode 已卸载。",
  "Uninstall failed: {message}": "卸载失败：{message}",
  "Remove all downloaded opencode binaries ({size}), including any old copy inside your vault? Your custom binary path and BYOK keys are kept.":
    "要移除所有已下载的 opencode 可执行文件（{size}），包括仓库中的旧副本吗？你的自定义可执行文件路径和 BYOK 密钥会保留。",
  "Remove all downloaded opencode binaries, including any old copy inside your vault? Your custom binary path and BYOK keys are kept.":
    "要移除所有已下载的 opencode 可执行文件，包括仓库中的旧副本吗？你的自定义可执行文件路径和 BYOK 密钥会保留。",
  "Uninstall opencode": "卸载 opencode",
  "OpenCode updated to v{version}.": "OpenCode 已更新到 v{version}。",
  "Custom OpenCode path saved.": "自定义 OpenCode 路径已保存。",
  "Custom OpenCode path cleared.": "自定义 OpenCode 路径已清除。",
  "Configure OpenCode": "配置 OpenCode",
  "Let Copilot download and update OpenCode for you.": "让 Copilot 为你下载和更新 OpenCode。",
  "Use an OpenCode installation you already have on this computer.":
    "使用这台电脑上已有的 OpenCode 安装。",
  "OpenCode wasn't found. Install it, or paste the path to an existing installation.":
    "未找到 OpenCode。请先安装，或粘贴现有安装的路径。",
  "Update OpenCode": "更新 OpenCode",
  "Update to v{version}": "更新到 v{version}",
  "OpenCode isn't installed. Install it in Settings → Copilot → Basic → Agents, then start a new chat.":
    "尚未安装 OpenCode。请在“设置 → Copilot → 基础 → 智能体”中安装，然后开始新的聊天。",
  "Copilot Teammates can't run on OpenCode while OPENCODE_CONFIG is set.":
    "设置了 OPENCODE_CONFIG 时，Copilot 队友无法在 OpenCode 上运行。",
  "Saves a rule that opencode uses in later chats in this folder: the vault folder, or the project note's folder for a project chat.":
    "保存一条规则，opencode 之后在此文件夹中的聊天都会使用：即仓库文件夹，项目聊天则为项目笔记所在的文件夹。",
  "Copilot Plus models, or any model on your own provider key. Copilot can download and manage the binary for you.":
    "使用 Copilot Plus 模型，或通过你自己的服务商密钥使用任意模型。Copilot 可以为你下载和管理可执行文件。",
  "Blocked by your OpenCode settings": "已被你的 OpenCode 设置阻止",
  "OpenCode reports no models for this provider. Check enabled_providers, disabled_providers, and policies in your OpenCode config.":
    "OpenCode 报告此服务商没有可用模型。请检查 OpenCode 配置中的 enabled_providers、disabled_providers 和 policies。",
  "Copilot Chat requires Obsidian on desktop.": "Copilot 聊天需要在桌面版 Obsidian 上使用。",
  "Could not resolve your home directory to install the opencode runtime. Copilot installs it under ~/.obsidian-copilot; check that your account has a valid home directory.":
    "无法解析你的主目录来安装 opencode 运行时。Copilot 会将其安装在 ~/.obsidian-copilot 下；请检查你的账户是否有有效的主目录。",
  "Could not create the opencode install directory at {path}: {message}. Check that it is writable.":
    "无法在 {path} 创建 opencode 安装目录：{message}。请检查该位置是否可写。",
  "The OpenCode download did not report version {version}.":
    "下载的 OpenCode 没有报告版本 {version}。",
  "No custom OpenCode installation is configured to update.":
    "没有配置可供更新的自定义 OpenCode 安装。",
  "`{path} upgrade` failed: {message}": "`{path} upgrade` 执行失败：{message}",
  "{path} --version didn't report a version after upgrade.":
    "升级后 {path} --version 没有报告版本号。",
  "opencode upgrade did not reach the required version {minVersion}+ (still v{version}).":
    "opencode 升级后未达到所需版本 {minVersion}+（仍为 v{version}）。",
  "{path} --version output didn't include a version number. Is this an OpenCode installation?":
    "{path} --version 的输出中没有版本号。这是 OpenCode 安装吗？",
  "No file at {path}": "{path} 处没有文件",
  "{path} did not respond to --version within {timeout}ms. Is this an OpenCode installation?":
    "{path} 在 {timeout} 毫秒内没有响应 --version。这是 OpenCode 安装吗？",
  "{path} --version failed: {message}. Is this an OpenCode installation?":
    "{path} --version 执行失败：{message}。这是 OpenCode 安装吗？",
  "OpenCode npm package lookup failed with status {status}.":
    "OpenCode npm 包查询失败，状态码 {status}。",
  "No matching OpenCode npm package found. Tried: {candidates}.":
    "未找到匹配的 OpenCode npm 包。已尝试：{candidates}。",
  "OpenCode npm download integrity mismatch. Retry the installation.":
    "OpenCode npm 下载的完整性校验不匹配。请重试安装。",
  "OpenCode's server stopped before it was ready (exit code {code}).":
    "OpenCode 的服务器在就绪前已停止（退出码 {code}）。",
  "OpenCode isn't installed.": "尚未安装 OpenCode。",
  "OpenCode didn't answer within {seconds} seconds.": "OpenCode 在 {seconds} 秒内没有响应。",
  "Unsupported platform/arch: {platform}/{arch}. Copilot Chat runs on macOS, Linux, and Windows (x64 or Arm64).":
    "不支持的平台/架构：{platform}/{arch}。Copilot 聊天可在 macOS、Linux 和 Windows（x64 或 Arm64）上运行。",
  "Claude Code stopped unexpectedly. Send your message again to reconnect.":
    "Claude Code 意外停止。请重新发送消息以重新连接。",
  "Claude stopped responding — the response stream stalled mid-reply (no output for 60s) and the turn was ended. Send your message again to continue.":
    "Claude 停止了响应——回复流在中途停滞（60 秒无输出），本轮已结束。请重新发送消息以继续。",
  "Claude Code's suggested rule": "Claude Code 建议的规则",
  "Covers {covers} until this chat ends. Start a new chat to undo.":
    "适用于 {covers}，直到本次聊天结束。开始新聊天即可撤销。",
  "Covers {covers}. Saved to {destination}. Remove it there to undo.":
    "适用于 {covers}。已保存到 {destination}。在那里移除即可撤销。",
  "all file edits": "所有文件编辑",
  "{mode} mode": "{mode} 模式",
  "access to {path}": "访问 {path}",
  "settings.json in your Claude Code config folder (~/.claude by default), for all your Claude Code projects":
    "Claude Code 配置文件夹（默认 ~/.claude）中的 settings.json，对你所有的 Claude Code 项目生效",
  ".claude/settings.json in the vault folder (for a project chat, the project note's folder), for later chats there":
    "仓库文件夹（项目聊天则为项目笔记所在的文件夹）中的 .claude/settings.json，对之后在该处的聊天生效",
  ".claude/settings.local.json in the vault folder (for a project chat, the project note's folder), for later chats there":
    "仓库文件夹（项目聊天则为项目笔记所在的文件夹）中的 .claude/settings.local.json，对之后在该处的聊天生效",
  "Allow once": "允许一次",
  "Deny once": "拒绝一次",
  "Allow always": "始终允许",
  Weekly: "每周",
  "Weekly (OAuth apps)": "每周（OAuth 应用）",
  "Weekly (Opus)": "每周（Opus）",
  "Weekly (Sonnet)": "每周（Sonnet）",
  "Opening your browser to sign in to {name}…": "正在打开浏览器以登录 {name}…",
  "Signed in to {name} as {label}.": "已登录 {name}，账户为 {label}。",
  "Signed in to {name}.": "已登录 {name}。",
  "Signed out of {name}.": "已退出 {name}。",
  "Sign-in didn't complete. Please try again.": "登录未完成，请重试。",
  "Sign-out didn't complete. Please try again.": "退出登录未完成，请重试。",
  "Sign-in for {name} failed. Please try again.": "{name} 登录失败，请重试。",
  "Sign-out for {name} failed. Please try again.": "{name} 退出登录失败，请重试。",
  "Failed to send message. Please try again.": "消息发送失败，请重试。",
  "This chat is too long to send in full, so its oldest messages were left out.":
    "此聊天过长，无法完整发送，因此省略了最早的消息。",
  "This project no longer exists. Restore it to open its chats.":
    "此项目已不存在。请先恢复项目，再打开其中的聊天。",
  "{agent} couldn't use {model}. Using {replacement} instead.":
    "{agent} 无法使用 {model}，已改用 {replacement}。",
  "{agent} couldn't use {model}. Enable a model {agent} can run.":
    "{agent} 无法使用 {model}。请启用一个 {agent} 可以运行的模型。",
  "This chat belongs to a project that no longer exists.": "此聊天所属的项目已不存在。",
  "{name} refreshed.": "{name} 已刷新。",
  "This chat's model isn't enabled for {agent}. Pick an enabled model to continue.":
    "此聊天使用的模型未为 {agent} 启用。请选择一个已启用的模型以继续。",
  "This agent can't shut down a single chat.": "此智能体无法单独关闭某个聊天。",
  "Enable a model for {agent} in Copilot's model settings to start a chat.":
    "请在 Copilot 的模型设置中为 {agent} 启用一个模型，然后再开始聊天。",
  "None of the models enabled for {agent} are available. Check them in Copilot's model settings.":
    "为 {agent} 启用的模型都不可用。请在 Copilot 的模型设置中检查。",
  "Not signed in. Use the Sign in button above to continue.":
    "尚未登录。请使用上方的“登录”按钮继续。",
  "{agent} finished the turn without returning any assistant text or tool activity (stop reason: {stopReason}). Try again, or switch models if this repeats.":
    "{agent} 结束了本轮，但没有返回任何助手文本或工具活动（停止原因：{stopReason}）。请重试；如果反复出现，请切换模型。",
  "(the agent activity log is desktop-only)": "（智能体活动日志仅在桌面版可用）",
  "You're not signed in to Claude. Use the Sign in button above the chat box to continue.":
    "你尚未登录 Claude。请使用聊天框上方的“登录”按钮继续。",
  "{agent} needs an update to run Copilot Teammates.": "{agent} 需要更新后才能运行 Copilot 队友。",
  "{agent}'s internal service failed to start. Check the Copilot log for its error.":
    "{agent} 的内部服务启动失败。请查看 Copilot 日志中的错误信息。",
  "{agent}'s internal service stopped. Please try again.": "{agent} 的内部服务已停止，请重试。",
  "{agent} stopped unexpectedly.": "{agent} 意外停止。",
  "Could not remove retired built-in skill {name}.": "无法移除已停用的内置技能 {name}。",
  "A user-owned skill occupies {name}.": "用户自己的技能占用了 {name}。",
  "Could not install built-in skill {name}.": "无法安装内置技能 {name}。",
  "Could not remove disabled built-in skill {name}.": "无法移除已禁用的内置技能 {name}。",
  "Could not update built-in skill files.": "无法更新内置技能文件。",
};
