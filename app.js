const byId = id => document.getElementById(id);
const lookup = id => projects.find(p => p.id === id);
const projectLogo = id => `./assets/${lookup(id).logo || id + '.png'}`;
const filters = byId('filters');
const query = byId('query');
const dialog = byId('detail');
const copy = byId('copy');
const originalTitle = document.title;
let category = '';
let copyTimeout;
let returnHash = '';

document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

function themeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  byId('theme').innerHTML = icon(dark ? 'sun' : 'moon');
  byId('theme').setAttribute('aria-label', dark ? '切换浅色模式' : '切换深色模式');
}
themeButton();
byId('theme').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('aaif-theme', root.dataset.theme); } catch {}
  themeButton();
});

const source = p => `<a class="github" href="https://github.com/${p.repo}"
  aria-label="${p.name} GitHub 仓库" target="_blank" rel="noopener noreferrer">${icon('github',17)}GitHub</a>`;

function heading(p, detail = false) {
  return `<div class="identity">
    <img src="${projectLogo(p.id)}" alt="" width="44" height="44">
    <div><h2 ${detail ? 'id="detail-title"' : ''}>${p.name}</h2><span lang="en">${p.subtitle}</span></div>
    <span class="badge">${p.tag}</span>
  </div>`;
}

function renderCards() {
  const words = query.value.trim().toLowerCase().split(/\s+/);
  const shown = projects.filter(p => {
    if (category && category !== p.group) return false;
    const content = [p.name, p.subtitle, p.group, p.tag, p.summary, p.diagram.alt, p.keywords,
      ...p.steps.flat(), p.example].join(' ').toLowerCase();
    return words.every(word => content.includes(word));
  });
  byId('cards').innerHTML = shown.map(p => `
    <article data-color="${p.color}">
      ${heading(p)}
      <p class="summary">${p.summary}</p>
      ${diagram(p.diagram)}
      <div class="card-bottom">
        <a class="more" href="#${p.id}" aria-label="查看 ${p.name} 架构详解">架构详解 ${icon('arrow',17)}</a>
        ${source(p)}
      </div>
    </article>`).join('');
  if (!query.value.trim() && !category) {
    byId('cards').insertAdjacentHTML('beforeend', walkthrough());
  }
  byId('empty').hidden = shown.length !== 0;
  byId('status').textContent = '找到 ' + shown.length + ' 个项目';
  byId('clear').hidden = !query.value;
  document.querySelector('kbd').hidden = !!query.value;
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button.dataset.group === category);
  }
}

function walkthrough() {
  const parts = [['file','读取规则'], ['database','查询日志'], ['brain','分析原因'], ['terminal','验证修复'], ['layers','评测助手']];
  return `<aside class="walkthrough">
    <span class="eyebrow">协作示例</span>
    <h2>这些项目如何一起工作？</h2>
    <p>以修复一次失败的测试为例，看看智能体在每个步骤能用上哪些项目。</p>
    <div class="flow">${parts.map(([image,title]) =>
      `<span>${icon(image,24)}${title}</span>`).join(icon('arrow',18))}</div>
    <a class="more" href="#example">查看协作示例 ${icon('arrow',17)}</a>
  </aside>`;
}

filters.innerHTML = ['', ...categories].map(group => `
  <button type="button" data-group="${group}">${group || icon('grid',16) + '全部项目 <b>' + projects.length + '</b>'}</button>`).join('');
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  category = button.dataset.group;
  renderCards();
});
query.addEventListener('input', renderCards);
function clearSearch() {
  query.value = '';
  query.focus();
  renderCards();
}
byId('clear').onclick = clearSearch;
byId('reset').onclick = () => { category = ''; clearSearch(); };
document.addEventListener('keydown', event => {
  if (event.metaKey || event.altKey || event.ctrlKey || dialog.open) return;
  if (event.key === '/' && document.activeElement !== query) {
    event.preventDefault();
    query.focus();
  }
});
renderCards();

function projectView(p) {
  const other = lookup(p.related);
  return `${heading(p,true)}
    <p class="summary">${p.summary}</p>
    ${diagram(p.diagram)}
    <h3>工作原理</h3>
    <ol class="steps">${p.steps.map(([name, text]) =>
      `<li><h4>${name}</h4><p>${text}</p></li>`).join('')}</ol>
    <section class="case"><h3>应用示例</h3><p>${p.example}</p></section>
    <h3>和 ${other.name} 有什么区别？</h3>
    <p>${p.difference}</p>
    <a class="related" href="#${other.id}">查看 ${other.name} ${icon('arrow',16)}</a>
    <div class="sources">
      <a href="${p.docs}" target="_blank" rel="noopener noreferrer">官方资料 ${icon('external',15)}</a>
      ${source(p)}
    </div>`;
}

function exampleView() {
  return `<h2 id="detail-title">一次失败的测试，怎么修？</h2>
    <p class="summary">从修复代码到评测助手，看看这 10 个项目分别能帮上什么忙。下列组合用于说明分工，实际开发可以按需选用。</p>
    <ol class="steps scenario">${scenario.map(([name, text, ids]) => `
      <li><h4>${name}</h4><p>${text}</p>
        <div class="chips">${ids.map(id => `
          <a href="#${id}"><img width="18" height="18" src="${projectLogo(id)}" alt="">${lookup(id).name}${icon('arrow',14)}</a>
        `).join('')}</div>
      </li>`).join('')}</ol>`;
}

// Fragment URLs work both on a local file and below a GitHub Pages project path.
function route() {
  const id = location.hash.slice(1);
  const project = lookup(id);
  if (!project && id !== 'example') {
    if (dialog.open) dialog.close();
    document.title = originalTitle;
    return;
  }
  const title = project ? '架构详解' : '协作示例';
  byId('detail-label').textContent = title;
  document.title = (project?.name || title) + ' · ' + originalTitle;
  dialog.dataset.color = project?.color || 'blue';
  byId('detail-body').innerHTML = project ? projectView(project) : exampleView();
  resetCopy();
  if (!dialog.open) {
    const active = document.activeElement;
    returnHash = active.closest('#stack') ? '#architecture' : active.closest('#projects') ? '#projects' : '';
    dialog.showModal();
  }
  dialog.scrollTop = 0;
  byId('close').focus({preventScroll:true});
}

function dismiss() {
  history.replaceState(null, '', location.pathname + location.search + returnHash);
  route();
}
byId('close').onclick = dismiss;
dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dismiss();
});

function resetCopy() {
  clearTimeout(copyTimeout);
  copy.lastElementChild.textContent = '复制链接';
}
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    copy.lastElementChild.textContent = '已复制';
  } catch {
    window.prompt('复制当前链接', location.href);
  }
  clearTimeout(copyTimeout);
  copyTimeout = setTimeout(resetCopy, 1800);
});
window.addEventListener('hashchange', route);
route();
