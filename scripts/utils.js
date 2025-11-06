// 工具函数：域名清洗与占位符替换
(function () {
  function sanitizeDomain(input) {
    try {
      if (!input) return "";
      let s = String(input).trim();
      if (!s) return "";
      s = s.replace(/^https?:\/\//i, "");
      s = s.replace(/^[^@]+@/, "");
      s = s.replace(/[\/\?#].*$/, "");
      s = s.replace(/^\s*www\./i, "");
      return s;
    } catch (e) {
      return "";
    }
  }

  function toBracketDomain(domain) {
    return (domain || "").replace(/\./g, "[.]");
  }

  function compileQuery(template, domainInput) {
    const domain = sanitizeDomain(domainInput);
    const domainBracket = toBracketDomain(domain);
    return String(template || "")
      .replaceAll("{domain_bracket}", domainBracket)
      .replaceAll("{domain}", domain);
  }

  function engineToSearchUrl(engine, query) {
    const q = encodeURIComponent(query);
    if (engine === "bing") return `https://www.bing.com/search?q=${q}`;
    return `https://www.google.com/search?q=${q}`;
  }

  window.sanitizeDomain = sanitizeDomain;
  window.toBracketDomain = toBracketDomain;
  window.compileQuery = compileQuery;
  window.engineToSearchUrl = engineToSearchUrl;
})();


