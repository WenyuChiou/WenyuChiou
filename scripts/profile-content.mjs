/* Hand-written content of the GitHub profile README (English and Traditional Chinese).
   scripts/build-profile.mjs writes the banner and both READMEs from this file plus scripts/profile-data.json (the numbers).
   The one-line introduction is the website's (home/render.cjs, `lead`). */

const SITE = "https://wenyuchiou.github.io";
const ACTIVITY = "https://raw.githubusercontent.com/WenyuChiou/wenyuchiou.github.io/standalone-portfolio/assets/commit-maps/";

/* Link each study to its own implementation. Keep study-specific figures (sample sizes, household counts) on the website's case pages. */
const studies = [
  { href: "https://github.com/ethanyang28/LLM_ABM_Flood", en: "Flood decisions in a simulated city", zh: "模擬城市的防洪決策",
    enText: "In our published study, households modeled with AI adopted flood protection more gradually than those following fixed rules.",
    zhText: "在我們已發表的研究中，由 AI 模擬的家戶採取防洪措施的步調，比依循固定規則的家戶緩慢。",
    enMore: ["Paper", "https://doi.org/10.1029/2025WR042111"], zhMore: ["論文", "https://doi.org/10.1029/2025WR042111"] },
  { href: "https://github.com/WenyuChiou/FLOODABM", en: "FLOODABM", zh: "FLOODABM",
    enText: "A model that follows what household flood choices cost over time. In revision at Water Resources Research.",
    zhText: "追蹤家戶面對洪災的選擇，長期下來要付出什麼。論文於 Water Resources Research 修改中。",
    enMore: ["Case study", `${SITE}/work/floodabm/`], zhMore: ["案例", `${SITE}/zh/work/floodabm/`] },
  { href: "https://github.com/WenyuChiou/household-spending-aging", en: "U.S. household spending", zh: "美國家戶支出",
    enText: "Our preprint asks how an aging population could change what households spend and how gasoline prices affect the result.",
    zhText: "我們的預印本探討人口老化可能如何改變家戶支出，以及汽油價格對結果的影響。" },
];
const BIO = {
  en: "I’m a Ph.D. candidate in Civil and Environmental Engineering at Lehigh University. My work began in field hydrology in Taiwan. Now I compare AI answers with household surveys, model flood losses, and build open-source tools for researchers.",
  zh: "我是 Lehigh University 土木與環境工程博士候選人。從臺灣的野外水文研究出發，我現在用家戶問卷檢驗 AI 的回答，模擬洪災損失，也開發研究用的開源工具。",
};
export const content = {
  github: "https://github.com/WenyuChiou",
  login: "WenyuChiou",
  activity: ACTIVITY,
  mail: "mailto:wec324@lehigh.edu",
  linkedin: "https://www.linkedin.com/in/wenyu-chiou",
  scholarUser: "vSQ3zT4AAAAJ",
  coffee: "https://buymeacoffee.com/wenyuchiou",
  threads: "https://www.threads.com/@wenyu_chiou",

  /* my repositories in the table, which is sorted by stars; the order here only breaks ties */
  own: [
    { name: "awesome-agentic-ai-zh", en: "A learning map for agentic AI, in three languages", zh: "三種語言的 AI agent 學習地圖" },
    { name: "agent-board", en: "One board that shows what every agent is doing", zh: "一個看板，看到每個代理正在做什麼" },
    { name: "agent-collab-skills", en: "Split, merge and accept multi-agent work", zh: "多代理工作的拆分、整合與驗收" },
    { name: "codex-delegate", en: "Hand coding work to Codex CLI and get a checked result back", zh: "把程式工作交給 Codex CLI，拿回可檢查的結果" },
    { name: "research-hub", en: "Zotero, Obsidian and NotebookLM in one workspace", zh: "把 Zotero、Obsidian、NotebookLM 接成一個工作區" },
    { name: "ai-research-skills", en: "A catalog of skills for research workflows", zh: "研究流程用的技能目錄" },
    { name: "academic-writing-skills", en: "Evidence-locked paper writing, 4-pass review & .docx/.tex checks (Claude, Codex, OpenClaw, Muse, Droid)", zh: "鎖定證據的論文寫作、四輪審稿與 .docx/.tex 一鍵體檢（Claude、Codex、OpenClaw、Muse、Droid）" },
    { name: "zotero-skills", en: "Manage Zotero references by script", zh: "用程式管理 Zotero 文獻" },
  ],

  /* projects of other people that took my pull requests: what the PRs did, in the website's words.
     `pr` is the one merged PR's address, used for the link while the project has exactly one merged PR from me. */
  upstream: [
    { repo: "morluto/rea", en: "Bug fixes across evidence tracking, JavaScript and Electron analysis, LLDB, ADB and the CLI.", zh: "修 bug：證據追蹤、JavaScript 與 Electron 分析、LLDB、ADB 和 CLI。" },
    { repo: "ZhuLinsen/daily_stock_analysis", en: "Added Taiwan market support: market detection and routing, the 三大法人 institutional-flow data, and its place in the report and the LLM prompt.", zh: "加上台股支援：市場判斷與路由、三大法人資料，並放進報告和 LLM prompt。" },
    { repo: "BuilderIO/agent-native", en: "Fixed a CLI crash when the engine is set to Codex CLI, and broken references in the docs.", zh: "修掉引擎設成 Codex CLI 時的當機，還有文件裡失效的連結。" },
    { repo: "langchain-ai/openwiki", en: "Interrupted runs now get retried, and the config folder is locked down on Windows.", zh: "中斷的執行會重試；Windows 上的設定資料夾權限收緊。" },
    { repo: "Nanako0129/coralline", en: "Fixed line wrapping in the auto layout: it now measures display width, not bytes.", zh: "修正自動排版的換行：改用顯示寬度計算，不是位元組數。", pr: "https://github.com/Nanako0129/coralline/pull/10" },
    { repo: "NVIDIA/skills", en: "Fixed the Skill Catalog link in the contributing guide.", zh: "修正貢獻指南裡 Skill Catalog 的連結。", pr: "https://github.com/NVIDIA/skills/pull/76" },
    { repo: "punkpeye/awesome-mcp-servers", en: "Added research-hub to the Research category.", zh: "把 research-hub 收錄進 Research 分類。", pr: "https://github.com/punkpeye/awesome-mcp-servers/pull/6921" },
  ],

  locales: {
    en: {
      dir: "en", readme: "README.md", lang: "English", switchTo: "README.zh-TW.md",
      home: SITE, actHref: `${SITE}/#act5`,
      cv: `${SITE}/assets/Wenyu_Chiou_Academic_CV_EN.pdf`, scholarHl: "en",
      /* extra font names appended to the SVG font stack */
      fontExtra: "",
      nameHead: "Wenyu ", nameTail: "Chiou",
      lead: ["I study how people and AI make decisions,", "and build open-source tools for AI agents."],
      open: "Open to Summer 2027 internships",
      bannerAlt: "Wenyu Chiou. I study how people and AI make decisions, and build open-source tools for AI agents. Open to Summer 2027 internships.",
      bio: BIO.en,
      links: { website: "Website", scholar: "Google Scholar", linkedin: "LinkedIn", mail: "Email", cv: "CV", coffee: "Buy me a coffee" },
      h: { research: "Research and code", projects: "Open-source tools", merged: "Merged into other people’s projects", activity: "Activity" },
      studies: studies.map(({ href, en, enText, enMore }) => ({ href, name: en, text: enText, more: enMore })),
      cols: { project: "Project", what: "What it does", did: "What I changed", stars: "Stars", prs: "Merged PRs" },
      activityDam: "The past year of commits drawn as rain that fills a reservoir behind a dam, month by month.",
      footer: (asOf) => `Public repositories only. Numbers as of ${asOf}, refreshed daily.`,
      threads: "Threads",
    },
    "zh-TW": {
      dir: "zh-TW", readme: "README.zh-TW.md", lang: "繁體中文", switchTo: "README.md",
      home: `${SITE}/zh/`, actHref: `${SITE}/zh/#act5`,
      cv: `${SITE}/assets/Wenyu_Chiou_Academic_CV_zh-TW.pdf`, scholarHl: "zh-TW",
      fontExtra: ',"PingFang TC","Noto Sans TC","Microsoft JhengHei"',
      nameHead: "邱文昱", nameTail: "",
      lead: ["我研究人和 AI 怎麼做決定，", "也開發 AI 代理的開源工具。"],
      open: "2027 暑期實習開放中",
      bannerAlt: "邱文昱。我研究人和 AI 怎麼做決定，也開發 AI 代理的開源工具。2027 暑期實習開放中。",
      bio: BIO.zh,
      links: { website: "網站", scholar: "Google Scholar", linkedin: "LinkedIn", mail: "Email", cv: "CV", coffee: "支持我的開源專案" },
      h: { research: "研究與程式碼", projects: "開源工具", merged: "合併進別人專案的 PR", activity: "動態" },
      studies: studies.map(({ href, zh, zhText, zhMore }) => ({ href, name: zh, text: zhText, more: zhMore })),
      cols: { project: "專案", what: "用途", did: "我改了什麼", stars: "星數", prs: "合併的 PR" },
      activityDam: "過去一年的 commit 畫成雨水，逐月注入水壩後方的水庫。",
      footer: (asOf) => `只算公開專案 · ${asOf} 的數字，每天更新`,
      threads: "Threads",
    },
  },
};

export default content;
