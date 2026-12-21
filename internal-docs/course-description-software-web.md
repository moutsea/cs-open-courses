# 软件工程与 Web 开发课程简介重写（C05）

2026-12-22 实施。Kandev 卡 `64b8b45f-9725-457f-beda-31cf6b14b1b1`（C05，外部编号 `csopencourses-seo-20261217-04-software-web`）。任务要求引用 `origin/main` 基线 `5852ac3`；本分支起点与本地 `origin/main` 均为 `b191994d4dc933eaf912c0849b5ca2e8432825d9`（已包含此前合入的 C01–C12 相关卡片与 PR #14），因此以该最新 `main` 为基线开发。任务说明中 2026-12-21 04:29 的【依赖清理】已解除对 C04「重写程序设计语言与编译原理课程简介」的依赖，本卡按原子卡独立开发、验证与交付，未等待上游。分支为 `feature/web-3a1`，目标分支 `main`；本卡单 PR，合并与部署由「部署与验收」处理。

## 交付范围

仅修改 `course-content/{en,zh}/` 下 `software-engineering` 与 `web-development` 的 7 对双语课程页、`src/data/course-guides.ts` 中同路径既有指南 `web-development/mitweb`、对应回归测试、`src/data/generated/` 派生数据和本说明。不改其他目录课程、通用 FAQ、分类指南、页面模板、解析器、标题策略或更新流程，未新增框架、队列或配置。

| 路径 | 英文 | 中文 | 主要处理与事实修正 |
| --- | --- | --- | --- |
| `software-engineering/17803` | 重写 | 重写 | 对齐 2026 年春季当前版（Bogdan Vasilescu，TA Claudia Mamede，GHC 5222，周二/周四 15:30–16:50）；先修改为基础统计与编程经验；学时改按官方大纲约 12 小时/周（课堂 3 + 阅读作业 9）；补 50/40/10 评分、研究项目结构、Google Drive/CANVAS 限制与 8 周计划 |
| `software-engineering/6031` | 重写 | 重写 | 对齐 2026 年春季 6.102 当前站：先修 6.101（原 6.009），编程语言改为 TypeScript（旧 B 站视频仅为 6.005 Java 版补充，不再当作当前录像）；纠正旧“4 个编程作业”为 PS0–PS4 共 5 个个人作业；补 34/50/8/8 评分、alpha/beta 与 10 个延期日、Star Battle 三人项目及 2026-04-23/05-08 截止、300 词反思与访问限制 |
| `software-engineering/CS169` | 重写 | 重写 | 按伯克利 EECS 目录纠正先修（原页写 None）为 CS61B、CS61C 与 CS70 或 Math 113，并补 4 学分与课程范围；以公开 ESaaS 书籍站与 `saasbook/courseware` 为主线重构内容；标明伯克利课程主页跳转至需 CalNet 登录的最新学期；核对 edX 专业证书地址返回 404，书籍站标注该系列改版中 |
| `web-development/CS142` | 重写 | 重写 | 公开版为 2023 年春季（cs142.stanford.edu 跳转至 web.stanford.edu/class/cs142/）；中文先修由“有一定编程经验”统一为 CS107 与 CS108；补 MERN 技术栈、8 个项目名称/分值/截止、55/15/30 评分、3 个迟交日与 25%/天规则、无指定教材及 Canvas/Panopto/Ed/Gradescope 权限 |
| `web-development/CS571` | 重写 | 重写 | 官网当前首页为 2026 年暑期（2026-05-20 开课，Cole Nelson），并显示休站至 2027 年 1 月；补 Spring 2026（Cole Nelson 与 Kathryn Jensen）及 2023–2025 往期。旧学时“2 hrs/week + 4–10 hrs/week，12 周”无公开来源，改按 2025 春季/秋季官方大纲与学分说明写为 3 学分、每周两次 75 分钟课堂 + 约 6 小时课外学习；先修按官方写 CS400；补 2025 秋季 34/10/10/20/25/1 与 2025 春季 45/10/20/25 评分差异；按公开 CS571-S26 仓库核对 HW0–HW11；`cs571.org/auth` 直链 404，改用 `cs571api.cs.wisc.edu/ui/auth` |
| `web-development/fullstackopen` | 重写 | 重写 | 对齐英文主站当前 Part 0–14（Part 14 Next.js 于 2026-04-25 新增；Part 5/6/7/8/9–13 的 2026 变更）；区分 About 的 5–14 学分和 Part 0 考试说明的 5–15 学分，补 Part 6–14 分课入口、项目 1–10 学分、120 分钟考试、免费证书/ECTS、作者与 CC BY-NC-SA 3.0；注明中文翻译落后于英文；保留无年度版本说明与现有社区链接 |
| `web-development/mitweb` | 重写 | 重写 | 保留 H1，明确官方课程为 web.lab 6.9620（原 6.148）2026 年 IAP（1 月 5–30 日）；旧域名 weblab.mit.edu 与 weblab.is 根页面现已指向无关短链接应用，课程官网改为 site.weblab.is 并更新指南 source；先修改为无硬性要求/面向零 Web 基础（官方 FAQ），补四个里程碑日期与要求、参赛资格、奖金、竞赛规则、线下宣讲与 8 周自学计划 |

