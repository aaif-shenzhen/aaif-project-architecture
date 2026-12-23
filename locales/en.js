const english = {
  htmlLang: 'en',
  title: 'AAIF Project Architecture · Shenzhen Community',
  description: 'Explore the AI agent stack through 10 AAIF projects. Follow the interactive map to see how agents use tools, call models and work together.',
  skip: 'Skip to projects', visit: 'Visit the Agentic AI Foundation', community: 'Shenzhen Community',
  navigation: 'Main navigation', overview: 'Overview', catalog: 'Projects', walkthrough: 'Walkthrough',
  official: 'AAIF website', repository: 'This site on GitHub', language: 'Choose language',
  lightMode: 'Switch to light mode', darkMode: 'Switch to dark mode',
  hero: 'The AI Agent Stack', intro: 'See how 10 AAIF projects connect agents to models, tools and each other.',
  mapHint: 'Select a project to explore it', linkType: 'Connection', optionalProxy: 'Optional proxy',
  expand: 'Enlarge', collapse: 'Exit large view',
  mapGuide: 'Goose illustrates the role of an agent. The lines show how the parts can work together. Actual integrations depend on your setup.',
  groups: { protocols: 'Protocols', agents: 'Agents', guidance: 'Guidance', gateways: 'Gateways', environments: 'Environments' },
  inputs: 'Instructions & skills', sample: 'Example', agentTask: 'Plan and run tasks', loop: ['Plan', 'Act', 'Observe'],
  models: 'Models', tools: 'Tools & data', peers: 'Other agents', environmentNote: 'Execution and evaluation',
  gatewayNote: 'Optional traffic controls', or: 'or',
  library: 'Open source projects', filters: 'Filter by category', all: 'All', search: 'Search projects', clear: 'Clear search',
  noMatches: 'No matching projects', tryAgain: 'Try “tools”, “models” or “tests”, or clear the filters.', reset: 'Show all projects',
  resultCount: n => n === 1 ? '1 project found' : n + ' projects found',
  credits: 'Curated by the Shenzhen community', source: 'Sources include AAIF and project documentation',
  attribution: 'This is a community learning resource. AAIF and its logo are registered trademarks of the Linux Foundation.',
  guidelines: 'AAIF brand guidelines', top: 'Back to top',
  copy: 'Copy link', copied: 'Copied', copyPrompt: 'Copy this link', close: 'Close details',
  details: 'Architecture', openProject: name => 'Explore the architecture of ' + name, github: name => name + ' on GitHub',
  how: 'How it works', useCase: 'Example', compare: name => 'How does it differ from ' + name + '?',
  seeAlso: name => 'Explore ' + name, docs: 'Official site',
  walkTitle: 'How do the projects fit together?', walkSummary: 'Follow a coding agent as it investigates a failing test, fixes the code and checks its work.',
  walkStages: ['Rules', 'Logs', 'Analysis', 'Testing', 'Review'], startWalk: 'Follow the walkthrough',
  scenarioTitle: 'How would an agent fix a failing test?',
  scenarioIntro: 'Follow a bug from the first error log to a repeatable evaluation. This example shows where each project could help. You can use just the parts your team needs.',
  projects: {
    mcp: {
      tag: 'Tools',
      role: 'Use tools and data',
      note: 'An MCP client discovers tools and resources on a server. An assistant might query orders or read a file this way.',
      summary: 'Give an AI app one way to call tools, read files and query databases across different systems.',
      keywords: 'model context protocol data sources SQL integration',
      nodes: ['AI app', 'Server', 'Tools', 'Data'],
      arrows: ['Client'],
      alt: 'An MCP client inside the AI app communicates with an MCP server to access tools and data.',
      steps: [
        ['Connect to a server', 'The host application creates an MCP client for each server it uses. A server can run on the same machine or on a remote system.'],
        ['Discover capabilities', 'The client lists available tools, resources and prompt templates. Tool descriptions tell the model what each tool does and which arguments it needs.'],
        ['Call a tool', 'The host checks permissions and sends the request. The server queries the connected system and returns a result the model can use in its answer.']
      ],
      example: 'A shop owner asks which product sold best last week. The assistant calls an approved order lookup tool and ranks the products using the returned sales figures.',
      difference: 'MCP connects an app to tools and data. A2A lets one agent hand an entire task to another agent.'
    },
    a2a: {
      tag: 'Delegation',
      role: 'Delegate tasks',
      note: 'A2A lets an agent assign work to another agent, track progress and receive the finished result.',
      summary: 'Let agents built with different frameworks discover each other, delegate tasks and exchange results.',
      nodes: ['Agent A', 'Agent B'],
      arrows: ['Delegate task', 'Return result'],
      alt: 'Agent A delegates a task to Agent B, which sends back status updates and the result.',
      steps: [
        ['Read an Agent Card', 'The requesting agent reads a description of the other agent’s skills, network endpoint and authentication requirements.'],
        ['Send a message', 'The receiving agent can reply immediately or create a task the sender can track. A longer task can report progress or ask for more information.'],
        ['Deliver the result', 'The receiving agent sends back a report, a file or structured data as an artifact. Each agent can keep its internal model and reasoning private.']
      ],
      example: 'A travel assistant asks a hotel agent to find rooms near a conference venue within a budget. The hotel agent returns a shortlist for the travel assistant to add to the itinerary.',
      difference: 'A2A delegates work to an independent agent. MCP suits a specific tool call, such as checking room availability at one hotel.'
    },
    goose: {
      tag: 'Agent',
      role: 'Plan and run tasks',
      note: 'Goose illustrates the agent loop. A model chooses an action, a tool runs it and the result informs the next step.',
      summary: 'Run a local agent that can edit files, run tests and decide what to do next based on the results.',
      keywords: 'coding assistant fix tests automation CLI',
      nodes: ['User', 'Goose', 'Model', 'Tools'],
      arrows: ['Task'],
      alt: 'A user gives Goose a task. Goose repeatedly consults a model and calls tool extensions.',
      steps: [
        ['Set a goal', 'Describe the task in the desktop app or terminal. Goose sends the conversation, relevant context and available tools to the selected model.'],
        ['Choose the next action', 'The model can answer directly or request a tool call. Goose checks its permission settings and runs a built-in tool or an MCP extension.'],
        ['Inspect the result', 'Goose adds the result to the conversation. The model can adjust the plan, request another action or report what it accomplished.']
      ],
      example: 'Ask Goose to fix a failing test. It can inspect the log, locate the relevant source file, edit the code and rerun the test to verify the change.',
      difference: 'Goose runs tasks. Agent Skills packages a method that an agent can reuse across similar tasks.'
    },
    agents: {
      tag: 'Rules',
      role: 'Set project rules',
      note: 'AGENTS.md tells a coding agent which build commands, tests and contribution rules apply to the current repository.',
      summary: 'Put build commands, test instructions and coding conventions where a coding agent can find them.',
      nodes: ['Repo', 'AGENTS.md', 'Agent'],
      arrows: ['Stores', 'Guides'],
      alt: 'A repository contains an AGENTS.md file that guides the coding agent.',
      steps: [
        ['Write down the conventions', 'Maintainers add a Markdown file at the repository root with setup steps, test commands, the directory layout and contribution guidelines.'],
        ['Add local guidance', 'Subdirectories can have their own AGENTS.md files. Tools that support this hierarchy give more specific instructions priority when rules conflict.'],
        ['Use the instructions', 'A compatible coding agent reads the relevant guidance before editing and checking files. How the instructions apply depends on the tool.']
      ],
      example: 'The repository asks contributors to use pnpm. The frontend directory also requires component tests. An agent editing a button can follow both instructions.',
      difference: 'AGENTS.md describes how to work in a particular repository. Agent Skills describes how to perform a kind of task across projects.'
    },
    skills: {
      tag: 'Skills',
      role: 'Reuse workflows',
      note: 'Agent Skills bundles instructions, scripts and templates. An agent can load the relevant materials when a task matches.',
      summary: 'Package a workflow with scripts and templates so an agent can load it when a task calls for it.',
      nodes: ['Agent', 'SKILL.md', 'Scripts', 'Guides'],
      arrows: ['Reads'],
      alt: 'An agent reads SKILL.md and loads the scripts and reference materials it needs.',
      steps: [
        ['Discover skills', 'Each skill lives in a directory with a SKILL.md file. The agent first reads the name and description to learn what is available.'],
        ['Load the right instructions', 'When a task matches the description, the agent reads the full steps, examples and precautions.'],
        ['Use supporting files', 'The agent can consult templates and reference documents as needed or run bundled scripts in a permitted environment.']
      ],
      example: 'A finance team packages its monthly report template, metric definitions and spreadsheet script into a skill. An assistant can reuse that workflow every month.',
      difference: 'A skill can travel across projects. AGENTS.md is a good home for instructions that apply only to one repository.'
    },
    responses: {
      tag: 'Model API',
      role: 'Unify model calls',
      note: 'When an app and its model providers support Open Responses, they can use a common format for requests and streamed results.',
      summary: 'Use one format for messages, tool calls and streaming responses across compatible model providers.',
      nodes: ['App', 'API', 'Model A', 'Model B'],
      arrows: ['Calls'],
      alt: 'An application uses the Open Responses API format to talk to different model providers.',
      steps: [
        ['Prepare the input', 'The application packages messages, images and previous tool results as typed items in a common request format.'],
        ['Read the output', 'Compatible providers return messages and tool calls as items. Standard events also let an app process a response as it streams in.'],
        ['Continue the conversation', 'If the model requests a tool hosted by the app, the app runs it and sends the result back as a new input item.']
      ],
      example: 'A support team changes model providers. If both providers implement the features it uses, the team can keep the same code for parsing messages and displaying streamed text.',
      difference: 'Open Responses defines how to express a request and its results. Agent Router can decide which backend receives that request.'
    },
    router: {
      tag: 'Routing',
      role: 'Routes and quotas',
      note: 'Agent Router uses Envoy to route model and MCP requests, enforce quotas and switch to backup services.',
      summary: 'Route requests to models and MCP tools through Envoy, with shared controls for quotas and failover.',
      keywords: 'rate limits load balancing fallback',
      nodes: ['App', 'Envoy', 'Models', 'MCP'],
      arrows: ['Calls'],
      alt: 'An application sends requests through Envoy, which applies routing and quota policies before forwarding to model or MCP services.',
      steps: [
        ['Define routing policies', 'Platform teams configure model providers, MCP services, credentials and quotas. They choose how to select a backend and when to use a backup.'],
        ['Configure the gateway', 'Agent Router uses Envoy Gateway to turn those policies into configuration that Envoy can apply.'],
        ['Forward and measure', 'Envoy matches requests to backends, applies limits and records usage. A configured fallback can take over if the primary service fails.']
      ],
      example: 'Two apps share a model endpoint but have separate usage budgets. If the main provider goes offline, the gateway can route requests to a backup.',
      difference: 'Both gateways manage AI traffic. Agent Router builds on Envoy, while agentgateway uses a Rust proxy with native support for MCP and A2A.'
    },
    gateway: {
      tag: 'Access',
      role: 'Access and logs',
      note: 'agentgateway can proxy model, MCP and A2A traffic. Policies control which tools and services each caller can use.',
      summary: 'Manage access to models, tools and other agents through one proxy, and track who calls what.',
      nodes: ['Agent', 'Proxy', 'Tools', 'Agents'],
      arrows: ['Calls'],
      alt: 'agentgateway checks permissions and logs requests before an agent can reach tools, models or other agents.',
      steps: [
        ['Connect services', 'The Rust proxy understands MCP, A2A and model APIs. It can expose multiple backends through one entry point.'],
        ['Check permissions', 'Policies can use the caller’s identity, destination and tool name to control which tools a caller can see or invoke.'],
        ['Forward and record', 'The proxy forwards permitted requests. Platform teams can use logs, metrics and traces to follow what happened.']
      ],
      example: 'An order service offers lookup and refund tools. A support assistant may only look up orders, while an approvals agent can also issue refunds.',
      difference: 'Both projects manage requests to AI services. Teams already using Envoy Gateway may also want to consider Agent Router.'
    },
    sandbox: {
      tag: 'Isolation',
      role: 'Isolate code',
      note: 'An agent can request a temporary sandbox, run code, collect the output and release the environment.',
      summary: 'Give agents temporary, isolated environments to run code, work with files or control browsers.',
      keywords: 'code execution Docker Kubernetes',
      nodes: ['Agent', 'Service', 'Sandbox'],
      arrows: ['Ask', 'Start'],
      alt: 'An agent requests an isolated environment from the sandbox service and connects to it to run code.',
      steps: [
        ['Request an environment', 'The app specifies an image, resources and lifetime through an SDK or API. The service creates the sandbox on a backend such as Docker or Kubernetes.'],
        ['Run the task', 'The client connects to the execution service (execd) or a workload port to run commands, work with files or operate a browser.'],
        ['Control access and clean up', 'Operators can restrict outbound network access. The app can release the sandbox or let it expire. The runtime and deployment policies determine the degree of isolation.']
      ],
      example: 'A coding assistant installs dependencies and runs unit tests in a temporary sandbox. It retrieves the test report and releases the environment.',
      difference: 'OpenSandbox manages where code runs. OpenEnv defines how an agent interacts with a task environment and receives a score.'
    },
    openenv: {
      tag: 'Training',
      role: 'Give feedback',
      note: 'During training or evaluation, an agent takes an action and the OpenEnv environment returns an observation, a reward and a completion flag.',
      summary: 'Train and evaluate agents on repeatable tasks using observations and rewards from each action.',
      keywords: 'reinforcement learning RL evaluation benchmark',
      nodes: ['Agent', 'Environment'],
      arrows: ['Take action', 'Observation, reward'],
      alt: 'An agent submits an action. The environment returns an observation, a reward and whether the task has ended.',
      steps: [
        ['Start an episode', 'The client calls reset() for an initial observation. Packaging the environment in a container makes it easier to repeat a task elsewhere.'],
        ['Take an action', 'The agent chooses an action based on its observation. The client submits it through step(), and the environment updates its state.'],
        ['Use the feedback', 'The environment returns a new observation, a reward and a completion flag. Training software can adjust the policy, while evaluation software can measure success rates.']
      ],
      example: 'Test whether a shopping agent can find the right product within a budget. Reset the cart each time and score the agent on its final selection.',
      difference: 'OpenEnv focuses on actions, feedback and evaluation. OpenSandbox provides temporary environments for running code.'
    }
  },
  scenario: [
    ['Read the project rules', 'Goose takes the task. An agent that supports project instructions and skills can read the repository conventions and load the team’s troubleshooting steps.'],
    ['Find the failure log', 'The agent uses MCP to query the build system. The team can use agentgateway to limit which tools the agent can access and record each call.'],
    ['Diagnose the bug', 'An app that supports Open Responses can send the log to a model in a standard format. If the team uses Agent Router, its policies can choose the model service.'],
    ['Check the fix', 'The agent can run tests in a temporary OpenSandbox environment. For an independent review, it can use A2A to hand the change to another agent.'],
    ['Evaluate the next version', 'The team can turn the bug into an OpenEnv task, reward passing tests and compare how often different versions of the agent succeed.']
  ]
};
