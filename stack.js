// The connecting lines describe roles in a reference architecture, not package dependencies.
const stack = byId('stack');
const map = byId('stack-map');
const wide = byId('wide');
const expand = byId('expand');
const mapNote = byId('map-note');

function mapNode(id) {
  const p = lookup(id);
  return `<a class="map-node" href="#${id}" data-id="${id}" aria-label="${ui.openProject(p.name)} · ${p.role}">
    <img src="${projectLogo(id)}" width="32" height="32" alt="">
    <span><strong>${p.name}</strong><small>${p.role}</small></span>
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

function renderStack() {
  renderExpandButton();
  map.innerHTML = `
    <section class="guide">
      ${groupLabel(1, ui.inputs)}
      <div class="input-pair">${mapNode('agents')}${mapNode('skills')}</div>
    </section>
    <div class="branch merge" aria-hidden="true">
      <svg viewBox="0 0 84 200" preserveAspectRatio="none">
        <path d="M0 47H31Q41 47 41 57V90Q41 100 51 100H82 M0 153H31Q41 153 41 143V110Q41 100 51 100"/>
      </svg>
      <i></i>
    </div>
    <section class="agent">
      ${groupLabel(2, ui.groups.agents, ui.sample)}
      <a class="map-node core" href="#goose" data-id="goose" aria-label="${ui.openProject('Goose')}">
        <span class="core-name"><img src="${projectLogo('goose')}" width="42" height="42" alt="">${lookup('goose').name}</span>
        <span>${ui.agentTask}</span>
        <span class="loop">${ui.loop.join(icon('arrow',15))} <b aria-hidden="true">↺</b></span>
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
      ${groupLabel(3, ui.groups.protocols)}
      ${protocol('responses', 'brain', ui.models)}
      ${protocol('mcp', 'database', ui.tools)}
      ${protocol('a2a', 'bot', ui.peers)}
    </section>
    <div class="down exec-wire" aria-hidden="true"></div>
    <div class="down proxy-wire" aria-hidden="true"></div>
    <section class="execution base">
      ${groupLabel(4, ui.groups.environments, ui.environmentNote)}
      <div class="pair">${mapNode('sandbox')}${mapNode('openenv')}</div>
    </section>
    <section class="gateways base">
      ${groupLabel(5, ui.groups.gateways, ui.gatewayNote)}
      <div class="pair">${mapNode('router')}<span class="or">${ui.or}</span>${mapNode('gateway')}</div>
    </section>`;
  explain(null);
}

function renderExpandButton() {
  const label = wide.open ? ui.collapse : ui.expand;
  expand.setAttribute('aria-label', label);
  expand.innerHTML = icon(wide.open ? 'shrink' : 'expand', 18) + `<span>${label}</span>`;
}

function explain(node) {
  const id = node?.dataset.id;
  mapNote.textContent = id ? lookup(id).note : ui.mapGuide;
  map.dataset.path = id || '';
}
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
  wide.showModal();
  renderExpandButton();
  expand.focus({preventScroll:true});
});
wide.addEventListener('close', () => {
  byId('architecture').append(stack);
  byId('architecture').style.minHeight = '';
  renderExpandButton();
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
