(function () {
  const els = {};
  let state = {
    settings: { engine: 'google', openInNewWindow: false },
    templates: []
  };

  function $(id) { return document.getElementById(id); }

  function createItemRow(tpl, idx) {
    const wrapper = document.createElement('div');
    wrapper.className = 'item';

    const grid = document.createElement('div');
    grid.className = 'grid';

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.value = tpl.title || '';
    titleInput.placeholder = '标题（如：API Endpoints）';

    const queryArea = document.createElement('textarea');
    queryArea.value = tpl.query || '';
    queryArea.placeholder = '查询语句，支持 {domain} 与 {domain_bracket}';

    const controls = document.createElement('div');
    controls.className = 'controls';
    const delBtn = document.createElement('button');
    delBtn.textContent = '删除';
    delBtn.addEventListener('click', () => {
      state.templates.splice(idx, 1);
      renderList();
    });

    controls.appendChild(delBtn);

    grid.appendChild(titleInput);
    grid.appendChild(queryArea);
    grid.appendChild(controls);

    wrapper.appendChild(grid);

    titleInput.addEventListener('input', () => { tpl.title = titleInput.value; });
    queryArea.addEventListener('input', () => { tpl.query = queryArea.value; });

    return wrapper;
  }

  function renderList() {
    els.tplList.innerHTML = '';
    state.templates.forEach((tpl, idx) => {
      const row = createItemRow(tpl, idx);
      els.tplList.appendChild(row);
    });
  }

  async function init() {
    els.tplList = document.getElementById('tplList');
    els.addTemplate = document.getElementById('addTemplate');
    els.saveTemplates = document.getElementById('saveTemplates');
    els.resetTemplates = document.getElementById('resetTemplates');
    els.exportTemplates = document.getElementById('exportTemplates');
    els.importTemplates = document.getElementById('importTemplates');
    els.importFile = document.getElementById('importFile');

    state.settings = await window.getSettings();
    state.templates = await window.getTemplates();

    const engineRadios = Array.from(document.querySelectorAll('input[name="opt-engine"]'));
    engineRadios.forEach(r => {
      r.checked = (r.value === state.settings.engine);
      r.addEventListener('change', async () => {
        if (r.checked) {
          state.settings = await window.saveSettings({ engine: r.value });
        }
      });
    });

    renderList();

    els.addTemplate.addEventListener('click', () => {
      const id = `custom-${Date.now()}`;
      state.templates.push({ id, title: '未命名', query: '' });
      renderList();
    });

    els.saveTemplates.addEventListener('click', async () => {
      const cleaned = state.templates
        .map((t, i) => ({ ...t, id: t.id || `tpl-${Date.now()}-${i}` }))
        .filter(t => (t.title || '').trim() && (t.query || '').trim());
      state.templates = await window.saveTemplates(cleaned);
      renderList();
    });

    els.resetTemplates.addEventListener('click', async () => {
      state.templates = await window.resetTemplatesToDefault();
      renderList();
    });

    els.exportTemplates.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.templates, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'recon-queries.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });

    els.importTemplates.addEventListener('click', () => {
      els.importFile.click();
    });

    els.importFile.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (Array.isArray(data)) {
          const normalized = data.map((t, i) => ({
            id: t.id || `import-${Date.now()}-${i}`,
            title: String(t.title || '').trim(),
            query: String(t.query || '').trim()
          })).filter(t => t.title && t.query);
          state.templates = await window.saveTemplates(normalized);
          renderList();
        }
      } catch (err) {
      } finally {
        e.target.value = '';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();


