(function () {
  const els = {};
  let state = {
    settings: { engine: 'google', openInNewWindow: false },
    templates: [],
    selectedIds: new Set(),
    domain: ''
  };

  function $(id) { return document.getElementById(id); }

  function updateSelectedCount() {
    const count = state.selectedIds.size;
    const total = state.templates.length;
    const text = count === 0 ? '' : `已选 ${count}/${total}`;
    els.selectedCount.textContent = text;
  }

  function renderList() {
    const domain = state.domain;
    const container = els.list;
    container.innerHTML = '';
    state.templates.forEach((tpl) => {
      const item = document.createElement('div');
      item.className = 'item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = state.selectedIds.has(tpl.id);
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) state.selectedIds.add(tpl.id);
        else state.selectedIds.delete(tpl.id);
        updateSelectedCount();
      });

      const main = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = tpl.title;

      const preview = document.createElement('div');
      preview.className = 'preview';
      preview.textContent = window.compileQuery(tpl.query, domain);

      main.appendChild(title);
      main.appendChild(preview);

      item.appendChild(checkbox);
      item.appendChild(main);
      container.appendChild(item);
    });
    updateSelectedCount();
  }

  function getSelectedTemplates(allIfNone) {
    if (state.selectedIds.size === 0 && allIfNone) return state.templates.slice();
    return state.templates.filter(t => state.selectedIds.has(t.id));
  }

  async function openQueries(templates) {
    if (templates.length === 0) return;
    const engine = state.settings.engine || 'google';
    const domain = state.domain;
    const urls = templates.map(t => window.engineToSearchUrl(engine, window.compileQuery(t.query, domain)));

    let delay = 0;
    const delayStep = 80;
    for (const url of urls) {
      setTimeout(() => {
        chrome.tabs.create({ url, active: false });
      }, delay);
      delay += delayStep;
    }
  }

  async function init() {
    els.domainInput = $('domainInput');
    els.openSelected = $('openSelected');
    els.openAll = $('openAll');
    els.copySelected = $('copySelected');
    els.openOptions = $('openOptions');
    els.selectAll = $('selectAll');
    els.selectedCount = $('selectedCount');
    els.list = $('list');

    state.settings = await window.getSettings();
    state.templates = await window.getTemplates();
    state.selectedIds = new Set(state.templates.map(t => t.id));

    const engineRadios = Array.from(document.querySelectorAll('input[name="engine"]'));
    engineRadios.forEach(r => {
      r.checked = (r.value === state.settings.engine);
      r.addEventListener('change', async () => {
        if (r.checked) {
          state.settings = await window.saveSettings({ engine: r.value });
        }
      });
    });

    els.domainInput.addEventListener('input', () => {
      state.domain = els.domainInput.value;
      renderList();
    });

    els.openSelected.addEventListener('click', async () => {
      const list = getSelectedTemplates(false);
      await openQueries(list);
    });

    els.openAll.addEventListener('click', async () => {
      const list = getSelectedTemplates(true);
      await openQueries(list);
    });

    els.copySelected.addEventListener('click', async () => {
      const list = getSelectedTemplates(false);
      const domain = state.domain;
      const lines = list.map(t => window.compileQuery(t.query, domain));
      const text = lines.join('\n');
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {}
    });

    els.selectAll.addEventListener('change', () => {
      if (els.selectAll.checked) state.selectedIds = new Set(state.templates.map(t => t.id));
      else state.selectedIds.clear();
      renderList();
    });

    els.openOptions.addEventListener('click', (e) => {
      e.preventDefault();
      if (chrome.runtime.openOptionsPage) chrome.runtime.openOptionsPage();
    });

    renderList();
  }

  document.addEventListener('DOMContentLoaded', init);
})();


