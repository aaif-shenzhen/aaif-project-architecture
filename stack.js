// The connecting lines describe roles in a reference architecture, not package dependencies.
const stack = byId('stack');
const map = byId('stack-map');
const wide = byId('wide');
const expand = byId('expand');
const mapNote = byId('map-note');

const mapGuide = '图中以 Goose 为智能体示例。连线表示各类能力如何配合，实际接入取决于所用工具和配置。';
const roles = {
  agents: ['说明仓库规则', 'AGENTS.md 告诉编程智能体在当前仓库如何构建、测试和提交代码。'],
  skills: ['复用任务流程', 'Agent Skills 把一类任务的步骤和脚本打包，供智能体按需读取。'],
  goose: ['规划任务，调用工具', 'Goose 展示了智能体的工作循环。其他项目各自提供规范、接口或基础设施，可按需选用。'],
  responses: ['统一模型调用格式', '应用和模型服务都支持 Open Responses 时，可以用相同的格式发送请求、接收流式结果。'],
  mcp: ['调用工具，访问数据', '智能体通过 MCP 客户端发现服务端提供的工具和数据，例如查询订单或读取文件。'],
  a2a: ['委派任务，接收结果', '智能体可以通过 A2A 把任务交给另一个智能体，跟踪进度并接收成果。'],
  router: ['路由与配额', 'Agent Router 基于 Envoy，按策略将模型和 MCP 请求送往后端，并管理配额和故障切换。'],
  gateway: ['授权与调用追踪', 'agentgateway 可以代理模型、MCP 和 A2A 流量，控制谁能访问哪些工具或服务。'],
  sandbox: ['隔离运行代码', '需要运行代码时，智能体可申请一个 OpenSandbox 沙箱，取回执行结果后释放环境。'],
  openenv: ['返回观察与奖励', '训练或评测时，智能体向 OpenEnv 环境提交动作，环境返回观察、奖励和结束状态。']
};

function mapNode(id) {
  const p = lookup(id);
  return `<a class="map-node" href="#${id}" data-id="${id}" aria-label="${p.name}，${roles[id][0]}，查看架构详解">
    <img src="${projectLogo(id)}" width="32" height="32" alt="">
    <span><strong>${p.name}</strong><small>${roles[id][0]}</small></span>
    ${icon('external',15)}
  </a>`;
}

function protocol(id, glyph, target) {
  return `<div class="protocol">${mapNode(id)}
    <span class="map-arrow" aria-hidden="true"></span>
    <span class="endpoint">${icon(glyph,19)}${target}</span>
  </div>`;
}

function groupLabel(n, title, detail='') {
  return `<h3><span>0${n}</span>${title}${detail ? '<small>'+detail+'</small>' : ''}</h3>`;
}

map.innerHTML = `
  <section class="guide">
    ${groupLabel(1, '指令与技能')}
    <div class="input-pair">${mapNode('agents')}${mapNode('skills')}</div>
  </section>
  <div class="branch merge" aria-hidden="true">
    <svg viewBox="0 0 84 200" preserveAspectRatio="none">
      <path d="M0 47H31Q41 47 41 57V90Q41 100 51 100H82 M0 153H31Q41 153 41 143V110Q41 100 51 100"/>
    </svg>
    <i></i>
  </div>
  <section class="agent">
    ${groupLabel(2, '智能体应用', '示例')}
    <a class="map-node core" href="#goose" data-id="goose" aria-label="Goose，智能体应用示例，查看架构详解">
      <span class="core-name"><img src="${projectLogo('goose')}" width="42" height="42" alt="">${lookup('goose').name}</span>
      <span>接收并规划任务</span>
      <span class="loop">规划 ${icon('arrow',15)} 执行 ${icon('arrow',15)} 观察 <b aria-hidden="true">↺</b></span>
      ${icon('external',17)}
    </a>
  </section>
  <div class="branch split" aria-hidden="true">
    <svg viewBox="0 0 84 200" preserveAspectRatio="none">
      <path d="M0 100H82 M29 100Q39 100 39 90V40Q39 30 49 30H82 M29 100Q39 100 39 110V160Q39 170 49 170H82"/>
    </svg>
    <i></i><i></i><i></i>
  </div>
  <section class="services">
    ${groupLabel(3, '交互协议')}
    ${protocol('responses', 'brain', '模型服务')}
    ${protocol('mcp', 'database', '工具与数据')}
    ${protocol('a2a', 'bot', '其他智能体')}
  </section>
  <div class="down exec-wire" aria-hidden="true"></div>
  <div class="down proxy-wire" aria-hidden="true"></div>
  <section class="execution base">
    ${groupLabel(4,'运行与评测','为智能体提供环境')}
    <div class="pair">${mapNode('sandbox')}${mapNode('openenv')}</div>
  </section>
  <section class="gateways base">
    ${groupLabel(5,'网关治理','按需代理请求')}
    <div class="pair">${mapNode('router')}<span class="or">或</span>${mapNode('gateway')}</div>
  </section>`;

function explain(node) {
  const id = node?.dataset.id;
  mapNote.textContent = id ? roles[id][1] : mapGuide;
  map.dataset.path = id || '';
}
explain(null);
map.addEventListener('pointerover', event => {
  if (event.pointerType === 'mouse') explain(event.target.closest('.map-node'));
});
map.addEventListener('pointerleave', () => explain(map.querySelector(':focus')));
map.addEventListener('focusin', event => explain(event.target.closest('.map-node')));
map.addEventListener('focusout', () => explain(null));

// Move the original figure into the top layer so links, focus and dark mode stay in sync.
expand.addEventListener('click', () => {
  if (wide.open) { wide.close(); return; }
  byId('architecture').style.minHeight = stack.offsetHeight + 'px';
  wide.append(stack);
  expand.innerHTML = icon('shrink',18) + '<span>退出放大</span>';
  wide.showModal();
  expand.focus({preventScroll:true});
});
wide.addEventListener('close', () => {
  byId('architecture').append(stack);
  byId('architecture').style.minHeight = '';
  expand.innerHTML = icon('expand',18) + '<span>放大查看</span>';
  expand.focus({preventScroll:true});
});
wide.addEventListener('click', event => {
  if (event.target === wide) wide.close();
});

const navLinks = document.querySelectorAll('nav .home, nav .catalog');
function updateLocation() {
  const cardsActive = byId('projects').getBoundingClientRect().top < window.innerHeight * 0.4;
  navLinks.forEach(a => {
    if (a.hash === (cardsActive ? '#projects' : '#architecture')) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateLocation, {passive:true});
updateLocation();
