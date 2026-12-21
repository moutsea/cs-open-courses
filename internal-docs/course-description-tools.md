# 自学工具文章双语清理（C12 essential-tools）

核对日期：2026-12-21。任务卡 `f8628e8d-1e9e-46df-89bb-b5143c7e626f`，登记基线 `origin/main` 为 `5852ac343ad65b4770442e432fa8a147c4858d91`。卡面 2026-12-21 04:29 已解除对 C11 的依赖，本卡按原子卡在最新 `main` 上独立开发、验证与交付，不等待上游，也不合并或部署。

范围仅限 `course-content/{en,zh}/essential-tools/` 的 14 对文章（`CMake`、`Docker`、`Emacs`、`GNU_Make`、`Git`、`GitHub`、`LaTeX`、`Scoop`、`Vim`、`information-retrieval`、`thesis`、`tools`、`vpn`、`workflow`）。未改其他目录课程、通用 FAQ、页面模板、解析器、标题策略或更新流程；未增加 `course-guides.ts` 条目（工具文章不是有学期与项目的课程，不套用课程指南结构）。

## 对照来源

- 上游底本：README 署名的 [cs-self-learning](https://github.com/pkuflyingpig/cs-self-learning/) 仓库 `docs/必学工具/` 下同名中英文文件（2026-12-21 从 `master` 获取核对）。本仓库已有的链接修正（如 Git 的 build-your-own-x/project-based-learning 地址、菜鸟/PDF 链接等）继续保留。
- 一手资料与官方文档（2026-12-21 实际访问核对）：
  - CMake：[Official CMake Tutorial](https://cmake.org/cmake/help/latest/guide/tutorial/index.html)、CMake 官网简介。
  - Docker：[Docker 官方文档](https://docs.docker.com/)、[Get started](https://docs.docker.com/get-started/)、[rubber-docker](https://github.com/PKUFlyingPig/rubber-docker)、KodeKloud 课程页。
  - Emacs：[GNU Emacs 官网](https://www.gnu.org/software/emacs/)、[Evil](https://github.com/emacs-evil/evil)、[Mastering Emacs 入门](https://www.masteringemacs.org/article/beginners-guide-to-emacs)、[awesome-emacs](https://github.com/emacs-tw/awesome-emacs)。
  - GNU Make：[GNU Make 手册](https://www.gnu.org/software/make/manual/make.html)、[如何写 Makefile](https://seisman.github.io/how-to-write-makefile/overview.html)。
  - Git：[Pro Git](https://git-scm.com/book/en/v2)、[Missing Semester 版本控制](https://missing.csail.mit.edu/2020/version-control/)、[Learn Git Branching](https://learngitbranching.js.org/)、[Write a Git from scratch](https://wyag.thb.lt/)、Chris Beams 提交信息文章、尚硅谷视频。
  - GitHub：[GitHub 官方文档（en）](https://docs.github.com/en/get-started)、[中文](https://docs.github.com/zh/get-started)、[HelloGitHub](https://hellogithub.com/)、[开源协议说明](https://www.runoob.com/w3cnote/open-source-license.html)。
  - LaTeX：[The LaTeX Project](https://www.latex-project.org/about/)、Overleaf 三篇入门、安装指南、TeX Live 指南、lshort、latex-talk、liam.page 入门文档。
  - Scoop：[Scoop 官方仓库](https://github.com/ScoopInstaller/Scoop)、[Install 前置要求](https://github.com/ScoopInstaller/Install#prerequisites)、Install README、[Quick Start wiki](https://github.com/ScoopInstaller/Scoop/wiki/Quick-Start)、Java bucket 的 `ojdkbuild8.json`、Main/Versions 仓库。
  - Vim：[Missing Semester 编辑器](https://missing.csail.mit.edu/2020/editors/)、vim-galore 中文版、Learn Vim Script the Hard Way、[xremap](https://github.com/xremap/xremap)、原键盘映射链接。
  - information-retrieval：原脚注（知乎文章）、[GitHub 高级搜索](https://github.com/search/advanced)、GitHub 查询语法、百度/Bing 高级搜索说明、[Searchcode](https://searchcode.com)、[一行代码](https://www.alinecode.com)，以及各搜索引擎操作符通用说明。
  - thesis：北京大学研究生[论文格式要求](https://github.com/PKUFlyingPig/Thesis-Template/blob/master/%E5%8C%97%E4%BA%AC%E5%A4%A7%E5%AD%A6%E7%A0%94%E7%A9%B6%E7%94%9F%E5%AD%A6%E4%BD%8D%E8%AE%BA%E6%96%87%E5%86%99%E4%BD%9C%E6%8C%87%E5%8D%97.pdf)、[Word 模板](https://github.com/PKUFlyingPig/Thesis-Template/blob/master/%E8%AE%BA%E6%96%87%E6%A8%A1%E7%89%88.docx)、B 站半小时教程。
  - tools：原清单 178 个外部 URL 去重核对；新增到英文页的 `sqlable.com` 与中文页既有的 `sqlable` 对齐并返回 200。
  - vpn：[WallessPKU](https://wallesspku.space/) 返回 301 跳转至登录页。
  - workflow：@HardwayLinka 贡献署名保留；工具名与示例图沿用；EN 中损坏的跨行图片地址 `https://cdn.sspai.com/2022/10\n\n/11/07e97f372850054958d4961a3787a93f.png` 已合并为同一地址；ZH 使用的 `s2.loli.net` 图片均返回 200，EN 的 `cdn.sspai.com` 在本环境 TLS 连接失败（未据此编造可用性结论，保留原图地址）。

## 逐页改动与人工复核

各页均以同一个主题词重写，不逐句翻译、不替换人称抄写；保留原 H1（`workflow` 仍无 Markdown H1，沿用原文件夹标题回退）、原路径、原有 H2/H3 锚点（仅 3 个含第一人称的标题改为第三人称：EN thesis 的 `Why I Wrote This Tutorial`、EN Scoop 的 `Why Can't I Find Java 8?` 与 `How Do I Install Python 2?`、ZH Scoop 的 `我需要安装 python2 该如何操作？`），并在每页新增 `Description`/`简介` 概述段与可见核对日期；补充各页具体的实操检查点与避坑。

| 路径 | 主要改动 | 保留与核对要点 |
| --- | --- | --- |
| `essential-tools/CMake` | 改写为构建系统生成器的客观说明，说明配置/生成/构建流程，补充最小工程检查点与缓存/生成器避坑。 | 保留官方 Tutorial、SJTU IPADS 视频与“先学 GNU Make/Makefile”建议；官方 Tutorial 与视频均返回 200。 |
| `essential-tools/Docker` | 用镜像/容器/宿主内核解释环境复现，去除“像我一样造轮子”等自述；补构建、持久化、挂载权限检查点。 | 保留 docker.com、官方文档、rubber-docker、KodeKloud 链接；核对官方文档及容器概览；未改动原链接语义。 |
| `essential-tools/Emacs` | 改写为 Emacs Lisp 扩展与键盘驱动说明，去掉“统计显示多数人…”等无来源断言；补教程、配置与键位映射检查点。 | 保留 evil、Mastering Emacs、awesome-emacs、中文教程（403 为站点反爬）与 [Vim](Vim.en.md) 内链；H2/H3 锚点不变。 |
| `essential-tools/GNU_Make` | 以多文件 C 项目增量构建为主线重写，去掉 hello world 代入式叙事；补 Tab、`.PHONY`、头文件依赖检查点。 | 保留 seisman 文档（EN 原为损坏的 `[document] (url)` 写法，修正为标准链接，URL 不变）；未改命令语义。 |
| `essential-tools/Git` | 以分布式版本控制与数据模型为主线，去除“给大佬跪了”等口吻；补充临时仓库练习与危险命令避坑。 | 保留全部 6 步资料与所有外链；Pro Git/Missing Semester/Learn Git Branching 等返回 200；Commit 教学链接沿用仓库已修正地址。 |
| `essential-tools/GitHub` | 改写托管平台与协作社区说明，去掉求 star、自称“这本书”和微信公众号表述；补 PR 流程、许可证、密钥安全提示。 | 保留官方教程中英文及 HelloGitHub、开源协议链接；移除“微信公众号”，未出现微信号或引流。 |
| `essential-tools/LaTeX` | 以 TeX/LaTeX 论文排版与内容格式分离重写，去除对开发者的夸大和第一人称引语；补公式引用、中文引擎与日志检查点。 | 保留 Overleaf 三篇教程、安装指南、TeX Live、lshort、latex-talk、liam.page 等全部链接；Papadimitriou 改为“计算机科学家”，避免错误机构归属；引语改为第三人称转述。 |
| `essential-tools/Scoop` | 以 Windows 包管理器重写，纠正为 PowerShell 5.1+/Win10/Server 2016+ 及旧系统 WMF 5.1 的要求，补充自定义 ASCII 安装目录、`scoop checkup`、下载失败与 Java 8/Python 2 说明。 | 保留 3 段 PowerShell 代码块及相关全部命令语义，测试校验 3 个代码块与全部 H2 对应；Q&A 中带 I/我的标题改为第三人称；核对 Install README 与 Quick Start。 |
| `essential-tools/Vim` | 以模态编辑、键盘效率与插件生态重写，去除“我认为/我花了几周/相信我”；补充 `vimtutor`、`:help`、`:q!` 与最小配置避坑。 | 保留 Missing Semester、vim-galore 中文版、`vimtutor`、`.vimrc`、Learn Vim Script、PowerToys/AutoHotkey/Karabiner-Elements/xremap 与全部键位链接（Linux 原 jianshu 链接保留）；核对 `xremap` 返回 200。 |
| `essential-tools/information-retrieval` | 全文按实用检索主题重写：文档优先、搜索引擎三阶段、英文检索、关键词提炼/替换、高级语法、GitHub 搜索、百度定位、代码搜索与安全/版本核对检查点；删除“我的理解”“我会…”等自述。 | 保留全部外部来源链接、v1 GitHub 查询示例语义、原小节标题锚点与脚注；修正 ZH 脚注命名为 `[^1]`（原 `[^ 1]` 不解析）；EN `stars(fork)` 语法改为有效的 `stars:>100`/`forks:>=10` 并标明 `size` 单位为 KB；补充 `Search Habits` 小节以隔离 EN 概述摘要，ZH 新增 `简介` 并保留 `前言` 锚点。 |
| `essential-tools/thesis` | 改写为三步 Word 论文排版流程，去除 2022 年个人毕业叙事与“学术垃圾”口吻；补格式清单、分节页码、交叉引用与最终 PDF 检查点。 | 保留北大论文格式要求 PDF、Word 模板、B 站半小时教程；EN 标题从 `Why I Wrote This Tutorial` 改为 `Why This Guide Exists` 以清除第一人称；ZH 保留 `为什么写这份教程`；模板免责声明改为中性说明。 |
| `essential-tools/tools` | 全清单描述改为客观功能说明：去掉“女神向你挥手”、求 star、手把手教程口吻，改掉含第一人称的产品名 `MSDN, I Tell You`/`MSDN,我告诉你` 为“MSDN 系统镜像站/Windows image archive”；统一提示站点可用性与版权/许可核对；EN 补 `sqlable` 与 ZH 对齐。 | 保留原清单全部 URL，并为英文页补齐与中文页一致的 `sqlable.com`；逐页 URL 对比保留完整基线 URL（原 178 个去重 URL 中含 1 个因 EN workflow 换行断裂的 `https://cdn.sspai.com/2022/10`，已修正为完整图片地址）；核对：多数站点 2xx，`z-epub.com` 返回 404，`sci-hub.se`/`libgen.is`/`z-library.rs`/`alinecode.com`/`utorrent.com`/`sustech-application.com` 等在本环境超时或连接失败，部分站点（知乎、StackOverflow、os-wiki 等）返回 403 反爬；清单说明已提示可用性变化，未删除原有来源。 |
| `essential-tools/vpn` | 保留 H1 与外部链接，改写为第三方登录入口索引及可用性/合规声明，删除“与本人毫无关系”的戏谑自述。 | 保留 `https://wallesspku.space/`（301 到登录页）；新增 `Link`/`链接` 小节存放链接与说明，职责边界写清“本站不托管也不维护”。 |
| `essential-tools/workflow` | 保留 @HardwayLinka 署名与原有章节锚点，重写为第三人称的方法论：信息源层级（源代码>官方文档>英文书>英文博客>中文博客）、Obsidian 选择理由、格式转换、Cubox/RSS、Quicker+Saladict、Language Reactor、Media Extended、Annotator、Anki；删除笔记本型号、个人习惯等亲历细节；补资源核对与可用性说明。 | 保留全部 15 张原图（EN 损坏跨行 URL 已修复；ZH 图片 200，EN `cdn.sspai.com` 本环境 TLS 失败仅记录）、sspai/juejin 延伸阅读链接与所有 H2/H3 锚点；新增 `Description`/`Overview`（ZH `简介`/`概述`）以提供完整摘要。 |

## 自动与人工检查

- 逐篇扫描中英文公开正文、页面文字、Description/简介摘要、`getCourseSeo`、`Course`/`WebPage` 结构化数据、OG/Twitter 元数据、搜索索引与 `/api/{locale}/courses` 目录输出，确认英文第一人称（I/me/my/mine/we/us/our 等）、中文第一人称（我/咱/笔者/本人/亲测）、旧自述句（如 `I took the version`、`as I understand`、`Why I Wrote`、`我的理解`、`我的学院`、`我当时`）及微信号/加微信/公众号/liangtangjhz 引流均零命中。
- 人工排除的误报：`en-us` 等 URL 片段、代码标识符、`build-your-own-x`/`Write a Git from scratch` 等产品/项目名（后者链接文字已改为第三人称，URL 不变）；`Modern Vim: Craft Your Development Environment...` 为原书书名；中文“迷你”不再使用（改为“小型 Docker 运行时”）。
- 原外部链接逐页做 URL 集合对比：基线去重 178 个 URL 中仅 EN workflow 的跨行断裂地址 `https://cdn.sspai.com/2022/10` 被合并修复为 `https://cdn.sspai.com/2022/10/11/07e97f372850054958d4961a3787a93f.png`，其余完整基线 URL 全部保留；新增 `https://github.com/ScoopInstaller/Java`（Scoop Java 8 问答来源）及英文 tools 的 `sqlable.com`（与中文页对齐）。内部链接 `Emacs -> Vim` 继续由 `tests/course-links.test.ts` 覆盖。
- 回归测试加入 `tests/seo.test.ts`：覆盖 14 对文章的 H1、可见正文、描述摘要与元数据/结构化数据、canonical 与语言互链、搜索索引与目录输出、核对日期及禁用自述/引流扫描。

## 派生数据流程

正文与测试提交后执行 `npm run data:generate`（未手改生成文件），检查 `src/data/generated/course-revisions.json` 仅更新本卡 28 个文件的 hash/lastModified（lastModified 来自提交时间的 Git 历史），`course-search-index.json` 仅更新本卡 14 个条目且描述/摘要无旧自述，`catalog-routes.json` 无变化。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- R 卡范围：`src/lib/markdownProcessor.ts` 仍在中文“课程资源”标题后注入 `liangtangjhz` 推广；本卡 14 对文章没有该标题，渲染正文不触发，但其他课程页仍受影响。
- F 卡范围：公共 FAQ/分类指南、关于页/学习入口等共享文案；本卡未改。
- C01–C11 范围：其他目录课程正文中尚未清理的第一人称与旧自述；本卡仅处理 `essential-tools`，未改动其他目录。

## 验证记录

验证日期：2026-12-21。基线 base：`5852ac343ad65b4770442e432fa8a147c4858d91`。验证对应的功能提交：正文/测试/说明 `a0b354e6e1d106372fd95fdbcd99ef6cb8f5f886`，派生数据 `840a8356b19237de1ae0fdb00c096429203cce72`；最终 head 见 PR 记录（本文件的结果补记提交在其后）。

- `npm run test:seo`：`# tests 180`、`# pass 180`、`# fail 0`（含本卡新增 `tests/seo.test.ts` 用例）。
- `npm run test:ui`：`# tests 30`、`# pass 30`、`# fail 0`。
- `npm run test:gaps`：`# tests 124`、`# pass 124`、`# fail 0`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `npm run build`：退出码 0，生成 28 条 essential-tools 课程静态页与中英文分类页；构建后 `git status` 干净（`build` 内的 `data:generate` 未产生额外变更）。
- 派生数据核对：`course-revisions.json` 仅 28 个 essential-tools 文件键变化，`lastModified` 来自正文提交时间 `2026-12-20T21:22:40.000Z`（即本地 2026-12-21）；`course-search-index.json` 仅 14 个 essential-tools 条目变化（摘要由空变为新概述，描述同步更新）；`catalog-routes.json` 与生成前逐字节一致。
- 构建 HTML 逐页核验（28 页，`CHECKED=28 FAILURES=0`）：每页 `<title>`、meta description、OG/Twitter description、canonical、3 个语言互链、唯一 H1、JSON-LD `WebPage.name/description/url`、`Course.name/description/url` 相互一致；article 可见正文无第一人称/旧自述/微信号/引流。`next start -p 3100` 实际 HTTP 请求：`/course/essential-tools/{information-retrieval,Scoop,vpn}` 与中文对应页均 200；`/zh/courses/essential-tools` 200；`/api/{en,zh}/courses` 200 且 essential-tools 各 14 条、描述与摘要均通过扫描；`/api/search?q=information%20retrieval&locale={en,zh}` 200 返回本卡更新后的条目。
- 内部文档隔离：`public/`、`course-content/`、`.next/server/`、`.next/static/` 未检出 `course-description-tools.md` 文件名或正文内容；构建路由表无 `/api/docs`；文档仅位于根目录 `internal-docs/`。

### 第二轮返工复核（2026-12-21）

- Scoop 中文页的说明和代码注释统一使用 `-ScoopDir`，与原安装命令一致。将 [官方安装脚本](https://raw.githubusercontent.com/ScoopInstaller/Install/master/install.ps1) 的参数声明复制到隔离脚本，仅打印绑定结果。PowerShell 7.4.20 下，双横线把 `--ScoopDir` 绑定给 `ScoopDir`、把 `C:\Scoop` 绑定给 `ScoopGlobalDir`。单横线把 `C:\Scoop` 绑定给 `ScoopDir`，且未设置全局目录。中文渲染用例修前 0/1、修后 1/1，双语代码块保真用例也通过。

- workflow 双语页移除 Cubox 的固定容量数字，改链 [中文定价页](https://cubox.pro/pricing/) 和 [英文定价页](https://cubox.cc/pricing/)，并保留定期处理收藏的建议。核对时两页均列出免费容量为 200 条。渲染用例的两个语言分支修前均因 100 条失败，修后均通过，并验证各自的官方链接。

- tools 双语页保留 HelloGitHub 的名称与链接，将上游同文改为选择练手项目的操作建议，先从仓库 README 核对安装步骤，再试跑示例。与上游两个 Markdown 条目逐行对照确认修前完全相同。渲染用例的两个语言分支修前均因原句失败，修后均通过，且链接保持不变。

全量复验覆盖原基线至返工后的 14 对文章。相对二次评审 HEAD `fbd68ff975ce4c7b79e72224b2d46a28beb3a6d5`，构建重生成的 `course-revisions.json` 仅更新中文 Scoop、双语 workflow、双语 tools 五条记录，哈希均与对应文件匹配。`course-search-index.json` 和 `catalog-routes.json` 逐字节不变，Git 的浅克隆摘要也保留。

- `npm run test:seo` 通过 190/190（包含两组双语子测试），`npm run test:ui` 通过 30/30，`npm run test:gaps` 通过 124/124。
- `tsc --noEmit`、`npm run lint` 和 `npm run build` 均成功，构建后无派生文件差异。
- 静态 HTML 核对 28/28，覆盖可见正文、核对日期、H1、canonical、语言互链及结构化数据。本地 HTTP 核对 Scoop、workflow、tools 双语页面，6/6 返回 200 并通过正文断言。
- 本轮差异通过 `git diff --check`。全卡检查按原样接受英文 CMake 页在二次评审前已有的 CRLF 行尾，文件未改动。

### 第三轮返工复核（2026-12-21）

- Docker 双语检查点将删除范围明确为容器可写层，并说明普通 `docker rm` 默认保留匿名卷。核对 [Docker 卷文档](https://docs.docker.com/engine/storage/volumes/#named-and-anonymous-volumes)与 [Postgres 16 镜像定义](https://github.com/docker-library/postgres/blob/master/16/bookworm/Dockerfile#L195)。用本机已有的 `postgres:16-alpine` 隔离验证，在其声明的数据卷和容器可写层中各写一个标记。普通 `docker rm` 后重新挂载原匿名卷，卷内标记仍在，新容器中没有可写层标记。测试资源已清理。正文渲染断言修前两种语言均失败，修后均通过。

- Scoop 双语页在添加 versions bucket 的示例前补充 Git 前置步骤。PowerShell 7.4.20 隔离执行 [Scoop 的 `add_bucket`](https://github.com/ScoopInstaller/Scoop/blob/master/lib/buckets.ps1#L123-L127)，模拟未安装 Git 时确认函数返回 1 并给出 `Git is required for buckets` 提示。正文渲染断言修前两种语言均失败，修后均通过，并确认原有两行命令及三个 PowerShell 代码块保留。

- Emacs 双语页区分用 Emacs Lisp 编写的许多命令和扩展，以及用 C 实现的部分基础命令。核对 [GNU Emacs 的 `cmds.c`](https://github.com/emacs-mirror/emacs/blob/master/src/cmds.c#L221-L266) 中的 `delete-char` 和 `self-insert-command` 定义。中文将 C 实现的说明放在现有目录描述的截断范围内。两种语言的正文断言与中文目录描述断言修前三项均失败，更新正文并重生成后均通过。

相对第三轮评审 HEAD `b19534af9b56c8b1d2a01fa2300aa07b1d4d8715`，重生成只改动六篇正文的修订记录，以及搜索索引中的中文 Emacs 描述。六条修订的哈希与正文匹配，时间与对应正文提交一致。`catalog-routes.json` 逐字节不变，重复生成和构建均无额外差异。

- 从原基线复验全部 14 对文章。`npm run test:seo` 通过 200/200，`npm run test:ui` 通过 30/30，`npm run test:gaps` 通过 124/124。类型检查、lint、构建及差异空白检查均通过，前两轮的回归用例继续通过。
- 核对 28 个静态构建页的正文、核对日期、H1、canonical、语言互链和结构化数据。Docker、Scoop、Emacs 双语页的本地 HTTP 请求均返回 200 并通过正文断言。两种语言的目录 API 各返回 14 条工具文章，Emacs 描述与索引匹配。中文目录和搜索 API 均返回更正后的 C 命令说明。

### 复扫残留（归其他卡/共享组件，本卡未改）

- **R 卡**：`src/lib/markdownProcessor.ts` 在中文“课程资源”标题后注入 `liangtangjhz` 的推广仍在。本卡 14 对文章无该标题、构建页零命中；全站构建 HTML 仍有 127 个中文课程页含该注入，需由 R 处理。
- **F 卡/共享组件**：页面完整 HTML 中仍有共享组件的“My learning/我的学习”（`CourseLearningActions.tsx`）和“我们的其他产品”（`Footer.tsx`）以及共享 FAQ/分类文案；这些位于文章正文与元数据之外，本卡未改。`WeChatAI` 为产品名误报，人工排除。
- **C01–C11 课程正文**：其余目录仍有第一人称候选（剔除代码块/URL 后 en 38 个文件 115 处、zh 37 个文件 104 处）及旧句（`en/data-structures-algorithms/CS61B.md` 的 `I took the version`；`zh/mathematics-basics/MITLA.md` 的“我当时”；`zh/programming-introduction/DeCal.md`、`zh/programming-introduction/cpp/CS106B_CS106X.md`、`zh/deep-learning/EECS498-007.md` 的“我推荐”）。对应卡负责逐语种原创重写与复核；本卡仅登记，未触碰这些文件。
- 目录/搜索/API 输出中仅包含本卡 essential-tools 的新摘要；其他课程的旧摘要随各自卡片更新，本卡未覆盖或手改。