## 逐页来源、版本与人工复核（核对日期均为 2026-12-22）

| 路径 | 一手来源与核对版本 | 受限入口 / 访问说明 | 人工复核证据 |
| --- | --- | --- | --- |
| `software-engineering/17803` | `https://bvasiles.github.io/empirical-methods/`（Spring 2026，200）；`syllabus.html`（12-unit、每周约 12 小时、50/40/10 评分、先修）；`learning-goals.html`；YouTube 频道与 Spring 2024 播放列表、Fall 2022 录像；`spring-2024/`、`fall-2022/`、`spring-2021/`、`fall-2018/` 归档 | 网站、讲义、日程和 YouTube 公开；Google Drive 阅读材料需 CMU 登录；Canvas 作业/通知/提交仅选课学生 | 对照 2026 春季主页与 syllabus 核对课程主题顺序、评分与时间；对照上游固定版本确认无整段沿用；摘要 132 字符、正文无第一人称 |
| `software-engineering/6031` | `https://web.mit.edu/6.102/www/sp26/`（Spring 2026，200）；`general/`（先修 6.101、无教材、10 个延期日、34/50/8/8 评分）；`project/starb/`（团队 3 人、Division of work、4/28 迭代 0 检查、4/23 契约、5/8 项目与反思、评分权重）；`psets/ps0`–`ps4`；`general/previous-semesters.html`；`catalog.mit.edu/search/?search=6.1020`；`6.031` sp22/sp21 与 6.005 OCW；B 站 BV1nuht6fEv5 | 网站、阅读、作业说明与起始代码、项目说明、考试归档公开；Didit/GitHub.mit.edu、Caesar、Piazza、Omnivore、课堂练习、考试与助教检查仅注册学生；2026 FAQ 说明不接收旁听生 | 核对 sp26 首页与 general 的评分/先修/延期日；核对 Star Battle 项目交付与评分，以及迭代 0 每人四项、4/28 检查时至少两项且当天完成余项、迭代 1 每人负责两个组件和提交前置条件；确认 6.102 无录播、B 站视频仅 6.005 Java 补充；保留 @PKUFlyingPig 与 @pengzhangzhi 署名链接；摘要 141 字符、正文无第一人称 |
| `software-engineering/CS169` | `https://saasbook.info/`（200；ESaaS 书站、EdX 状态、视频/PDF 入口）；`https://saasbook.info/archive`（200；第一版 1.2.2 免费 PDF）；`https://teach.saasbook.info`（200）；`https://www2.eecs.berkeley.edu/Courses/CS169`（200；4 学分、先修、主题）；`https://inst.eecs.berkeley.edu/~cs169/`（200，meta 跳转 sp24）；`https://github.com/saasbook/courseware`（200，2026-10-29 更新）；`PKUFlyingPig/CS169-Software-Engineering` 与 saasbook.pdf（raw 28,913,714 bytes）；edX 专业证书 URL 返回 404 | ESaaS 书站、公开 PDF 链接、课程材料仓库、教师指南、EECS 目录页公开；伯克利课程主页最新学期需 CalNet、校内 bCourses/Codio/PrairieLearn、团队评分与考试受限；edX 系列标注改版且专业证书地址不可用 | 核对 EECS 目录先修与主题列表；核对书站模块、第二版练习说明、edX 改版注释和 404；保留 @PKUFlyingPig 署名与全部既有有效 URL；摘要 137 字符、正文无第一人称 |
| `web-development/CS142` | `https://cs142.stanford.edu/` 跳转至 `https://web.stanford.edu/class/cs142/`（Spring 2023，200）；`info.html`（先修 CS107/CS108、无教材、MERN、8 项目、迟交日、55/15/30 评分）；`lectures.html`；`projects.html`（项目分值与 2023 日期）；`project1.html`–`project8-react.html` | 网站、讲义、项目说明、参考浏览器和往年试卷公开；Canvas Panopto 录像、Ed、Gradescope、答疑与考试仅注册的斯坦福学生 | 核对 Spring 2023 首页、info 和 projects 的八个项目及分值，按 `project3.html` 核对 DatePicker（25 分）、TableTemplate.fillIn（15 分）和风格（10 分），按 `project6-react.html` 核对三条 MongoDB GET（40 分）、用 `axios.get` 替换 `fetchModel`（10 分）与在 `test` 目录运行 `npm test`，按 `project7-react.html` 第 4 题核对注册表单、服务端密码校验（15 分）、正反向自测与 `sessionInputApiTest.js`，按 `project8-react.html` 所链 Project details 核对至少 12 故事点、`submission.txt` 计分说明和演示视频；核对无指定教材与官方先修；保留全部既有 URL；摘要 137 字符、正文无第一人称 |
| `web-development/CS571` | `https://cs571.org/`（HTML 200，前端 bundle `index-1a101afe.js`）：当前首页 Summer 2026、Spring 2026 页、Past Semesters 路由 f25/s25/f24/s24/f23/s23、休站至 2027-01 公告；`https://cs571api.cs.wisc.edu/ui/auth`（200）；`/auth`、`/s26`、`/f25` 等直链 404；`https://github.com/CS571-S26` 下 hw0–hw11 README；`CS571-S25/lectures` 与 `CS571-F25/lectures` 的讲义与 Syllabus PDF（200） | 网站概览/往期 SPA 页面、公开 GitHub 作业仓库、2025 讲义与大纲、旧学期 Kaltura 录像链接公开；Canvas 大纲/日程/活动、Piazza、GitHub Classroom 提交、线下考试受限；Badger ID 需在 BadgerAuth Center 自助申请 | 解析站点 bundle 核对 S26/Su26 描述、休站公告与深链接 404；读取 S25/F25 syllabus 核对学分学时、评分、迟交与教材，按 F25 大纲第 7、10 页核对人数、200–300 词提案、GitHub Pages 首发、进度检查与互评、最终网站与 4–7 分钟录屏、提交后互评；逐个读取 S26 hw0–hw11 README 标题与要求；摘要 143 字符、正文无第一人称 |
| `web-development/fullstackopen` | `https://fullstackopen.com/en/`（200，目录 Part 0–14）；`/en/about`（5–14 学分、项目 1–10 学分、免费证书/ECTS、作者与许可）；`/en/part0/general_info`（核心 5 学分、练习阈值、Part 6–14 各自的 MOOC.fi 课程入口、2025–2026 更新日期、项目 1 学分≈17.5 小时、5–15 学分适用同一场 120 分钟考试）；`/zh/` 与 `/zh/about`（中文翻译较旧） | 课程材料、提交系统、证书与 Discord 公开免费；开放大学 ECTS 需注册并通过在线考试 | 核对英文 About 与 Part 0 的两种学分口径，以及中文译本、九个分课入口和双语搜索摘要；核对 2026 更新时间线、作者与 CC BY-NC-SA 3.0；保留现有英文/中文、Discord、Telegram 链接；摘要覆盖 Part 0–14、正文无第一人称 |
| `web-development/mitweb` | `https://site.weblab.is/`、`/schedule`、`/info`、`/team`、`/competition_info_2026.pdf`（9 页，2026 年 1 月 5–30 日日程、四里程碑日期、规则与奖金）；`https://www.youtube.com/@mitweblab`（200）；`https://github.com/weblab-class`（200）；`https://weblab.mit.edu/`（302 到 weblab.is）；`https://weblab.is/` 根页面为短链接应用（标题 weblab-is） | 官网、日程、FAQ、竞赛手册、幻灯片/YouTube 与 GitHub 模板公开；MIT 6.9620 学分、参赛资格、门户/Piazza/Panopto/Zoom、线下 Milestone 1 与决赛活动受限 | 核对 2026 日程、info FAQ、竞赛 PDF 的里程碑/截止/规则/奖金，交叉核对日程和手册第 2–3 页的 1 月 28 日 20:00 前公布半决赛名单、29 日评审及 18:00–20:30 颁奖、30 日半决赛队伍午餐会；验证旧域名重定向与根页面内容，更新指南 source；保留 H1、IAP 与机构链接；摘要 142 字符、正文无第一人称 |

