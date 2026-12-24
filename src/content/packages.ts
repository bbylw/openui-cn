export type PkgGroup = "React" | "跨框架" | "服务端" | "工具";

export type Pkg = {
  name: string;
  sub: string;
  use: string;
  desc: string;
  group: PkgGroup;
  /** 覆盖默认的 monorepo 目录链接（Swift / Python / 独立仓库等）。 */
  repo?: string;
  /** npm 包名；缺省表示该包不发布到 npm（如 Swift Package、Maven、PyPI）。 */
  npm?: string;
};

/** README 的包表格里，包名本身就是指向 monorepo 子目录的超链接。 */
export const pkgRepoUrl = (sub: string) =>
  `https://github.com/thesysdev/openui/tree/main/${sub}`;

export const pkgNpmUrl = (name: string) => `https://www.npmjs.com/package/${name}`;

export const PACKAGES: Pkg[] = [
  // ---------------------------------------------------------------- React
  {
    name: "@openuidev/react-lang",
    sub: "packages/react-lang",
    use: "React 渲染运行时",
    desc: "在 React 中定义组件库、生成提示并渲染流式 OpenUI Lang。",
    group: "React",
    npm: "@openuidev/react-lang",
  },
  {
    name: "@openuidev/react-headless",
    sub: "packages/react-headless",
    use: "自带 React 聊天 UI",
    desc: "无头聊天状态、流式适配器与消息格式转换器。",
    group: "React",
    npm: "@openuidev/react-headless",
  },
  {
    name: "@openuidev/react-ui",
    sub: "packages/react-ui",
    use: "快速获得完整 React 聊天体验",
    desc: "预构建的聊天布局、独立 UI 原语与两个内置组件库。",
    group: "React",
    npm: "@openuidev/react-ui",
  },
  {
    name: "@openuidev/react-email",
    sub: "packages/react-email",
    use: "邮件生成与 HTML 导出",
    desc: "React Email 组件定义，以及生成邮件用的提示选项。",
    group: "React",
    npm: "@openuidev/react-email",
  },
  {
    name: "@openuidev/assistant-ui",
    sub: "packages/assistant-ui",
    use: "assistant-ui 应用",
    desc: "在 assistant-ui 中流式渲染 OpenUI Lang 的工具 UI 渲染器与指令接线。",
    group: "React",
    npm: "@openuidev/assistant-ui",
  },
  // ------------------------------------------------------------- 跨框架
  {
    name: "@openuidev/lang-core",
    sub: "packages/lang-core",
    use: "框架无关的解析与提示生成",
    desc: "核心解析器、提示生成、运行时求值与类型层，不依赖 React、Angular、Vue 或 Svelte。",
    group: "跨框架",
    npm: "@openuidev/lang-core",
  },
  {
    name: "@openuidev/vue-lang",
    sub: "packages/vue-lang",
    use: "Vue 集成",
    desc: "Vue 3 绑定：定义可被模型渲染的组件并渲染流式 OpenUI Lang。",
    group: "跨框架",
    npm: "@openuidev/vue-lang",
  },
  {
    name: "@openuidev/svelte-lang",
    sub: "packages/svelte-lang",
    use: "Svelte 集成",
    desc: "Svelte 5 绑定：定义可被模型渲染的组件并渲染流式 OpenUI Lang。",
    group: "跨框架",
    npm: "@openuidev/svelte-lang",
  },
  {
    name: "@openuidev/angular-lang",
    sub: "packages/angular-lang",
    use: "Angular 集成",
    desc: "Angular 绑定：定义组件库并渲染流式 OpenUI Lang。",
    group: "跨框架",
    npm: "@openuidev/angular-lang",
  },
  {
    name: "OpenUI（Swift Package）",
    sub: "packages/swift-lang",
    use: "iOS / macOS 的 SwiftUI 应用",
    desc: "SwiftUI 渲染器：用宏定义组件、渲染流式 OpenUI Lang，并导出组件库规范。",
    group: "跨框架",
  },
  {
    name: "com.openui:openui-compose",
    sub: "packages/kotlin-lang",
    use: "Android 的 Jetpack Compose 应用",
    desc: "Compose 渲染器，附带 KSP 处理器与 com.openui Gradle 插件。",
    group: "跨框架",
  },
  {
    name: "@openuidev/browser-bundle",
    sub: "packages/browser-bundle",
    use: "CDN、iframe 与无构建嵌入",
    desc: "预构建的浏览器包，把渲染器、UI 库、React 与样式打包成脚本 + 样式表资源。",
    group: "跨框架",
    npm: "@openuidev/browser-bundle",
  },
  {
    name: "@openuidev/a2ui",
    sub: "packages/a2ui",
    use: "带 OpenUI Lang 组件负载的 A2UI",
    desc: "框架无关的 A2UI v1.0 协议客户端，可选配 React 渲染器。",
    group: "跨框架",
    npm: "@openuidev/a2ui",
  },
  // ------------------------------------------------------------- 服务端
  {
    name: "@openuidev/langchain",
    sub: "packages/langchain",
    use: "LangChain 与 LangGraph 代理",
    desc: "通过 AG-UI 流式传输 OpenUI 的代理转换器与服务端助手。",
    group: "服务端",
    npm: "@openuidev/langchain",
  },
  {
    name: "@openuidev/channels",
    sub: "packages/channels",
    use: "Slack / Teams / Discord / Telegram / WhatsApp 机器人",
    desc: "把 OpenUI Lang 编译成原生、可交互的聊天消息，用户点击时原地更新。",
    group: "服务端",
    npm: "@openuidev/channels",
  },
  {
    name: "@openuidev/server",
    sub: "packages/server",
    use: "服务端工具",
    desc: "OpenUI 与 OpenUI Gateway 的服务端工具。",
    group: "服务端",
    npm: "@openuidev/server",
  },
  {
    name: "openui-server（Python）",
    sub: "packages/py-server",
    use: "Python 服务端",
    desc: "@openuidev/server 的 Python 版本，发布在 PyPI，版本与 TS 包同步。",
    group: "服务端",
  },
  {
    name: "@openuidev/observability-cloud",
    sub: "packages/observability-cloud",
    use: "Thesys 控制台中的托管可观测性",
    desc: "批量收集 OpenUI 事件并发送到 OpenUI Gateway 的云端汇聚器。",
    group: "服务端",
    npm: "@openuidev/observability-cloud",
  },
  // ----------------------------------------------------------------- 工具
  {
    name: "@openuidev/cli",
    sub: "packages/openui-cli",
    use: "项目脚手架与提示生成",
    desc: "创建新应用，或从库定义生成系统提示与 JSON Schema。",
    group: "工具",
    npm: "@openuidev/cli",
  },
  {
    name: "@openuidev/openclaw-os-plugin",
    sub: "packages/claw-plugin",
    use: "OpenClaw 工作空间",
    desc: "提供 OpenUI 驱动的 OpenClaw 工作空间的 OpenClaw OS 插件。",
    group: "工具",
    repo: "https://github.com/thesysdev/openclaw-os/tree/main/packages/claw-plugin",
    npm: "@openuidev/openclaw-os-plugin",
  },
];

