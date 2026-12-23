# AAIF Project Architecture

**English** · [简体中文](README.zh-CN.md)

[Explore the agent stack](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#architecture) · [Browse the project cards](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#projects) · [Walk through a failing test](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#example)

This guide from the AAIF Shenzhen community maps 10 open source projects to the jobs they do in an AI agent system. Select any project to see a diagram, a short explanation, a practical example and a comparison with a related project. Each card links to the original documentation and source code.

Goose illustrates the role of an agent. Solid lines show how capabilities fit together. Dashed lines show where an optional proxy can manage traffic. Pick the components that fit your use case and check their documentation for supported integrations.

| Category | Project | What does it help you do? |
| --- | --- | --- |
| Protocols | [MCP](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#mcp) | Connect AI apps to tools and data sources. |
| Protocols | [A2A](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#a2a) | Delegate a task to another agent and track the result. |
| Agents | [Goose](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#goose) | Run a local agent that can edit files and test changes. |
| Guidance | [AGENTS.md](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#agents) | Tell coding agents how to work in a repository. |
| Guidance | [Agent Skills](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#skills) | Package instructions, scripts and templates for reuse. |
| Protocols | [Open Responses](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#responses) | Exchange messages and tool calls with different model providers in one format. |
| Gateways | [Agent Router](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#router) | Route requests and manage quotas through Envoy. |
| Gateways | [agentgateway](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#gateway) | Manage access to models, tools and agents through one proxy. |
| Environments | [OpenSandbox](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#sandbox) | Run generated code in an isolated environment. |
| Environments | [OpenEnv](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=en#openenv) | Train and evaluate agents on repeatable tasks. |

## Language and sharing

The site opens in English on your first visit. Use **EN** or **中文** in the navigation bar, an open project or the enlarged map to switch languages. The browser remembers your choice. Search accepts both English and Chinese and keeps your query and filters when you switch.

Use `?lang=en` or `?lang=zh` to open a specific language. **Copy link** in a project or walkthrough includes the current language and section.

## Development and publishing

The site uses HTML, CSS, JavaScript and SVG. No build step is required. Open `index.html` directly, or run `python3 -m http.server 8000 --bind 127.0.0.1` in the repository root and visit [the local site](http://127.0.0.1:8000/).

- `projects.js` defines stable IDs, categories, diagram structure and source links.
- `locales/en.js` and `locales/zh.js` contain interface text and project descriptions. Update both when adding a project.
- `i18n.js` handles language preferences, switching and bilingual search.
- `graphics.js` draws the project diagrams and icons.
- `app.js` renders cards, search results and project details.
- `stack.js` and `stack.css` handle the interactive map and its enlarged view.
- `styles.css` defines responsive layouts and themes.

GitHub Pages publishes from the root of the `main` branch. Pushing to that branch updates the site automatically.

## Sources and licenses

The project list and logos come from the [AAIF project directory](https://aaif.io/projects) and linked resources. OpenEnv uses the [SVG icon from its documentation](https://github.com/openenv/OpenEnv/blob/main/docs/pages/favicon.svg). The categories, simplified diagrams and walkthrough are community explanations. Consult the individual projects for implementation details and compatibility.

The site code is available under the [MIT License](LICENSE). Project names, logos and trademarks belong to their respective owners.

The header links to the foundation and uses the black and white primary logos from the [AAIF brand kit](https://aaif.io/brand). AAIF and its logo are registered trademarks of the Linux Foundation. [Instrument Sans](https://github.com/google/fonts/tree/main/ofl/instrumentsans) is distributed under the [SIL Open Font License 1.1](assets/InstrumentSans-OFL.txt).
