// Both translations are bundled with the static site. Keep project IDs and search results stable across switches.
const translations = { en: english, zh: chinese };
const searchIndex = Object.fromEntries(projectCatalog.map(p => {
  const terms = [p.name, p.subtitle];
  for (const locale of Object.values(translations)) {
    const text = locale.projects[p.id];
    terms.push(locale.groups[p.group], text.tag, text.role, text.summary, text.alt, text.keywords,
      ...text.steps.flat(), text.example);
  }
  return [p.id, terms.join(' ').toLowerCase()];
}));

let language;
let ui;
let projects;

function initialLanguage() {
  const param = new URL(location.href).searchParams.get('lang')?.toLowerCase();
  if (param === 'zh' || param === 'zh-cn') return 'zh';
  if (param === 'en') return 'en';
  try { if (localStorage.getItem('aaif-language') === 'zh') return 'zh'; } catch {}
  return 'en';
}

function languageURL(code) {
  const url = new URL(location.href);
  url.searchParams.set('lang', code);
  return url;
}

function renderLanguage(code) {
  language = code;
  ui = translations[code];
  projects = projectCatalog.map(p => {
    const text = ui.projects[p.id];
    const nodes = p.icons.map((icon, i) => [icon, text.nodes[i]]);
    return { ...p, ...text, diagram: { kind: p.kind, nodes, arrows: text.arrows, alt: text.alt } };
  });

  document.documentElement.lang = ui.htmlLang;
  document.querySelector('meta[name="description"]').content = ui.description;
  document.querySelectorAll('[data-text]').forEach(el => el.textContent = ui[el.dataset.text]);
  document.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label', ui[el.dataset.label]));
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', el.dataset.lang === code));
  query.placeholder = ui.search;
  copy.title = ui.copy;
  themeButton();
  renderStack();
  renderFilters();
  renderCards();
  route(dialog.open);
  updateLocation();
}

// A native dialog makes the rest of the page inert, so put the same switch inside it.
const languageControl = document.querySelector('nav .language');
copy.before(languageControl.cloneNode(true));
expand.before(languageControl.cloneNode(true));
document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => {
    const code = button.dataset.lang;
    try { localStorage.setItem('aaif-language', code); } catch {}
    // Some browsers restrict changes to file: URLs. Switching still works offline.
    try { history.replaceState(history.state, '', languageURL(code)); } catch {}
    if (code !== language) renderLanguage(code);
  });
});

// A shared link overrides preferences for that visit. Only a manual choice changes the saved language.
window.addEventListener('popstate', () => {
  const code = initialLanguage();
  if (code !== language) renderLanguage(code);
});
renderLanguage(initialLanguage());
