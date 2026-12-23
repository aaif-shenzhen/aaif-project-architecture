# AAIF 项目架构图谱

[English](README.md) · **简体中文**

[浏览技术栈全景图](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#architecture) · [查看项目卡片](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#projects) · [从修复一次失败的测试看项目协作](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#example)

这份中英双语入门指南由 AAIF 深圳社区整理。每张卡片配有简化架构图，展开后可查看工作原理、使用场景、相近项目的区别和一手资料。支持搜索、按类别筛选、深色模式和详情链接分享。

总图以 Goose 为智能体应用示例，按职责展示指令与技能、智能体应用、交互协议、运行与评测、网关治理。实线表示能力之间的联系，虚线表示可选代理。图示不要求同时部署全部项目，也不代表 Goose 原生集成了图中所有协议。点选节点即可查看相应项目的详细说明。

| 类别 | 项目 | 解决的问题 |
| --- | --- | --- |
| 交互协议 | [MCP](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#mcp) | 如何让 AI 应用访问外部工具和数据？ |
| 交互协议 | [A2A](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#a2a) | 如何把任务交给另一个智能体？ |
| 智能体应用 | [Goose](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#goose) | 如何让模型使用本地工具完成任务？ |
| 开发规范 | [AGENTS.md](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#agents) | 如何告诉编程助手项目的构建方式和工作约定？ |
| 开发规范 | [Agent Skills](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#skills) | 如何让助手复用一套工作流程？ |
| 交互协议 | [Open Responses](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#responses) | 如何用统一格式与不同模型服务交互？ |
| 网关治理 | [Agent Router](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#router) | 如何基于 Envoy 分配模型请求和使用配额？ |
| 网关治理 | [agentgateway](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#gateway) | 如何统一管理对模型、工具和智能体的访问？ |
| 运行与评测 | [OpenSandbox](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#sandbox) | 在哪里隔离运行生成的代码？ |
| 运行与评测 | [OpenEnv](https://aaif-shenzhen.github.io/aaif-project-architecture/?lang=zh#openenv) | 如何让智能体在可重复的环境里训练和评测？ |

## 切换语言

首次访问默认显示英文。点击导航栏、项目详情或放大总图里的 **中文** 或 **EN** 即可切换。浏览器会记住你的选择。两种语言的关键词都能搜索，切换时会保留当前项目、筛选和搜索词。

链接中的 `?lang=zh` 或 `?lang=en` 可以指定本次访问的语言。点击详情里的“复制链接”，收件人就能看到相同语言的项目说明。

## 开发与发布

站点使用原生 HTML、CSS、JavaScript 和 SVG，无需构建。直接打开 `index.html` 即可预览。也可在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1` 后访问 [本地站点](http://127.0.0.1:8000/)。

- `projects.js` 保存项目编号、分类、图形结构和资料链接。
- `locales/zh.js` 和 `locales/en.js` 保存中英文界面与项目内容。新增项目时请同步更新两份文件。
- `i18n.js` 管理语言切换、偏好设置和双语搜索。
- `graphics.js` 绘制架构图和界面图标。
- `app.js` 管理筛选、搜索和详情视图。
- `stack.js` 和 `stack.css` 负责交互式总图、项目关系提示与放大查看。
- `styles.css` 管理响应式布局与主题。

GitHub Pages 从 `main` 分支根目录发布。提交到该分支后由 GitHub 自动更新。

## 资料与许可

项目名单和各项目标识来自 [AAIF 项目目录](https://aaif.io/projects) 所列的公开资源。OpenEnv 使用其[官方文档的小尺寸 SVG 图标](https://github.com/openenv/OpenEnv/blob/main/docs/pages/favicon.svg)。每个项目的详情页均链接到项目官方资料和代码仓库。分类、架构简图与协作示例由社区为帮助理解而整理，具体能力和兼容性以各项目文档为准。

站点代码使用 [MIT 许可证](LICENSE)。各项目名称、商标及标识归相应权利人所有。

页头使用 [AAIF 官方品牌素材包](https://aaif.io/brand) 的黑白两版主标识，链接到基金会官网。AAIF 名称与标识为 Linux Foundation 的注册商标。英文字体 [Instrument Sans](https://github.com/google/fonts/tree/main/ofl/instrumentsans) 使用 [SIL Open Font License 1.1](assets/InstrumentSans-OFL.txt)。
