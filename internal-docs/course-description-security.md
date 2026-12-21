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
| `system-security/MIT6.858` | 重写 | 重写 | 对齐本文选用的 Spring 2023 归档中的五个实验与两次测验、无教材；区分 2022 归档 Lab 5 SecFS/SUNDR 最终实验；修复英文 SecFS 链接误指 SUNDR 的问题，删除 Lab 3 亲历自述并更新指南 |
| `system-security/SEEDLabs` | 重写 | 重写 | 对齐 SEED Labs 2.0、Ubuntu 20.04 虚拟机/容器与 Apple Silicon Ubuntu 22.04 说明、46 个实验的七类统计、第三版三卷教材与约 50 小时 Udemy 视频；更新 1180 家机构、修复损坏 URL、保留署名 |

范围外未改动：其他学科课程、`src/data/category-guides.ts`、`src/lib/courseFacts.ts`、页面组件、解析器、自动更新流程与 `src/data/course-videos.json`。

## 对照来源与人工复核

- 上游底本：README 署名的 [cs-self-learning](https://github.com/pkuflyingpig/cs-self-learning/) 仓库（`master` 提交 `ea99fb127d15cceb553002a81fe3b8a4f38d0b30`，2026-12-21 获取）。核对其 `docs/系统安全/` 下的 `CS161`、`CSE365`、`CSE466`、`MIT6.1600`、`MIT6.858`、`SEEDLabs` 中英文文件；该仓库没有 Bitcoin 课程条目。原仓库用于核对事实与资源归属。第八轮按固定版本复查公开资源区，发现 MIT6.1600 双语教材说明及 MIT6.1600、SEEDLabs 双语个人资源说明仍沿用原句，六处已改写，核对结果见下文。
- 中英文共用课程事实清单。第七轮复核发现有概述与自拟练习按相同顺序逐句对应，已在英文侧重新组织，逐页记录见下文。保留原有 H1、既有 H2/H3 标题、有效来源链接与可检查产出。
- 核对日期均为 2026-12-21（实际访问）；各页可见正文写明核对日、版本、来源与访问限制。

| 路径 | 一手来源与核对版本 | 受限入口与权限 | 人工复核要点 |
| --- | --- | --- | --- |
| `Bitcoin-Cryptocurrency` | `coursera.org/learn/cryptocurrency`（200；11 模块、Arvind Narayanan、全部功能免费、不颁发证书、3 个 180 分钟编程作业：Scrooge Coin、Consensus from Trust、Blockchain）；`bitcoinbook.cs.princeton.edu`（200；出版前免费草稿链接、Amazon 购买入口）；PDF `d28rh4a8wq0iu5.cloudfront.net/.../princeton_bitcoin_book.pdf`（200，18,894,056 bytes，`application/pdf`） | 教材草稿 PDF 直接下载无需账号；Coursera 需注册账号，免费但无证书；纸质/电子书另购；不要求持有加密货币 | 纠正旧文“证书及部分功能可能收费”与平台页面矛盾；补 11 模块与 3 个作业；明确技术安全模型而非投资视角；学习建议为防篡改日志、托管威胁模型、共识假设核查 |
| `CS161` | `fa26.cs161.org`（200；Fall 2026，David Wagner/Peyrin Kao，MWF 12–1，期中 2026-10-08，期末 2026-12-18）；`fa26.cs161.org/policies/`（7 个 homework、3 个项目、先修 CS61B/CS70/CS61C、C/Python/Git 基础、Project 2 用 Go、评分权重）；`proj1/`、`proj2/`、`proj2/overview/`、`proj3/`、`resources/`；`cs161.org`（200 跳转 `fa26.cs161.org`）；`su26.cs161.org` 与 `su20.cs161.org`（200 归档）；`textbook.cs161.org`（200）；Fall 2026 YouTube 播放列表链接 | 课程页、讲义、Fall 2026 YouTube 录像、在线教材、往年试卷与项目说明公开；Ed、Gradescope 提交、伯克利 VPN 教学机、Zoom 与线下考试限参与者 | 删除 “The most impressive part to me…” 与“花了整整三天”等亲历口吻及 `devided` 等拼写问题；按当前政策修正先修；按项目页拆解步骤、完成判据与易错点，但不复述漏洞利用方法；保留 Summer 2026/2020 归档与 `cs-self-learning` 中返回 404 的 `PKUFlyingPig/UCB-CS161` 不加入当前页 |
| `CSE365` | `pwn.college/cse365-f2026/`（200；模块 1–8 为 151/78/30/146/48/32/34/41，Extra Credit 24，总计 584 challenges）；`pwn.college/dojo/cse365-f2026/course/syllabus`（200；Fall 2026、Connor Nelson/Jaron Mink、8 个核心模块加 Extra Credit、3 学分至少 135 学时、Canvas lockdown browser 评测、ASU 学生限制、无教材）；`pwn.college/cse365-s2026/`（200；8 模块 524 challenges）；`pwn.college/cse365-s2025/`（200） | 课程页面、教学大纲、YouTube/Twitch 讲座与 pwn.college challenge 公开；做题与 SSH 工作区需免费账号；Canvas 测验/反思/知识检查与私有 Discord 限 ASU 学生 | 旧页把课程写成“Web 安全导论”，实际涵盖 Linux、数据/HTTP/SQL、Web、计算基础、逆向、二进制、网络与密码学；更新当前学期与归档；按三届 dojo 的 Announcements 或 Course Discord Channel 核对 Discord 频道。Fall 2026 为 `1539080464084762675`，Spring 2026 为 `1460029930757951620`，Spring 2025 为 `1328463339528913058`；按 Spring 2026 大纲说明可讨论概念，禁止分享答案代码或在网上发布解答；学习建议为权限审计、修复验证、防护配置与 TLS 复核报告 |
| `CSE466` | `pwn.college/cse466-f2026/`（200；Fall 2026，11 个模块，模块计数合计 263，页面全局统计显示 270）；`pwn.college/dojo/cse466-f2026/course/syllabus`（200；10 个内容模块、评分 70/15/15 加最多 5% 加分、检查点按半数向下取整（第 3 模块额外减两题，36 题中完成 16 题达标）、线下手写考试、期望 x86/C/Python/Linux 基础、无推荐教材、私有 ASU Discord）；`pwn.college/dojos`（200；列出 Fall 2026 11 模块 263 challenges、Fall 2025 12 模块）；`pwn.college/cse466-f2025/`（200 归档） | 课程页、教学大纲、讲座与 challenge 公开；账号用于进度与工作区；私有 ASU Discord、答疑与线下考试限 ASU 学生 | 旧 `dojo.pwn.college/cse466/` 在 2026-12-21 多次访问 20–25 秒超时，替换为 `pwn.college/cse466-f2026/` 并补 Fall 2025 归档；旧 13 模块/358 challenges 已过时；删除“一天写不出一道题”等主观叙事；学习建议限定防御验证与配置审计 |
| `MIT6.1600` | `61600.csail.mit.edu`（200，meta 跳转 `/2026/`）；`/2026/`（200；23 讲、Labs 0–5、Panopto 链接、Piazza/Gradescope 链接）；`handouts/info.pdf`（200；2026-09-09，先修 6.1200/6.1210 Python 3/6.1800、40% 实验/60% 测验、Python 3、无必选教材）；`61600-labs.csail.mit.edu/lab0..lab5.html`（各 200；Lab 0 Password cracking、Lab 1 Merkle trees、Lab 2 Bad randomness、Lab 3 Performance and side channels、Lab 4 Isolation、Lab 5 Fuzzing）；`/2023/`、`/2022/`（200 归档）；`github.com/mit-pdos/6.1600-labs` 与 `PKUFlyingPig/MIT6.1600`（200） | 课程页、讲义、课件、实验仓库与日历中的录像链接公开；匿名访问 2026 日历首个 Panopto 链接，最终为 HTTP 200 的 `/Panopto/Pages/Auth/Login.aspx` 登录页；Piazza、Gradescope 提交与线下测验限 MIT 成员 | 删除中文“你”的翻译腔与“学完你将掌握…”式宣传；核对先修与评分；保留双语教材字段及无指定教材的含义，说明课件可在课程日历中查看，并复核课程事实和 FAQ；保留六个官方实验主题，为评审指出的练习提供防御性检查与产出 |
| `MIT6.858` | `css.csail.mit.edu/6.858/`（课程历年入口）；`/2023/`（本文选用的 Spring 2023 日历，200；2023 改用 6.5660、五个 Lab、评分 55% 实验/35% 两次测验/10% 参与、无教材）；`/2024/` 和 `/2026/`（二次返工实测均为 200，标题分别为 Spring 2024 和 Spring 2026）；`/2023/general.html`（200；先修 6.1020 与 6.1800、Labs 1–5）；`/2023/schedule.html`（200，Lab 2 在 3 月 3 日提交 Part 1、3 月 10 日提交 Parts 2 和 3、3 月 17 日提交全部四部分）；`/2023/labs/lab2.html`（200，Part 4 服务端沙箱含必做练习 10–12，讲义列出 `make check-lab2` 检查）；`/2023/labs/lab1..lab5.html`（各 200；Buffer overflows、Privilege separation and server-side sandboxing、Symbolic execution、Browser security、HTTPS and WebAuthn）；`/2022/labs/lab5.html`（200；SecFS 最终实验，SUNDR）；`github.com/mit-pdos/secfs-skeleton`（200）；USENIX SUNDR 论文 PDF（200） | 课程站点、讲义、课件、论文、实验说明与日历中的录像链接公开；匿名访问 2023 日历首个 Panopto 链接，最终为 HTTP 200 的 `/Panopto/Pages/Auth/Login.aspx` 登录页；Piazza、Gradescope、Zoom 答疑与线下测验限 MIT 成员 | 删除英文“I mainly did Lab 3”与中文对应自述；纠正旧“4 Labs + Final Project / Lab5”的含混表述，区分 Spring 2023 的五个实验与 Spring 2022 的 SecFS 最终实验；修复英文 SecFS 链接指向 SUNDR 的问题；保留全部旧链接与论文链接 |
| `SEEDLabs` | `seedsecuritylabs.org/index.html`（200；2002 年起、NSF 130 万美元、1180 家机构、40+ labs）；`/labs.html`（200；SEED Labs 2.0、Ubuntu 20.04、容器）；`/labsetup.html`（200；4GB Ubuntu 20.04 VM、云主机 1 CPU/2GB、Apple Silicon 用 VMware Fusion + Ubuntu 22.04、ARM 移植中）；`Labs_20.04/{Software,Networking,Web,System,Crypto,Blockchain,Mobile}/`（各 200；9/17/5/2/8/3/2 = 46）；`Labs_20.04/Networking/DNS/`（200，网络分类有 12 个直接实验页和一个 DNS 子目录，子目录另列 5 个实验页）；`Environment_Variable_and_SetUID/` 实验页（200，附件 `Labsetup.zip`，有指导 3 小时）；`Buffer_Overflow_Setuid/` 实验页（200，附件 `Labsetup.zip`，有指导 2 小时）；缓冲区溢出实验指导 PDF 与教材章节 PDF（各 200）；`handsonsecurity.net/index.html`（200；第 3 版 2022-05，三卷）；`video.html`（200；4 门 Udemy 课程约 50 小时）；`seed-labs/seed-labs` 与 `LaPhilosophie/seedlab`（200；后者 API 显示 2023-09-28 最后推送） | 网站、实验列表、指导、环境手册、样章与 GitHub 公开；4GB 虚拟机与云搭建说明免费（云主机可能收费）；教材 Amazon 付费；视频为 Udemy 付费课程；部分区块链实验 beta、ARM 支持不完整 | 把 1050 家更新为 1180；补 SEED Labs 2.0、Ubuntu 20.04/22.04 差异与 46 个实验的七类统计；修复旧中文文件中带空格而损坏的 Software 与 handsonsecurity URL；保留 `@LaPhilosophie/seedlab` 署名与示例链接；学习建议限定防御验证与配置审计 |

## 内容与事实核对要点

- **去除亲历口吻与翻译腔：** 删除 CS161 “The most impressive part to me”/“It took me three full days”/“这门课让我印象最深刻…花了整整三天”、MIT6.858 “I mainly did Lab 3”/“这个课我主要是做了 Lab 3”、MIT6.1600 “你”式第二人称与“学完该课程你将会掌握”宣传、CSE365/466 “卡关正常/一天写不出一道题”等主观叙事；中英文按各自语言围绕课程主词重写，不逐句互译。
- **摘要与元数据：** 7 对页面首段摘要均 ≤150 字符、完整句并带句末标点，无 `...`/`…`；16 个既有指南说明或回退元数据同步重写；2 个既有指南（`MIT6.858`、`Bitcoin-Cryptocurrency`）`updatedAt` 更新为 `2026-12-21`，指南描述 ≤158 字符并保留原中英文标题与 `related`。目录、搜索索引与课程 API 摘要由相同首段生成。
- **事实更正：** Bitcoin 由“证书可能收费”更正为“所有功能免费、不颁发证书”；CS161 由“Summer 2026 当前”与“CS61A/61B/61C 先修”更正为 Fall 2026 与 CS61B/CS70/CS61C；CSE365 由“Web 安全导论/Spring 2026 当前”更正为 Fall 2026 八核心模块加分模块 584 challenges；CSE466 由“13 模块/358 challenges”更正为 11 模块（列表合计 263）并替换失效域名；MIT6.1600 补 6.1200/6.1210/6.1800 先修与 6 个实验；MIT6.858 区分 2023 五实验与 2022 SecFS；SEEDLabs 由 1050 家更正为 1180 家并补 SEED Labs 2.0。
- **防御性学习建议：** MIT6.1600 保留官方实验名称，口令、Merkle 树、随机性、侧信道和隔离练习分别采用配置审计、证明校验、缓解报告或权限检查。MIT6.858 的浏览器安全练习以同源策略和 Cookie 作用域的防御回归为验收。MIT6.1600 的 Lab 0–4 与 MIT6.858 的 Lab 4 均标明本站自拟产出。官方提交以对应学期的实验讲义为准。周计划标注为自拟。SEEDLabs 与 MIT6.858 的 Lab 1 自学步骤以阅读报告、配置检查或修复验证为验收。
- **H1/锚点/链接保留：** 14 个文件 H1 与既有 H2/H3 标题逐条保留；逐页对比基线 URL：所有有效原有 URL 均保留。例外与修正：CSE466 已失效的 `https://dojo.pwn.college/cse466/` 替换为 `https://pwn.college/cse466-f2026/` 并补 Fall 2025 归档；SEEDLabs 旧中文两个含空格的损坏地址修正为 `https://seedsecuritylabs.org/Labs_20.04/Software/` 与 `https://www.handsonsecurity.net/files/chapters/buffer_overflow_c.pdf`；CS161 保留 `cs161.org` 并补充直接当前站点 `fa26.cs161.org`；CSE365 补充 Fall 2026 Discord 频道，并保留 Spring 2026、Spring 2025 归档频道。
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

## 验证记录（2026-12-21）

基线：`origin/main` = `e60fed00a93adde377ed6108c0d8c77eb2db4610`（分支起点一致，无上游阻塞）。

实现提交：

- 正文、指南、测试与本说明：`fc5c59b51e50aa462626339ea442ae5c54249bcd`
- 派生数据：`3d57c0fccb496eed30be1f9a79d3b17fe663f47b`
- 验证对应的代码/内容 HEAD：`3d57c0fccb496eed30be1f9a79d3b17fe663f47b`（本验证记录补记提交在此之后）

所有检查在 `3d57c0fccb` 之后串行执行；检查前负载约 1.1–1.3，可用内存约 22 GiB，无并行重活或后台 AI。

### 派生数据

```text
$ npm run data:generate
> cs-courses@0.1.0 data:generate
> tsx scripts/generate-course-search-index.ts && tsx scripts/generate-course-seo-data.ts

Generated 148 course search entries
Generated SEO routes and 296 course revisions
```

核对结果：

- `src/data/generated/catalog-routes.json` 无 diff。
- `src/data/generated/course-search-index.json` 仅 7 个本卡路径条目更新（26 行增 / 26 行删），`title/titleEn/summary/summaryEn` 与页面解析结果一致；摘要完整、无省略号。
- `src/data/generated/course-revisions.json` 共 42 个条目变化：本卡 14 个文件 hash 与 `lastModified` 更新为 `2026-12-21T07:13:14.000Z`（对应内容提交 `fc5c59b` 的 `2026-12-21T15:13:14+08:00`）；另有 28 个 `essential-tools` 条目因 `git log` 解析到合并 squash 提交 `e60fed0` 的时间，`lastModified` 由 `2026-12-20T21:22:40.000Z` 等旧值改为 `2026-12-21T01:13:00.000Z`，其内容 hash 全部保持不变（自动生成，未手改）。

### 测试、类型、lint 与构建

- `npm run test:seo`：退出码 0；`# tests 202`、`# pass 202`、`# fail 0`，`duration_ms 17691.461329`；本卡新增两项测试 `ok 184`、`ok 185`。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`，`duration_ms 1540.293152`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`✓ Compiled successfully in 3.3s`；`✓ Generating static pages using 19 workers (445/445) in 13.2s`；构建后 `git status` 仅余未跟踪的 `node_modules` 符号链接（未提交）。

### 静态 HTML、本地 HTTP 与派生输出核对

- 静态 HTML（`.next/server/app/{en,zh}/course/system-security/*.html`，7 路径 × 2 语言 = 14 页）：唯一 H1 与 `course.title` 一致；`<title>` 非空且无省略号；`meta[name=description]`、`og:description`、`twitter:description` 三者一致，`og:title` 与 `twitter:title` 一致；canonical 指向对应路径；`hreflang` 含 en、zh、x-default；JSON-LD 含 `Course` 与 `WebPage` 且两者的 `description` 与 meta description 一致；14 页均含可见核对日期 `2026-12-21`，无本卡旧自述/亲历句。
- 本地 `npx next start -p 3108` 实测：14 个目标详情页全部返回 200；`/api/en/courses` 与 `/api/zh/courses` 各含本卡 7 个路径条目，`summary`/`summaryEn` 完整无省略号且无旧自述；分类页 `/en/courses/system-security`、`/zh/courses/system-security` 均返回 200；搜索 API 查询 `CSE466`、`SEEDLabs`、`MIT 6.858`、`Bitcoin` 均返回 200 并命中 `system-security`；`/api/docs` 返回 404。
- 英文构建 HTML 剩余第一人称命中仅来自 F 卡共享组件与 FAQ 模板（每页 `My learning`、`We Also Build Code By AI`，以及 `Where do I find …?` 问句中的 `I`）；中文构建 HTML 每页 1 处 `liangtangjhz` 微信注入来自 R 卡 `src/lib/markdownProcessor.ts`。本卡 14 个 Markdown 源文件及其摘要/SEO 描述/搜索索引/目录条目均无这些残留。
- 保留性审计（对比基线 `e60fed0` 的 14 个文件）：`H1 changed 0`、`Existing H2/H3 missing 0`、`Existing URLs missing 0`（排除已失效的 `https://dojo.pwn.college/cse466/` 与旧中文文件含空格损坏的 SEED 两个 URL；已在正文与本说明记录替换），输出 `ALL HEADINGS AND VALID URLS PRESERVED`。

## PR #14 首轮返工复验（2026-12-21）

- 在首轮评审版本 `0f0e4b402b6225a08ba6df99ec4d021da3d8a179` 上运行新增的三项渲染回归，分别因防御练习、录像访问说明和 SEED 附件与时长断言失败。逐项修订双语正文后，三项分别通过。
- 串行验证通过。`npm run test:seo` 205/205，`npm run test:ui` 30/30，`tsc --noEmit` 和 `npm run lint` 均退出 0，`NEXT_TELEMETRY_DISABLED=1 npm run build` 生成 445/445 页。
- 构建后核对 14 个双语详情页的可见正文、H1、元数据、canonical、语言互链与结构化数据。用 `localhost` 运行生产构建，14 个详情页、2 个分类页、2 个课程 API 与按语言发起的 14 次搜索均返回 200，目录和搜索均覆盖本卡七门课程。课程 API 摘要与生成索引一致，`/api/docs` 保持 404。
- 对比首轮评审版本，生成的搜索索引和目录路由无差异。六个有正文修订的双语文件更新了内容哈希和提交日期。重新生成后，三个派生文件均与提交一致。

## PR #14 二次返工复验（2026-12-21）

- `234c095` 将 SEED Labs 和 MIT 6.858 Lab 1 的双语自学任务改为阅读报告、配置检查或修复验证，保留官方主题和来源。课程指南同步更新。
- `e764f0d` 将 MIT 6.858 双语正文和指南指向选用的 Spring 2023 归档。匿名访问 2023、2024、2026 日历均返回 HTTP 200，学期标注与各自路径一致。Panopto 播放登录说明保留。
- `5a2e970` 给 MIT 6.1600 Lab 0–4 和 MIT 6.858 Lab 4 的自学产出逐项标明归属，并说明官方提交以各实验讲义为准。
- 三项新增回归在二次评审版本 `19a535d` 上分别因对应问题失败。逐项修复后全部通过。完整检查在 `cdc2974` 上串行跑完。SEO 269/269，UI 30/30，TypeScript 与 lint 均通过，生产构建生成 445/445 页。构建仍提示 Next.js 的 `middleware` 命名已弃用。
- 本地生产服务验证 14 个中英文详情页正文与元数据、2 个分类页、2 个课程 API 和 14 次按语言发起的搜索。所有目标路径返回 HTTP 200，搜索命中预期课程，课程 API 摘要与生成索引一致。`/api/docs` 保持 404。Chromium 在 390px 视口下检查了全部 14 个详情页，页面宽度未溢出。
- `032a4b4` 合入包含 #11 的主线 `c795bff`。`cdc2974` 更新六个双语内容文件的哈希与 Git 提交时间。数据生成后共有 148 条搜索记录及 296 条课程修订记录。系统安全之外的搜索与修订数据与主线一致。生产构建重新生成数据后无差异。相对该主线，PR 仍覆盖原有 19 个文件。

## PR #14 第三轮返工复验（2026-12-21）

- `e31bba1` 按 MIT 6.1600 Lab 5 讲义第 82、112、168–172 行纠正双语提交说明。列明修复后的 `msgpacker.py`、实现的 `codec.py` 及讲义要求附带的测试材料，注明课程不提供测试用例。第 7 周和自拟练习分别保留阅读报告及已知修复的回归验证。
- `9e8ee47` 将 MIT 6.858 Spring 2023 Lab 1 的报告和配置检查明确标为本站自学。官方分阶段提交仍以讲义为准，核对位置为第 734、906 行。
- 两项针对性渲染回归在 `346923f` 的原正文上均失败，修复后均通过。测试覆盖两种语言的 Lab 5 提交说明与自学范围，以及 Lab 1 自学产出的归属。
- `b23d61a` 重新生成四份正文的修订记录，逐条核对内容哈希及 Git 提交时间。搜索索引和目录路由无变化。系统安全之外的派生数据与主线 `c795bff` 一致，生产构建再次生成数据后无差异。
- 串行验证全部通过。SEO 270/270，UI 30/30，TypeScript 和 lint 均退出 0，生产构建生成 445/445 页。构建仍有既存的 Next.js `middleware` 弃用提示。
- 本地生产构建复验 14 个双语详情页、元数据及两项更正后的可见正文。2 个分类页、2 个课程 API 和 14 次按语言发起的搜索均通过，课程 API 摘要与生成索引一致，`/api/docs` 仍返回 404。14 页在 Chromium 的 390px 视口下均无横向溢出。相对 `c795bff` 的复审范围仍为 PR #14 全部 19 个文件。

## PR #14 第四轮返工复验（2026-12-21）

- `798a409` 修订 CSE365 双语资源汇总。复核 [Spring 2026 大纲](https://pwn.college/dojo/cse365-s2026/course/syllabus) 的 Course Communication、Getting Help 与 Academic Integrity。可讨论课程概念，禁止分享解题代码或在网上发布解答。删除前两题例外及秋季收紧的说法。
- `2ce80fc` 修订 CSE466 双语检查点说明。复核 [Fall 2026 大纲](https://pwn.college/dojo/cse466-f2026/course/syllabus) 的 Module Scoring 和 Module 3 脚注，并在 [Fall 2026 dojo](https://pwn.college/cse466-f2026/) 确认 Reverse Engineering 有 36 题。通则为半数向下取整，第 3 模块再减两题，检查点达标线为 16 题。
- 两个问题各有中英文渲染回归。四条在评审版本 `d9c23b6` 的正文上均因对应问题失败，修复后全部通过。
- 两项正文提交后重新生成派生数据。四份正文的 SHA-256 及 Git 提交时间逐条匹配修订记录。148 条搜索记录与目录路由无变化，296 条修订中仅有四条更新。系统安全以外的派生数据与主线 `c795bff` 一致。
- 串行运行 SEO 274/274、UI 30/30、TypeScript、lint 及生产构建 445/445，全部通过。构建仍提示 Next.js 的 `middleware` 文件命名已弃用。
- 本地生产服务复验 14 个双语详情页的可见正文、元数据和 HTTP 响应，另验 2 个分类页、2 个课程 API 和 14 次双语搜索。14 页在 Chromium 的 390px 视口下无横向溢出。`/api/docs` 保持 404。复审范围仍为相对 `c795bff` 的全部 19 个文件。

## PR #14 第五轮返工复验（2026-12-21）

- `1b21e3b` 按 ASU 三届官方 dojo 的公告或课程频道修正 CSE365 双语资源。Fall 2026、Spring 2026、Spring 2025 分别对应频道 `1539080464084762675`、`1460029930757951620`、`1328463339528913058`。
- `847364e` 按 Spring 2023 日历和讲义修正 MIT 6.858 Lab 2 双语说明。3 月 3 日和 3 月 10 日是阶段提交，3 月 17 日最终提交覆盖四部分。最终检查对照讲义的全部要求，包含 Part 4 服务端沙箱和必做练习 10–12，并使用 `make check-lab2`。
- `549f367` 将 SEED Labs 双语概述和官方实验汇总统一为七类 46 个实验页面。网络分类的 17 个实验包括 12 个直接列出的实验和 DNS 子目录下的 5 个实验。
- 三个问题各有两条渲染回归。六条在评审版本 `e11f98e` 的旧正文上失败，在修订后通过。
- 正文提交后重新生成数据。296 条修订记录中仅六条更新，SHA-256 与 Git 提交时间逐条匹配。148 条搜索记录和目录路由无差异，#11 合入的主线派生数据保持不变。
- 串行通过 SEO 280/280、UI 30/30、TypeScript、lint 和生产构建 445/445。构建仍有既存的 Next.js `middleware` 弃用提示。回环地址上的生产服务复验通过，覆盖 14 个双语详情页的正文与元数据、2 个分类页、2 个课程 API 和 14 次按语言发起的搜索。Chromium 在 390px 视口下检查了全部 14 页，均无横向溢出。`/api/docs` 仍返回 404。复审范围为相对 `c795bff` 的全部 19 个文件。

## PR #14 第六轮返工复验（2026-12-21）

- `2c8b6df` 按 [CS161 Project 2 政策](https://fa26.cs161.org/proj2/policies/) 的评分表和各检查点说明重排中英文项目流程。先完成规格测验与设计文档检查点，再实现 Go 函数并完成测试检查点。最终交付核对设计文档、测试覆盖率与代码。
- `7402678` 按 [CS161 Project 3 交付要求](https://fa26.cs161.org/proj3/deliverables/) 区分个人实例计分和报告。每位学生各自实例记录八项时间戳并自动计 70 分。Gradescope 只收第 3–8 项的报告，计 30 分。结对时由一人上传并标记搭档。
- `28484ea` 将 Bitcoin 第 2 周材料改为模块视频和课程列出的教材，第 8 周改为三个编程作业的复盘。[Coursera 公开目录](https://www.coursera.org/learn/cryptocurrency) 的模块 2 展开后只列五个视频。
- 六条新增双语渲染回归在 `63b7732` 的旧正文上均因对应断言失败。三项修订后各有两条通过。测试进程使用独立临时 Git 全局配置，禁用系统配置并清除继承的 Git 环境变量。
- 正文提交后重新生成派生数据。296 条修订中只更新四条，SHA-256 与 Git 提交时间逐条匹配。148 条搜索记录及目录路由无差异，系统安全类别以外的派生数据与 `c795bff` 一致。
- 串行通过 SEO 286/286、UI 30/30、TypeScript、lint 和生产构建 445/445。构建仍提示 Next.js 的 middleware 文件命名已弃用。回环地址上的生产服务复验 14 个双语详情页、2 个分类页、2 个课程 API 和 14 次按语言发起的搜索。14 页在 Chromium 的 390px 视口下均无横向溢出，`/api/docs` 保持 404。复审范围为相对 `c795bff` 的全部 19 个文件。

## PR #14 第七轮返工人工复核（2026-12-21）

逐对比对正文与上方官方来源事实表。原英文概述曾和中文按近似顺序陈列学期、主题和资源，多数自拟练习也逐句对应。本轮将概述和自拟练习按英语读者查阅资料、开展检查和提交证据的需要重新组织。保留两语共同的每周主题和产出标签，便于对照同一自学计划。

| 页面 | 英文概述的叙述顺序 | 自拟练习的复核结果 |
| --- | --- | --- |
| Bitcoin-Cryptocurrency | 先说明免费访问、证书和教材版本，再用 11 个模块交代知识脉络 | 从钱包恢复情境切入，用验证记录说明日志为何要查整条链，用表格记载共识假设、失效情形与安全性和活性。三项产出均保留 |
| CS161 | 先列可用资料与身份限制，再把先修和评分放在课程内容旁，最后交代教学时间 | 配置审计写成期望值和实测值对照表。补丁报告只复核已有证据，第六周同样以已知修复与现有回归结果为依据 |
| CSE365 | 先说明公开学习入口，再交代 ASU 的考核和学时，最后拆解 584 道题 | 权限、编译加固和 TLS 练习围绕实际证据展开。Web 练习和第三周只比较示例中已记录的修复与现有回归结果 |
| CSE466 | 先讲背景和访问权限，再区分模块合计与站点总数，授课和评分另列 | 按内核配置、沙箱权限、二进制加固和竞态验证组织。分别记录配置状态、运行时权限理由、命令输出、已有修复与回归结果。第六周只交验证报告 |
| MIT6.1600 | 从历年公开日历和播放权限切入，把实验主题与选课要求分开 | 证书清单用失败情形组织，编解码器报告保留修复行为与合法输入结果两类证据 |
| MIT6.858 | 先交代选用 2023 归档和论文，再区分两年 Lab 5，评分和受限入口另列 | 威胁模型先交代需要更新的架构假设，缓解报告保留防御措施和拒绝行为的证据 |
| SEEDLabs | 先说明环境选择，再按单独实验页核对七类统计，最后交代教材和视频 | 配置审计对照期望值和实测值。修复报告保留合法行为覆盖和结果 |

- 第一项的 12 条双语渲染回归在 `e7f08a1` 的旧正文上均失败，在 `58c90a7` 上均通过。
- 第二项的 9 条渲染回归在旧英文正文上均失败。断言覆盖概述分段、两语关键事实和产出，以及评审点名的两组英文练习的具体证据要求。是否独立组织文案以逐页人工比对为准。
- `a58bc74` 保留三页英文改写中的具体易错提醒，分别指出价格预测不能作为协议安全证据、权限审计容易漏查默认安装中的服务账号、构建产物的加固状态需要实测。SEO 首跑的易错点断言失败，补齐提醒后原断言通过。
- 正文提交后重新生成派生数据。296 条修订中仅更新本轮改过的 10 条，逐条核对 SHA-256 和提交时间。148 条搜索记录与目录路由均无差异，系统安全类别以外的派生数据与 `c795bff` 一致。
- 在隔离 Git 配置后串行通过 SEO 307/307、UI 30/30、TypeScript、lint 和生产构建 445/445。生产构建保留既有的 Next.js `middleware` 弃用提示。复验本地生产服务的 14 个双语详情页、2 个分类页、2 个课程 API 及 14 次按语言发起的搜索。14 页在 Chromium 390px 视口下均无横向溢出，`/api/docs` 保持 404。复审覆盖相对 `c795bff` 的完整 19 个文件。

## PR #14 第八轮资源区复核（2026-12-21）

以留存的上游固定版本 `ea99fb1` 快照逐行比对。MIT6.1600 的英文和中文教材说明分别匹配上游第 19 和 17 行。MIT6.1600 和 SEEDLabs 的英中个人资源说明在忽略列表标记、空白和链接格式后也各自匹配上游原句。

- 教材字段保留无指定教材的含义，课件说明指向课程日历。四处个人资源说明改为直接标示自学资料及作者的链接，保留 @PKUFlyingPig、@LaPhilosophie 和原仓库地址。解析器及既有 FAQ 和链接断言保持原样。
- 六项双语渲染回归在 `c87dae6` 的正文上全部失败，在 `cf902fc` 上全部通过。MIT6.1600 的两种语言均将教材识别为不可用，且 FAQ 未生成教材条目。
- 正文提交后重新生成派生数据。296 条修订中只有四篇改动正文的 SHA-256 和提交时间变化，均与正文提交一致。148 条搜索记录和目录路由逐字节一致。
- 隔离 Git 配置后串行通过 SEO 313/313、UI 30/30、TypeScript、lint 和生产构建 445/445。生产构建仍有既有的 Next.js middleware 弃用提示。生产预渲染和本地服务均核对两门课双语资源区，并通过全部 14 个详情页、2 个分类页、2 个课程 API、14 次按语言搜索及 390px 移动布局复验。复审范围为相对 `c795bff` 的完整 19 个文件。

## PR #14 第九轮 Lab 3 复核（2026-12-21）

- MIT 6.858 双语页保留 Spring 2023 Lab 3 的官方主题「符号执行」和归档入口。详情页原先将工具实现与评测作为练习和完成判据。本站自学产出改为阅读报告，依据课程示例解释分支覆盖的局限及路径数量增长。官方提交仍以对应讲义为准。
- 两项回归沿用详情页的 `loadCourse` 和 `markdownToHTML` 路径，核对英中 Lab 3 列表项的官方主题和本站产出，并确认旧实现及评测要求已移除。两项断言在 `ec0f58f` 的正文上均失败，修订后均通过。

- 正文提交 `5088b64` 后重新生成派生数据。296 条修订记录中只有两条更新，SHA-256 和 Git 提交时间均与对应正文一致。148 条搜索记录和目录路由逐字节一致。
- 隔离 Git 测试配置后串行通过 SEO 315/315、UI 30/30、TypeScript、lint 和生产构建 445/445。生产构建仍有既有的 Next.js middleware 弃用提示。核对 14 个预渲染详情页及其本地 HTTP 响应、2 个分类页、2 个课程 API 和 14 次按语言搜索。两种语言的 Lab 3 在预渲染与本地 HTTP 中均显示阅读报告。完整复审范围仍为相对 `c795bff` 的 19 个文件。

## PR #14 第十轮 Lab 1 周计划复验（2026-12-21）

- `6101a63` 修订 MIT 6.1600 双语第 2 周。先前的周计划沿用官方 Lab 1 的完成与整套检查要求。Fall 2026 讲义已提供树构造代码，完整实验也超出证明校验的范围。第 2 周现与本页项目区一致，明确为本站自拟的包含证明校验练习，要求记录有效证明通过和无效证明被拒绝的结果。项目区、官方资料链接及渲染逻辑保持原样。
- 两条回归沿用详情页的 `loadCourse` 与 `markdownToHTML` 路径，检查英中第 2 周的练习归属和验证记录。两条在评审版本 `0961fb6` 的旧正文上均失败，修订后均通过。
- 正文提交后运行 `npm run data:generate`。296 条修订中只有 MIT 6.1600 双语记录更新，正文 SHA-256 和 Git 提交时间均匹配。148 条搜索记录和目录路由逐字节一致。
- 串行通过 SEO 317/317、UI 30/30、TypeScript、lint 和生产构建 445/445。构建仍有既有的 Next.js `middleware` 弃用提示。生产预渲染和本地 HTTP 均核对双语第 2 周正文，复验覆盖 14 个详情页及元数据、2 个分类页、2 个课程 API 和 14 次按语言搜索。`/api/docs` 保持 404。本轮复审覆盖相对 `c795bff` 的全部 19 个文件。

## 回滚

回滚本卡时撤销 14 个目标 Markdown、`src/data/course-guides.ts` 中 2 个同路径指南更新、`tests/seo.test.ts` 的本卡断言及本说明，并基于回滚后的正文重新运行 `npm run data:generate` 核对 `course-revisions.json`、`course-search-index.json` 与 `catalog-routes.json`，保留其他卡片结果。
