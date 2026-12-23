const byId = id => document.getElementById(id);
const lookup = id => projects.find(p => p.id === id);
const projectLogo = id => `./assets/${lookup(id).logo || id + '.png'}`;
const filters = byId('filters');
const query = byId('query');
const dialog = byId('detail');
const copy = byId('copy');
let category = '';
let copyTimeout;
let returnHash = '';
let openerSelector;

document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

function themeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  byId('theme').innerHTML = icon(dark ? 'sun' : 'moon');
  byId('theme').setAttribute('aria-label', dark ? ui.lightMode : ui.darkMode);
}
byId('theme').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('aaif-theme', root.dataset.theme); } catch {}
  themeButton();
});

const source = p => `<a class="github" href="https://github.com/${p.repo}"
  aria-label="${ui.github(p.name)}" target="_blank" rel="noopener noreferrer">${icon('github',17)}GitHub</a>`;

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
    return words.every(word => searchIndex[p.id].includes(word));
  });
  byId('cards').innerHTML = shown.map(p => `
    <article data-color="${p.color}">
      ${heading(p)}
      <p class="summary">${p.summary}</p>
      ${diagram(p.diagram)}
      <div class="card-bottom">
        <a class="more" href="#${p.id}" aria-label="${ui.openProject(p.name)}">${ui.details} ${icon('arrow',17)}</a>
        ${source(p)}
      </div>
    </article>`).join('');
  if (!query.value.trim() && !category) {
    byId('cards').insertAdjacentHTML('beforeend', walkthrough());
  }
  byId('empty').hidden = shown.length !== 0;
  byId('status').textContent = ui.resultCount(shown.length);
  byId('clear').hidden = !query.value;
  document.querySelector('kbd').hidden = !!query.value;
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button.dataset.group === category);
  }
}

function walkthrough() {
  const stages = ['file','database','brain','terminal','layers'];
  return `<aside class="walkthrough">
    <span class="eyebrow">${ui.walkthrough}</span>
    <h2>${ui.walkTitle}</h2>
    <p>${ui.walkSummary}</p>
    <div class="flow">${stages.map((image,i) =>
      `<span>${icon(image,24)}${ui.walkStages[i]}</span>`).join(icon('arrow',18))}</div>
    <a class="more" href="#example">${ui.startWalk} ${icon('arrow',17)}</a>
  </aside>`;
}

function renderFilters() {
  filters.innerHTML = ['', ...categories].map(group => `
    <button type="button" data-group="${group}">${group ? ui.groups[group] : icon('grid',16) + ui.all + ' <b>' + projects.length + '</b>'}</button>`).join('');
}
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
  if (event.metaKey || event.altKey || event.ctrlKey || dialog.open || wide.open) return;
  if (event.key === '/' && document.activeElement !== query) {
    event.preventDefault();
    query.focus();
  }
});

function projectView(p) {
  const other = lookup(p.related);
  return `${heading(p,true)}
    <p class="summary">${p.summary}</p>
    ${diagram(p.diagram)}
    <h3>${ui.how}</h3>
    <ol class="steps">${p.steps.map(([name, text]) =>
      `<li><h4>${name}</h4><p>${text}</p></li>`).join('')}</ol>
    <section class="case"><h3>${ui.useCase}</h3><p>${p.example}</p></section>
    <h3>${ui.compare(other.name)}</h3>
    <p>${p.difference}</p>
    <a class="related" href="#${other.id}">${ui.seeAlso(other.name)} ${icon('arrow',16)}</a>
    <div class="sources">
      <a href="${p.docs}" target="_blank" rel="noopener noreferrer">${ui.docs} ${icon('external',15)}</a>
      ${source(p)}
    </div>`;
}

function exampleView() {
  return `<h2 id="detail-title">${ui.scenarioTitle}</h2>
    <p class="summary">${ui.scenarioIntro}</p>
    <ol class="steps scenario">${ui.scenario.map(([name, text], i) => `
      <li><h4>${name}</h4><p>${text}</p>
        <div class="chips">${scenarioProjects[i].map(id => `
          <a href="#${id}"><img width="18" height="18" src="${projectLogo(id)}" alt="">${lookup(id).name}${icon('arrow',14)}</a>
        `).join('')}</div>
      </li>`).join('')}</ol>`;
}

// Fragment URLs work both on a local file and below a GitHub Pages project path.
function route(keepPosition = false) {
  const id = location.hash.slice(1);
  const project = lookup(id);
  if (!project && id !== 'example') {
    if (dialog.open) {
      dialog.close();
      if (openerSelector) document.querySelector(openerSelector)?.focus({preventScroll:true});
    }
    document.title = ui.title;
    return;
  }
  const title = project ? ui.details : ui.walkthrough;
  const scrollRatio = dialog.scrollTop / Math.max(1, dialog.scrollHeight - dialog.clientHeight);
  byId('detail-label').textContent = title;
  document.title = (project?.name || title) + ' · ' + ui.title;
  dialog.dataset.color = project?.color || 'blue';
  byId('detail-body').innerHTML = project ? projectView(project) : exampleView();
  resetCopy();
  if (!dialog.open) {
    const active = document.activeElement;
    returnHash = active.closest('#stack') ? '#architecture' : active.closest('#projects') ? '#projects' : '';
    openerSelector = returnHash === '#architecture' ? `#stack a[href="#${id}"]` :
      returnHash ? `#projects a[href="#${id}"]` : null;
    dialog.showModal();
  }
  dialog.scrollTop = keepPosition ? scrollRatio * (dialog.scrollHeight - dialog.clientHeight) : 0;
  if (!keepPosition) byId('close').focus({preventScroll:true});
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
  copy.lastElementChild.textContent = ui.copy;
}
copy.addEventListener('click', async () => {
  const link = languageURL(language);
  try {
    await navigator.clipboard.writeText(link.href);
    copy.lastElementChild.textContent = ui.copied;
  } catch {
    window.prompt(ui.copyPrompt, link.href);
  }
  clearTimeout(copyTimeout);
  copyTimeout = setTimeout(resetCopy, 1800);
});
window.addEventListener('hashchange', () => route());