export const INSTALL_SNIPPETS = [
  {
    title: "React 应用（渲染 + 预构建组件）",
    code: "bun add @openuidev/react-lang @openuidev/react-ui",
  },
  {
    title: "框架无关的后端或 Edge 提示生成",
    code: "bun add @openuidev/lang-core",
  },
  {
    title: "LangChain / LangGraph 代理与服务端集成",
    code: "bun add @openuidev/langchain @langchain/langgraph",
  },
  {
    title: "Vue、Svelte 或 Angular 运行时",
    code: "bun add @openuidev/vue-lang\nbun add @openuidev/svelte-lang\nbun add @openuidev/angular-lang",
  },
  {
    title: "Slack / Teams / Discord / Telegram / WhatsApp 机器人",
    code: "bun add @openuidev/channels",
  },
  {
    title: "带 OpenUI Lang 组件负载的 A2UI",
    code: "bun add @openuidev/a2ui zod",
  },
  {
    title: "SwiftUI（iOS / macOS）",
    code: '// Package.swift：把 "OpenUI" 产物加进你的 target\n.package(url: "https://github.com/thesysdev/openui", from: "1.3.0")',
  },
  {
    title: "Jetpack Compose（Android）",
    code: '// app/build.gradle.kts\nplugins { id("com.openui") version "1.3.0" }',
  },
  {
    title: "Python 服务端",
    code: "pip install openui-server",
  },
];

export const REPO_TREE = `openui/
├── packages/
│   ├── react-lang/       # 核心运行时（解析器、渲染器、提示生成）
│   ├── react-headless/   # 无头聊天状态与流式适配器
│   ├── react-ui/         # 预构建的聊天布局与组件库
│   ├── react-email/      # 用于生成邮件的 React Email 组件库
│   ├── assistant-ui/     # assistant-ui 的 OpenUI Lang 工具 UI 渲染器
│   ├── lang-core/        # 框架无关的解析器、提示与运行时层
│   ├── langchain/        # LangChain/LangGraph 流式集成
│   ├── vue-lang/         # OpenUI Lang 的 Vue 运行时绑定
│   ├── svelte-lang/      # OpenUI Lang 的 Svelte 运行时绑定
│   ├── angular-lang/     # OpenUI Lang 的 Angular 运行时绑定
│   ├── swift-lang/       # SwiftUI 渲染器（Swift 包 OpenUI）
│   ├── kotlin-lang/      # Jetpack Compose 渲染器、KSP 处理器与 Gradle 插件
│   ├── channels/         # Slack、Teams、Discord、Telegram 与 WhatsApp 消息
│   ├── libraries/        # 组件库：Intelligent UI（Web/SwiftUI/Compose）、仪表盘
│   ├── browser-bundle/   # 用于 CDN / iframe / 无构建嵌入的脚本标签包
│   ├── a2ui/             # 带 OpenUI Lang 组件负载的 A2UI 协议
│   ├── server/           # OpenUI 与 OpenUI Gateway 的服务端工具
│   ├── py-server/        # server/ 的 Python 版本（PyPI 上的 openui-server）
│   ├── observability/    # 无框架依赖的可观测性事件总线
│   ├── observability-cloud/ # 把 OpenUI 事件发送到 Thesys 的云端汇聚器
│   ├── devtools/         # 仅开发用的 OpenUI Inspect 组件
│   └── openui-cli/       # 脚手架与提示生成 CLI
├── examples/             # 教程与集成参考实现
│   ├── agent-frameworks/
│   ├── app-frameworks/
│   ├── cookbooks/
│   ├── design-systems/
│   ├── harnesses/
│   └── miscellaneous/
├── docs/                 # 文档站点（openui.com）
└── benchmarks/           # Token 效率基准测试`;

export const BUILTIN_LIBRARIES = [
  {
    name: "openuiLibrary",
    desc: "完整组件库：图表、表格、表单、卡片、图片等。本站在演练场中直接用它渲染下面所有示例。",
  },
  {
    name: "openuiChatLibrary",
    desc: "面向聊天的精简子集：follow-ups、steps、callouts，配合 AgentInterface 使用。",
  },
];
