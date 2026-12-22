// The categories and examples are editorial. The two links on each record are primary sources.
const categories = ['交互协议', '智能体应用', '开发规范', '网关治理', '运行与评测'];

const projects = [
  {
    id: 'mcp', name: 'MCP', subtitle: 'Model Context Protocol',
    group: '交互协议', tag: '工具连接', color: 'blue',
    summary: '让 AI 应用通过统一的协议调用外部工具、读取文件和查询数据库。',
    keywords: '查数据库 工具调用 模型上下文协议',
    diagram: {
      kind: 'fork', nodes: [['monitor', 'AI 应用'], ['server', 'MCP 服务'], ['wrench', '工具'], ['database', '数据']],
      arrows: ['客户端'], alt: 'AI 应用内的客户端与 MCP 服务端通信，访问工具和数据。'
    },
    steps: [
      ['建立连接', 'AI 应用作为宿主，为每个 MCP 服务建立对应的客户端。服务可以是本机进程，也可以运行在远端。'],
      ['发现能力', '客户端列出可用工具、资源和提示模板。工具描述中写明了用途和参数，模型据此判断该用哪个工具。'],
      ['调用并返回结果', '宿主按权限发送调用请求，服务端访问对应系统并返回结果。模型再用这些结果回答问题。']
    ],
    example: '询问“上周哪个商品卖得最好？”时，助手可以调用已授权的订单查询工具，拿到销售数据后再生成排名。',
    related: 'a2a', difference: 'MCP 让应用使用工具或读取数据。要把整个任务交给另一个智能体，可以用 A2A。',
    repo: 'modelcontextprotocol/modelcontextprotocol', docs: 'https://modelcontextprotocol.io/docs/learn/architecture'
  },
  {
    id: 'a2a', name: 'A2A', subtitle: 'Agent2Agent',
    group: '交互协议', tag: '智能体协作', color: 'purple',
    summary: '让不同框架构建的智能体发现彼此的能力，互相委派任务并交付结果。',
    diagram: {
      kind: 'exchange', nodes: [['bot', '智能体 A'], ['bot', '智能体 B']],
      arrows: ['委派任务', '返回结果'], alt: '智能体 A 向智能体 B 委派任务，B 回传状态和结果。'
    },
    steps: [
      ['读取能力名片', '发起方先读取对方的 Agent Card，了解它能做什么、如何访问，以及需要怎样的身份验证。'],
      ['发送消息或委派任务', '接收方可以直接回复消息，也可以建立一个可跟踪的任务。耗时的任务还能持续报告进度或请求补充信息。'],
      ['交付成果', '接收方将报告、文件或结构化数据作为任务产物（Artifact）返回，双方无需公开各自的模型和内部推理过程。']
    ],
    example: '旅行助手把“查找靠近会场且预算内的酒店”交给酒店智能体。对方返回候选清单，旅行助手再把结果编入行程。',
    related: 'mcp', difference: 'A2A 对接能自己完成任务的智能体。查询单个酒店库存这样的工具调用，可以用 MCP。',
    repo: 'a2aproject/A2A', docs: 'https://a2a-protocol.org/latest/topics/key-concepts/'
  },
  {
    id: 'goose', name: 'Goose', subtitle: 'Open Source AI Agent',
    group: '智能体应用', tag: '智能体应用', color: 'teal',
    summary: '在本地接收任务，由模型选择工具并根据执行结果继续操作，能改代码、跑测试。',
    keywords: '修测试 修复测试 自动编程',
    diagram: {
      kind: 'fork', nodes: [['user', '用户'], ['bot', 'Goose'], ['brain', '大模型'], ['blocks', '工具扩展']],
      arrows: ['任务'], alt: '用户向 Goose 提交任务，Goose 循环调用模型和工具扩展。'
    },
    steps: [
      ['接收目标', '用户通过桌面应用或命令行提出任务。Goose 将对话、任务上下文和已启用的工具交给选定的模型。'],
      ['让模型选择下一步', '模型可以直接作答，也可以请求调用工具。Goose 按权限设置，通过内置工具或 MCP 扩展执行操作。'],
      ['根据结果继续', '执行结果回到对话中，模型据此修正方案、再次调用工具，或在完成后汇报结果。']
    ],
    example: '告诉 Goose“修复这个失败的测试”。它可以查看测试日志、定位相关文件、修改代码，再运行测试验证修改。',
    related: 'skills', difference: 'Goose 负责实际执行任务。Agent Skills 描述完成一类任务可复用的方法。',
    repo: 'aaif-goose/goose', docs: 'https://goose-docs.ai/'
  },
  {
    id: 'agents', name: 'AGENTS.md', subtitle: 'Project Instructions',
    group: '开发规范', tag: '项目指令', color: 'orange',
    summary: '把构建命令、测试方法和编码约定写进仓库，让编程智能体按项目规则工作。',
    diagram: {
      kind: 'chain', nodes: [['folder', '项目目录'], ['file', 'AGENTS.md'], ['bot', '编程智能体']],
      arrows: ['存放', '指导'], alt: '项目目录里的 AGENTS.md 为编程智能体提供工作指令。'
    },
    steps: [
      ['写下仓库约定', '维护者在仓库根目录放一个 Markdown 文件，记录安装步骤、测试命令、目录结构和贡献要求。'],
      ['补充局部规则', '子目录也可以有自己的 AGENTS.md。支持层级规则的工具能按文件位置读取指令，冲突时更近的规则优先。'],
      ['按约定工作', '兼容的编程智能体把这些说明纳入上下文，在编辑和验证时参考。规则的实际执行取决于所用工具。']
    ],
    example: '仓库根目录要求使用 pnpm，前端目录额外要求跑组件测试。助手修改按钮时就能同时看到这两条要求。',
    related: 'skills', difference: 'AGENTS.md 说明“在这个项目里要遵守什么”。Agent Skills 说明“这类任务具体怎么做”。',
    repo: 'agentsmd/agents.md', docs: 'https://agents.md/'
  },
  {
    id: 'skills', name: 'Agent Skills', subtitle: 'Reusable Agent Skills',
    group: '开发规范', tag: '技能复用', color: 'purple',
    summary: '把专业流程、脚本和模板打包成技能，智能体匹配到相关任务时再按需加载。',
    diagram: {
      kind: 'fork', nodes: [['bot', '智能体'], ['file', 'SKILL.md'], ['code', '脚本'], ['layers', '参考资料']],
      arrows: ['按需读取'], alt: '智能体根据技能描述读取 SKILL.md，按需使用其中引用的脚本和参考资料。'
    },
    steps: [
      ['发现技能', '每个技能是一个目录，入口是 SKILL.md。智能体先读取名称和描述，用少量上下文了解可用技能。'],
      ['按任务加载', '当任务与描述匹配时，智能体读取完整的操作步骤、示例和注意事项。'],
      ['使用配套资源', '执行过程中再按需读取参考资料和模板，或在允许的环境中运行配套脚本。']
    ],
    example: '财务团队把月报模板、指标定义和制表脚本放进同一个技能目录。收到“生成月报”时，助手就能复用整套流程。',
    related: 'agents', difference: '技能可以跨项目复用。只在某个仓库生效的开发约定，适合写在 AGENTS.md 里。',
    repo: 'agentskills/agentskills', docs: 'https://agentskills.io/specification'
  },
  {
    id: 'responses', name: 'Open Responses', subtitle: 'Model API Specification',
    group: '交互协议', tag: '模型接口', color: 'blue',
    summary: '统一不同模型服务的请求和响应格式，让应用用同一套代码处理文本、工具调用和流式输出。',
    diagram: {
      kind: 'fork', nodes: [['monitor', '应用'], ['braces', '统一接口'], ['brain', '模型服务 A'], ['brain', '模型服务 B']],
      arrows: ['请求'], alt: '应用按 Open Responses 规范与实现该规范的不同模型服务交换数据。'
    },
    steps: [
      ['组织输入', '应用把消息、图片或上一次的工具结果组织为有类型的数据项（Item），再按统一的请求结构提交。'],
      ['解析模型输出', '兼容的服务按相同结构返回消息、工具调用等数据项。应用也能按标准事件逐步接收流式结果。'],
      ['继续多轮调用', '如果模型请求应用侧工具，应用执行后把结果作为新的输入项交回模型，继续对话。']
    ],
    example: '客服系统需要切换模型供应商时，只要双方都支持所用的规范特性，就可以复用消息解析和流式显示逻辑。',
    related: 'router', difference: 'Open Responses 规定请求和结果怎么表达。Agent Router 可以在运行时决定把请求送到哪个后端。',
    repo: 'openresponses/openresponses', docs: 'https://www.openresponses.org/specification'
  },
  {
    id: 'router', name: 'Agent Router', subtitle: 'Envoy AI Gateway',
    group: '网关治理', tag: '请求路由', color: 'orange',
    summary: '通过 Envoy 把请求分发给模型或 MCP 工具，集中设置用量配额和故障切换策略。',
    keywords: '限流 负载均衡 备份模型',
    diagram: {
      kind: 'fork', nodes: [['monitor', '应用'], ['route', 'Envoy 网关'], ['brain', '模型服务'], ['server', 'MCP 服务']],
      arrows: ['请求'], alt: '应用请求经过配置了路由和配额的 Envoy 网关，转发至模型或 MCP 服务。'
    },
    steps: [
      ['声明路由规则', '平台团队配置可用的模型、MCP 服务、访问凭据和配额，并指定后端的选择或切换策略。'],
      ['生成网关配置', 'Agent Router 基于 Envoy Gateway 将这些规则转换成 Envoy 能执行的配置。'],
      ['转发与计量', '请求进入 Envoy 后按策略匹配后端、应用限制并记录用量。配置了备用服务时，主后端异常可触发切换。']
    ],
    example: '两个应用共用一个模型入口，但各有独立预算。主模型服务暂时不可用时，网关可以按预设规则切换到备用服务。',
    related: 'gateway', difference: '两者都能管理 AI 流量。Agent Router 基于 Envoy，agentgateway 则以 Rust 代理原生处理 MCP 和 A2A 等协议。',
    repo: 'theagentrouter/agent-router', docs: 'https://theagentrouter.ai/'
  },
  {
    id: 'gateway', name: 'agentgateway', subtitle: 'AI & Agent Proxy',
    group: '网关治理', tag: '访问治理', color: 'purple',
    summary: '在智能体、模型和工具之间设置统一入口，按身份控制可用工具并记录调用情况。',
    diagram: {
      kind: 'fork', nodes: [['bot', '智能体'], ['shield', '策略代理'], ['wrench', 'MCP 工具'], ['bot', '其他智能体']],
      arrows: ['访问'], alt: 'agentgateway 在访问 MCP 工具、模型或其他智能体之前执行策略并记录请求。'
    },
    steps: [
      ['接入多种服务', 'Rust 代理接收来自应用或智能体的流量，能理解 MCP、A2A 和模型 API，并把多个后端接到一个入口。'],
      ['按协议检查权限', '代理根据调用者身份、目标路由和工具名称等信息执行策略，对可见或可调用的工具做细粒度限制。'],
      ['转发并记录', '允许的请求被送往对应后端，平台团队可以通过日志、指标和调用链跟踪请求。']
    ],
    example: '同一个订单工具服务有“查询”和“退款”两项功能。团队可让客服助手只调用查询工具，并给审批助手单独开放退款能力。',
    related: 'router', difference: '两者的能力有重叠。若团队已使用 Envoy Gateway，也可以了解基于它构建的 Agent Router。',
    repo: 'agentgateway/agentgateway', docs: 'https://agentgateway.dev/'
  },
  {
    id: 'sandbox', name: 'OpenSandbox', subtitle: 'Sandbox Runtime',
    group: '运行与评测', tag: '隔离执行', color: 'blue',
    summary: '给 AI 提供可创建和回收的隔离环境，用来运行代码、操作文件或控制浏览器。',
    keywords: '执行代码 沙盒 代码沙箱',
    diagram: {
      kind: 'chain', nodes: [['bot', '智能体'], ['boxes', '沙箱服务'], ['terminal', '隔离环境']],
      arrows: ['申请', '创建'], alt: '智能体通过沙箱服务申请隔离环境，随后连接环境里的执行服务运行代码。'
    },
    steps: [
      ['申请环境', '应用用 SDK 或 API 提交镜像、资源和存活时间等要求。沙箱服务在 Docker 或 Kubernetes 等后端创建环境。'],
      ['在沙箱中执行', '客户端连接沙箱内的执行服务（execd）或工作负载端口，运行命令、读写文件或操作浏览器。'],
      ['限制与回收', '部署方可配置出站网络策略。任务结束后主动释放沙箱，或按配置到期回收。隔离范围取决于运行时和部署策略。']
    ],
    example: '编程助手将生成的代码放入临时沙箱，执行依赖安装和单元测试，只取回测试报告，然后释放环境。',
    related: 'openenv', difference: 'OpenSandbox 解决代码在哪里运行、环境如何管理。OpenEnv 定义智能体在任务环境里怎么行动、如何得分。',
    repo: 'opensandbox-group/OpenSandbox', docs: 'https://open-sandbox.ai/'
  },
  {
    id: 'openenv', name: 'OpenEnv', logo: 'openenv.svg', subtitle: 'Agent Training Environments',
    group: '运行与评测', tag: '训练评测', color: 'teal',
    summary: '让智能体在可重复的任务环境里尝试操作，通过观察和奖励反馈来训练或评测能力。',
    keywords: '强化学习 RL 评估',
    diagram: {
      kind: 'exchange', nodes: [['bot', '智能体'], ['box', '任务环境']],
      arrows: ['执行动作', '观察与奖励'], alt: '智能体向任务环境提交动作，环境返回新的观察、奖励和结束状态。'
    },
    steps: [
      ['初始化一轮任务', '客户端调用 reset() 重置环境，获得初始观察。环境可封装成容器，便于在不同地方重复使用。'],
      ['提交动作', '智能体根据当前观察选择动作。客户端通过统一的 step() 接口提交动作，由环境执行并更新状态。'],
      ['获取反馈', '环境返回新观察、奖励以及任务是否结束。训练程序可据此调整策略，评测程序可记录成功率等表现。']
    ],
    example: '在模拟购物网站上测试助手能否找到指定商品。每轮重置购物车，助手逐步搜索和选择，最终按商品与预算是否匹配评分。',
    related: 'sandbox', difference: 'OpenEnv 关注动作、反馈与评测。若重点是为一次代码执行分配临时环境，可以看 OpenSandbox。',
    repo: 'openenv/OpenEnv', docs: 'https://openenv.github.io/OpenEnv/'
  }
];

const scenario = [
  ['读懂仓库，确定修复流程', 'Goose 接收修复任务。支持项目指令和技能的助手可以先读仓库约定，再按需加载团队的故障排查步骤。', ['goose', 'agents', 'skills']],
  ['获取失败日志', '助手通过 MCP 调用构建系统提供的日志查询工具。团队可以用 agentgateway 限定它能查看哪些工具，并记录调用。', ['mcp', 'gateway']],
  ['请模型分析原因', '支持 Open Responses 的应用按统一格式提交错误日志。如果团队使用网关，还可以由 Agent Router 按配置选择模型服务。', ['responses', 'router']],
  ['运行修复后的测试', '助手可以在 OpenSandbox 创建的临时环境中运行测试。若需要独立复核，还可通过 A2A 将改动交给另一个智能体审查。', ['sandbox', 'a2a']],
  ['评测下一版助手', '团队可以把同一故障做成 OpenEnv 任务，以测试是否通过作为奖励依据，多次比较不同版本助手的修复成功率。', ['openenv']]
];
