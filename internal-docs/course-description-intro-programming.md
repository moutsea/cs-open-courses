# 编程入门系列课程简介双语重写（C03）

2026-12-21 实施。Kandev 卡 `90ea5644-bf76-43b4-9184-6a4103bf6964`（C03，来源登记卡 `993bf2c1-13cb-4c14-b517-311722dc5e08`）。基线为本地 `origin/main` 与起点 `HEAD`：`e60fed00a93adde377ed6108c0d8c77eb2db4610`。卡面 2026-12-21 04:29 已解除对 C02（`f53e9c63-1cd0-457b-923f-07dd60a36a9c`）的依赖，本卡按独立原子卡开发，未等待上游，也未改动其他卡片内容。

本次实现提交：

- 正文、指南与测试：`80547e2b451a7f5540a9cb5a396d67ffc3b56d58`
- 回归断言调整：`68510dfc4623e8eaf85c53996a51bef5ffeae1a2`
- 派生数据：`fe677cf14ac532a1401361c1ca3ed06e229eda4c`
- 分支：`feature/90ea5644-bf76-43b4-9-r3a`，目标分支 `main`。本卡单 PR、可单独回滚；合并与部署由「部署与验收」处理。
- 本说明单独提交，最终 head 见 PR 记录。

## 交付范围

仅修改 `course-content/{en,zh}/programming-introduction/` 下 17 对双语页（含 `c/`、`cpp/`、`functional/`、`java/`、`python/`、`rust/` 子目录）、`src/data/course-guides.ts` 中同路径的 3 个已有条目、对应测试、派生数据与本说明。未改其他目录课程、通用 FAQ、页面模板、解析器、标题策略、更新流程、`src/data/course-videos.json` 或公开文档入口；未新增 `course-guides.ts` 指南条目。

| 路径 | 英文 / 中文 | 本次处理 |
| --- | --- | --- |
| `programming-introduction/DeCal` | 重写 / 重写 | 对齐 2026 秋季 Fall 2026 第 0–11 周日程：Linux、Shell、包管理、systemd、网络、Web 服务器、GPG、Git/备份、Docker、Nix、Kubernetes（可选）；移除旧 Puppet/CUDA 描述与比较式第一人称；标明 2 学分 P/NP、Lab 0 申请、10 个实验、CalNet/OCF/Gradescope 权限 |
| `programming-introduction/MIT-Missing-Semester` | 重写 / 重写 | 对齐 2026 IAP 九讲（1/12–1/23/2026）与 2026 官方练习；补齐每周练习与可检查产出；保留 2020 归档、自动更新块、中文字幕链接；删除“成为黑客”等口吻 |
| `programming-introduction/c/CS50` | 重写 / 重写 | 对齐 CS50x 2026：11 周 + AI 讲座、10 个 Problem Set + Final Project、截止 2027-06-30；拆分 10 个 Problem Set 与最终项目的步骤/检查/易错点；标明 OpenCourseWare 免费、edX 提交、付费证书与最终项目 AI 规则；保留 @csfive、@figuretu 署名与全部原链接 |
| `programming-introduction/c/Duke-Coursera-Intro-C` | 重写 / 重写 | 对齐 Coursera 四门课（19/20/21/24 小时，共 84 学时）、讲师、GDB/Valgrind/Git/Emacs 内容与官方排序/蒙特卡洛扑克项目；移除旧“Emacs 建议”与付费主观评价；标明免费注册、付费证书与旁听差异 |
| `programming-introduction/cpp/AUT1400` | 重写 / 重写 | 注明无官方主页/大纲，来源为 GitHub `courseworks` 的 AP1400-2-HW1–HW7（Spring 2022）；核对 7 个作业实际主题（矩阵、加密货币模拟、BST、智能指针、咖啡继承体系、4 个 STL 题、Python 3 函数与绘图）、C++14/C++20、CMake/GoogleTest/Dockerfile；全部仓库链接公开 |
| `programming-introduction/cpp/CS106B_CS106X` | 重写 / 重写 | 对齐 CS106B Autumn 2026 公开归档（`cs106b.1272`，28 讲、Assignments 0–7、两次期中一次期末、成绩比例）与 CS106X Autumn 2019 归档（7 个作业 + final project）、2022 冬季归档；逐项拆解 8 个作业步骤/检查/易错点；标明 Paperless/Ed/Gradescope/Canvas 权限；保留 @Andy-xiaokang 署名与全部原链接 |
| `programming-introduction/cpp/CS106L` | 重写 / 重写 | 对齐 CS106L Fall 2026 归档（`cs106l.1272`，16 讲、14 个 106l.com 课堂活动、2 个作业）；把旧 WikiRacer/HashMap 更新为 A1 Ispell（C++20 ranges/algorithm）与 A2 Becoming a Librarian（SFML 3、五个 starter、两个 TODO）；标明 S/NC、14/14 活动与 2/2 作业、12/4/2026 接收截止、AI 使用规则；保留旧作业链接为历史页面 |
| `programming-introduction/functional/CS3110` | 重写 / 重写 | 对齐教材 *OCaml Programming: Correct + Efficient + Beautiful*（©2026）、200+ 视频、1–4 星练习与公开解答仓库；保留原 H3 锚点与课程简史；公开 2025 秋季课程页，注明 2026 秋季网址核对返回 403、Canvas 受限、官方项目未公开，自拟项目明确标注 |
| `programming-introduction/functional/Haskell-MOOC` | 重写 / 重写 | 对齐 haskell.mooc.fi 两段各 5 ECTS、16 讲、每讲 10–30 题、50%/80%/99% 评分阈值、Stack/GHC 9.2.8 与 `SetXTest.hs` 检查；Set 8 Graphics 标为官方练习，自拟综合项目单列；保留 @showtheunli 与原 CS61A 链接 |
| `programming-introduction/java/COS126` | 重写 / 重写 | 对齐 Princeton Booksite（2024-09-24 修改）与两门 Coursera MOOC（Programming with a Purpose；Algorithms, Theory, and Machines）；补 N-Body、Percolation、Guitar Hero 三个 Booksite 官方作业的步骤/检查/易错点；核对 Coursera 注册与证书说明、Princeton 课程页 SSO 限制；保留原 Topics/Access 锚点 |
| `programming-introduction/java/MIT 6.092` | 重写 / 重写 | 对齐 MIT OCW January IAP 2010（4 周、7 讲、7 个作业、讲师 Evan Jones/Adam Marcus/Eugene Wu）；拆解 GravityCalculator 至 Magic squares 的 7 个官方作业；注明无 OCW 录像、Think Java 教材链接、当前 JDK 与历史 Java 6 差异；保留 MIT 6.005/6.031 内链及三个社区仓库署名 |
| `programming-introduction/python/CS50P` | 重写 / 重写 | 对齐当前 CS50P：10 周（0–9）、9 个 Problem Set（0–8）、Final Project 与截止 2027-06-30；逐项列出各 Problem Set 练习与最终项目文件/函数/测试/视频/README 要求；保留 2022 Bilibili、官方 YouTube、@csfive 署名；无教材按 unavailable 标记 |
| `programming-introduction/python/CS61A` | 重写 / 重写 | 对齐 Fall 2026：不再教 Scheme，改用 Gleam；最终项目 Animator（Gleam 或 TypeScript）；保留 #9 中文指南标题与 CS61B 内链；更新编程语言、Math 1A 同期先修、300 分构成、四个项目与检查点；更新英文指南标题以去除 Scheme；标明课程平台与 checkoff/Provenance 权限；保留全部备份/录像/教材/个人资源链接与自动更新块 |
| `programming-introduction/python/MIT6.100L` | 重写 / 重写 | 对齐 OCW Fall 2022（Dr. Ana Bell，26 讲，Problem Sets 0–5，Finger Exercises 与解答，原评分 45%/10%/45%）；补 12 周计划与自拟项目；保留三个 EECS 专业链接、B 站中文字幕、Feishu 指南与 @Alidme 署名 |
| `programming-introduction/rust/CS110L` | 重写 / 重写 | 对齐 Spring 2021（Ryan Eberhardt/Julio Ballista，20 讲，2 学分 S/NC，项目/练习/参与 20/20/40/20，无考试）；按官方里程碑拆解 DEET Debugger 7 个里程碑与 Balancebeam 5 个里程碑；注明 `restricted/solutions`、Canvas、Slack 受限；保留 Spring 2020 归档、2020 录像、rCore 文档、@PKUFlyingPig 与 @fung-hwang 署名 |
| `programming-introduction/rust/cs220` | 重写 / 重写 | 对齐 KAIST CS220 2024 Fall 公开仓库：五部分大纲、16 周日程、13 份官方作业（12 份 Rust 作业与第 5 份 Why3 作业）、编程作业 40% + 考试 60%、`grade.sh`/`submit.sh`、允许 LLM；保留无视频与无教材事实（Rust Book/Slides 作为教材链接）；补齐 12 周计划与作业步骤/检查/易错点 |
| `programming-introduction/rust/cs431` | 重写 / 重写 | 对齐 KAIST CS431 2024 Spring 公开仓库：16 周日程、作业 60% + 考试 40%、7 份 homework 文档、`cargo_asan`/`cargo_tsan`、2024 学期 `SeqCst` 说明；逐项拆解 list_set、linked_list、hello_server、Arc、hash_table、hazard_pointer、boc；保留原论文/视频/幻灯片/作业链接 |

范围外未改动：其他目录课程、共享 FAQ 与 `src/data/category-guides.ts`、页面模板、解析器、`markdownProcessor`、全局标题策略、自动更新工作流、`course-videos.json`。

