// 默认查询模板。支持占位符：{domain} 与 {domain_bracket}
(function () {
  const DEFAULT_TEMPLATES = [
    { id: "php-ext-params", title: "PHP extension w/ parameters", query: "site:{domain} ext:php inurl:?" },
    { id: "api-endpoints", title: "API Endpoints", query: "site:{domain} (inurl:api | site:{domain}/rest | site:{domain}/v1 | site:{domain}/v2 | site:{domain}/v3)" },
    { id: "juicy-extensions", title: "Juicy Extensions", query: "site:\"{domain_bracket}\" (ext:log | ext:txt | ext:conf | ext:cnf | ext:ini | ext:env | ext:sh | ext:bak | ext:backup | ext:swp | ext:old | ext:~ | ext:git | ext:svn | ext:htpasswd | ext:htaccess | ext:json)" },
    { id: "high-percent-inurl", title: "High % inurl keywords", query: "(inurl:conf | inurl:env | inurl:cgi | inurl:bin | inurl:etc | inurl:root | inurl:sql | inurl:backup | inurl:admin | inurl:php) site:\"{domain_bracket}\"" },
    { id: "server-errors", title: "Server Errors", query: "(inurl:\"error\" | intitle:\"exception\" | intitle:\"failure\" | intitle:\"server at\" | inurl:exception | \"database error\" | \"SQL syntax\" | \"undefined index\" | \"unhandled exception\" | \"stack trace\") site:\"{domain_bracket}\"" },
    { id: "xss-prone", title: "XSS prone parameters", query: "(inurl:q= | inurl:s= | inurl:search= | inurl:query= | inurl:keyword= | inurl:lang=) inurl:& site:{domain}" },
    { id: "open-redirect-prone", title: "Open Redirect prone parameters", query: "(inurl:url= | inurl:return= | inurl:next= | inurl:redirect= | inurl:redir= | inurl:ret= | inurl:r2= | inurl:page=) inurl:& inurl:http site:{domain}" },
    { id: "sqli-prone", title: "SQLi Prone Parameters", query: "(inurl:id= | inurl:pid= | inurl:category= | inurl:cat= | inurl:action= | inurl:sid= | inurl:dir=) inurl:& site:{domain}" },
    { id: "ssrf-prone", title: "SSRF Prone Parameters", query: "(inurl:http | inurl:url= | inurl:path= | inurl:dest= | inurl:html= | inurl:data= | inurl:domain= | inurl:page=) inurl:& site:{domain}" },
    { id: "lfi-prone", title: "LFI Prone Parameters", query: "(inurl:include | inurl:dir | inurl:detail= | inurl:file= | inurl:folder= | inurl:inc= | inurl:locate= | inurl:doc= | inurl:conf=) inurl:& site:{domain}" },
    { id: "rce-prone", title: "RCE Prone Parameters", query: "(inurl:cmd | inurl:exec= | inurl:query= | inurl:code= | inurl:do= | inurl:run= | inurl:read= | inurl:ping=) inurl:& site:{domain}" },
    { id: "file-upload", title: "File upload endpoints", query: "site:{domain} (intext:\"choose file\" | intext:\"select file\" | intext:\"upload PDF\")" },
    { id: "api-docs", title: "API Docs", query: "(inurl:apidocs | inurl:api-docs | inurl:swagger | inurl:api-explorer | inurl:redoc | inurl:openapi | intitle:\"Swagger UI\") site:\"{domain_bracket}\"" },
    { id: "login-pages", title: "Login Pages", query: "(inurl:login | inurl:signin | intitle:login | intitle:signin | inurl:secure) site:\"{domain_bracket}\"" },
    { id: "test-environments", title: "Test Environments", query: "(inurl:test | inurl:env | inurl:dev | inurl:staging | inurl:sandbox | inurl:debug | inurl:temp | inurl:internal | inurl:demo) site:{domain}" },
    { id: "sensitive-docs", title: "Sensitive Documents", query: "site:{domain} (ext:txt | ext:pdf | ext:xml | ext:xls | ext:xlsx | ext:ppt | ext:pptx | ext:doc | ext:docx) (intext:\"confidential\" | intext:\"Not for Public Release\" | intext:\"internal use only\" | intext:\"do not distribute\")" },
    { id: "sensitive-params", title: "Sensitive Parameters", query: "(inurl:email= | inurl:phone= | inurl:name= | inurl:user=) inurl:& site:\"{domain_bracket}\"" },
    { id: "aem", title: "Adobe Experience Manager (AEM)", query: "(inurl:/content/usergenerated | inurl:/content/dam | inurl:/jcr:content | inurl:/libs/granite | inurl:/etc/clientlibs | inurl:/content/geometrixx | inurl:/bin/wcm | inurl:/crx/de) site:\"{domain_bracket}\"" },
    { id: "openbugbounty", title: "Disclosed XSS and Open Redirects", query: "site:openbugbounty.org inurl:reports intext:\"{domain}\"" },
    { id: "google-groups", title: "Google Groups", query: "site:groups.google.com \"{domain}\"" },
    { id: "code-leaks", title: "Code Leaks", query: "(site:pastebin.com | site:jsfiddle.net | site:codebeautify.org | site:codepen.io) \"{domain}\"" },
    { id: "cloud-storage", title: "Cloud Storage", query: "(site:s3.amazonaws.com | site:blob.core.windows.net | site:googleapis.com | site:drive.google.com | site:dev.azure.com | site:onedrive.live.com | site:digitaloceanspaces.com | site:sharepoint.com | site:s3-external-1.amazonaws.com | site:s3.dualstack.us-east-1.amazonaws.com | site:dropbox.com/s | site:docs.google.com inurl:\"/d/\") \"{domain_bracket}\"" },
    { id: "jfrog", title: "JFrog Artifactory", query: "site:jfrog.io \"{domain_bracket}\"" },
    { id: "firebase", title: "Firebase", query: "site:firebaseio.com \"{domain_bracket}\"" },
    { id: "security-txt", title: "Security.txt (bounty)", query: "site:{domain}/security.txt \"bounty\"" }
  ];

  window.DEFAULT_TEMPLATES = DEFAULT_TEMPLATES;
})();


