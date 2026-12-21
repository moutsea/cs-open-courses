# 系统安全课程双语简介重写（C08）

2026-12-21 实施。Kandev 卡 `8215eb28-eda7-4a89-9222-0c2cc83e91b9`（C08）。任务卡注明 2026-12-21 04:29 已解除对 C07「重写网络、分布式与数据库系统课程简介」（`d3dec29c-ed4a-4776-9529-ecf214fdc071`）的依赖，按原子卡规则独立开发、验证与交付，不等待上游。分支 `feature/8215eb28-eda7-4a89-9-zdj`，目标分支 `main`；基线为本地 `origin/main` `e60fed00a93adde377ed6108c0d8c77eb2db4610`（已包含 C12 essential-tools 合并提交 `#10`），分支起点与该基线一致。本卡单 PR、可单独回滚；合并与部署由「部署与验收」流程处理。

## 交付范围

仅修改 `course-content/{en,zh}/system-security/` 下 7 对双语页、`src/data/course-guides.ts` 中同路径的 2 个既有指南、`tests/seo.test.ts` 的本卡回归、`src/data/generated/` 派生数据和本说明。未改其他目录课程、通用 FAQ、页面模板、解析器、标题策略、更新流程或 `catalog-routes.json`。

| 路径 | 中文正文 | 英文正文 | 本次处理 |
| --- | --- | --- | --- |
| `system-security/Bitcoin-Cryptocurrency` | 重写 | 重写 | 以 Bitcoin 技术系统与安全模型为主线重写；核对 Coursera 11 个模块、全部功能免费且不颁发证书、三个编程作业与免费出版前草稿 PDF；纠正旧“证书可能收费”错误，更新同路径指南 |
| `system-security/CS161` | 重写 | 重写 | 对齐 Fall 2026 当前学期、先修 CS61B/CS70/CS61C、七个作业与三个项目、B/C 项目评分权重与公开/受限入口；删除 Project 2 亲历叙事与错拼，保留夏季归档链接 |
| `system-security/CSE365` | 重写 | 重写 | 对齐 Fall 2026 八个核心模块加加分模块（584 challenges）、3 学分 135 小时要求、ASU Canvas 评测限制与公开 pwn.college 入口；更新 Spring 2026/2025 归档与 Discord 链接 |
| `system-security/CSE466` | 重写 | 重写 | 对齐 Fall 2026 十个内容模块加 Introduction（模块列表合计 263 challenges）、70/15/15 评分与 ASU 私有 Discord；纠正旧 13 模块/358 challenges，替换已失效的 dojo 地址，保留 Fall 2025 归档 |
| `system-security/MIT6.1600` | 重写 | 重写 | 对齐 Fall 2026 五层框架、六个 Python 3 实验（Lab 0–5）、6.1200/6.1210/6.1800 先修与 40% 实验/60% 测验；保留“无指定教材”事实字段、归档与 @PKUFlyingPig 署名 |
| `system-security/MIT6.858` | 重写 | 重写 | 对齐 Spring 2023 最新归档五个实验与两次测验、无教材；区分 2022 归档 Lab 5 SecFS/SUNDR 最终实验；修复英文 SecFS 链接误指 SUNDR 的问题，删除 Lab 3 亲历自述并更新指南 |
| `system-security/SEEDLabs` | 重写 | 重写 | 对齐 SEED Labs 2.0、Ubuntu 20.04 虚拟机/容器与 Apple Silicon Ubuntu 22.04 说明、41 个实验分类、第三版三卷教材与约 50 小时 Udemy 视频；更新 1180 家机构、修复损坏 URL、保留署名 |

范围外未改动：其他学科课程、`src/data/category-guides.ts`、`src/lib/courseFacts.ts`、页面组件、解析器、自动更新流程与 `src/data/course-videos.json`。

## 对照来源与人工复核