## 对照来源与核对日

上游参照 README 署名的 [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/)：核对 `master` 提交 `ea99fb127d15cceb553002a81fe3b8a4f38d0b30`（2026-12-09）下 `docs/编程入门/` 的 16 对文件，用于确认原来源、署名与章节范围；本仓库 `java/COS126` 为站内独立整理页，对照 Princeton Booksite 与 Coursera 核对。所有页面均按课程或项目一手资料重新组织事实，不逐句对应翻译。核对日期统一为 2026-12-21（本地日期口径）。

| 路径 | 一手来源与版本（2026-12-21 核对） | 访问限制与保存要点 |
| --- | --- | --- |
| `programming-introduction/DeCal` | `https://decal.ocf.berkeley.edu/`、`/syllabus/`、`/labs/1/..11/`；Fall 2026 周次 0–11、2026 日程、CC BY-NC-SA 4.0、GitHub `0xcf/decal-labs` | 网站、讲义、Lab 0–11 公开；Ed、Gradescope、OCF 账号、CalNet VM 仅选课/校内；校外用自有 VM；无指定教材 |
| `programming-introduction/MIT-Missing-Semester` | `https://missing.csail.mit.edu/`、`/2026/` 九讲、2026/2020 YouTube 播放列表、各讲官方练习与 2020 归档 | 全部讲义、练习、录像公开；无学分/证书/官方解答；无教材；中文翻译与字幕为社区镜像 |
| `programming-introduction/c/CS50` | `https://cs50.harvard.edu/x/`（CS50x 2026）、`weeks/0..10`、`psets/0..9`、`project/`、`syllabus/`；截止 2027-06-30 | OpenCourseWare 免费；提交与成绩册需免费 edX 账号；付费证书/Harvard 学分另行；Problem Set 独立完成，AI 仅限最终项目并注明 |
| `programming-introduction/c/Duke-Coursera-Intro-C` | `https://www.coursera.org/specializations/c-programming` 及四门课页面；19/20/21/24 小时共 84 学时；讲师 Andrew D. Hilton、Anne Bracy、Genevieve M. Lipp；排序与蒙特卡洛扑克 Applied Learning Project | Coursera 账号；页面列可免费注册，Coursera Plus/证书付费，免费旁听范围因课程而异 |
| `programming-introduction/cpp/AUT1400` | GitHub 组织 `courseworks` 的 `AP1400-2-HW1`–`HW7`（Spring 2022）README/CMakeLists/源码；HW1 C++14，HW4/HW6 C++20；GoogleTest、Dockerfile；HW7 Python 3/matplotlib | 全部仓库公开；无官方主页、视频、教材或课表；无受限入口 |
| `programming-introduction/cpp/CS106B_CS106X` | CS106B Autumn 2026 归档 `cs106b.1272`（Cynthia Bailey，28 讲，Assignments 0–7，成绩比例 25/20/20/25/5/5）；CS106X Autumn 2019 归档（Jerry Cain，7 作业 + final project）；CS106B 2022 冬季归档；Qt/Stanford C++ libraries | 页面、讲义、作业、reader PDF、YouTube/Bilibili 录像公开；Paperless、Ed、Gradescope、Canvas 视频、考试需斯坦福选课 |
| `programming-introduction/cpp/CS106L` | CS106L Fall 2026 归档 `cs106l.1272`（Preston Seay/Emily Ai，1 学分，16 讲，14 个 106l.com 活动，A1 Ispell + A2 Becoming a Librarian，无考试，12/4/2026 截止）；`cs106l/cs106l-projects` README（C++20、SFML 3） | 页面、幻灯片、政策、106l.com 浏览与项目仓库公开；记录活动需登录；Ed、Paperless、官方评分需斯坦福选课 |
| `programming-introduction/functional/CS3110` | `https://cs3110.github.io/textbook/`（©2026，关于页/目录/习题说明）、`github.com/cs3110/textbook-solutions`、200+ YouTube 视频（2020 工具链录制）、Cornell 2025fa 公开页；2026fa 页面返回 403 | 教材、PDF、视频、解答、Binder 公开；Canvas、官方作业/项目与课程考核仅康奈尔学生；无公开官方项目 |
| `programming-introduction/functional/Haskell-MOOC` | `https://haskell.mooc.fi/`、Part 1/Part 2 共 16 讲、评分 50%/80%/99%、`github.com/moocfi/haskell-mooc` README（Stack、GHC 9.2.8、SetXTest.hs、ghc-9.6.6 分支）、Telegram | 讲义、测验、练习仓库公开；提交与申请学分需登录；无视频、无固定课表、无独立教材 |
| `programming-introduction/java/COS126` | `https://introcs.cs.princeton.edu/java/` Booksite（2024-09-24）、lectures、assignments 与 checklists、Coursera `cs-programming-java` 与 `cs-algorithms-theory-machines`、Princeton Fall 2026 页面 | Booksite 与 Fall 2026 归档的作业包、试卷和答案公开。提交与成绩需选课身份，部分归档需 CS SSO。两门 Coursera 课程均不发证，CUbits 是独立的证书途径。详见第十五轮复验。 |
| `programming-introduction/java/MIT 6.092` | OCW `6-092-introduction-to-programming-in-java-january-iap-2010` syllabus/lecture-notes/assignments 与 7 个作业 PDF；Think Java 链接 | OCW 公开、无登录；无录像；原环境 Java 6/Eclipse 过时，应使用当前 JDK；社区仓库单独列出 |
| `programming-introduction/python/CS50P` | `https://cs50.harvard.edu/python/`、`weeks/0..9`、`psets/0..8`、`project/`；截止 2027-06-30；YouTube 2022 播放列表；B 站 2022 归档 | OpenCourseWare 免费；edX 提交/成绩册需账号；付费证书另行；无教材；学术诚信审核 |
| `programming-introduction/python/CS61A` | `https://cs61a.org/fa26/`、syllabus、calendar、resources、projects/hog、cats、ants、animator、animator-ts、`whats-new`、Composing Programs、2019–2026 备份与 B 站录像 | 站点、项目说明、教材、历年题、视频链接公开；Gradescope、Ed、PrairieLearn/PrairieTest、Preceptor/Provenance、checkoff、考试需选课；Askademia 外链可能需账号 |
| `programming-introduction/python/MIT6.100L` | OCW `6-100l-introduction-to-cs-and-programming-using-python-fall-2022` material-by-lecture、syllabus、problem-sets（0–5）、finger-exercises、lecture-videos；原评分 45/10/45 | OCW 与 YouTube 公开；无学分/证书；教材为商业出版物但非必需；无公开官方项目；B 站/Feishu 为社区资源 |
| `programming-introduction/rust/CS110L` | `https://reberhardt.com/cs110l/spring-2021/` 与 spring-2020 归档、course-information、project-1/project-2（里程碑 0–7 / 0–5）、周练习、公开视频与 2020 录像 | 页面、幻灯片、练习、项目说明、公开视频可访问；`restricted/solutions`、Canvas、Slack、官方评分需斯坦福选课；无教材 |
| `programming-introduction/rust/cs220` | GitHub `kaist-cp/cs220` README（2024 Fall、Jeehoon Kang、16 周、五部分、40/60 评分、LLM 允许）、`src/assignments`（Rust 01–04、06–13）、[Why3 作业 05 题面](https://github.com/kaist-cp/cs220/blob/0e95aa028d43b597a42d9648c8d52b35e87f8ec0/assets/why3/assignment05/README.md)、同版 `scripts/grade.sh` 与 `scripts/submit.sh`、Slides/Rust Book | 仓库、作业代码、本地测试、文档公开；gg 提交/考试/开发服务器需 KAIST 账号；无公开视频与答案 |
| `programming-introduction/rust/cs431` | GitHub `kaist-cp/cs431` README（2024 Spring、16 周、60/40 评分）、`homework/doc/*.md`（7 项）、homework README（cargo_asan/cargo_tsan、fmt/clippy）、YouTube 播放列表、Slides、`kaist-cp.github.io/cs431` | 仓库、作业文档、本地测试、sanitizer 脚本、YouTube、Slides 公开；gg 提交、考试、出勤需 KAIST 选课；无单一必读教材 |

### 来源链接审计

- 现有 17 对页面中的 104 个唯一 URL 全部保留（含历史归档、社区镜像与个人仓库链接）；另加入官方当前版本、作业/大纲/练习入口等链接。
- 2026-12-21 对原链接做 HTTP 核对：除 `https://cp.kaist.ac.kr/` 与 `https://cp.kaist.ac.kr/jeehoon.kang` 在本环境 TLS 握手失败、`https://ieeexplore.ieee.org/document/1291819` 返回 202 外，其余均返回 200/301 可达结果；新增关键链接（GitHub 仓库、OCW/Coursera/CS61A/CS50/CS106/CS110L 页面、课程练习、搜索等）核对返回 200。站点内部链接已由 `tests/course-links.test.ts` 与构建产物核对。

## 内容与事实核对要点

- **去除第一人称、亲历口吻与翻译腔：** 删除“my introductory course to Python”“I still remember…”“I've been writing C++…”“I benefited a lot”“觉得值”“无意中发现”“比预想更深入”等原句；中文删除“我推荐”“我的 Python 入门课”“我感觉”“当时”等；各页按课程自身主题重新组织，中英文独立成文而非逐句对译。全量页面源文件与 Description/摘要无旧自述、微信号或引流内容。
- **CS61A 事实更新（#9 保留项）：** Fall 2026 官方 What's New 与项目页确认：不再教授 Scheme，函数式编程与解释器单元改用 Gleam；新增两周 AI 辅助应用开发单元，最终项目为 Animator（Gleam 或 TypeScript 两个版本）；保留 #9 确定的 `zh.title`「CS61A 中文自学指南（Python、递归与程序抽象）」与正文 `[CS61B](../../data-structures-algorithms/CS61B.md)` 内链；英文指南标题从 “Python, Scheme & Programming Abstractions” 更新为 “Python, Recursion & Program Abstractions”，避免与 2026 课程事实冲突；H1 与中文标题测试所保护的措辞不变。事实字段按官方大纲更新为 Math 1A 同期要求、Python/Gleam/SQL/JavaScript（TypeScript 可选），难度统一为三星 Intermediate（原中文三星、英文二星不一致）。
- **其他关键事实修正：** DeCal 从旧 Puppet/CUDA 改为 2026 官方 Nix/Kubernetes 与 11 个实验主题；CS50x 由旧主观推荐改为 2026 十个 Problem Set 与 Final Project 具体清单；Duke 由旧 Emacs 主观建议改为四门 Coursera 课程与 84 学时、官方扑克项目；AUT1400 补全 HW2/5/6/7 的实际作业主题与 CMake/GoogleTest/Docker 情况；CS106B 由旧“9 个作业”改为当前 Autumn 2026 的 Assignments 0–7（同时保留 2022 冬季归档链接与 CS106X 2019 七作业 + final project）；CS106L 更新为 Fall 2026 两个新项目 Ispell 与 Becoming a Librarian（SFML 3）及 14 个活动；CS3110 按 2026 教材与公开页重写，标明 2026fa 403；Haskell MOOC 补全两段 16 讲、评分阈值与 Stack 检查命令；COS126 补全两门 Coursera MOOC 与 Booksite 官方作业清单；MIT 6.092 删除“学习过程很快、一天可完成”等主观判断，逐项列出 7 个官方作业；CS50P 删除“番外篇/平易近人”口吻，列出 9 个 Problem Set 与 Final Project 规范；MIT6.100L 补齐 Problem Sets 0–5、Finger Exercises 与原评分；CS110L 删除“神奇的语言/futures 优雅”等主观语句，按官方 20 讲与两项目里程碑重写；CS220 补全 2024 Fall 评分与作业 01–13，Rust 作业使用 `grade.sh`，作业 05 的三份 `.mlw` 均须通过 Why3 验证，`submit.sh` 生成 `target/assignment05.zip`；CS431 按 2024 Spring 的 7 份作业与 SeqCst 说明重写，删除“比预想深入”等口吻。
- **每周学习计划：** 17 对页面均包含 7–12 周计划（DeCal 11、Missing Semester 9、CS50 11、Duke 8、AUT1400 7、CS106B 8、CS106L 8、CS3110 10、Haskell MOOC 8、COS126 10、MIT 6.092 7、CS50P 10、CS61A 12、MIT6.100L 12、CS110L 10、cs220 12〔第 4 周含作业 4 和作业 5〕、cs431 12 周）；每周固定包含主题、练习、可检查产出三项，数量与周标题一一对应。
- **项目边界：** 有公开官方项目/作业的页面逐项拆解步骤、产出、检查与课程特有易错点，并明确标为官方；CS3110、Haskell MOOC、MIT6.100L、Duke 等无公开项目或仅有公开练习的页面单列自拟练习并注明“非官方”；CS50x/CS50P 最终项目、CS61A 四个项目与检查点、CS106B 8 个作业、CS106L 两个项目与活动、CS110L 两个项目、AUT1400 7 个作业、cs220 13 个作业、cs431 7 个作业、COS126 Booksite 作业、MIT 6.092 7 个作业、DeCal Lab 0–11 均保留官方边界。
- **保留与违约检查：** H1、原路径、canonical、语言互链、所有原有内链（CS61A→CS61B、MIT 6.092→software-engineering/6031、课程路径等）与个人资源署名（@PKUFlyingPig、@InsideEmpire、@csfive、@figuretu、@Andy-xiaokang、@featherwit001、@showtheunli、@Alidme、@fung-hwang、@haidongji、@SinanTang、@sirrice、@Harbour-z）均保留。CS61A 与 Missing Semester 的自动更新块原样保留。未改共享 FAQ、解析器、模板、标题策略或更新流程。
- **指南维护：** 仅更新 `programming-introduction/python/CS61A`、`programming-introduction/c/CS50`、`programming-introduction/c/Duke-Coursera-Intro-C` 三个既有同路径指南的 `updatedAt`、描述、步骤、易错点与版本说明；未新增其他指南条目，CS50P 与 Haskell MOOC 的无教材/无视频能力标记保持并通过既有测试。

## 测试与派生数据

新增/调整的回归测试：

- `tests/seo.test.ts`：新增「programming-introduction rewrites keep complete metadata, weekly plans and official project boundaries」，覆盖 17 路径 × 2 语言的 SEO 标题/描述长度与完整句末标点、无截断省略号、无第一人称与旧自述、Course/FAQPage JSON-LD 一致性、事实来源（网站；AUT1400 为作业仓库）、7 周以上计划的主题/练习/可检查产出计数一致、2026-12-21 核对日期、课程特有事实词、生成搜索索引摘要完整且与 `course.summary`/`summaryEn` 一致，以及 CS61A 的 Gleam/Animator 现状、CS61B 内链与中文指南标题保留；同步更新 CS61A 英文指南标题断言。
- `tests/seo-home-links.test.tsx`：同步 `coreGuides` 中 CS61A 英文指南标题，保留元数据、OG/Twitter、WebPage JSON-LD 与相关课程链接检查；CS61B/CS61C 标题保持。
- `tests/course-facts.test.tsx`：更新 CS3110 首段摘要断言为新的双语句子，并保留对原有 `### Evaluation for course: Modern SICP` / `### A Brief History of CS 3110`（及中文）子标题、OCaml 语言与 Intermediate 难度的断言。

派生数据命令与输出：

```text
$ npm run data:generate
> cs-courses@0.1.0 data:generate
> tsx scripts/generate-course-search-index.ts && tsx scripts/generate-course-seo-data.ts
Generated 148 course search entries
Generated SEO routes and 296 course revisions
```

核对：

- `src/data/generated/catalog-routes.json` 无 diff（0 字节变化）。
- `course-search-index.json`：148 条中仅 17 条 `programming-introduction/*` 条目的 `description`/`descriptionEn`/`summary`/`summaryEn` 等字段变化，新摘要完整、无省略号、无第一人称/旧自述，且与课程详情 `course.summary`/`summaryEn` 一致；其他 131 条逐字节未变。
- `course-revisions.json`：本卡 34 个正文文件 hash 与提交内容匹配，`lastModified` 为正文提交时间 `2026-12-21T07:52:13.000Z`（本地 2026-12-21 15:52）。运行生成脚本同时把 `en/zh essential-tools/` 28 个条目的 `lastModified` 从 PR #10 分支的旧时间刷新为基线提交 `e60fed0` 的提交时间 `2026-12-21T01:13:00.000Z`；这 28 条的 hash 未变、搜索索引未变、`catalog-routes.json` 未变，未手改生成文件。

## 验证结果（2026-12-21）

基线 base：`e60fed00a93adde377ed6108c0d8c77eb2db4610`。正文/指南/测试提交：`80547e2b451a7f5540a9cb5a396d67ffc3b56d58`、`68510dfc4623e8eaf85c53996a51bef5ffeae1a2`、派生数据 `fe677cf14ac532a1401361c1ca3ed06e229eda4c`。以下命令在最后一次内容/测试/数据提交后串行执行；构建前 load average 2.06、MemAvailable 21GiB。

- `npm run test:seo`：退出码 0；`# tests 201`、`# pass 201`、`# fail 0`（包含本卡新增 17×2 路径回归）。
- `npm run test:gaps`：退出码 0；`# tests 124`、`# pass 124`、`# fail 0`（含全部既有指南/Haskell/cs220 无视频断言）。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`（本卡无 UI 改动，额外回归）。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0；无输出。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`✓ Compiled successfully in 7.8s`；`✓ Generating static pages using 19 workers (445/445) in 14.2s`。构建内再次运行 `data:generate`，构建后 `git status` 仅剩未跟踪的本地 `node_modules` 符号链接，派生文件无额外变更。
- 静态 HTML 核对（`.next/server/app/{en,zh}/course/programming-introduction/**/*.html`，34 页）：每页唯一 H1 与源文件标题一致；`<title>` 带 `| CS61B & Beyond` 后缀；meta description 非空且 ≤158 字符并以句末标点结束；OG/Twitter title/description 存在；canonical 与 en/zh/x-default 语言互链存在（`MIT 6.092` 的 canonical 按 URL 编码为 `MIT%206.092`）；JSON-LD 含 `WebPage`（url/name/description 清洁）、`Course`（name/description 与标题/SEO 一致）与 `FAQPage`；每页正文含 `2026-12-21`；CS61A 双语页保留指向 CS61B 的语言内链。机器扫描到的构建 HTML 残留均来自未合入的共享卡：17 个中文页均出现 `liangtangjhz`（R 卡 `markdownProcessor` 注入，本卡 Markdown 源文件零命中）、17 个中文页出现“我的学习”（F 卡公共组件）、12 个英文页出现 FAQ 模板 `Where do I find ...`（F 卡 `courseFacts`），不在本卡正文、摘要或元数据范围内。
- 本地 HTTP（`next start -p 3100`）：`GET /api/en/courses`、`/api/zh/courses` 均返回 200，各 26 个分类、148 个唯一课程（分类展开含子分类重复展示 171 条），本卡 17 路径在两种语言下全部出现且 `title`/`description`/`summary` 无旧自述、第一人称、微信号或引流；`GET /api/search?q=CS61A&locale={en,zh}` 返回 200，首条命中 `programming-introduction/python/CS61A`；`/course/programming-introduction/python/CS61A`、`/zh/course/programming-introduction/python/CS61A`、`/course/programming-introduction/java/MIT%206.092` 与中文对应页均返回 200。服务随后已终止。
- 内部文档隔离：本文件仅位于仓库根 `internal-docs/course-description-intro-programming.md`；`public/`、`course-content/`、`src/data/generated/`、`.next/server/`、`.next/static/` 中未检出本文件名或正文特征串；构建路由表无 `/api/docs` 路由。
- 既有相关测试全部保持：CS61A 中文指南标题与 CS61B 链接、Haskell MOOC 无视频与教材标题、CS50P 无教材、DeCal 无教材、COS126/CS50P 先修与缺省语言、搜索缺口索引均通过。

## 首轮评审返工与复验（2026-12-21）

首轮评审针对 `bcd1643`，共同基线为 `e60fed0`。返工先通过 `7ce22cb` 合入主线 `c795bff`，解决 `tests/seo-home-links.test.tsx` 的冲突，保留 C02 的先修、FAQ 和链接测试，以及 C03 的标题和内链测试。

| 提交 | 双语修正与验证 |
| --- | --- |
| `82f1ff6` | Scratch 作业和第 0 周补齐非猫角色、带输入的自定义积木、`.sb3` 上传及 `check50`。2 条回归由失败转为通过。 |
| `9ca9cd1` | Sort 作业和第 3 周改为给三个已编译程序计时并辨认算法，在 `answers.txt` 记录理由。保留投票题。2 条回归由失败转为通过。 |
| `e64b4f1` | 期末项目、速览和第 10 周补齐视频、表单、`submit50` 与成绩簿核验。2 条回归由失败转为通过。 |
| `247f273` | DeCal Lab 7 的每周产出改为对照原始文件和解密输出，签名保留独立核验。2 条回归由失败转为通过。 |
| `4f3fa49` | AUT1400 首段改为六份 C++ 作业和一份 Python 3 作业，并重生成搜索索引。双语页面元数据与 Amirkabir 搜索接口的 4 条回归由失败转为通过。 |

返工后的独立类型检查发现新增测试需要显式收窄 DOM 节点类型，并使用兼容 ES2017 的跨行匹配。修正后保留原断言，串行复跑 `npm run test:seo` 274/274、`npm run test:gaps` 124/124、`npm run test:ui` 30/30、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 静态页）及 `npx --no-install tsc --noEmit`，全部通过。

以主线合入提交 `7ce22cb` 为参照，生成数据仅更新 AUT1400 的一条搜索记录，以及 CS50、DeCal、AUT1400 的六份双语正文修订记录。路由数据保持原样。逐页核对 34 个静态产物的 H1、canonical、en/zh/x-default 互链、meta/OG/Twitter/JSON-LD 描述一致性、Course 与 FAQPage 数据，以及 CS61A → CS61B 双语内链。MIT 6.092 双语页的 WebPage 标题保留原有的 `%20`，解码后与页面 SEO 标题一致。该标题生成逻辑未改动。

复审范围覆盖本卡 17 对课程简介、3 个既有指南条目、派生数据与全部相关测试。

## 第二轮评审返工与复验（2026-12-21）

本轮以评审提交 `3b8a1c3` 为参照，沿用已合入的主线 `c795bff`。问题出在课程 Markdown 的作业说明，修正在双语源文及相应周计划。回归覆盖课程加载、Markdown 渲染和课程详情页输出。

| 提交 | 双语修正 | 针对性回归 |
| --- | --- | --- |
| `b4a5dad` | CS50x Trivia 在浏览器验两种题型的对错反馈。Homepage 同时使用 Bootstrap、自写 `styles.css` 和 JavaScript，核验至少四页互通、`specification.txt` 与 HTML。移除这两题的 `check50` 指引。 | 2 条由失败转为通过 |
| `e302f64` | COS126 NBody 通过命令行读取 `T` 和 `Δt`，从标准输入读天体数据并向标准输出写终态。GuitarHero 用 `StdDraw` 处理 37 个按键，实时波形为加分项。 | 4 条由失败转为通过 |
| `5a3a77a` | MIT 6.092 作业编号对齐 OCW 的 1–7。Magic squares 对每个文件必查各行和，列和对角线选做。 | 4 条由失败转为通过 |

重跑 `npm run data:generate` 后，仅 CS50、COS126 和 MIT 6.092 的六份双语正文修订记录更新。148 条搜索记录与路由文件逐字节一致。生成并构建后复核结果相同。

串行完成 `npm run test:seo`（284/284）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 静态页）和 `npx --no-install tsc --noEmit`，全部通过。对 34 页构建产物逐页核对 H1、canonical、en/zh/x-default 互链、SEO 与结构化数据，并确认 CS61A → CS61B 双语内链。MIT 6.092 的 WebPage 标题继续保留此前已登记的 `%20`，解码后与 SEO 标题一致。

复审覆盖整张 C03 原子卡的 17 对课程页、3 个既有指南、派生数据与相关回归，包含首轮修复及合入主线时保留的 C02 测试。

## 第三轮评审返工与复验（2026-12-21）

本轮以评审提交 `23a1095` 为参照，主线仍为已合入的 `c795bff`。错误来自双语课程 Markdown，随正文进入课程详情页和静态 HTML。保留前两轮修复，沿用课程页面渲染测试验证本轮四个问题。

| 提交 | 双语修正与官方依据 | 回归 |
| --- | --- | --- |
| `cd63903` | 按 Stanford CS106B 2026 秋季 Assignment 6 的分项和提交清单，补齐 The Labyrinth、Doubly Linked List Warmup、Particle System 和五个提交文件，同步第 6 周。 | 2 条由失败转为通过 |
| `3e877cb` | 按 Harvard CS50P Coke Machine 的测试示例修正第 2 周。首次输入 30 后仍显示 `Amount Due: 50` 并继续收币，有效金额至少 50 美分时结束并显示找零。 | 2 条由失败转为通过 |
| `6eecf0c` | 按 MIT OCW Assignment 6 PDF 第 1–2 页补齐非矩形 `Sprite` 和单个 `ArrayList<Mover>`，同步第 6 周验收。两个 `Bouncer` 反弹，两个 `StraightMover` 直行移出窗口。 | 2 条由失败转为通过 |
| `99fb195` | 按 MIT OCW Assignment 3 PDF 名单及 `Marathon.java` 骨架，将跑者人数改为 16。 | 2 条由失败转为通过 |

按正文提交重跑 `npm run data:generate`。仅 CS106B/X、CS50P 和 MIT 6.092 的六份双语修订记录更新，哈希和时间与正文及其最新 Git 提交一致。148 条搜索记录和路由文件与评审基线逐字节一致。

串行通过 `npm run test:seo`（292/292，含八条新回归）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 静态页）和 `npx --no-install tsc --noEmit`。34 个课程静态页逐页核对 H1、canonical、en/zh/x-default 互链、SEO 与结构化数据，CS61A → CS61B 的两条内链均保留。MIT 6.092 的 WebPage 标题保留已登记的 `%20`，解码后与 SEO 标题一致。

复审覆盖整张 C03 原子卡的 17 对课程页、3 个既有指南、派生数据及全部相关回归，包含前两轮修复及合入主线时保留的 C02 测试。

## 第四轮评审返工与复验（2026-12-21）

本轮以评审提交 `28e8cdb` 为参照，主线 `c795bff` 已在分支历史中。Stanford 和 AUT1400 的错误来自双语 Markdown，随课程正文进入静态页。CS50x 的错误来自 `src/data/course-guides.ts` 的双语先修说明，由课程页指南组件输出。修正均落在源内容。

| 提交 | 双语修正与官方依据 | 针对性回归 |
| --- | --- | --- |
| `0fc1f1c` | 按 Stanford CS106B 2026 秋季 Assignment 5 的三阶段和 Submit 清单，补齐 Simple Class Warmup、StringInstrument、ToneMatrix。列明 StringInstrument 和 ToneMatrix 各交 `.cpp` 与 `.h`，还须提交 `short_answer.txt`。同步第 5 周验收。 | 2 条由失败转为通过 |
| `68072de` | 按 AP1400-2-HW3 的 README 与 `src/main.cpp`，移除额外的最值和前驱要求。把 `true` 改为 `false` 后重新编译，核对 GoogleTest 实际执行并输出 `<<<SUCCESS>>>`。 | 2 条由失败转为通过 |
| `0064a73` | 按 AP1400-2-HW5 的 README 与 `src/unit_test.cpp`，将配料基类更正为 `Ingredient`，必做饮品为 `Cappuccino` 和 `Mocha`。 | 2 条由失败转为通过 |
| `f87ce7d` | 按 Harvard CS50x 2026 Academic Honesty 和 Final Project，明确允许使用课程自有工具（含 CS50 Duck）。外部 AI 仅限最终项目，核心工作须自行完成，使用时须在代码注释中注明来源。 | 2 条由失败转为通过 |

重生成 148 条搜索记录和 296 条正文修订记录。仅 CS106B/X 与 AUT1400 的四份双语正文修订记录更新，哈希及时间与文件内容和最新 Git 正文提交一致。搜索索引与路由数据均与评审基线逐字节一致。

先核对负载、进程和可用内存，再串行运行 `npm run data:generate`、`npm run test:seo`（300/300，含全站课程正文内链和本轮八条回归）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 静态页）和 `npx --no-install tsc --noEmit`，均通过。另核对了 34 个课程静态页的 H1、canonical、en/zh/x-default 互链、SEO 描述和结构化数据、两条 CS61A → CS61B 双语内链，以及两个实际构建的 CS50x 指南。MIT 6.092 的 WebPage 标题保留此前登记的 `%20`，解码后与 SEO 标题一致。

复审覆盖整张 C03 原子卡的 17 对课程页、3 个既有指南、派生数据及全部相关回归，包含历轮修复和保留的 C02 测试。

## 第五轮评审返工与复验（2026-12-21）

本轮以评审提交 `099fb7d` 为参照，分支已包含主线 `c795bff`。三处错误均来自课程 Markdown，经课程加载与 Markdown 渲染进入课程详情页和静态 HTML。双语修订均落在正文和对应周计划。

| 提交 | 双语修正与官方依据 | 针对性回归 |
| --- | --- | --- |
| `009c9a6` | 按 AP1400-2-HW6 的 `562f8df6` 版 README、CMake 和测试源文件，分别在 `include/q1.h` 至 `include/q4.h` 对应命名空间实现四题。启用 `src/unit_test.cpp` 的用例并重新构建，第 6 周核对 GoogleTest 实际运行且通过 9 个测试。 | 2 条由失败转为通过 |
| `d66186d` | 按 CS431 的 `0bc971aa` 版作业测试目录、Cargo 配置和评分说明，区分 `hash_table` 作业名与 `growable_array`、`split_ordered_list` 两个测试目标。同步作业与第 9 周在 `cargo`、`cargo_asan`、`cargo_tsan` 下的验收。 | 2 条由失败转为通过 |
| `8ac3014` | 按 DeCal Lab 8 第 1–3 部分补分支与冲突处理、从 fork 发起 PR 及问答。选课学生在 Gradescope 提交 Git 练习记录、PR 链接和问答，校外自学者用自己的仓库与答题记录自查，备份或恢复实操标为自拟拓展。 | 2 条由失败转为通过 |

串行运行 `npm run data:generate`、`npm run test:seo`（306/306）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 静态页）和 `npx --no-install tsc --noEmit`，均通过。SEO 套件包含全站课程正文内链检查、历轮回归和 C02 用例。本轮六条定向测试检查网站渲染的作业说明。

重生成后，148 条搜索记录与路由文件和评审基线逐字节一致。296 条课程修订记录中仅本轮六份有变化，哈希及日期均与正文及其 Git 提交相符。构建后逐页核对了 34 个静态页的 H1、canonical、en/zh/x-default 互链、SEO 描述、结构化数据和 CS61A → CS61B 双语内链，确认六个目标页含修订后的要求。MIT 6.092 的 WebPage 标题仍保留已登记的 `%20`，解码后与 SEO 标题一致。构建仍有既存的 Next.js middleware 弃用警告。

复审覆盖整张 C03 原子卡的 17 对课程页、3 个既有指南、派生数据和全部相关回归。

## 第六轮评审返工与复验（2026-12-21）

评审起点为 `0e94910`。通过 `7e3cdfd` 无冲突合入主线 `f1f8cb2`，保留其他卡的课程、共享测试和派生数据。三处问题源于双语课程 Markdown，并随课程加载、Markdown 渲染进入详情页与静态 HTML。

| 提交 | 双语修正与上游依据 | 针对性回归 |
| --- | --- | --- |
| `eab84ef` | 根据 AP1400-2-HW1–5 的 `src/unit_test.cpp` 与 `src/main.cpp`，在本地测试副本取消注释，HW1/3/4 切到 `if (false)` 后重新编译。作业和周产出均要求核对 24、15、31、21、12 个官方用例实际运行且全部通过。 | 2 条由失败转为通过 |
| `b4eb8b5` | 根据 Berkeley Fall 2026 课表和 Midterm 1 公告，在 9 月 14 日前复习第 1–6 讲。9 月 16 日开始递归，Hog 于 9 月 17 日截止，Cats 于 9 月 21 日发布。Hog 的提交和 checkoff 标明仅限选课者，自学用本地测试验收。 | 2 条由失败转为通过 |
| `16c493c` | 根据 Stanford `cs106l.1272` 课表与政策，区分 9 月 22 日的政策链接、9 月 24 日的练习链接与政策所述第 2 周起的计分要求。以课表当周活动数验收，第 7 周只有移动语义活动，`std::optional` 安排在第 8 周 11 月 10 日。 | 2 条由失败转为通过 |

串行通过 `npm run data:generate`、`npm run test:seo`（383/383，含 C02、历轮回归与合入主线的用例）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445）和 `npx --no-install tsc --noEmit`。新旧定向回归合计 20/20。测试覆盖网站展示的说明，官方作业测试入口和数量通过源文件核对。

相对合并提交，148 条搜索记录和路由文件逐字节一致，296 条修订记录中仅本轮六份变化，哈希与 Git 日期均与源文件吻合。逐页核对 34 个课程构建产物的 H1、canonical、en/zh/x-default 互链、SEO 描述和结构化数据、CS61A → CS61B 双语链接以及六个目标页的新说明。MIT 6.092 的 WebPage 标题保留此前登记的 `%20`，解码后与 SEO 标题一致。构建仍有既存的 Next.js middleware 弃用警告。

复审以 `f1f8cb2` 为主线基线，覆盖完整 C03 的 17 对课程页、3 个既有指南、派生数据与全部相关回归。

## 第七轮评审返工与复验（2026-12-21）

评审起点为 `228dd35`，主线基线为 `f1f8cb2`。三处错误都来自课程 Markdown，经课程加载与 Markdown 渲染进入详情页和静态 HTML。本轮在正文修正，并用页面渲染回归检查读者看到的说明。

| 提交 | 修正与上游依据 | 定向回归 |
| --- | --- | --- |
| `12665ae` | 按 [Haskell MOOC 官方练习目录](https://github.com/moocfi/haskell-mooc/tree/master/exercises)，在双语第 1 周说明 Set 2 分为 `Set2a.hs` 和 `Set2b.hs`，分别用 `stack runhaskell Set2aTest.hs` 和 `stack runhaskell Set2bTest.hs` 验证。保留 Set 1 和 50% 练习目标。 | 2 条由失败转为通过 |
| `7cca9b3` | 按 Berkeley Fall 2026 的 [Ants](https://cs61a.org/fa26/projects/ants/) 和 [Animator](https://cs61a.org/fa26/projects/animator/) 项目说明，Gradescope 的检查点与最终提交均限选课者。Ants 自学用本地测试和 GUI 检查。Animator Phase 1 用随附解释器测试，Phase 2 的随附检查只核对界面元素，动画、滑块和绘图保存恢复需要在浏览器逐项验证。同步第 7、9–11 周，保留原截止日期、部署和演示要求。 | 2 条由失败转为通过 |
| `2d7766e` | 按 [Cornell 教材 Preface 的 Background](https://cs3110.github.io/textbook/chapters/preface/about.html)，中文两处改为「第三学期」。保留英文正文。 | 1 条由失败转为通过 |

串行通过 `npm run data:generate`、`npm run test:seo`（388/388，含历轮回归及 C02）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 静态页）和 `npx --no-install tsc --noEmit`。五条新增回归在修改前均因正文断言失败，修改后全部通过。测试核验本站渲染与构建产物，课程作业要求通过上游说明和源文件核对。

296 条修订记录中仅本轮五份正文更新，哈希和日期与源文件及其最新 Git 提交一致。148 条搜索记录及路由文件与评审起点逐字节一致。34 个课程构建页逐页通过标题、canonical、en/zh/x-default 互链、SEO 描述和结构化数据校验，也核对了五个目标页面的新说明和 CS61A → CS61B 的双语链接。MIT 6.092 的 WebPage 标题保留已登记的 `%20`，解码后与 SEO 标题一致。构建仍有既存的 Next.js middleware 弃用警告。

复审覆盖完整 41 文件，包括 17 对课程页、3 个既有指南、派生数据和全部相关回归。

## 第八轮评审返工与复验（2026-12-21）

评审起点为 `c050900`，主线基线为 `f1f8cb2`。错误来自双语课程 Markdown，经 `loadCourse` 和 `markdownToHTML` 进入课程详情页及静态 HTML。各项在原文修正，并以双语页面渲染回归核对读者看到的作业及周计划。

| 提交 | 修正与上游依据 | 定向回归 |
| --- | --- | --- |
| `e3d8bd2` | 按 [Harvard Response Validation](https://cs50.harvard.edu/python/psets/7/response/)，在 PS7 和第 7 周单列 `response.py`，用 `validator-collection` 或 `validators` 检查邮箱语法，禁用 `re`，核对 `Valid` 和 `Invalid`。 | 2 条由失败转为通过 |
| `34c2341` | 按 [Harvard Just setting up my twttr](https://cs50.harvard.edu/python/psets/2/twttr/)，在 PS2 和第 2 周明确移除输入文本中的大小写元音。 | 2 条由失败转为通过 |
| `aa7b76c` | 按 [Harvard Cookie Jar](https://cs50.harvard.edu/python/psets/8/jar/)，在 PS8 和第 8 周以 `pytest test_jar.py` 核对只读属性 `capacity`、`size` 及存取边界。 | 2 条由失败转为通过 |
| `f1780a5` | 按 [Harvard CS50 Shirtificate](https://cs50.harvard.edu/python/psets/8/shirtificate/)，生成并打开 `shirtificate.pdf` 核对排版，标明继承 `FPDF` 可选。 | 2 条由失败转为通过 |
| `13e0e18` | 按 [Stanford Fall 2026 归档](https://web.stanford.edu/class/archive/cs/cs106l/cs106l.1272/)，提交限选课者，第 6 周用本地 A1 自动评分验收，第 8 周核对 SFML 测试窗口及起始项目的运行结果。 | 2 条由失败转为通过 |
| `c354dd9` | 对照 [Stanford 政策](https://web.stanford.edu/class/archive/cs/cs106l/cs106l.1272/policies/) 与归档课表，分别记录政策规定第 2 周起 14 项和课表第 2–8 周列出的 13 个活动链接。单独记录第 1 周链接，去掉计分归属推断。自学核对当周活动运行结果。 | 2 条由失败转为通过 |
| `0796c15` | 按 [MIT OCW Fall 2022 Problem Sets](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/problem-sets/) 的 PS2 PDF 和起始文件，第 5 周开始 Hangman，第 6 周用交互样例和 `test_ps2_student.py` 验收。列表与元组拓展标为自拟。 | 2 条由失败转为通过 |
| `04491cb` | 按同一 OCW 发布的 PS3、PS4 PDF 和起始文件，第 7 周核对 Document Distance 的字典和辅助函数及 PS4 Part A 的递归树，第 8 周完成 PS4 Parts B 和 C。测试入口分别为 `test_ps3_student.py`、`test_ps4a_student.py` 和 `test_ps4bc_student.py`。 | 2 条由失败转为通过 |

16 条定向回归在评审起点均因正文断言失败，修正后 16/16 通过。串行通过 `npm run data:generate`、`npm run test:seo`（404/404，含 C02 与历轮用例）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445）和 `npx --no-install tsc --noEmit`。回归核验本站说明，作业要求通过上游题面与起始文件核对。

重生成后，296 条课程修订记录仅六份目标正文发生变化，哈希和日期均与正文及 Git 提交一致。148 条搜索记录与路由文件和评审起点逐字节一致。34 个静态课程页通过 H1、canonical、en/zh/x-default 互链、SEO 描述与结构化数据检查，六个目标页均展示修正后的说明，CS61A → CS61B 双语链接有效。MIT 6.092 的 WebPage 标题仍有已登记的百分号编码空格，解码后一致。构建仍有既存的 Next.js middleware 弃用警告。

复审范围为相对 `f1f8cb2` 的完整 C03 差异，共 41 个文件，包括 17 对课程页、3 个既有指南、派生数据及相关回归。

## 第九轮评审返工与复验（2026-12-21）

评审起点为 `2190651`，主线基线为 `f1f8cb2`。三处问题来自双语课程 Markdown，经 `getCourseContent`、`loadCourse` 和 `markdownToHTML` 进入课程详情页和静态 HTML。修正落在课程正文，回归检查页面实际展示的要求。

| 提交 | 双语修正与官方依据 | 定向回归 |
| --- | --- | --- |
| `f1d866b` | 按 Stanford Spring 2021 [第 1 周](https://reberhardt.com/cs110l/spring-2021/assignments/week-1-exercises/)、[第 2 周](https://reberhardt.com/cs110l/spring-2021/assignments/week-2-exercises/)和[第 7 周](https://reberhardt.com/cs110l/spring-2021/assignments/week-7-exercises/)题面，第 1 周用公开 C/C++ 示例完成分析和 PDF，第 2 周完成 Hello World、Shopping List、所有权问答和 Guess the Word，第 7 周完成多线程 Farm。分别核对 Gradescope、受邀请的 SUNet ID 仓库和 `git push` 提交条件。第 8 周保留 Balancebeam 的被动健康检查。 | 2 条由失败转为通过 |
| `7a2ad35` | 按 [Haskell MOOC Grading](https://haskell.mooc.fi/) 区分学分与成绩。Part 1 和 Part 2 均须逐讲完成至少 50% 的练习才能取得该部分学分，成绩档位另列为 50% 得 3 分、80% 得 4 分和 99% 得 5 分。同步练习验收与第 4、8 周产出，保留 Set 2 的两条测试命令。 | 2 条由失败转为通过 |
| `c257bee` | 按 [Harvard CS50x 2026 Finance](https://cs50.harvard.edu/x/2026/psets/9/finance/#personal-touch)，在 PS9 步骤与第 9 周练习、产出中要求至少实现一项个性化功能。列出修改密码、增加账户余额、从持仓页直接买卖已持有的股票或同等规模功能，并在既有自动检查外手动走通所选功能。 | 2 条由失败转为通过 |

六条定向回归在修改前因正文断言全部失败，修改后 6/6 通过。核对主机负载、可用内存和其他全量作业后，串行通过 `npm run data:generate`、`npm run test:seo`（410/410）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445）和 `npx --no-install tsc --noEmit`。

296 条课程修订记录仅六份目标正文更新，哈希与 Git 日期一一对应。148 条搜索记录和路由数据与评审起点逐字节一致。34 个课程静态页通过 H1、canonical、en/zh/x-default 互链、SEO 描述与结构化数据检查，六个目标页展示修正后的周计划，CS61A → CS61B 双语链接仍有效。生产构建的 `/api/en/courses` 和 `/api/zh/courses` 均返回 200，编程入门类各 17 门。MIT 6.092 的 WebPage 标题仍保留已登记的编码空格，解码后与 SEO 标题一致。构建仍提示既有的 Next.js middleware 弃用警告。

复审覆盖相对 `f1f8cb2` 的全部 41 个文件，包括 17 对课程页、3 个既有指南、派生数据和相关回归。

## 第十轮评审返工与复验（2026-12-21）

评审起点为 `32918cd`，原始评审基线为 `f1f8cb2`。本轮三处错误均来自双语课程 Markdown，经 `getCourseContent`、`loadCourse` 和 `markdownToHTML` 进入详情页和静态 HTML。正文与页面渲染回归一起修正。

| 提交 | 双语修正与官方依据 | 定向回归 |
| --- | --- | --- |
| `b1f6482` | 按 [KAIST CS220 README](https://github.com/kaist-cp/cs220/blob/main/README.md#L20-L21) 说明作业不得公开、直接克隆上游仓库、远程保存用私有仓库，并保留 Issues 讨论入口。 | 两条修前失败、修后通过 |
| `fac0171` | 按 Stanford Spring 2021 [第 3 周](https://reberhardt.com/cs110l/spring-2021/assignments/week-3-exercises/)、[第 5 周](https://reberhardt.com/cs110l/spring-2021/assignments/week-5-exercises/)和[第 8 周](https://reberhardt.com/cs110l/spring-2021/assignments/week-8-exercises/)题面，区分公开题面和需邀请的起始代码及配套测试。对应自学第 3、4、9 周分别验收 `inspect-fds`、植物和动物的 trait 测试及 `parallel_map` 保序。 | 两条修前失败、修后通过 |
| `efb1ded`、`b825e11` | 按 [Berkeley Fall 2026 日历](https://cs61a.org/fa26/) 区分十二周自学节奏与官方日期。核对 HW4–7 分别在 10 月 2、9、16、30 日发布，并保留 Cats、Ants 的项目节点和验收。随后将回归中的两条跨行正则调整为 ES2017 兼容写法。 | 两条修前失败、修后通过 |

`f660b23` 合入主线 `b191994`，保留系统安全正文和测试。重生成后，296 条课程修订记录仅六份目标正文更新，哈希和日期均与正文及 Git 提交一致。148 条搜索记录和路由数据与合入主线后的基线逐字节一致。

六条页面回归在正文修正前均因断言失败，修正后 6/6 通过。核对主机负载、可用内存和同机作业后，串行通过 `npm run data:generate`、`npm run test:seo`（472/472）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445）和 `npx --no-install tsc --noEmit`。生产构建通过后只改了两条测试断言，随后重跑 SEO、lint 和类型检查，均通过。

34 个编程入门静态页通过 H1、canonical、en/zh/x-default 互链、SEO 描述和结构化数据检查，六个目标页展示修正后的说明，CS61A → CS61B 双语链接有效。14 个系统安全静态页均已生成，对应正文哈希与主线一致。`/api/en/courses` 和 `/api/zh/courses` 均返回 200，各含 17 门编程入门课程、7 门系统安全课程。MIT 6.092 的 WebPage 标题仍保留既有的编码空格，解码后与 SEO 标题一致。构建仍提示既有的 Next.js middleware 弃用警告。

复审覆盖基于 `b191994` 的完整 C03 差异，共 41 个文件，包括 17 对课程页、3 个既有指南、派生数据和相关回归。

## 第十一轮评审返工与复验（2026-12-21）

评审起点为 `86deb75`，主线基线为 `b191994`。问题来自双语课程 Markdown，经 `getCourseContent`、`loadCourse` 和 `markdownToHTML` 进入课程详情页及静态 HTML。修正落在正文，回归检查读者看到的内容。

| 提交 | 修正与官方依据 | 定向回归 |
| --- | --- | --- |
| `45e7f54` | [DEET](https://reberhardt.com/cs110l/spring-2021/assignments/project-1/) 和 [Balancebeam](https://reberhardt.com/cs110l/spring-2021/assignments/project-2/) 的 Getting set up 分别要求项目仓库邀请。双语项目说明与第 5–10 周区分公开题面和受邀材料。无邀请时用自编被调试程序验证进程控制、回溯和断点，用本地 HTTP 后端验证故障转移、恢复、限流与并发。 | 两条修前失败、修后通过 |
| `57eaf38` | [Stanford Winter 2022 公开页](https://web.stanford.edu/class/cs110l/) 列出日程和两个项目。概览及课程资源将本页沿用的 Spring 2021 学习路线明确为归档。 | 两条修前失败、修后通过 |
| `1598db7` | [KAIST CS431 测试目录](https://github.com/kaist-cp/cs431/tree/main/homework/tests) 有十个集成测试目标。第 12 周改为通过七份作业的全部测试，列出 [hello_server](https://github.com/kaist-cp/cs431/blob/main/homework/scripts/grade-hello_server.sh) 的三个目标和 [hash_table](https://github.com/kaist-cp/cs431/blob/main/homework/scripts/grade-hash_table.sh) 的两个目标。 | 两条修前失败、修后通过 |

六条双语渲染回归在修正前均因正文断言失败，修正后 6/6 通过。核对主机负载、可用内存和同机作业后，串行通过 `npm run data:generate`、`npm run test:seo`（478/478）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445）和 `npx --no-install tsc --noEmit`。整卡通过 `git diff --check`。

296 条课程修订记录仅更新本轮修改的四份正文，哈希和日期与正文及 Git 提交一致。148 条搜索记录和路由数据与评审起点逐字节一致。34 个编程入门静态页均通过 H1、canonical、en/zh/x-default 互链、SEO 描述和结构化数据检查，四个修改页展示修正后的说明。Chromium 通过本机生产服务器检查全部 34 页，375px 下均返回 200 且无横向溢出。初次使用 `127.0.0.1` 触发英文路由的本机重定向循环，改用 `localhost` 后通过，应用路由保持原样。

双语课程 API 均返回 200，每种语言各含 17 门编程入门和 7 门系统安全课程。主线的系统安全正文及哈希保持一致，对应 14 个静态页均已生成。MIT 6.092 的 WebPage 标题仍有既有的编码空格，解码后与 SEO 标题一致。构建仍提示既有的 Next.js middleware 弃用警告。

复审覆盖相对 `b191994` 的完整 C03 差异，共 41 个文件，包括 17 对课程页、3 个既有指南、派生数据和相关回归。

## 第十二轮评审返工与复验（2026-12-22）

评审起点为 `b6de17f`，主线基线为 `b191994`。两项 P1 的缺漏均来自双语课程 Markdown。正文经 `getCourseContent`、`loadCourse` 和 `markdownToHTML` 进入课程详情页及静态 HTML。本轮在正文补齐要求，并针对详情页实际渲染的内容编写回归。

| 提交 | 双语修正与官方依据 | 定向回归 |
| --- | --- | --- |
| `4e2e00e` | 按 [CS50x PS0](https://cs50.harvard.edu/x/2026/psets/0/#preliminary-course-setup) 和 [CS50P PS0](https://cs50.harvard.edu/python/psets/0/#what-to-do)，在访问说明与 PS0 补齐 GitHub 登录、授权 CS50、同意授课方访问提交和加入课程。 | 4 条修前失败、修后通过 |
| `4620902` | 按 [Bitcoin Price Index](https://cs50.harvard.edu/python/psets/4/bitcoin/#before-you-begin)，在 CS50P 访问说明、PS4 与第 4 周补齐 CoinCap 注册与 v3 API 密钥。用 `python bitcoin.py 1` 验证实际 API 请求，题面的 `check50` 使用模拟响应。 | 2 条修前失败、修后通过 |
| `407262f` | 按 [Songs](https://cs50.harvard.edu/x/2026/psets/7/songs/#spotify-wrapped) 和 [Fiftyville](https://cs50.harvard.edu/x/2026/psets/7/fiftyville/#specification)，在 CS50x PS7 与第 7 周明确 Songs 的 8 个 SQL 文件和写有反思的 `answers.txt`，以及 Fiftyville 逐条注释的 `log.sql` 和按模板填写的 `answers.txt`。 | 4 条修前失败、修后通过 |

修改前 10 条定向回归均因正文断言失败，修改后 10/10 通过。核对主机负载、可用内存及同机作业后，串行通过 `npm run data:generate`、`npm run test:seo`（488/488）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445）和 `npx --no-install tsc --noEmit`。整卡通过 `git diff --check`。

296 条课程修订记录仅更新四份目标正文，哈希和日期与正文及 Git 提交一致。148 条搜索记录和路由数据与评审起点逐字节一致。34 个静态课程页均通过 H1、canonical、en/zh/x-default 互链、SEO 标题与描述及结构化数据检查。四个目标页展示修正后的要求，CS61A 到 CS61B 的双语链接仍有效。Chromium 在 `localhost` 的生产服务上复验了全部 34 页，375px 下均返回 200 且无横向溢出。生产 API `/api/en/courses` 和 `/api/zh/courses` 均返回 200，每种语言各含 17 门编程入门和 7 门系统安全课程。14 份系统安全正文及哈希与主线一致，对应静态页均已生成。

浏览器复验时，服务绑定到 `127.0.0.1` 会触发英文页面重定向循环，改为绑定并访问 `localhost` 后通过。MIT 6.092 的 WebPage 标题仍有既有的编码空格，解码后与 SEO 标题一致。构建仍提示既有的 Next.js middleware 弃用警告。此次复验核对课程说明与站点渲染，未使用个人 GitHub 或 CoinCap 凭据提交作业或调用第三方 API。

复审覆盖相对 `b191994` 的完整 C03 差异，共 41 个文件，包括 17 对课程页、3 个既有指南、派生数据、回归测试和核对记录。

## 第十三轮评审返工与复验（2026-12-22）

评审起点为 `13d63ba`，主线基线为 `b191994`。三处问题均来自双语课程 Markdown。正文经 `getCourseContent`、`loadCourse` 和 `markdownToHTML` 进入详情页和静态 HTML。本轮修正正文，保留既有指南和渲染逻辑，回归检查读者实际看到的内容。

| 提交 | 双语修正与官方依据 | 定向回归 |
| --- | --- | --- |
| `f0877fe` | 按 [CS50P Final Project](https://cs50.harvard.edu/python/project/#how-to-submit) 补齐可访问的演示视频、表单、README 中的视频 URL，以及从项目目录运行 `submit50 cs50/problems/2022/python/project` 和提交后打开成绩册确认结课。 | 两条修前失败、修后通过 |
| `8ca74d4` | 按 KAIST CS431 的 [`hazard.rs`](https://github.com/kaist-cp/cs431/blob/main/homework/src/hazard_pointer/hazard.rs) 和 [`retire.rs`](https://github.com/kaist-cp/cs431/blob/main/homework/src/hazard_pointer/retire.rs) 修正加载指针、发布、校验及校验失败后重试的顺序。校验成功后才能解引用，移出共享结构后才退休，无 hazard pointer 保护时才回收。 | 两条修前失败、修后通过 |
| `fd6c705` | 按 [Birthdays](https://cs50.harvard.edu/x/2026/psets/9/birthdays/#testing) 和 [Finance](https://cs50.harvard.edu/x/2026/psets/9/finance/) 区分 PS9 与第 9 周的验收。Birthdays 手动新增生日并查看表格，题面无 `check50`。密码哈希、交易记录、个性化功能和自动检查归 Finance。 | 两条修前失败、修后通过，既有个性化功能双语回归仍通过 |

六条新增回归在修正前均因正文断言失败，修正后 6/6 通过。核对主机负载、可用内存和同机作业后，串行通过 `npm run test:seo`（494/494）、`npm run test:gaps`（124/124）、`npm run test:ui`（30/30）、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445，包含 `npm run data:generate`）和 `npx --no-install tsc --noEmit`。整卡通过 `git diff --check`。

296 条课程修订记录仅更新六份目标正文，哈希与 Git 日期一致。148 条搜索记录和路由数据与评审起点一致。34 个编程入门静态页均通过 H1、canonical、en/zh/x-default 互链、标题、描述和结构化数据检查，六个目标页展示修正后的要求，CS61A 到 CS61B 的双语链接有效。Chromium 在 `localhost` 的生产服务上复验全部 34 页，375px 下均返回 200 且无横向溢出。双语课程 API 均返回 200，每种语言各含 17 门编程入门和 7 门系统安全课程。14 份系统安全正文及哈希与主线一致，对应静态页均已生成。

MIT 6.092 的 WebPage 标题仍有既有的编码空格，解码后与 SEO 标题一致。构建仍提示既有的 Next.js middleware 弃用警告。本轮核对官方要求和课程页渲染，未替学员提交项目或运行课程作业。

复审覆盖相对 `b191994` 的完整 C03 差异，共 41 个文件，包括 17 对课程页、3 个既有指南、派生数据、回归测试和核对记录。

## 第十四轮评审返工与复验（2026-12-22）

评审起点为 `3c17b46`。COS126 双语 Markdown 把 Coursera 版的 `numberOfOpenSites()` 列入 Booksite 作业的必需接口，经过 `getCourseContent`、`loadCourse` 和 `markdownToHTML` 显示在两种语言的详情页。按 Princeton 的 [Booksite 题面](https://introcs.cs.princeton.edu/java/assignments/percolation.html) 和[评分说明](https://introcs.cs.princeton.edu/java/assignments/checklist/percolation.html)，在两份正文中删除该要求，保留 `open`、`isOpen`、`isFull`、`percolates`。两条新增渲染回归在修前均因多出的接口失败，修后均通过。

串行通过 SEO 496/496、搜索 124/124、UI 30/30、TypeScript、lint 和生产构建（445/445，含派生数据生成）。仅两条 COS126 修订记录更新，搜索索引和路由数据保持一致。34 个编程入门静态页通过 SEO 检查，Chromium 在 `localhost` 上复验 34/34 页均返回 200 且在 375px 下无横向溢出。双语课程 API 均返回 200，每种语言各含 17 门编程入门和 7 门系统安全课程。直接用 `127.0.0.1` 访问英文路径仍会触发本地重定向循环，本次验证使用 `localhost` 完成，应用路由保持原样。

复审范围为相对 `b191994` 的整卡差异，包括 17 对双语课程页、既有指南、派生数据和回归测试。

## 第十五轮评审返工与复验（2026-12-22）

评审起点为 `3d20a39`，整卡基线为 `b191994`。三项错误均出自课程 Markdown，经 `getCourseContent`、`loadCourse` 和 `markdownToHTML` 显示在详情页及静态 HTML。本轮只修正涉及的正文和派生修订记录，并检查实际渲染结果。上轮的 Booksite Percolation 接口保持原样。

| 提交 | 修正与依据 | 渲染回归 |
| --- | --- | --- |
| `cd4b3ca` | COS126 双语概述与访问说明区分公开下载和选课后的提交、成绩权限。匿名完整下载 [Fall 2026 归档](https://www.cs.princeton.edu/courses/archive/fall26/cos126/)中的作业 ZIP、试卷 PDF 和答案 PDF 均返回 200。Coursera 的 [Programming with a Purpose](https://www.coursera.org/learn/cs-programming-java) 和 [Algorithms, Theory, and Machines](https://www.coursera.org/learn/cs-algorithms-theory-machines) 都明确不发证，[Booksite](https://introcs.cs.princeton.edu/java/home/)列出的 CUbits 是独立途径。 | 两条修前失败、修后通过 |
| `4fbd7ec` | CS106B 双语作业 0 与第 1 周按[斯坦福题面](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1272/assignments/0-namehash/)说明独立运行 `NameHash.pro`，记录第 4 步的姓名哈希和第 5 步的调试数字。第 3 步是整理文件，选课者按涵盖第 3–5 步的 Google 表单要求提交。结对说明限定在允许结对的作业。 | 两条修前失败、修后通过 |
| `ceffb57` | 按 [SQLite 的 SELECT 处理说明](https://sqlite.org/lang_select.html#simple_select_processing)修正 CS50x 中文 PS7。`WHERE` 在分组前筛行，`HAVING` 在分组后筛组。用 SQLite 验证正确顺序得到 `[(2, 2)]`，把 `GROUP BY` 写在 `WHERE` 前报语法错误。 | 一条修前失败、修后通过 |

五条新增回归在原正文上因内容断言失败，修正后全部通过。合计七条定向用例通过，含两条既有 Percolation 回归。核对负载和可用内存后串行通过 SEO 501/501、搜索 124/124、UI 30/30、lint、生产构建 445/445 和 `tsc --noEmit`。构建重新生成的派生文件与提交一致。296 条课程修订记录中只有五个目标页发生变化，哈希和时间与源文件及 Git 记录一致。搜索索引和路由数据均与评审起点一致。

全部 34 个编程入门构建页已核对 H1、canonical、语言互链、SEO 元数据和结构化数据。五个目标页展示修正后的说明，双语 Percolation 仍列 `open`、`isOpen`、`isFull`、`percolates`。Chromium 在 `localhost` 的生产预览上以 375px 访问 34 页，均返回 200 且无横向溢出。双语课程 API 均返回 200，各含 17 门编程入门和 7 门系统安全课程。14 份系统安全正文及哈希与主线一致，静态页均已生成。

构建仍有既有的 Next.js middleware 弃用提示，MIT 6.092 双语 WebPage 标题仍含既有的编码空格，解码后与 SEO 标题一致。本轮未使用选课账号向 Google 表单提交作业。复审覆盖相对 `b191994` 的完整 41 文件和全部 17 对双语课程页。未新建 PR、合并或部署。

### 后续复验：DeCal Lab 9（2026-12-22）

在 `f2a88ad` 复审后，`4a7224aa85d34f17aad237ae34775122aab381e0` 补齐了 [英文](../course-content/en/programming-introduction/DeCal.md#lab-9-containers-with-docker-official)和[中文](../course-content/zh/programming-introduction/DeCal.md)的第 9 周与 Lab 9 说明。2026-12-22（新加坡时间）对照当日保存的 [Berkeley DeCal Lab 9 官方题面](https://decal.ocf.berkeley.edu/labs/9/)逐项复核。两种语言均覆盖 `hello-world` 安装验证、交互式 Ubuntu、Missile 与 fortune 镜像、保存 fortune Dockerfile 和 `docker images` 输出，以及三个 Apache 容器从宿主机端口 `4000`、`4001`、`4002` 映射到容器端口 `80`。两页都说明如何逐端口执行 `curl`、在三个容器运行时保存 `docker ps` 输出并解释各自的 ID 或名称，以及记录一条停止命令并确认三个容器均已停止。两页也都提醒重新登录以应用 Docker 组权限、分开两份 Dockerfile 并将 `missile.py` 放入构建上下文，以及确认端口可用和映射顺序。

[`tests/seo-home-links.test.tsx`](../tests/seo-home-links.test.tsx#L734) 的两条渲染用例在修前均因缺少 `hello-world` 验证失败，在 `4a7224a` 上均通过。该提交的 SEO 503/503、搜索 124/124、UI 30/30、lint、`tsc --noEmit` 和整卡 `git diff --check` 均通过。该提交此前的生产构建生成 445/445 个页面，已核对两份 DeCal 静态 HTML 的命令、端口、H1 和 canonical。人工复核覆盖题面、双语说明及渲染产物，未实际运行 Docker 实验或提交 Gradescope。

## PR #23 再复审返工与复验（2026-12-23）

评审起点为 `81a644c`，整卡基线为 `9c14ba6`。三处缺漏均来自中英文 DeCal 正文，经 `loadCourse`、`markdownToHTML` 和 `MDXRenderer` 显示在课程页。本轮修订仅涉及这三项验收及相应测试和派生记录。

| 范围 | 对照题面完成的修订 | 双语回归 |
| --- | --- | --- |
| Lab 4（`979f55d`） | 对照[第 4–5 题](https://decal.ocf.berkeley.edu/labs/4/#crash-the-service)，在第 4 周和独立实验段落补上记录崩溃命令、在 `[Service]` 中设置 `Restart=always` 与 `RestartSec=10`、重载后再次触发、根据日志时间戳和服务状态确认约 10 秒后自动恢复，并保存最终 `toy.service` 与验证输出。 | 修前 0/2，修后 2/2 |
| Lab 2（`b945302`） | 对照[电话簿题面](https://decal.ocf.berkeley.edu/labs/2/#scripting-lab-assignment)，补齐 `new/list/lookup/remove/clear`，核对同名多号码、按姓名删除及清空后输出 `phonebook is empty`。标明 tmux 选做，移除额外的错误处理要求。 | 修前 0/2，修后 2/2 |
| Lab 11（本记录所在提交） | 保留实验选做属性。按[第 4 题](https://decal.ocf.berkeley.edu/labs/11/#extending-helm-deployments)保存 Helm 配置与命令，核对 `mocktail-space` 中运行的 3 个 `ocf-mocktail` Pod。按[第 5 题](https://decal.ocf.berkeley.edu/labs/11/#choose-your-own-adventure)记录自选服务的安装和暴露步骤、命令、成功截图或受阻原因，以及一项学习心得。 | 修前 0/2，修后 2/2 |

串行通过 SEO 639/639、UI 32/32、gaps 124/124、analytics 119/119、admin 53/53、lint、生产构建 443/443、`tsc --noEmit` 和相对整卡基线的 `git diff --check`。构建重新生成 148 条搜索记录和 296 条课程修订记录。只有两条 DeCal 修订记录有变化，内容哈希、日期分别与 Markdown 和 Git 历史吻合，搜索索引和路由数据保持一致。

核对了 34/34 个编程入门静态页的 H1、canonical、语言互链、SEO 描述和结构化数据，并在两份 DeCal 静态 HTML 中确认三项验收内容。构建仍提示既有的 Next.js middleware 弃用。验证覆盖题面与页面产物，未在课程虚拟机执行实验或提交 Gradescope。本次复审范围仍为整卡的 17 对双语课程页、指南、派生数据和测试。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **R 卡**：`src/lib/markdownProcessor.ts` 仍在中文“课程资源”标题后注入 `liangtangjhz` 推广；本卡 17 对页面正文源文件无该词，但中文构建页仍出现 17 处；全站范围由 R 处理。
- **F 卡**：共享 FAQ/导航/页脚仍有 `Where do I find ...`、“我的学习”“我们的其他产品”等第一人称；本卡未改。
- **C01/C02 及 C04–C12**：其他目录课程正文与摘要中的旧自述、第一人称由各自卡片处理；本卡未触碰。C02 依赖虽于 2026-12-21 04:29 解除，其分支尚未合入本卡基线，本卡在最新 `origin/main`（含 #9 与 C12）上独立交付。
- **C12 派生数据日期**：基线 PR #10 合入后 `src/data/generated/course-revisions.json` 中 essential-tools 的旧分支日期与主线提交时间不一致；本卡按流程运行 `npm run data:generate` 后自动刷新为 `e60fed0` 时间，非覆盖内容结果。

## 回滚

回滚本卡时仅撤销本 PR 中的 34 个目标 Markdown、`src/data/course-guides.ts` 中 CS61A/CS50/Duke 三个条目、对应测试与本说明，并在回滚后的正文上重新运行 `npm run data:generate` 复核 `course-revisions.json` 与 `course-search-index.json`；不改动其他卡片、`catalog-routes.json` 与 `course-videos.json`。