上游底本：README 署名的 [cs-self-learning](https://github.com/pkuflyingpig/cs-self-learning/) 固定提交 `ea99fb127d15cceb553002a81fe3b8a4f38d0b30` 下 `docs/软件工程/` 与 `docs/Web开发/` 的同名 14 个文件均已获取（HTTP 200）用于核对归属与行文差异；本卡所有正文按一手资料重新组织，未逐句翻译或沿用上游整段。

## 内容、字段与链接核对

- **第一人称与旧自述：** 14 个 Markdown 源文件、课程指南、首段摘要、SEO 描述、搜索索引与目录条目均通过英文 `I/me/my/we/us/our` 与中文 `我/咱/笔者/本人/亲测` 扫描，以及 `I took the version`、`in my opinion`、`I recommend`、`I personally`、`hand-holding`、`Udemy`、`保姆级`、`公众号`、`加微信`、`微信号`、`WeChat ID`、`liangtangjhz` 等旧词扫描；结果零命中。`IAP`、`iOS`、URL 与代码标识符不属于第一人称；本卡正文未使用罗马数字 I，避免扫描误报。
- **保留：** 7 对页面 H1 全部逐字保留；原有 H2/H3（`Descriptions`/`Course Overview`/`课程简介`、`Course Resources`/`Resources`/`课程资源`、`Personal Resources`/`资源汇总`）保留；署名（@PKUFlyingPig、@pengzhangzhi、Bogdan Vasilescu 主页等）与原有有效 URL 全部保留；canonical、en/zh/x-default 互链与路径未改。
- **明确替换的失效/误导链接（其余原 URL 全部保留）：**
  - `CS571`：`https://cs571.org/auth`（直链 404）替换为 `https://cs571api.cs.wisc.edu/ui/auth`（官方 BadgerAuth Center，200）；根地址规范为 `https://cs571.org/`；`https://react.dev/reference/react` 保留在资源中。
  - `mitweb`：`https://weblab.is/` 根页面现为无关短链接应用，替换为当前官网 `https://site.weblab.is/`，指南 `source` 同步更新；`https://elo.mit.edu/iap/`、GitHub、YouTube 等保留并新增官方日程/FAQ/竞赛书/模板链接。
  - `fullstackopen` 原有英文/中文主页、Discord、Telegram 链接保留并新增 about/Part 0/mooc.fi 扩展平台链接；`CS169` 的 edX 平台根链接保留并在正文说明其专业证书入口 404 与改版状态；`6031` 新增 6.102 Spring 2026 当前站与项目/往届链接，保留 sp22/sp21/OCW/B 站/个人仓库。
- **事实字段：** 保留全部原有字段标签。按官方来源修正：17803 先修与学时；6031 编程语言（Java → TypeScript）与先修（6.101）；CS169 先修（None → CS61B、CS61C、CS70 或 Math 113）；CS142 中文先修统一为 CS107/CS108 并补英文无教材字段；CS571 先修与无来源的每周学时字段（按官方大纲改为 3 学分、每周两次 75 分钟课堂 + 约 6 小时课外学习）；fullstackopen 无指定教材标记；mitweb 先修与编程语言按官方 FAQ/日程更新。相应回归测试 `tests/course-facts.test.tsx` 的 CS571 文本断言同步改为官方学时口径，仍验证“作为文本保留、不生成总时长 schema、FAQ 不虚构来源”，未删除或放宽断言。
- **无公开项目或受限部分：** 17803 研究项目仅公开评分结构，Canvas 题目不公开，已区分官方项目结构与自拟复现练习；CS169 伯克利项目评分受限，公开 courseware 与自拟 SaaS 综合项目分开标注；CS571 2026 学期大纲在 Canvas，公开 HW0–HW11 与 Fall 2025 Web 项目分开说明；其余课程均在对应官方项目/作业/里程碑下拆解步骤、完成判据与易错点，并标注自拟练习。
- **衍生物：** 每页首段摘要不超过 150 字符且以句末标点结束；`npm run test:seo` 覆盖 SEO 标题/描述（≤158）、Course/WebPage JSON-LD、OG/Twitter、canonical、语言互链、生成搜索索引摘要与目录条目。

## 测试与派生数据

新增回归位于 `tests/seo.test.ts`：

- `software engineering and web development rewrites keep metadata, weekly plans, clean wording and derived indexes`：对 7 路径 × 2 语言核对 H1、SEO 标题与描述、摘要完整性与长度、第一人称与旧自述/联系方式清理、Course schema、generateMetadata（title/description/OG/Twitter/canonical/语言互链）、可见核对日期、8–12 周计划的主题/练习/可检查产出数量、项目与练习/自拟/易错点、无教材路径的 negative textbook 标记与标题、渲染后的项目章节与日期、生成搜索索引与目录条目；核对 mitweb 指南日期/source/标题/描述长度。
- `software engineering and web development rewrites document verified versions, access limits and preserved facts`：逐路径核对 2026 版本、先修、评分、项目/作业/里程碑、访问限制与修正事实；核对现有有效 URL 均保留、失效链接已替换；核对原有 H2 标题与新增 Access 章节、mitweb 指南与若干事实字段。

既有 `tests/course-facts.test.tsx` 的 CS571 用例更新为经官方大纲核对的学时文本；其余既有断言未删除或放宽。

派生数据命令（正文最终提交后执行）：

```text
$ npm run data:generate
> cs-courses@0.1.0 data:generate
> tsx scripts/generate-course-search-index.ts && tsx scripts/generate-course-seo-data.ts
Generated 148 course search entries
Generated SEO routes and 296 course revisions
```

核对结果：

- `src/data/generated/catalog-routes.json` 无 diff。
- `src/data/generated/course-search-index.json` 仅本卡 7 个路径条目变化（摘要与描述更新为 2026-12-22 核对后的正文）。
- `src/data/generated/course-revisions.json` 仅本卡 14 个文件键变化；`lastModified` 来自正文提交的 Git 历史，无手填日期。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **R 卡：** `src/lib/markdownProcessor.ts` 仍在中文 `## 课程资源` 标题后注入 `liangtangjhz` 推广；本卡 14 个中文 Markdown 源文件、摘要、SEO 描述、搜索索引与目录条目均无该字符串或微信号/加微信残留，但构建后的中文页面仍会出现共享注入，由 R 处理。
- **F 卡：** 共享 FAQ 与页面组件中的第一人称文案（如 `CourseLearningActions.tsx`、`Footer.tsx`、课程 FAQ 模板中的 `Where do I find ...?`）未改动，由 F 处理。
- **其他课程卡：** `src/data/category-guides.ts` 中软件工程/Web 开发分类文案（含旧 CS571 12 周与 CS169 无先修表述）以及 C01–C12 其他目录正文不在本卡范围，最终合入卡需全站复扫时另行统计。

## 验证记录

验证日期：2026-12-22（本地时间）。基线 base：`b191994d4dc933eaf912c0849b5ca2e8432825d9`（`origin/main`，分支起点一致）。

实现提交：

- 正文、指南、测试与本说明：`128268d3d8c9af8570f046081b11662a0469b47f`
- 派生数据：`99b6aacb5c128052b14bb561c85dbd6b9e0785df`
- 验证对应的内容/数据 HEAD：`99b6aacb5c128052b14bb561c85dbd6b9e0785df`（本验证记录补记提交在其后）

所有检查在最终内容与派生数据提交后串行执行。构建前观察到本机另一张卡片的 `next build` 重活正在运行（PID 2725809），按资源约定用 `pidwait` 等待其退出后再单独执行本卡构建；构建前 `MemAvailable` 约 21.9 GiB，无本卡并行重活或后台 AI。

- `npm run test:seo`：退出码 0；`# tests 390`、`# pass 390`、`# fail 0`，`duration_ms 17870.027503`；本卡新增两项测试均通过（TAP 顶层 `ok 325`、`ok 326`）。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`，`duration_ms 1496.027049`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`✓ Compiled successfully in 7.9s`；`✓ Generating static pages using 19 workers (445/445) in 16.5s`；保留既有的 Next.js `middleware` 命名弃用提示。构建会重跑 `data:generate`，构建后 `src/data/generated/` 无新增 diff；`git status` 仅剩未跟踪的 `node_modules` 符号链接（未提交）。

### 静态 HTML 与本地生产服务

- 静态 HTML（`.next/server/app/{en,zh}/course/<path>.html`，7 路径 × 2 语言 = 14 页）核对结果：`CHECKED=14 FAILURES=0`。逐页通过：`<title>` 含站点后缀且无省略号；`meta[name=description]`、`og:description`、`twitter:description` 三者一致且 ≤158 字符、以句末标点结束；`og:title`/`twitter:title` 与 SEO 标题一致；canonical 为对应路径的正式 URL；`hreflang` 含 en、zh、x-default；唯一 `<h1>` 与 Markdown H1 一致；可见正文含核对日期 `2026-12-22`；描述与页面首段摘要一致（`web-development/mitweb` 使用同路径指南描述，首段摘要仍为完整摘要）；JSON-LD `WebPage.name/description/url` 与 SEO 及 canonical 一致，`Course.name/description/url` 与 H1、SEO 及 canonical 一致；meta/JSON-LD/渲染正文无本卡旧自述（“I took the version”“in my opinion”“I recommend”“I personally”“coping with Node”“我的理解”“我推荐”“我选择”“我当时”等命中 0）。
- 中文构建 HTML 每页出现 2 处 `liangtangjhz`（渲染后的推广 `div` 与 RSC payload，各 7 页共 14 处），来自基线共享 `src/lib/markdownProcessor.ts`（R 卡，未合入，不在本卡范围）；14 个 Markdown 源文件、摘要、SEO 描述、搜索索引与目录条目均无该字符串、微信号、加微信或 WeChat ID。
- 本地生产服务（`npx next start -p 3199`）实测：14/14 双语详情页返回 HTTP 200 且含核对日期；4/4 分类页（`/en/courses/software-engineering`、`/zh/courses/software-engineering`、`/en/courses/web-development`、`/zh/courses/web-development`）返回 200；`/api/en/courses` 与 `/api/zh/courses` 返回 200 并包含本卡 7 个路径，`summary`/`summaryEn` 完整无省略号，`description` 为本卡正文 200 字符预览且无旧自述/联系方式；8/8 次搜索均返回 200 并命中预期路径（en/zh `CS571`、`CS142`、`CS169`、`Full Stack open`、`web.lab`、`17-803`、`6.031`）；`/api/docs` 返回 404。`/api/*/courses` 的 `description` 为截断的 Markdown 预览，沿用站点既有行为；搜索字段不含路径，省略小数点的 `6031` 不命中原有行为，带点的 `6.031` 正常命中 `software-engineering/6031`。

### 派生数据与内部文档隔离

- `npm run data:generate` 输出 `Generated 148 course search entries`、`Generated SEO routes and 296 course revisions`。
- 与基线比较：`src/data/generated/catalog-routes.json` 无 diff；`course-search-index.json` 仅本卡 7 个路径条目更新；`course-revisions.json` 仅本卡 14 个文件键变化，`lastModified` 均为 `2026-12-21T18:01:51.000Z`（对应正文提交 `128268d` 的 `2026-12-22T02:01:51+08:00`），哈希与文件内容一致。
- 内部文档 `internal-docs/course-description-software-web.md` 未进入 `public/`、`course-content/`、`.next/server/` 与 `.next/static/`；仓库无 `/api/docs` 路由，服务实测返回 404。
- 本卡 14 个公开正文、课程指南、摘要与 SEO 描述扫描英文第一人称（`I/me/my/we/us/our`）与中文 `我/咱/笔者/本人/亲测` 均为 0 命中；`IAP`、`iOS`、URL 与代码标识符已按词边界排除。

## 首次评审返工验证

2026-12-22（本地时间）。首次评审 HEAD 为 `fc4409ca5c7cb813c8feb1afc4203c69e80c909b`。复审仍以 `b191994d4dc933eaf912c0849b5ca2e8432825d9` 为基线，覆盖原卡全部 20 个文件与 7 门双语课程。

| 提交 | 双语修正 | 回归断言 |
| --- | --- | --- |
| `e35336f` | Star Battle 迭代 0 每人四项，4 月 28 日检查时至少两项且当天完成其余，迭代 1 每人负责两个组件 | 对两种语言检查分工、日期和开工前提交要求 |
| `dd3b187` | CS142 Project 3 补齐 DatePicker 和 `TableTemplate.fillIn` 两题，以及 10 分风格检查 | 对两种语言检查两个测试页面、独立操作要求和三个分值 |
| `d10d4ef` | CS142 Project 8 写明功能满分需至少 12 故事点，`submission.txt` 须列选做故事、分数与演示视频链接 | 对两种语言检查故事点门槛、提交文件、计分和演示要求 |
| `a5cc466` | Full Stack open 正文和摘要统一用 Part 0–14，区分 About 的 5–14 学分与 Part 0 的 5–15 学分考试说明，补齐 Part 6–14 分课指引 | 对两种语言检查正文、搜索摘要一致性、两个学分口径与九个分课链接 |
| `0343f9f` | 正文提交后重新生成数据 | 与首次评审 HEAD 相比，仅有 Full Stack open 的两个搜索摘要字段和三门双语课程的 6 个修订记录改变。核对了文件哈希与 Git 提交时间，目录路由逐字节一致 |

以同一份最终测试文件执行 `tsx --test --test-name-pattern='^C05 ' tests/seo.test.ts`。首次评审版本 0 通过、8 失败，返工版本 8 通过、0 失败。保留生成器原有的 200 字符正文预览，直接校验搜索实际使用的完整摘要字段与 Markdown 首段一致。

在内容与派生数据提交 `0343f9f712a181fad9eb0a2c35c41cb41ce7aa68` 上串行运行以下检查，均退出 0。

- `npm run test:seo` 398/398，`npm run test:ui` 30/30。
- `node_modules/.bin/tsc --noEmit` 与 `npm run lint` 通过。
- `NEXT_TELEMETRY_DISABLED=1 npm run build` 生成 445/445 个静态页面。构建重跑数据生成后产物无新增差异，保留已有的 Next.js `middleware` 弃用提示。
- Chromium 以 375px 触屏模拟访问本地生产服务。14/14 双语详情页和 4/4 分类页通过，14/14 详情页无横向溢出。核对了详情页标题、描述、规范网址、语言互链及 Course/WebPage JSON-LD。两种语言的课程 API 均返回原卡 7 门课程，14/14 次搜索命中，Full Stack open 双语共 18 个分课链接与源文一致。
- `/api/docs` 与内部 Markdown 路径均返回 404，公开目录和生产产物未包含本核验记录。未改动原卡范围外的文件。

## 二次评审返工验证

2026-12-22（本地时间）。二次评审 HEAD 为 `3ed4d66d17053ffc0167401db8dd3b335a1be233`。复审范围从原卡基线 `b191994d4dc933eaf912c0849b5ca2e8432825d9` 开始，覆盖完整 20 文件与 7 门双语课程。

| 提交 | 双语修正 | 回归断言 |
| --- | --- | --- |
| `d81e583` | CS142 Project 6 按两题写明三条 MongoDB GET、在 `test` 目录执行 `npm test`，以及切换到 `axios.get` 后在 Chrome 验证原有功能 | 检查两道题的分值、三个端点、测试目录和客户端替换，并防止将写数据列为必做 |
| `cc567b6` | CS142 Project 7 补齐第 4 题的注册、服务端密码校验及自测，保留会话、评论与上传判据 | 检查注册与正确密码登录、四类失败场景及随项目提供的 API 测试 |
| `04c4ad0` | CS571 按 2025 年秋季公开大纲补提案、首次发布、进度检查、两次互评、最终网站及演示录屏 | 检查组队人数、首发渠道、录屏时长和最终网站要求，排除自建后端必做和以 Canvas 代替判据的旧说法 |
| `1b8de9d` | web.lab 明确 2026 年 1 月 28 日 20:00 前公布半决赛名单、29 日评审及 18:00–20:30 颁奖、30 日半决赛队伍午餐会 | 逐项绑定事件与日期及适用时刻 |
| `9dc401b` | 正文提交后重新生成数据 | 仅六个正文修订记录改变，哈希及时间戳与各自的正文和 Git 提交对应。搜索索引和目录路由逐字节一致 |

相同的八条定向断言在二次评审正文上 0 通过、8 失败，修复后 8 通过、0 失败。定向命令为 `node_modules/.bin/tsx --test --test-name-pattern='^C05 re-review ' tests/seo.test.ts`。错误来自课程 Markdown 正文，经课程加载与渲染出现在详情页，本轮未改模板、路由或生成器。

串行验收均退出 0。

- `npm run test:seo` 406/406，`npm run test:ui` 30/30。
- `node_modules/.bin/tsc --noEmit` 和 `npm run lint` 通过。
- `NEXT_TELEMETRY_DISABLED=1 npm run build` 生成 445/445 个静态页面。构建重跑生成脚本后产物无新增差异，仍有 Next.js 既有的 `middleware` 弃用提示。
- Chromium 以 375px 触屏模拟复核 14 个详情页与 4 个分类页，14 个详情页无横向溢出。六个改动详情页的呈现内容与判据通过，14 个详情页的 meta 和 JSON-LD、双语课程 API、14 次搜索和 18 个 Full Stack open 分课链接均通过。
- `/api/docs` 与内部 Markdown 路径返回 404。公开目录和生产产物未发现内部核验记录。