- 上游底本：README 署名的 [cs-self-learning](https://github.com/pkuflyingpig/cs-self-learning/) 仓库（`master` 提交 `ea99fb127d15cceb553002a81fe3b8a4f38d0b30`，2026-12-21 获取）。核对其 `docs/系统安全/` 下的 `CS161`、`CSE365`、`CSE466`、`MIT6.1600`、`MIT6.858`、`SEEDLabs` 中英文文件；该仓库没有 Bitcoin 课程条目。原仓库文字仅用于事实比对，未逐句照搬。
- 逐页均以同一主词独立组织中英文：英文与中文各自成文，未做逐句翻译、换人称或跨课套话。原有 H1、既有 H2/H3 标题与有效来源链接保留；新增 `Overview`/`概述`、每周自学计划、项目与练习/开放情况。
- 核对日期均为 2026-12-21（实际访问）；各页可见正文写明核对日、版本、来源与访问限制。

| 路径 | 一手来源与核对版本 | 受限入口与权限 | 人工复核要点 |
| --- | --- | --- | --- |
| `Bitcoin-Cryptocurrency` | `coursera.org/learn/cryptocurrency`（200；11 模块、Arvind Narayanan、全部功能免费、不颁发证书、3 个 180 分钟编程作业：Scrooge Coin、Consensus from Trust、Blockchain）；`bitcoinbook.cs.princeton.edu`（200；出版前免费草稿链接、Amazon 购买入口）；PDF `d28rh4a8wq0iu5.cloudfront.net/.../princeton_bitcoin_book.pdf`（200，18,894,056 bytes，`application/pdf`） | 教材草稿 PDF 直接下载无需账号；Coursera 需注册账号，免费但无证书；纸质/电子书另购；不要求持有加密货币 | 纠正旧文“证书及部分功能可能收费”与平台页面矛盾；补 11 模块与 3 个作业；明确技术安全模型而非投资视角；学习建议为防篡改日志、托管威胁模型、共识假设核查 |
| `CS161` | `fa26.cs161.org`（200；Fall 2026，David Wagner/Peyrin Kao，MWF 12–1，期中 2026-10-08，期末 2026-12-18）；`fa26.cs161.org/policies/`（7 个 homework、3 个项目、先修 CS61B/CS70/CS61C、C/Python/Git 基础、Project 2 用 Go、评分权重）；`proj1/`、`proj2/`、`proj2/overview/`、`proj3/`、`resources/`；`cs161.org`（200 跳转 `fa26.cs161.org`）；`su26.cs161.org` 与 `su20.cs161.org`（200 归档）；`textbook.cs161.org`（200）；Fall 2026 YouTube 播放列表链接 | 课程页、讲义、Fall 2026 YouTube 录像、在线教材、往年试卷与项目说明公开；Ed、Gradescope 提交、伯克利 VPN 教学机、Zoom 与线下考试限参与者 | 删除 “The most impressive part to me…” 与“花了整整三天”等亲历口吻及 `devided` 等拼写问题；按当前政策修正先修；按项目页拆解步骤、完成判据与易错点，但不复述漏洞利用方法；保留 Summer 2026/2020 归档与 `cs-self-learning` 中返回 404 的 `PKUFlyingPig/UCB-CS161` 不加入当前页 |
| `CSE365` | `pwn.college/cse365-f2026/`（200；模块 1–8 为 151/78/30/146/48/32/34/41，Extra Credit 24，总计 584 challenges）；`pwn.college/dojo/cse365-f2026/course/syllabus`（200；Fall 2026、Connor Nelson/Jaron Mink、8 个核心模块加 Extra Credit、3 学分至少 135 学时、Canvas lockdown browser 评测、ASU 学生限制、无教材）；`pwn.college/cse365-s2026/`（200；8 模块 524 challenges）；`pwn.college/cse365-s2025/`（200） | 课程页面、教学大纲、YouTube/Twitch 讲座与 pwn.college challenge 公开；做题与 SSH 工作区需免费账号；Canvas 测验/反思/知识检查与私有 Discord 限 ASU 学生 | 旧页把课程写成“Web 安全导论”，实际涵盖 Linux、数据/HTTP/SQL、Web、计算基础、逆向、二进制、网络与密码学；更新当前学期与归档；保留 Discord 归档频道并补 Fall 2026 频道；政策按 Fall 2026 收紧说明；学习建议为权限审计、修复验证、防护配置与 TLS 复核报告 |
| `CSE466` | `pwn.college/cse466-f2026/`（200；Fall 2026，11 个模块，模块计数合计 263，页面全局统计显示 270）；`pwn.college/dojo/cse466-f2026/course/syllabus`（200；10 个内容模块、评分 70/15/15 加最多 5% 加分、线下手写考试、期望 x86/C/Python/Linux 基础、无推荐教材、私有 ASU Discord）；`pwn.college/dojos`（200；列出 Fall 2026 11 模块 263 challenges、Fall 2025 12 模块）；`pwn.college/cse466-f2025/`（200 归档） | 课程页、教学大纲、讲座与 challenge 公开；账号用于进度与工作区；私有 ASU Discord、答疑与线下考试限 ASU 学生 | 旧 `dojo.pwn.college/cse466/` 在 2026-12-21 多次访问 20–25 秒超时，替换为 `pwn.college/cse466-f2026/` 并补 Fall 2025 归档；旧 13 模块/358 challenges 已过时；删除“一天写不出一道题”等主观叙事；学习建议限定防御验证与配置审计 |
| `MIT6.1600` | `61600.csail.mit.edu`（200，meta 跳转 `/2026/`）；`/2026/`（200；23 讲、Labs 0–5、Panopto 链接、Piazza/Gradescope 链接）；`handouts/info.pdf`（200；2026-09-09，先修 6.1200/6.1210 Python 3/6.1800、40% 实验/60% 测验、Python 3、无必选教材）；`61600-labs.csail.mit.edu/lab0..lab5.html`（各 200；Lab 0 Password cracking、Lab 1 Merkle trees、Lab 2 Bad randomness、Lab 3 Performance and side channels、Lab 4 Isolation、Lab 5 Fuzzing）；`/2023/`、`/2022/`（200 归档）；`github.com/mit-pdos/6.1600-labs` 与 `PKUFlyingPig/MIT6.1600`（200） | 课程页、讲义、课件、实验仓库与日历中的录像链接公开；Piazza、Gradescope 提交与线下测验限 MIT 成员 | 删除中文“你”的翻译腔与“学完你将掌握…”式宣传；核对先修与评分；保留 `Textbooks: There is no required textbook...` 以维持课程事实/FAQ 对无教材的判断；拆解六个实验的交付物、检查方式与易错点 |
| `MIT6.858` | `css.csail.mit.edu/6.858/`（200，跳转 `/2023/` 与 `/2022/`）；`/2023/`（200；2023 改用 6.5660、五个 Lab、评分 55% 实验/35% 两次测验/10% 参与、无教材）；`/2023/general.html`（200；先修 6.1020 与 6.1800、Labs 1–5）；`/2023/labs/lab1..lab5.html`（各 200；Buffer overflows、Privilege separation and server-side sandboxing、Symbolic execution、Browser security、HTTPS and WebAuthn）；`/2022/labs/lab5.html`（200；SecFS 最终实验，SUNDR）；`github.com/mit-pdos/secfs-skeleton`（200）；USENIX SUNDR 论文 PDF（200） | 课程站点、讲义、课件、论文、实验说明与讲座录像链接公开；Piazza、Gradescope、Zoom 答疑与线下测验限 MIT 成员 | 删除英文“I mainly did Lab 3”与中文对应自述；纠正旧“4 Labs + Final Project / Lab5”的含混表述，区分 Spring 2023 的五个实验与 Spring 2022 的 SecFS 最终实验；修复英文 SecFS 链接指向 SUNDR 的问题；保留全部旧链接与论文链接 |
| `SEEDLabs` | `seedsecuritylabs.org/index.html`（200；2002 年起、NSF 130 万美元、1180 家机构、40+ labs）；`/labs.html`（200；SEED Labs 2.0、Ubuntu 20.04、容器）；`/labsetup.html`（200；4GB Ubuntu 20.04 VM、云主机 1 CPU/2GB、Apple Silicon 用 VMware Fusion + Ubuntu 22.04、ARM 移植中）；`Labs_20.04/{Software,Networking,Web,System,Crypto,Blockchain,Mobile}/`（各 200；9/12/5/2/8/3/2 = 41）；Buffer Overflow 实验页、实验指导 PDF、教材章节 PDF（各 200）；`handsonsecurity.net/index.html`（200；第 3 版 2022-05，三卷）；`video.html`（200；4 门 Udemy 课程约 50 小时）；`seed-labs/seed-labs` 与 `LaPhilosophie/seedlab`（200；后者 API 显示 2023-09-28 最后推送） | 网站、实验列表、指导、环境手册、样章与 GitHub 公开；4GB 虚拟机与云搭建说明免费（云主机可能收费）；教材 Amazon 付费；视频为 Udemy 付费课程；部分区块链实验 beta、ARM 支持不完整 | 把 1050 家更新为 1180；补 SEED Labs 2.0、Ubuntu 20.04/22.04 差异与 41 实验分类；修复旧中文文件中带空格而损坏的 Software 与 handsonsecurity URL；保留 `@LaPhilosophie/seedlab` 署名与示例链接；学习建议限定防御验证与配置审计 |

## 内容与事实核对要点

- **去除亲历口吻与翻译腔：** 删除 CS161 “The most impressive part to me”/“It took me three full days”/“这门课让我印象最深刻…花了整整三天”、MIT6.858 “I mainly did Lab 3”/“这个课我主要是做了 Lab 3”、MIT6.1600 “你”式第二人称与“学完该课程你将会掌握”宣传、CSE365/466 “卡关正常/一天写不出一道题”等主观叙事；中英文按各自语言围绕课程主词重写，不逐句互译。
- **摘要与元数据：** 7 对页面首段摘要均 ≤150 字符、完整句并带句末标点，无 `...`/`…`；16 个既有指南说明或回退元数据同步重写；2 个既有指南（`MIT6.858`、`Bitcoin-Cryptocurrency`）`updatedAt` 更新为 `2026-12-21`，指南描述 ≤158 字符并保留原中英文标题与 `related`。目录、搜索索引与课程 API 摘要由相同首段生成。
- **事实更正：** Bitcoin 由“证书可能收费”更正为“所有功能免费、不颁发证书”；CS161 由“Summer 2026 当前”与“CS61A/61B/61C 先修”更正为 Fall 2026 与 CS61B/CS70/CS61C；CSE365 由“Web 安全导论/Spring 2026 当前”更正为 Fall 2026 八核心模块加分模块 584 challenges；CSE466 由“13 模块/358 challenges”更正为 11 模块（列表合计 263）并替换失效域名；MIT6.1600 补 6.1200/6.1210/6.1800 先修与 6 个实验；MIT6.858 区分 2023 五实验与 2022 SecFS；SEEDLabs 由 1050 家更正为 1180 家并补 SEED Labs 2.0。
- **防御性学习建议：** 每周主题、练习与可检查产出均限定在防御性配置检查、修复验证、威胁模型、论文阅读报告与本地隔离环境复核；官方课程中确有的实验/攻击主题名称作为课程范围事实列出，但正文不扩写攻击、破解或利用步骤。无独立公开项目或官方课表的周计划明确标注“自拟/self-designed”，不冒充官方安排。
- **H1/锚点/链接保留：** 14 个文件 H1 与既有 H2/H3 标题逐条保留；逐页对比基线 URL：所有有效原有 URL 均保留。例外与修正：CSE466 已失效的 `https://dojo.pwn.college/cse466/` 替换为 `https://pwn.college/cse466-f2026/` 并补 Fall 2025 归档；SEEDLabs 旧中文两个含空格的损坏地址修正为 `https://seedsecuritylabs.org/Labs_20.04/Software/` 与 `https://www.handsonsecurity.net/files/chapters/buffer_overflow_c.pdf`；CS161 保留 `cs161.org` 并补充直接当前站点 `fa26.cs161.org`；CSE365 保留 Spring 2026 归档 Discord 频道并补充 Fall 2026 频道。
- **第一人称与旧自述扫描：** 对 14 个 Markdown 源文件、首段摘要、SEO 描述、搜索索引与目录条目扫描英文 `I/me/my/mine/we/us/our`、中文 `我/咱/笔者/本人/亲测` 及 `I took the version`、`微信号`、`加微信`、`WeChat ID`、`liangtangjhz` 等旧残留；源文件、摘要与元数据零命中（“Contact us via Email”已改为“Contact by Email”）。人工排除课程名/代码/URL 中的非第一人称片段；公开源文件无公众号与引流信息。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **R 卡：** `src/lib/markdownProcessor.ts` 仍在中文 `## 课程资源` 标题后注入 `liangtangjhz` 推广；本卡中文 7 个 Markdown 源文件本身无该字符串/微信号/加微信，但构建后的中文页会出现该共享注入，由 R 处理。
- **F 卡：** 共享 FAQ 与页面组件中的第一人称文案（如 `CourseLearningActions.tsx`、`Footer.tsx`、课程 FAQ 模板）未改动，由 F 处理。
- **C01–C07、C09–C12 及其他卡：** 其余目录课程正文与共享文案不在范围；最终合入卡在全站双语复扫时统计并区分本卡输出与其他卡残留。

## 测试与派生数据

新增回归位于 `tests/seo.test.ts`：

- `system-security rewrites keep metadata, weekly plans, clean wording and derived indexes`：对 7 路径 × 2 语言检查 H1、SEO 标题/描述长度与句末标点/无省略号/无第一人称与旧自述/无联系方式、Course schema 与 canonical/OG/Twitter/语言互链、可见核对日期、8 周计划与三类标记数量、每页项目/自拟练习/易错点、网站资源；核对生成搜索索引与目录条目的标题/摘要/完整性与两个指南日期/描述长度。
- `system-security rewrites document verified versions, access limits and preserved facts`：逐路径核对版本、模块/实验数量、先修、评分、限制入口与来源链接，检查原有 H1 与必需 H2 标题、保留的原有 URL、MIT6.1600 无教材事实与 SEEDLabs 官网资源分类、指南标题与 source。

派生数据流程：正文/指南/测试提交后执行 `npm run data:generate`，核对 `catalog-routes.json` 无 diff、`course-search-index.json` 仅本卡 7 个路径变化、`course-revisions.json` 仅本卡 14 个文件 hash/lastModified 变化（lastModified 来自内容提交的 Git 历史，不手填日期）。

## 验证记录（待最终补记）

基线 `origin/main` = `e60fed00a93adde377ed6108c0d8c77eb2db4610`。内容、指南、测试与本说明提交、派生数据提交及最终验证结果将在完成检查后补记于本文件末尾。
