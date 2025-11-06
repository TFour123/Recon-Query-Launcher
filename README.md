## Recon Query Launcher（Chrome 扩展）

### 项目简介
一个为安全研究与信息收集提效的浏览器插件：输入域名后，自动生成一组高价值的检索语句，并可一键在 Google 或 Bing 中批量打开；支持自定义模板的增删改、导入导出与偏好设置。

<img width="387" height="596" alt="图片" src="https://github.com/user-attachments/assets/37fe75d5-1edf-4638-8d60-975913486680" />

<img width="1068" height="902" alt="图片" src="https://github.com/user-attachments/assets/309ddeae-4b8d-4b74-a417-e323ab7be6e0" />


### 主要功能
- 自定义可编排的查询模板（支持占位符），一键批量打开搜索
- 支持 Google / Bing 搜索引擎切换与默认偏好记忆
- 模板实时预览（所见即所得），方便快速校验与复制
- 模板管理：增删改、JSON 导入/导出、恢复默认
- 轻量节流批量打开，尽量减少浏览器拦截与干扰

### 安装（本地加载已解压扩展）
1) 打开 `chrome://extensions/`
2) 右上角开启「开发者模式」
3) 点击「加载已解压的扩展程序」，选择整个项目文件夹：`/Users/Zhuanz1/Desktop/tools/Fir-Fetch`

### 使用
1) 点击扩展图标打开弹窗；输入目标域名（如 `example.com`）
2) 选择搜索引擎（Google 或 Bing）
3) 勾选需要的模板（或使用「全选」）
4) 点击「打开所选」或「全部打开」；如需粘贴到外部工具，使用「复制所选语句」
5) 点击「自定义模板」进入选项页进行模板管理

### 模板与占位符
- `{domain}`：清洗后的域名（去协议/路径/查询/`www.`），如 `example.com`
- `{domain_bracket}`：将 `{domain}` 中 `.` 替换为 `[.]`，如 `example[.]com`

### 目录结构
- `manifest.json`：MV3 配置
- `pages/`：页面文件（`popup.html`、`options.html`）
- `scripts/`：前端脚本（`popup.js`、`options.js`、`storage.js`、`utils.js`）
- `data/defaultTemplates.js`：内置模板（含占位符）

### 权限与隐私
- 所需权限：`storage`（保存模板与偏好）、`tabs`（打开搜索结果标签）
- 本扩展不采集、不上传任何个人数据；数据仅存储于本地或 Chrome 同步存储

### 常见问题（FAQ）
- 打开过多标签被拦截？已做轻量节流，仍建议分批打开
- 搜索语法差异？不同引擎解析略有不同，可在模板中微调
- 模板很多？建议按主题分组并分批打开，或拆分/导出多套模板

### 贡献（Contributing）
欢迎提交 Issue/PR 来补充模板与改进交互。

---

## Recon Query Launcher (Chrome Extension)

### Overview
A productivity extension for security reconnaissance: enter a domain, compile curated search dorks, and open them in bulk via Google or Bing. Fully customizable templates with import/export and preferences.

### Key Features
- Curatable, placeholder-enabled query templates; one-click bulk search
- Google / Bing engine toggle with persisted defaults
- Live template preview for quick validation and copy
- Template management: add/edit/remove, JSON import/export, reset to default
- Gentle throttling to reduce pop-up blocking when opening many tabs

### Installation (Load Unpacked)
1) Open `chrome://extensions/`
2) Enable “Developer mode” (top-right)
3) Click “Load unpacked” and select the project folder: `/Users/Zhuanz1/Desktop/tools/Fir-Fetch`

### Usage
1) Click the extension icon; enter a target domain (e.g., `example.com`)
2) Select Google or Bing
3) Check desired templates (or “Select all”)
4) Click “Open selected” or “Open all”; use “Copy selected” to paste elsewhere
5) Open Options to manage templates and preferences

### Templates & Placeholders
- `{domain}`: sanitized domain (no scheme/path/query/`www.`), e.g., `example.com`
- `{domain_bracket}`: `.` replaced with `[.]`, e.g., `example[.]com`

### Project Structure
- `manifest.json`: MV3 configuration
- `pages/`: HTML pages (`popup.html`, `options.html`)
- `scripts/`: frontend scripts (`popup.js`, `options.js`, `storage.js`, `utils.js`)
- `data/defaultTemplates.js`: built-in templates (with placeholders)

### Permissions & Privacy
- Required permissions: `storage` (persist templates & preferences), `tabs` (open results)
- No telemetry; data stays local or in Chrome sync storage

### FAQ
- Too many tabs blocked? We throttle gently; consider opening in batches
- Search syntax varies by engine; adjust templates as needed
- Large template sets? Group by topic, open in parts, or split/export sets

### Contributing
Contributions are welcome—open issues/PRs for template additions or UX tweaks.
