// Stable IDs keep filters, diagrams and project URLs independent of the language.
const categories = ["protocols", "agents", "guidance", "gateways", "environments"];

const projectCatalog = [
  {
    id: "mcp",
    name: "MCP",
    subtitle: "Model Context Protocol",
    group: "protocols",
    color: "blue",
    kind: "fork",
    icons: ["monitor", "server", "wrench", "database"],
    related: "a2a",
    repo: "modelcontextprotocol/modelcontextprotocol",
    docs: "https://modelcontextprotocol.io/docs/learn/architecture"
  },
  {
    id: "a2a",
    name: "A2A",
    subtitle: "Agent2Agent",
    group: "protocols",
    color: "purple",
    kind: "exchange",
    icons: ["bot", "bot"],
    related: "mcp",
    repo: "a2aproject/A2A",
    docs: "https://a2a-protocol.org/latest/topics/key-concepts/"
  },
  {
    id: "goose",
    name: "Goose",
    subtitle: "Open Source AI Agent",
    group: "agents",
    color: "teal",
    kind: "fork",
    icons: ["user", "bot", "brain", "blocks"],
    related: "skills",
    repo: "aaif-goose/goose",
    docs: "https://goose-docs.ai/"
  },
  {
    id: "agents",
    name: "AGENTS.md",
    subtitle: "Project Instructions",
    group: "guidance",
    color: "orange",
    kind: "chain",
    icons: ["folder", "file", "bot"],
    related: "skills",
    repo: "agentsmd/agents.md",
    docs: "https://agents.md/"
  },
  {
    id: "skills",
    name: "Agent Skills",
    subtitle: "Reusable Agent Skills",
    group: "guidance",
    color: "purple",
    kind: "fork",
    icons: ["bot", "file", "code", "layers"],
    related: "agents",
    repo: "agentskills/agentskills",
    docs: "https://agentskills.io/specification"
  },
  {
    id: "responses",
    name: "Open Responses",
    subtitle: "Model API Specification",
    group: "protocols",
    color: "blue",
    kind: "fork",
    icons: ["monitor", "braces", "brain", "brain"],
    related: "router",
    repo: "openresponses/openresponses",
    docs: "https://www.openresponses.org/specification"
  },
  {
    id: "router",
    name: "Agent Router",
    subtitle: "Envoy AI Gateway",
    group: "gateways",
    color: "orange",
    kind: "fork",
    icons: ["monitor", "route", "brain", "server"],
    related: "gateway",
    repo: "theagentrouter/agent-router",
    docs: "https://theagentrouter.ai/"
  },
  {
    id: "gateway",
    name: "agentgateway",
    subtitle: "AI & Agent Proxy",
    group: "gateways",
    color: "purple",
    kind: "fork",
    icons: ["bot", "shield", "wrench", "bot"],
    related: "router",
    repo: "agentgateway/agentgateway",
    docs: "https://agentgateway.dev/"
  },
  {
    id: "sandbox",
    name: "OpenSandbox",
    subtitle: "Sandbox Runtime",
    group: "environments",
    color: "blue",
    kind: "chain",
    icons: ["bot", "boxes", "terminal"],
    related: "openenv",
    repo: "opensandbox-group/OpenSandbox",
    docs: "https://open-sandbox.ai/"
  },
  {
    id: "openenv",
    name: "OpenEnv",
    logo: "openenv.svg",
    subtitle: "Agent Training Environments",
    group: "environments",
    color: "teal",
    kind: "exchange",
    icons: ["bot", "box"],
    related: "sandbox",
    repo: "openenv/OpenEnv",
    docs: "https://openenv.github.io/OpenEnv/"
  }
];

const scenarioProjects = [
  ["goose", "agents", "skills"],
  ["mcp", "gateway"],
  ["responses", "router"],
  ["sandbox", "a2a"],
  ["openenv"]
];
