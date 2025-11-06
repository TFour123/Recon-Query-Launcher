// 存储与设置封装（基于 chrome.storage）
(function () {
  const STORAGE_KEYS = {
    templates: "customTemplates",
    settings: "settings"
  };

  const storageArea = (chrome.storage && chrome.storage.sync) ? chrome.storage.sync : chrome.storage.local;

  const DEFAULT_SETTINGS = {
    engine: "google",
    openInNewWindow: false
  };

  function get(key) {
    return new Promise((resolve) => {
      storageArea.get([key], (result) => {
        resolve(result && result[key]);
      });
    });
  }

  function set(obj) {
    return new Promise((resolve) => {
      storageArea.set(obj, () => resolve());
    });
  }

  async function getSettings() {
    const saved = await get(STORAGE_KEYS.settings);
    return { ...DEFAULT_SETTINGS, ...(saved || {}) };
  }

  async function saveSettings(partialSettings) {
    const current = await getSettings();
    const merged = { ...current, ...(partialSettings || {}) };
    await set({ [STORAGE_KEYS.settings]: merged });
    return merged;
  }

  async function getTemplates() {
    const saved = await get(STORAGE_KEYS.templates);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
    if (Array.isArray(window.DEFAULT_TEMPLATES)) {
      await set({ [STORAGE_KEYS.templates]: window.DEFAULT_TEMPLATES });
      return window.DEFAULT_TEMPLATES;
    }
    return [];
  }

  async function saveTemplates(templates) {
    const list = Array.isArray(templates) ? templates : [];
    await set({ [STORAGE_KEYS.templates]: list });
    return list;
  }

  async function resetTemplatesToDefault() {
    const list = Array.isArray(window.DEFAULT_TEMPLATES) ? window.DEFAULT_TEMPLATES : [];
    await set({ [STORAGE_KEYS.templates]: list });
    return list;
  }

  window.getSettings = getSettings;
  window.saveSettings = saveSettings;
  window.getTemplates = getTemplates;
  window.saveTemplates = saveTemplates;
  window.resetTemplatesToDefault = resetTemplatesToDefault;
})();


