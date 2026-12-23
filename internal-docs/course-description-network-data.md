# 网络、分布式与数据库系统课程简介重写（C07）

2026-12-21 实施。Kandev 卡 `d3dec29c-ed4a-4776-9529-ecf214fdc071`（C07）。任务卡注明【依赖清理 2026-12-21 04:29】已解除对 C06「重写电子、计算机体系结构与系统基础课程简介」的依赖，按原子卡规则独立开发、验证与交付，不等待上游。基线为本地 `origin/main` `c795bff264502b4dff6674e9b81a3b87f3da6e2c`（已包含 C02 PR #11），分支 `feature/d3dec29c-ed4a-4776-9-jms`，目标分支 `main`。本卡单 PR、独立上线，合并与部署由「部署与验收」处理。

## 交付范围

仅修改 `course-content/{en,zh}/` 下 `computer-networks`、`parallel-distributed-systems`、`database-systems` 的 11 对双语页（22 个文件）、`src/data/course-guides.ts` 中同路径的 7 个既有指南、`tests/seo.test.ts` 本卡回归、`tests/course-facts.test.tsx` 中 CS144 先修与 CS168 资源断言、`src/data/generated/` 派生数据和本说明。未改其他目录课程、共享 FAQ、页面模板、解析器、标题策略、自动更新流程或 `catalog-routes.json`。

| 路径 | 英文正文 | 中文正文 | 本次处理 |
| --- | --- | --- | --- |
| `computer-networks/CS144` | 重写 | 重写 | 对齐 Fall 2026 的正式先修 CS111、Keith Winstein、八个 Checkpoint、`cs144/imp` 起始仓库与 `checkN-startercode` 分支、Ubuntu 26.04/g++ 15.2.0、评分权重与 Gradescope/私有仓库提交；重写 Checkpoint 4 真实网络测量与 Checkpoint 7 综合互联网；更新同路径指南 |
| `computer-networks/CS168` | 重写 | 重写 | 对齐本页核对的 Fall 2026 公开课次（`fa26.cs168.io`），保留 Summer 2026 与 Spring 2025 归档；区分 Fall 2026 三个项目与 Summer 2026 的 TCP 子集 Project 3；记录 50%/25%/25% 评分、团队/LLM/合作政策与 Gradescope/本地测试差异；注明课表和课件公开、讲课录像受限，并更新 CS168 回归断言（无既有指南）|
| `computer-networks/topdown` | 重写 | 重写 | 对齐 Kurose & Ross 第 9 版（Pearson，2025）配套站：在线讲座仍基于第 8 版更新中、Wireshark 9.0 实验主题与抓包包、交互题/知识点自测与公开编程练习；保留 CS144 内链与 @PKUFlyingPig 署名；更新同路径指南 |
| `computer-networks/topdown_ustc` | 重写 | 重写 | 对齐郑烇、杨坚中科大课程：第 7 版（2016）、B 站 69 讲 2020 年秋季录制、课件压缩包与 2020/2025 课件说明、评论区仅答原理问题；明确无官方作业，给出自拟练习；2026-12-23 复核官方 Wireshark 实验页与 trace 下载入口；抓包验收允许如实记录未观察到重传或重复 ACK，出现时引用包号和序号/ACK 值；更新同路径指南 |
| `parallel-distributed-systems/CS149` | 重写 | 重写 | 对齐最新公开 Fall 2025 页面：Kayvon Fatahalian 与 Kunle Olukotun、五次编程作业（myth/ISPC、任务图、CUDA T4、Trainium2、H100 队列）、CS111 建议先修、56/12/4/12/16 评分、八天迟交规则与硬件权限；保留 Fall 2021、CMU 15-418 Spring 2018 归档与录像；修正旧“同一授课人”表述；更新同路径指南 |
| `parallel-distributed-systems/MIT6.824` | 重写 | 重写 | 对齐 Spring 2026 6.5840：22 讲、5 个 Go Lab 及分阶段截止日期、`6.5840-golabs-2026`、40/20/20/15/5 评分、72 小时迟交限制与口头检查、无教材以论文为主；区分 2021 归档 Lab 结构；保留中文视频翻译、@PKUFlyingPig 与 @OneSizeFitsQuorum 署名；更新同路径指南 |
| `database-systems/15445` | 重写 | 重写 | 对齐 Fall 2026（2026-12-22 核对官方 syllabus、FAQ、schedule、assignments 与 Project 0–4 页面）：P0 C++ Primer 至 P4 乐观 MVCC、作业 15%、Project 40%（提交 30%、两次 DRC 10%）、期中 20%、期末 25%；P0 自学验收采用 Debug 构建和显式运行 primer 测试，校内截止日期仅作历史安排；校外 Gradescope 在校内截止后开放；保留历史项目变化、社区资源、论文笔记与 15-721 链接；更新同路径指南 |
| `database-systems/15799` | 重写 | 重写 | 对齐轮换专题。Spring 2025 Query Optimization 的评分包含两个项目、期末笔试、阅读作业与课堂记录。Spring 2022 Self-Driving DBMS 包含 PostgreSQL Auto Tuner、NoisePage Pilot 和 Group Project。保留 Fall 2013 Big Data 研讨。将 Spring 2025 在校生提交日期标为历史安排，自学产出为可运行代码、评测结果、报告和本地或录制演示。三个归档主页顺序与 `sameAs` 保持不变 |
| `database-systems/CS122` | 重写 | 重写 | 对齐 Winter 2018-2019 归档：7 个 Assignment + 2 个 TPC-H Challenge、NanoDB、Java 11/Maven 3.6.0/TestNG/IDEA/Python、GitLab 群组与 `nanodb-base`；保留原 `### Assignment 1/2/3` 锚点；记录设计文档与耗时报告要求 |
| `database-systems/CS186` | 重写 | 重写 | 对齐 Fall 2026：Alvin Cheung、CS61A/B 强制与 CS61C 预期、P0–P6 与历史截止日期、5/40/55 评分、10080 分钟顺延、代码问答上限、公开只读 `fa26-rookiedb` 与 Classroom 50 私有仓库；自学验收改为本地 Project 0 检查、SQL/SQLite 结果对照及测试记录，Vitamins 和 Gradescope 日期明确为在校历史安排；更新同路径指南 |
| `database-systems/CS346` | 重写 | 重写 | 对齐 Spring 2015 归档（原网址 404）：Chris Re/Jaeho Shin、CS145/CS245 与 C/C++/Unix 先修、PF 提供 + RM/IX/SM/QL 四个组件 + EX 个人扩展、90/10 评分与历史截止日期、个人独立完成；将提案改成本地可检查的范围、接口草图、里程碑和测试计划，将最终提交改成本地/录制演示、组件测试、效率数据与设计报告；说明 `junkumar/redbase` 为 2011 参考实现而非 2015 起始仓库 |

范围外未改动：其他目录课程、`src/data/category-guides.ts`、`src/lib/courseFacts.ts`、页面组件、解析器、自动更新流程、`src/data/course-videos.json` 与 `catalog-routes.json`。

## 逐页来源、版本、核对日与受限入口

除特别注明外，核对日期均为 2026-12-21。15-445 与 CS186 双语页和指南于 2026-12-22 按相应学期资料复核。CS168 与 MIT 6.824 正文于 2026-12-23 更新核对日期。同日复核 CS149 Assignment 1–3 的运行条件、CS144 的正式先修及 15-799 Spring 2025 的评分。每页在元数据后以完整首段作为摘要（≤150 字符，无省略号），在 `### Overview`/`### 概述` 记录来源、版本、核对日与访问限制，并含 8 周计划（每周主题、练习、可检查产出）与项目/自拟练习步骤、检查与易错点。

| 路径 | 一手来源与核对版本 | 受限入口 / 环境 | 改写或保留理由 |
| --- | --- | --- | --- |
| `computer-networks/CS144` | `cs144.github.io`（Fall 2026 首页与 `lab_faq.html`）、`assignments/check0..check7.pdf`、`github.com/cs144/imp` 分支列表（均 200） | Ed、Gradescope、Canvas、实验课与考试限斯坦福；私有 GitHub `imp` 仓库需添加 `cs144-grader`；环境 Ubuntu 26.04 LTS / g++ 15.2.0 / C++ 2023 标准，工具 git、cmake、gdb、clang 系列、tcpdump、tshark | 旧文为通用/Winter 2024 描述，未含 Fall 2026 权重、Imp 仓库、Checkpoint 4 一小时测量与 Checkpoint 7 班级互联网；按新版重写并说明每学期起始代码变化 |
| `computer-networks/CS168` | `cs168.io`（2026-12-21 核对时重定向至 `fa26.cs168.io`）、`fa26.cs168.io/{policies,proj1,proj1/proj1a,proj1/proj1b,proj2,proj3}`、`su26.cs168.io`、`sp25.cs168.io`、`textbook.cs168.io`（均 200） | 课表与课件公开，YouTube 录像无法匿名播放。Ed、Gradescope、OH 队列、延期表与 bCourses 录像限伯克利；P1 自动评测在 Gradescope 且本地无测试，P2 本地单元测试无隐藏测试，P3 隐藏 ns-3 负载；P3 需 Python 3.10+、C++ 编译器、CMake 3.25+ 或教学机 | 旧文写 Summer 2026 当前、先修 CS61B+建议 CS61C、P1–P3 为旧版；2026-12-21 核对时 `cs168.io` 指向 Fall 2026，政策页注明 CS61C 为正确先修且不强制检查，Project 3 已改为 Transport It Your Way（Teams 2–3、ns-3、Stage 0–3、编码代理仅限 Stage 2/3），与 Summer 2026 的 TCP 子集项目不同；同步更新事实列表与操作说明 |
| `computer-networks/topdown` | `gaia.cs.umass.edu/kurose_ross/{index,lectures,wireshark,programming}.php`（均 200） | 公开页面、Wireshark 9.0 实验/抓包包与编程练习。教师可获取答案，配套站不统一评分 | 旧文称“经典教材”但未标版次与 9 版视频/实验更新状态；补充第 9 版（2025 年夏）、在线讲座仍为 8 版更新中、9.0 Wireshark 主题与 trace 包、公开编程练习；保留 CS144 内链与署名 |
| `computer-networks/topdown_ustc` | `staff.ustc.edu.cn/~qzheng/teaching.html`、B 站 API/页面 `BV1JV411t7ow`、`cn.zip` 链接（均 200） | 公开网页、B 站视频与课件压缩包；视频简介中的夸克网盘为第三方可能需要账号；无官方作业/答案，评论区仅一般原理问题 | 旧文以宣传口吻描述“神书”“火的课”且未给录制年份与版本；改为客观说明 1996 年起课程、2020 年秋季录制 69 讲、2021-01-07 发布、第 7 版 2016 与无官方作业；给出自拟抓包/路由/拥塞控制练习 |
| `parallel-distributed-systems/CS149` | `gfxcourses.stanford.edu/cs149/fall25` 与 `courseinfo`、`fall21`；`github.com/stanford-cs149/{asst1,asst2,asst3,asst4-trainium2,asst5-kernels}` README；CMU 15-418 Spring 2018 首页与 schedule（Wayback 2025-11-27 快照） | Ed/Canvas 与正式提交限斯坦福；PA1 用 myth 机器，PA2 AWS c7g.4xlarge，PA3 AWS T4 GPU，PA4 AWS Trainium2 `Trn2.3xlarge`，PA5 H100 队列需 SUNet 注册与 `popcorn-cli` | 旧文称 15-418 与 CS149 同一教师、作业含 OpenMP/Spark；实际最新公开页为 Fall 2025，五个作业为 myth 剖析、任务图、CUDA 圆形渲染、Trainium2 融合卷积、H100 内核，OpenMP/Big Graph 属 Fall 2021 归档；CMU 15-418 Spring 2018 为 Bryant/Kesden，含公开录像；据此重写并标注硬件限制 |
| `parallel-distributed-systems/MIT6.824` | `pdos.csail.mit.edu/6.824/{,general,schedule,labs/lab-mr,labs/lab-kvsrv1,labs/lab-raft1,labs/lab-kvraft1,labs/lab-shard1}.html`（均 200） | Gradescope 提交、Piazza、口头检查、考试与答疑限 MIT/选课学生；课程公开站点、论文、往年试题与 2021 等归档公开；Go 1.x、`go test -v -race`；评分运行不带 `-race` | 旧文项目名笼统且无 2026 分阶段截止/评分/72 小时规则/检查机制；按 Spring 2026 6.5840 重写并区分 2021 归档与 OneSizeFitsQuorum 笔记；保留中文翻译与两项社区署名 |
| `database-systems/15445` | 官方 [Fall 2026 syllabus](https://15445.courses.cs.cmu.edu/fall2026/syllabus.html)、[FAQ](https://15445.courses.cs.cmu.edu/fall2026/faq.html)、[schedule](https://15445.courses.cs.cmu.edu/fall2026/schedule.html)、[assignments](https://15445.courses.cs.cmu.edu/fall2026/assignments.html)、Project 0–4 页面，以及 BusTub 固定版本 `820bcaf90710ec39f463532a10f6c66cd2368491` 的 [`test/CMakeLists.txt`](https://github.com/cmu-db/bustub/blob/820bcaf90710ec39f463532a10f6c66cd2368491/test/CMakeLists.txt) 与 [`robin_hood_hash_set_test.cpp`](https://github.com/cmu-db/bustub/blob/820bcaf90710ec39f463532a10f6c66cd2368491/test/primer/robin_hood_hash_set_test.cpp)；2026-12-23 复核固定提交中的测试注册与运行目标；未在本机编译 BusTub | 校内提交、Piazza 与 Fall 2026 录像限 CMU；FAQ 说明各项目截止后向非 CMU 学习者开放 Gradescope；P0 的 2026-09-06 满分期限只属于当期校内选课要求，现已过去。CMake 以 `test/*/*test.cpp` 自动注册 GTest 目标，并将目标设为 `EXCLUDE_FROM_ALL`；自学者需显式构建 `robin_hood_hash_set_test` 并运行 `build/test/robin_hood_hash_set_test`。全项目 `make check-tests` 还执行 Project 3 的 `p3.01-seqscan.slt`，P0 完成时不适合作为验收。课程禁止公开项目解答 | Fall 2026 的 P0 是 C++ Primer，随后 P1 ARC/磁盘调度器/缓冲池、P2 B+ 树、P3 查询执行、P4 乐观 MVCC；评分为作业 15%、Project 40%（项目提交 30%、两次 DRC 10%）、期中 20%、期末 25%；不再以 Spring 2026 的 P0、截止政策或评分代表当前版本，旧项目变化仍按历史记录保留 |
| `database-systems/15799` | `15799.courses.cs.cmu.edu` 直连超时；Spring 2025 首页/schedule/syllabus/project1/project2（Wayback 2026-07-18 等）、Spring 2022 首页/syllabus/projects/project1/project2（Wayback 2026-12-10 等）、Fall 2013 首页（Wayback 2025-12-07） | Piazza、Student Center、课程平台与选课资源受限；公开归档页面与 Spring 2025 YouTube 播放列表；各组项目在 NoisePage/PostgreSQL 与 Calcite 等本地环境实现 | 旧文称 Spring 2022 为“2 Projects + 1 Group Project”，实际为 3 个项目（P1 个人 20%、P2 三人组 25%、P3 15%）；补充 Spring 2025 两项目（个人 20%、三人组 40%）与 15% 期末笔试、评分/展示节点，以及 Fall 2013 内容；保持三个主页顺序与嵌套结构以免破坏资源角色断言 |
| `database-systems/CS122` | `courses.cms.caltech.edu/cs122/` 直连超时；主页（Wayback 2026-01-16）、assignments 索引/各 lab 页与 testing/intro/lectures（Wayback 2025-03-20）、`gitlab.caltech.edu/cs122-19wi` 与 `nanodb-base`（200） | GitLab 团队仓库需 Caltech IMSS 账号；`nanodb-base` 与 `cs122-19wi` 公开；旧课程站点与录像通过 Wayback 访问；Java 11、Maven 3.6.0、TestNG、IntelliJ IDEA、Python | 旧文只列前 3 个 Assignment 概要与粗略描述；补齐 A1–A7（存储层、SQL 翻译与连接、统计与代价、连接优化、高级子查询、B+ 树、WAL 恢复）与 TPC-H 两挑战、工具链、设计文档/耗时要求与 2019 归档说明；保留原 `### Assignment 1/2/3` 锚点 |
| `database-systems/CS186` | `cs186berkeley.net/{,syllabus,projects,projects/0..6}`（2026-12-22 核对，均 200）、YouTube 播放列表、B 站 `BV13a411c7Qo` 元数据、GitHub `berkeley-cs186/fa26-rookiedb`（200） | Gradescope、Ed、bCourses、Zoom、Classroom 50 私有仓库限伯克利；公开只读骨架与课程网站/项目页；Fall 2026 录像在 bCourses，公开 YouTube/B 站为往期课程 | 复核确认 Fall 2026 已结束，2026-09-10 等日期只属在校生历史日程。自学者第一周用本地 Project 0 检查与 SQL/SQLite 对照报告；Gradescope Vitamins 不作为自学验收；P0–P6 日期与 5/40/55 评分保留历史限定；更新双语正文、指南与 SEO 断言 |
| `database-systems/CS346` | `web.stanford.edu/class/cs346/2015/` 返回 404、`/class/cs346/` 为空；课程主页与 RedBase 页按 Wayback 2026-09-24 / 2026-08-07 快照；`github.com/junkumar/redbase` 与 README（200） | Piazza、Student Center 与课堂讲义限原选课学生；归档公开页面、GitHub 参考实现；无 2015 官方起始仓库 | 旧文先修写“无”、只列 4 Projects + 1 Extension；官方先修为 CS145/CS245 及 C/C++/Unix 经验，项目为提供 PF 后的 RM/IX/SM/QL 四部分 + EX 个人扩展，且为个人独立完成；校内截止日期仅作 Spring 2015 历史日程，自学验收为本地提案与演示/报告/测试；`junkumar/redbase` 是 2011 参考实现而非 2015 起始仓库；保留原链接并加 Wayback 入口 |

## 内容与事实核对要点

- **去除亲历口吻、翻译腔与宣传语：** 删除“a giant in the field”“一位拥有自己创业公司的学界业界双巨佬”“神书”“火的课”“个人建议”“我个人是观看的”等表达；全部改为围绕课程、版本、实验、检查点与访问权限的第三人称客观说明。中英文按各自语言组织，不逐句互译，未跨课套用模板。
- **摘要与元数据：** 22 个首段摘要均 ≤150 字符、完整句并带句末标点，无 `...`/`…`；15-445 与 CS186 双语指南 `updatedAt` 为 `2026-12-22`，其余五个指南 `updatedAt` 为 `2026-12-21`，描述 ≤158 字符、完整句，标题与 `related` 保持不变。目录、搜索索引与课程 API 摘要由同一首段生成。
- **CS168 现有资源断言：** 2026-12-21 核对时 `cs168.io` 重定向到 Fall 2026 站点 `fa26.cs168.io`，`su26.cs168.io` 页面顶部明确提示为 past semester；原测试把 `sameAs` 与 FAQ 主页固定在 `su26.cs168.io`，属于已过时的学期断言。已把 `tests/course-facts.test.tsx` 的Fall 2026 主页断言更新为 `fa26.cs168.io`，并额外验证 `fa26`、`su26`、`sp25` 三个网站资源与 `textbook.cs168.io` 教材资源仍在；第二十轮复核后，播放列表链接仅在概述中用于说明访问限制，资源列表将录像标为未公开。速览、FAQ 和结构化数据继续使用 Fall 2026 主页。
- **版本与学期区分：** CS168 明确 Fall 2026 的 P1 Traceroute、P2 距离向量路由（10 个 Stage、本地测试）与 P3 Transport It Your Way（4 个 Stage、ns-3、Teams 2–3、隐藏负载），并单列 Summer 2026 归档的旧 TCP 子集 P3，避免混用；MIT 6.824 区分 Spring 2026 6.5840 与 2021 归档的四实验结构；15-445 当前版本为 Fall 2026，P0 是 C++ Primer，评分为 15/40/20/25，Spring 2023 COW Trie 保留为历史项目记录；CS186 将 Fall 2026 截止日和 Vitamins 标为在校历史安排，为自学者提供本地 Project 0、SQL/SQLite 查询比对与测试记录；15799 与 CS346 将原校内截止日期标为历史安排，并给出可本地检查的代码、测试、报告和演示产出；CS149 区分 Fall 2025 五作业与 Fall 2021 四作业、CMU 15-418 Spring 2018 归档。
- **材料归属与检查点：** CS144 核对实际的起始分支和 CMake 测试目标，以及 Checkpoint 4 一小时 ping 测量要求；CS168 核对 P1A/1B 通过 Gradescope 评测而 P2 本地单元测试、P3 `make setup`/`make doctor`/`make run SCENARIO=...`；MIT 6.824 核对 `6.5840-golabs-2026`、各 Lab 测试目录与 `go test -v -race`；15-445 按 Fall 2026 Project 0–4 页面及固定 BusTub 源码提交核对：P0 使用 Debug 构建，`robin_hood_hash_set_test` 由 CMake 注册但排除在默认构建之外，需显式构建并运行该目标；整套 `make check-tests` 会包含 P3 顺序扫描 SQLLogicTest，不能作为只完成 P0 的验收；校外 Gradescope 评分须等校内截止后开放；CS186 核对 `fa26-rookiedb` 骨架与 Gradescope/Classroom 50 的访问限制；自学者通过本地 Project 0、SQL/SQLite 比对与测试报告验收，不要求提交受限 Vitamins；CS122 核对 `mvn test`、TestNG 与 IDEA 断点配置注意；CS346 核对 PF 提供与 RM/IX/SM/QL/EX 结构；2015 截止日只作校内历史日程，自学验收使用本地测试、效率数据、报告与演示。
- **访问限制：** 15445、15799、CS122、CS346 与 CMU 15-418 页面在各自核对日直连超时或返回 404，均以已注明日期的 Internet Archive 快照核对并在正文写明；CS149 的 myth/AWS/H100、CS144 的私有仓库/Gradescope、CS186 的 Classroom 50/bCourses、CS168 的 Ed/Gradescope、MIT 6.824 的 Gradescope/Piazza/check-off、15-445 Fall 2026 录像仅 CMU 可访问且 Gradescope 在校内截止后开放给非 CMU 学习者、CS122 的团队仓库与 CS346 的 Student Center 等限制逐页写明。
- **H1/锚点/链接/署名：** 22 个文件的全部既有 H1–H3 标题均保留（脚本比对 0 缺失），包括 CS122 的 `### Assignment 1/2/3` 与中文 `### Assignment1/2/3`；原有 URL 全部保留（脚本比对 0 缺失），并补充 CS144 的 `cs144/imp`、CS168 的 `fa26.cs168.io` 与各 Lab 页面、MIT 6.824 各 Lab 页面、15-445 Fall 2025 播放列表与项目页等可核对链接。topdown 指向 CS144 的内链 `./CS144.en.md` / `./CS144.md` 保留并由测试验证渲染路径；CS168/CS122/CS346 的 @PKUFlyingPig、MIT 6.824 的 @OneSizeFitsQuorum 与中文视频翻译、15-445 的 @xzhseh/@ysj1173886760/Discord、CS144 的 @xzhseh/Nick McKeown/蒋炎岩等署名全部保留。
- **第一人称与引流扫描：** 对 22 个 Markdown 源文件、摘要、SEO 描述、目录条目与搜索索引扫描英文 `I/me/my/mine/we/us/our` 完整词、中文 `我/咱/笔者/本人/亲测`、`I took the version`、`微信号`、`加微信`、`WeChat ID`、`公众号`、`liangtangjhz` 等；本卡输出零命中（CS346 原文中的 `file I/O` 已改写为 `file input/output`/`文件输入/输出` 以避免把标准缩写算作人工例外）。公开正文未出现微信或引流。构建后的中文页仍出现 R 卡的共享注入，英文页与中文页的公共 UI/FAQ 仍出现 F 卡文案及代码参数 `ping -i`、Next.js RSC 负载 `I[` 等渲染/脚本误报，均为其他共享来源或非可见正文，见下节与验证记录。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **R 卡：** `src/lib/markdownProcessor.ts` 仍在中文 `## 课程资源`/`课程资源` 标题后注入 `liangtangjhz` 推广；本卡 22 个 Markdown 源文件本身无该字符串，但构建后的中文页仍会出现共享注入，由 R 处理。
- **F 卡：** 共享 FAQ 与页面组件中的第一人称文案（如 `CourseLearningActions.tsx`、`Footer.tsx`、`courseFacts.ts` 模板）未改动，由 F 处理。
- **其他正文卡：** 其他目录课程正文与本卡无关的共享文案不在范围，按各自卡片处理；最终合入卡再在全站双语复扫。

## 测试与派生数据

新增/扩展回归位于 `tests/seo.test.ts`：

- `network, distributed and database rewrites keep complete metadata, weekly plans, clean wording and derived indexes`：对 11 路径 × 2 语言检查 SEO 标题/描述长度与句末标点/无省略号/无第一人称与旧自述/无联系方式、Course schema 与 canonical/OG/Twitter/语言互链、可见核对日期、8 周计划与三类标记数量、每页易错点、网站资源；核对生成搜索索引与目录条目的标题/摘要/完整性与 7 个指南日期/描述长度。
- `network, distributed and database rewrites document verified versions, access limits and preserved facts`：逐路径核对版本、学期、工具环境、项目结构、受限入口与关键事实；核对 CS168 Fall 2026 站点、归档与教材、CMU 15-799 三个主页顺序与 `sameAs`、topdown 到 CS144 的双语内链、CS144 事实字段与 topdown 两页无编程语言事实；不删除或放宽既有断言。

派生数据流程：正文/指南/测试提交后执行 `npm run data:generate`，核对 `catalog-routes.json` 无 diff、`course-search-index.json` 仅本卡 11 个路径变化、`course-revisions.json` 仅本卡 22 个文件哈希与 `lastModified` 更新（`lastModified` 来自内容提交的 Git 历史，不手填日期）。

## 验证记录（2026-12-21）

基线：`origin/main` = `c795bff264502b4dff6674e9b81a3b87f3da6e2c`（分支起点与 `origin/main` 一致，不含 C06 提交；任务卡已注明 C06 依赖解除）。

实现提交：

- 正文、指南、测试与本说明：`be76c83dbc0eb04b133890bbd5cb28dc6e7168ba`
- 派生数据：`90da51bc3a853e8aee6baca3269c8847f91d81b2`
- CS346 措辞修正（`file input/output`）：`47e7025cced53e87b2157bda13c28014330d90bc`
- 对应修订哈希刷新：`f039727c0e267fb8f9a5f82c9119a75dd5f74b60`（验证时 HEAD）
- 本说明的验证记录补记：见本文件最后一次 `docs(internal)` 提交

所有检查在最终内容 HEAD `f039727c0e267fb8f9a5f82c9119a75dd5f74b60` 上串行执行；检查前负载约 0.9–2.2，可用内存约 22 GiB，无并行子 agent 或后台 AI。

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
- `src/data/generated/course-search-index.json` 仅本卡 11 个路径条目变化（共 39 行增删），摘要/描述同步为新正文。
- `src/data/generated/course-revisions.json` 仅本卡 22 个中英文文件哈希与 `lastModified` 更新为 `2026-12-21T10:09:50.000Z`（CS346 两文件在措辞修正后刷新为 `2026-12-21T10:14:38.000Z`，对应内容提交时间）；未手改生成文件或日期；构建内再次运行 `data:generate` 后 `git status` 干净（仅本地未跟踪的 `node_modules` 软链，不提交）。

### 测试、类型、lint 与构建

- `npm run test:seo`：退出码 0；`# tests 263`、`# pass 263`、`# fail 0`，`duration_ms 19336.906113`；其中本卡新增两项测试（`ok 244`、`ok 245`）与更新后的 CS168 用例（`ok 48`）均通过。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`，`duration_ms 2062.715325`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`Generated 148 course search entries`；`Generated SEO routes and 296 course revisions`；`✓ Compiled successfully in 4.0s`；`✓ Generating static pages using 19 workers (445/445) in 16.0s`；构建后工作区干净（仅 `node_modules` 软链未提交）。

### 页面、API、目录与静态输出核对

在最终构建上以 `npx next start -p 3124` 启动本地生产服务并逐项核对：

- 22 个双语课程页（11 路径 × 2 语言）全部返回 200；每页唯一 H1 与 `course.title` 一致；`<title>` 包含 `getCourseSeo.title`；`meta[name=description]`、`og:description`、`twitter:description` 与 `getCourseSeo.description` 一致；`og:title`/`twitter:title` 包含 SEO 标题；canonical 与 `en`/`zh`/`x-default` 语言互链一致；JSON-LD 的 `WebPage`、`Course` 字段与 SEO/页面一致；`FAQPage.mainEntity` 数量与答案逐条与 `buildCourseFaq` 输出一致；每页可见正文包含核对日期 `2026-12-21` 并渲染 8 个周计划标题。
- `/api/en/courses` 与 `/api/zh/courses` 返回 200：两种语言各 11 个本卡路径全部存在；`summary`/`summaryEn` 与课程解析结果一致、长度 ≤150、以句末标点结束、无省略号；API 条目中无旧自述、第一人称或联系方式/引流。
- 6 个分类目录页（`computer-networks`、`parallel-distributed-systems`、`database-systems` × 中英文）返回 200，对比表均包含对应课程链接。课程摘要在搜索索引与课程 API 中核对。
- CS346 最终产物包含新措辞 `file input/output` / `文件输入/输出`，不含旧 `file I/O` / `文件 I/O`；内部文档隔离检查：`public/`、`course-content/`、`src/data/generated/`、`.next/static/`、`.next/server/` 均未检出本文件名或正文特征串，`/api/docs` 返回 404，构建路由表无 `/api/docs`。
- 本卡 22 个 Markdown 源文件、摘要、SEO 描述、指南描述与课程 API 条目扫描无第一人称/旧自述/微信号/引流残留。构建后的中文页每页仍出现 1 处 R 卡共享注入 `添加微信liangtangjhz免费领取互联网大厂面试资料`；中英文共享 UI/FAQ 仍有 F 卡的 `Where do I find …`、`我的学习`（`My learning`）、`我们的其他产品`（`We Also Build…`）及 `ping -i` 代码参数等；这些均不属于本卡正文，由 R/F 卡处理。

### 责任边界复扫

本卡 11 对双语页的源文件、摘要、SEO 描述、目录条目、搜索索引与课程 API 输出：英文真实第一人称/旧自述/微信号/引流零命中，中文真实第一人称零命中；构建 HTML 的剩余命中仅来自其他卡共享来源（R 卡渲染注入、F 卡共享 FAQ/组件文案）与代码参数/RSC 脚本误报。最终合入卡再在全站双语复扫中统计并区分。

## 首轮评审返工

2026-12-21 按首轮评审修正三项课程事实。缺陷均来自双语 Markdown，课程页通过 `loadCourse` 读取正文，再由 `markdownToHTML` 渲染。页面模板和解析器保持原样。

| 课程与提交 | 正文修正及依据 | 回归结果 |
| --- | --- | --- |
| MIT 6.824 · `13867d6` | Spring 2026 Lab 2 使用 `Get` 和带版本的 `Put`，重发 `Put` 收到 `ErrVersion` 时返回 `ErrMaybe`。Lab 4B 无快照，4C 加入快照。Lab 5A–5D 分别对应组间分片迁移、控制器故障恢复、并发控制器和自选扩展。同步修正周计划。核对 [Lab 2](https://pdos.csail.mit.edu/6.824/labs/lab-kvsrv1.html)、[Lab 4](https://pdos.csail.mit.edu/6.824/labs/lab-kvraft1.html) 和 [Lab 5](https://pdos.csail.mit.edu/6.824/labs/lab-shard1.html)。 | 修前 14 项失败，修后 14 项通过 |
| CS144 · `2524789` | Checkpoint 1 使用 `Reassembler::insert` 和 `count_bytes_pending`。Checkpoint 3 仅在通告窗口非零时为超时重传将 RTO 翻倍。Checkpoint 6 和第 7 周说明无匹配路由或 TTL 耗尽时丢包即可。核对 [Checkpoint 1 第 4 页](https://cs144.github.io/assignments/check1.pdf#page=4)、[Checkpoint 3 第 4 页](https://cs144.github.io/assignments/check3.pdf#page=4) 和 [Checkpoint 6 第 6 页](https://cs144.github.io/assignments/check6.pdf#page=6)。 | 修前 8 项失败，修后 8 项通过 |
| CS168 · `9eaa850` | Fall 2026 Project 2 仅向 Gradescope 提交 `dv_router.py`。核对 [Project 2 的 Submission and Grading](https://fa26.cs168.io/proj2/#submission-and-grading)。 | 修前 2 项失败，修后 2 项通过 |

- 在各项修正前运行对应的新增用例。三项共 24 个用例按预期全部失败，在修正后的正文上全部通过。
- 正文版本 `9eaa850` 已串行通过 `npm run test:seo`（287/287）、`npm run test:ui`（30/30）、`npx tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。
- 本地生产服务复核原卡 22 个双语课程页的 H1、SEO 元数据、语言互链、JSON-LD、核对日期与八周计划，并再次将 24 条段落用例应用到六份修订后的可见正文。6 个分类目录页和 2 个课程 API 均返回 200，覆盖原卡全部课程。API 摘要与解析结果一致，`/api/docs` 返回 404。
- `npm run data:generate` 及构建内的生成步骤均完成，输出 148 条搜索索引与 296 条课程版本记录。本轮只更新六份修订正文的版本哈希与提交时间，搜索索引和目录路由无差异。

## 第二轮评审返工

2026-12-21 核对，修前版本为 `833304b`。正文问题在双语 Markdown 修正，经 `loadCourse` 读取后由 `markdownToHTML` 输出。Top-Down 的错误说法还来自双语课程指南的 `description`，经 `getCourseSeo` 同时进入页面描述、Open Graph、Twitter 和 Course JSON-LD，因此一并修正指南源数据。

| 课程与提交 | 来源及修正 | 新增回归 |
| --- | --- | --- |
| 15-445 · `e483ec5` | [Spring 2026 Project 0 的 Testing](https://web.archive.org/web/20261201/https://15445.courses.cs.cmu.edu/spring2026/project0/#testing) 要求去掉 `DISABLED_`，否则 GTest 跳过用例。[同学期 FAQ Q7 归档](https://web.archive.org/web/20261201/https://15445.courses.cs.cmu.edu/spring2026/faq.html#q7) 说明项目自动评分在各自的 CMU 截止日后向非 CMU 学习者开放。正文区分校内提交入口、Piazza、当期录像和对外自动评分。 | 修前 4 项失败，修后 4 项通过 |
| CS144 · `5133e4a` | 对照 [cs144/imp 分支清单](https://github.com/cs144/imp/branches)、[测试目标](https://github.com/cs144/imp/blob/check7-startercode/etc/tests.cmake)、[Checkpoint 3 §4.1.2](https://cs144.github.io/assignments/check3.pdf) 和 [Checkpoint 4 第 5、10 题](https://cs144.github.io/assignments/check4.pdf)。列明实际分支和目标及 Checkpoint 4、7 的验证方式。改用 `tcp_ipv4` 与 `tcp_native` 互测，区分 N 与 N+1 的 RTT 散点图和 −10 到 10 阶丢包自相关。 | 修前 5 项失败，修后 5 项通过 |
| Top-Down · `3368787` | 对照作者的 [Programming Assignments](https://gaia.cs.umass.edu/kurose_ross/programming.php)。正文列出 Webserver、UDP Pinger、RDT 和 Distance Vector，区分公开练习与统一评分，并同步修正双语指南及元数据。 | 修前 4 项失败，修后 4 项通过 |
| MIT 6.824 · `b5a8437` | 核对 [Spring 2026 日程](https://pdos.csail.mit.edu/6.824/schedule.html)、[日程脚本](https://pdos.csail.mit.edu/6.824/common.js) 与 [第一讲讲义](https://pdos.csail.mit.edu/6.824/notes/l01.txt)。当期日程用于查阅讲义、阅读材料和实验，保留较早课程的中文翻译录像入口。 | 修前 2 项失败，修后 2 项通过 |

- 用同一组用例核验修前版本和修后版本。15 个新增用例修前全部失败、修后全部通过，首轮 24 个用例继续通过。
- `npm run test:seo` 302/302，`npm run test:ui` 30/30，`npx tsc --noEmit`、`npm run lint` 与 `NEXT_TELEMETRY_DISABLED=1 npm run build` 均通过，构建生成 445 页。
- 本地生产服务复核了 22 个课程页、6 个分类页、2 个课程 API 和 22 个课程搜索结果。课程页 H1、元数据、语言互链、JSON-LD、核对日期与八周计划均符合预期。Chrome 在 375px 视口检查了全部 28 个课程和分类页，未发现文档级横向溢出。`/api/docs` 返回 404。
- 独立生成与构建内重建的三个派生文件字节一致。八份本轮改动正文的版本哈希和提交时间已更新，搜索索引和目录路由无差异。

## 第三轮评审返工

2026-12-21 核对。四处问题都来自双语 Markdown，正文经 `loadCourse` 读取后由 `markdownToHTML` 渲染。以下用例在修前版本 `7183e3b` 的正文上复现失败，在修正后通过。

| 课程与提交 | 来源及修正 | 新增回归 |
| --- | --- | --- |
| CS186 · `ad1c49b` | Fall 2026 [RookieDB 的 `BPlusNode.remove`](https://github.com/berkeley-cs186/fa26-rookiedb/blob/master/src/main/java/edu/berkeley/cs186/database/index/BPlusNode.java#L168) 允许保留空叶。插入可分裂节点，删除只移除键与记录 ID，省去再平衡。 | 修前 2 项失败，修后 2 项通过 |
| 15-445 · `97da96d` | [Spring 2026 Project 3 的 Testing 归档](https://web.archive.org/web/20261201/https://15445.courses.cs.cmu.edu/spring2026/project3/#testing) 给出在构建目录编译 `sqllogictest` 的命令。正文使用 `bustub-sqllogictest` 逐个运行 `test/sql/p3.*.slt`，并保留 `EXPLAIN` 辅助核查。 | 修前 2 项失败，修后 2 项通过 |
| USTC Top-Down 抓包 · `b9c637a` | [libpcap 的 `pcap_datalink(3PCAP)`](https://www.tcpdump.org/manpages/pcap_datalink.3pcap.html) 说明 Linux `any` 的链路头为 SLL 或 SLL2。练习要求按实际链路头标注。 | 修前 2 项失败，修后 2 项通过 |
| USTC Top-Down 路由 · `e6b8048` | [RFC 2453 §3.9.2](https://www.rfc-editor.org/rfc/rfc2453#section-3.9.2) 以 16 为 RIP 的无穷大度量值。练习要求设定有限上限，度量值达到上限即判不可达。 | 修前 2 项失败，修后 2 项通过 |

- 在 `7839fff` 同步 `main` 的 `f1f8cb2`，保留两边的 SEO 用例。串行验证 `npm run test:seo` 381/381、`npm run test:ui` 30/30、`npx tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`，构建生成 445 页。
- 在本地生产预览复核原卡 22 个课程页、6 个分类页、2 个课程 API 和 22 个搜索结果。检查课程页 H1、SEO 元数据、语言互链、JSON-LD、核对日期和八周计划，对可见正文应用 36 条双语段落断言并复查前两轮的其他条目。`/api/docs` 返回 404。Chrome 在 375px 视口核对了全部 28 个课程和分类页，未发现文档级横向溢出。
- 独立运行 `npm run data:generate` 与构建内重新生成的三个文件字节一致，共 148 条搜索索引和 296 条课程版本记录。本轮仅更新六份修订正文的版本哈希和提交时间，搜索索引与目录路由保持一致。

## 第四轮评审返工

2026-12-21 核对。三项均来自课程源 Markdown，经 `loadCourse` 读取和 `markdownToHTML` 渲染。在 `ea16f54` 的正文上运行新增断言，复现 5 项失败。中文 WAL 段落原已正确，作为第 6 项对照用例通过。

| 课程与提交 | 来源及修正 | 回归 |
| --- | --- | --- |
| CS122 WAL · `e1b6afd` | 按 [Caltech CS122 Assignment 7（作业归档目录）](https://web.archive.org/web/20250320073904/https://courses.cms.caltech.edu/cs122/assignments/) 的 WAL 规则，英文第 7 周要求对应 WAL 记录先持久化，再写回脏页。 | 英文从失败转为通过，中文持续通过 |
| CS168 traceroute · `7a776a3` | [Fall 2026 Project 1A](https://fa26.cs168.io/proj1/proj1a/) 的起始包在 `util.py:105` 定义 `sendto`。`traceroute.py:110–113` 只打印空结果并返回空列表。双语第 1 周使用 `sendsock.sendto` 与 `recvsock.recv_select`，并明确先实现探测再运行命令验证回包。 | 双语各 1 项从失败转为通过 |
| CS122 课程侧重 · `04548c2` | Caltech CS122 Assignment 3–4 分别练习计划代价估计与连接顺序优化。[CMU 15-445 Spring 2026 Project 3 归档](https://web.archive.org/web/20261201/https://15445.courses.cs.cmu.edu/spring2026/project3/) 已包含 SQL 执行和优化器规则。两版概述均改为说明 CS122 的侧重。 | 双语各 1 项从失败转为通过 |

- 串行运行 `npm run test:seo` 387/387、`npm run test:ui` 30/30、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`，构建生成 445 页。
- 本地生产预览复核整卡 22 个双语课程页、6 个分类页、2 个课程 API 与 22 个搜索结果。复核页面元数据、语言互链、JSON-LD、八周计划、42 条正文段落断言和前轮的其他修订。`/api/docs` 返回 404。Chrome 在 375px 下检查 28 个课程和分类页，均无文档级横向溢出。
- 独立生成与构建内重建的三个派生文件字节一致。296 条课程版本记录中仅四份修订正文的哈希与提交时间更新，148 条搜索索引与目录路由保持一致。

## 第五轮评审返工

2026-12-21 核对。两处问题都来自 CS144 的双语 Markdown。课程页经 `loadCourse` 读取正文，再由 `markdownToHTML` 渲染。只改课程源文和相应回归，页面模板与解析器保持原样。

| 修正及提交 | 核验依据 | 双语回归 |
| --- | --- | --- |
| CS144 周计划 · `f83ab34` | [Checkpoint 2 §3](https://cs144.github.io/assignments/check2.pdf#page=7) 使用 `check2`。[`d4aea19` 的起始树](https://github.com/cs144/imp/tree/d4aea19) 不含 `src/tcp_sender.cc`、`src/tcp_imp_socket.cc` 或 `apps/tcp_ipv4.cc`，[`0794b5d` 的起始树](https://github.com/cs144/imp/tree/0794b5d) 包含三者。第 3 周测试接收端消息，第 4 周按 [Checkpoint 3 §4.1.2](https://cs144.github.io/assignments/check3.pdf#page=8) 用 `tcp_ipv4` 与 `tcp_native` 验证握手、双向收发与半关闭。 | 第 3、4 周共 4 项，修前全部失败，修后全部通过 |
| CS144 部分 ACK · `211ed3e` | 按 [Checkpoint 3 §2.3](https://cs144.github.io/assignments/check3.pdf#page=6)，部分确认的段整段保留，超时重传最早未获完整确认的整段，完整确认后才移除该段。保留已有的 RTO 条件。 | 双语各 1 项，修前失败，修后通过 |

- 串行通过 `npm run test:seo`（391/391）、`npm run test:ui`（30/30）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。
- 整卡生产预览复核 22 个双语课程页、6 个分类页、2 个课程 API、22 个搜索结果、46 条正文段落断言及元数据。`/api/docs` 返回 404。375px 视口下 28 个课程和分类页均无文档级横向溢出。
- 派生数据独立生成与构建内重建字节一致。296 条课程版本记录中只有 CS144 双语正文的哈希与提交时间更新，148 条搜索索引和目录路由无差异。

## 第六轮评审返工

2026-12-21 核对，修前版本为 `7c27842`。课程正文在双语 Markdown 修正，经 `loadCourse` 和 `markdownToHTML` 渲染。MIT 自学步骤在 `course-guides.ts` 修正，由 `CourseStudyGuide` 输出。页面模板和解析器保持原样。

| 课程与提交 | 核验依据及修正 | 双语回归 |
| --- | --- | --- |
| MIT 6.824 · `344ec53` | 对照 [Spring 2026 MapReduce 讲义](https://pdos.csail.mit.edu/6.824/labs/lab-mr.html) 及起始库 `513cac0` 的 `src/Makefile`、`src/mr/mr_test.go`、`src/mr/util.go` 和 `src/tester1/daemonclnt.go`。`TestWc` 会调用新克隆中尚未构建的 `mrsequential`，后续实验的测试器也需要单独编译的服务。双语正文、周计划、实验和自学步骤统一从 `src` 使用 `mr`、`kvsrv1`、`lock1`、`raft1`、`rsm1`、`kvraft1` 和 `shardkv` 目标，保留 `RUN` 筛选。 | 修前 28 项失败，修后 28 项通过 |
| CS346 · `2ec8042` | 按 [Spring 2015 RM 归档](https://web.archive.org/web/20260210182410/https://web.stanford.edu/class/cs346/2015/redbase-rm.html) 核对同一文件的定长记录及固定字节数的字符串属性，基础检查覆盖删除后槽位复用。按 [IX 归档的 Implementation Details](https://web.archive.org/web/20260210173044/https://web.stanford.edu/class/cs346/2015/redbase-ix.html) 核对插入分裂与惰性删除，允许保留欠满节点，移除空叶，完整再平衡为加分项。 | 修前 8 项失败，修后 8 项通过 |

- 同一组 50 个断言在修前有 36 项按预期失败，14 项原有断言通过。修后 50 项全部通过。当前环境没有 Go 和 `make`，实验命令依据官方讲义、起始库源码和构建依赖核对，未运行 MIT 课程实验。
- 串行通过 `npm run test:seo`（427/427）、`npm run test:ui`（30/30）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。
- 整卡生产预览核对 22 个双语课程页、6 个分类页、2 个课程 API、22 个搜索结果、78 条正文段落断言及两版 MIT 自学指南。课程页的元数据、语言互链、JSON-LD 和八周计划通过检查，`/api/docs` 返回 404。28 个课程和分类页在 375px 下无文档级横向溢出。
- `npm run data:generate` 与构建内重建的三个派生文件字节一致。296 条课程版本记录中仅四份修订正文的哈希和提交时间变化，148 条搜索索引及目录路由无差异。对 `origin/main` 的 `b191994` 检查了共享指南、SEO 用例和派生数据的三方合并预览，未发现冲突标记。本轮保留共同基线 `f1f8cb2`。


## 第七轮评审返工

2026-12-22 核对，修前版本为 `7da3421`。三项问题均来自双语 Markdown，课程正文经 `loadCourse` 读取并由 `markdownToHTML` 渲染。同步检查同一要求在概述、周计划和练习中的表述。

| 课程与提交 | 核验依据及修正 | 双语回归 |
| --- | --- | --- |
| CMU 15-799 · `bdc4f97` | 按 [Spring 2025 Project #1 的 Overview 与 Submission](https://15799.courses.cs.cmu.edu/spring2025/project1.html)，用 Calcite 执行优化计划，DuckDB 关闭优化器后执行改写 SQL。列明每条查询的五类文件和必交 `reflection.md`，区分 Piazza 公布的校内 Gradescope 代码和历史校外入口。校外入口当前可用性未核实。 | 修前 6 项失败，修后 6 项通过 |
| Stanford CS144 · `d705310` | 按 [Fall 2026 Checkpoint 5 §2、§5](https://cs144.github.io/assignments/check5.pdf) 和 `check5-startercode` 的头文件，第 6 周与实验复用 `util` 中的以太网帧和 IPv4 编解码。在 `NetworkInterface` 中完成 `send_datagram`、`recv_frame`、`tick` 及 ARP 排队、请求限频和缓存过期。 | 修前 4 项失败，修后 4 项通过 |
| USTC Top-Down · `6c45f99` | 按 [Wireshark DNS v9.0 第 1 页](https://www-net.cs.umass.edu/wireshark-labs/Wireshark_DNS_v9.pdf)，第 2 周单独抓取并标注客户端与本地解析器的问答。上游迭代查询超出本次抓包范围，从交付要求中移除。 | 修前 2 项失败，修后 2 项通过 |

- 串行通过 `npm run test:seo`（439/439）、`npm run test:ui`（30/30）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。回归验证了源文到页面的输出，未运行课程项目本身。
- 本地生产预览复核整卡 22 个双语课程页、6 个分类页、2 个课程 API、22 个搜索结果、两版 MIT 自学指南和 90 条正文段落断言。课程页元数据、语言互链、JSON-LD 与八周计划通过检查。`/api/docs` 返回 404。28 个课程和分类页在 375px 下无文档级横向溢出。
- `npm run data:generate` 与构建内重新生成的三个派生文件字节一致。296 条课程版本记录中仅更新本轮六份正文对应的哈希和提交时间，148 条搜索索引与目录路由无差异。相对整卡基线 `f1f8cb2` 仍为 28 个文件。

## 第八轮评审返工

2026-12-22 核对。PR #15 修前版本为 `f962a40`。修改限定在 Top-Down 双语第 2、3 周的练习与产出。课程页继续通过 `loadCourse` 读入 Markdown，再由 `markdownToHTML` 渲染。

| 修正及提交 | 官方依据及样本复现 | 双语回归 |
| --- | --- | --- |
| DNS · `4afcb3e` | 按 [Wireshark DNS v9.0 第 1 页](https://www-net.cs.umass.edu/wireshark-labs/Wireshark_DNS_v9.pdf)，抓包只标注客户端与本地解析器的 DNS 问答，另附缓存未命中时的上游解析示意图。对 [9e 配套抓包压缩包](https://www-net.cs.umass.edu/wireshark-labs/wireshark-traces-9e.zip) 内六份 `dns-wireshark-trace*` 用 `tcpdump -nn -r "$trace" 'src port 53'` 核对，每份只有一个 DNS 响应源地址。 | 修前 2 项失败，修后 2 项通过 |
| TCP · `88217c8` | 按 [Wireshark TCP v9.0 第 9 题](https://www-net.cs.umass.edu/wireshark-labs/Wireshark_TCP_v9.pdf)，保留握手、窗口更新与时间线，判断是否观察到重传并以同一方向的序号区间为依据。用 `tcpdump -nntS -r "$trace" tcp` 读取 `tcp-wireshark-trace1-1.pcapng` 和 `tcp-wireshark-trace1-2.pcapng`，分别得到 180 和 164 个 TCP 包。按承载 HTTP POST 的连接筛选客户端发出的报文，两份样本各有 107 个占用序号的段（包含 SYN 和 FIN），区间重叠均为 0。 | 修前 2 项失败，修后 2 项通过 |

- 串行通过 `npm run test:seo`（443/443）、`npm run test:ui`（30/30）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。
- 本地生产预览复核整卡 22 个双语课程页、6 个分类页、2 个课程 API、22 个搜索结果、两版 MIT 自学指南和 94 条正文段落断言。课程页元数据、语言互链、JSON-LD 与八周计划通过检查，`/api/docs` 返回 404。28 个课程和分类页在 375px 下无文档级横向溢出。
- 独立运行 `npm run data:generate` 与构建内重新生成的三个派生文件字节一致。296 条课程版本记录仅更新 Top-Down 双语正文的哈希和提交时间。148 条搜索索引和目录路由无差异。整卡基线仍为 `f1f8cb2`，完整复审范围仍为 28 个文件。

## 第九轮评审返工

2026-12-22 核对。PR #15 在本地分支已包含 `92c542a`、`e1af279` 和 `988425c`，本轮仍只处理 CMU 15-445 的 Fall 2026 课程事实、指南、自学回归和派生修订元数据。

| 修正及提交 | 官方依据及链路 | 回归与验证 |
| --- | --- | --- |
| CMU 15-445 双语正文、指南与 SEO 断言 · `e1af279` | 依据 Fall 2026 官方 [syllabus](https://15445.courses.cs.cmu.edu/fall2026/syllabus.html)、[FAQ](https://15445.courses.cs.cmu.edu/fall2026/faq.html)、[schedule](https://15445.courses.cs.cmu.edu/fall2026/schedule.html)、[assignments](https://15445.courses.cs.cmu.edu/fall2026/assignments.html) 与 Project 0–4 页面，于 2026-12-22 核对。最初版本将 `2026-09-06` 限定为在校选课学生的历史截止日期，但以整套 `make check-tests` 作为 P0 验收。第十轮依固定 BusTub 提交 `820bcaf90710ec39f463532a10f6c66cd2368491` 核对 CMake 测试注册，改为 Debug 构建和独立的 `robin_hood_hash_set_test`，将完整测试命令标明为后续项目覆盖。 | 第九轮测试验证了日期限定，但未覆盖 P0 与后续 SQLLogicTest 的项目边界；第十轮新增回归覆盖该边界。 |
| 15-445 修订元数据 · `988425c` | 在正文提交后运行 `npm run data:generate`，由生成器从 Git 历史写入中英文 15-445 的 `lastModified`。未手填时间，`course-revisions.json` 仅更新这两条为 `2026-12-22T12:00:50.000Z`。 | 生成结果仅包含这两条 15-445 差异，搜索索引与目录路由保持不变。 |

本轮没有修改页面模板、解析器或其他课程。重新走完了正文 → `loadCourse` → Markdown 渲染 → SEO 回归和指南输出链路，确认校内历史规则、自学本地验收与校外官方评分入口分别落在正确的消费位置。

## 第十轮再次评审返工

2026-12-23 核对。修前基线为 `d0c913f`。本轮只处理 15-445 的 P0 测试范围、数据库课程的校内历史规则与自学验收、USTC 抓包练习的观察条件。

| 评审项与修正 | 依据及消费链路 | 修前失败与修后验证 |
| --- | --- | --- |
| 15-445 双语正文与指南 · `c77b236` | 按 BusTub 固定提交 `820bcaf90710ec39f463532a10f6c66cd2368491` 的 `test/CMakeLists.txt` 核对：GTest 源文件 glob 会注册 `robin_hood_hash_set_test` 目标，目标标记为 `EXCLUDE_FROM_ALL`，并由 `gtest_discover_tests` 注册；需显式构建目标并运行 `build/test/robin_hood_hash_set_test`。`check-tests` 依赖全部 GTest 目标和 SQLLogicTest，列表含 `p3.01-seqscan.slt`；该测试消费仍待完成的 Project 3 顺序扫描执行器，不能作为只完成 P0 的验收。正文与 `course-guides.ts` 现将校内 2026-09-06 留作历史截止日期，自学者第一周使用 Debug 构建与 primer 专属测试。 | 修前指南、Week 1 与 Project 0 定向断言失败。修后对应断言通过，完整 `npm run test:seo` 为 465/465。BusTub 依据固定提交源码核对，本机未编译 BusTub。 |
| CS186、CS346、15799 双语正文与指南 · `65af1cb`；回归断言 · `42d1e59` | CS186 的 Vitamins、Gradescope 与 2026-09-10 截止日标为 Fall 2026 在校安排；自学验收改为 Project 0 本地检查、SQL/SQLite 结果对照及测试记录。CS346 的 Spring 2015 提案与最终展示日期移至校内历史说明，自学者交付本地范围提案、测试、效率数据、报告及演示。15799 的 Spring 2025 提交日标为在校历史日期，自学交付可运行代码、评测结果、报告及演示。 | 修前 15 项定向断言失败，覆盖 CS186 Week 1、Week 2、Project 1、概述及指南，CS346 Week 6/8 和 15799 Week 8。修后断言通过，完整 `npm run test:seo` 为 465/465。 |
| USTC Top-Down 双语抓包练习 · `9bdbcfc`；回归断言 · `e9cb08c` | 对照 [Wireshark TCP v9 实验](https://www-net.cs.umass.edu/wireshark-labs/Wireshark_TCP_v9.pdf) 和其引用的[官方抓包压缩包](https://www-net.cs.umass.edu/wireshark-labs/wireshark-traces-9e.zip)。从 `http-wireshark-trace4-1.pcapng` 筛选 TCP 端口 55027 得到 10 个包。客户端数据段序号范围为 `[3037010313, 3037010608)`，服务端为 `[522017180, 522018069)`，均无重叠；两方向纯 ACK 值没有重复。正文现在要求判断重传与重复 ACK 是否出现，出现时引用包号及序号/ACK 值，未出现时允许据实报告。 | 修前中英文抓包练习断言各 1 项失败，因为样本中没有可解释的重传或重复 ACK。修后 2 项通过，完整 `npm run test:seo` 为 465/465。 |

正文提交后运行 `npm run data:generate`，生成 148 条搜索记录和 296 条课程修订记录。派生差异只涉及本轮改过的五个双语页面的 10 条修订记录。随后串行通过 `npm run test:seo`（465/465）、`npm run test:ui`（30/30）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。构建再次运行数据生成器并成功。lint 无告警；构建仅提示 Next.js 的 `middleware` 文件命名约定弃用。

## 第十一轮评审返工

2026-12-23（新加坡时间）核对，修前版本为 `49755fb`。问题来自双语 Markdown 周计划及部分同路径指南。正文由 `loadCourse` 读取后经 `markdownToHTML` 渲染，指南由 `CourseStudyGuide` 输出。校内安排保留在对应说明，周计划给出可独立核对的产出。

| 评审项与提交 | 官方依据及修正 | 回归 |
| --- | --- | --- |
| CS144、CS168 · `65adfcc` | [CS144 Checkpoint 4](https://cs144.github.io/assignments/check4.pdf) 的校内测量涉及私网同学与班级数据，[Checkpoint 7](https://cs144.github.io/assignments/check7.pdf) 提供用 `127.0.0.1` 运行的双端拓扑。自学者在自有或获准探测的两个端点上测量并写本地报告，使用双主机拓扑验证路由与通信。根据 CS168 Fall 2026 [Project 1B](https://fa26.cs168.io/proj1/proj1b/)、[Project 2](https://fa26.cs168.io/proj2/) 和 [Project 3](https://fa26.cs168.io/proj3/)，第 2、6、8 周分别交本地 traceroute 与路由测试记录、独立设计说明及状态机或时序图、带不同种子和负载结果的本地实验报告。 | 修前双语周计划、Checkpoint、CS168 路由测试入口及 CS144 指南断言出现预期失败，修后通过。 |
| CS149 · `ca552c2`、`6149263` | [Assignment 4 README](https://github.com/stanford-cs149/asst4-trainium2/blob/main/README.md) 说明 `--simulate` 可调试内核，正式设备测试和性能数据依赖 Trainium2。[Assignment 5 README](https://github.com/stanford-cs149/asst5-kernels/blob/main/README.md) 说明课程队列需用 SUNet ID 注册，兼容的 NVIDIA GPU 可以通过 `eval.py` 检查本地正确性，获准使用 Assignment 4 剩余额度的团队可在 Trainium 上做测量。无权限者用小张量比对分块实现与 CPU 参考结果，记录设备、耗时及性能分析。 | 修前双语周计划、作业说明及指南断言出现预期失败。补充的第 8 周和两项作业共六个双语定向用例也在补改前失败，最终均通过。 |
| CS186 · `baf37b4` | 对照 Fall 2026 [项目页](https://cs186berkeley.net/projects/)、[项目说明](https://cs186.gitbook.io/project) 和[公开 RookieDB 骨架](https://github.com/berkeley-cs186/fa26-rookiedb)。第 3、4、6 周使用公开本地测试、优化前后查询计划及结果对比、锁请求、等待、升级及释放记录。同样把第 7 周的历史提交替换为本地中止、崩溃和重启测试。校内截止日期保留在历史安排，指南与正文一致。 | 修前双语第 3、4、6、7 周和指南断言失败，修后通过。 |

- 正文提交后用 `npm run data:generate` 重新生成数据并提交（`0f3e7e4`、`89641ec`）。相对 `49755fb`，296 条修订记录只变更本轮八份双语正文对应的哈希和 Git 提交时间，148 条搜索索引与目录路由无差异。最终构建重生的三个文件与独立生成时的校验和一致。
- 串行通过 `npm run test:seo`（501/501）、`npm run test:ui`（30/30）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。构建保留已有的 Next.js `middleware` 命名弃用提示。
- 英文回环预览会 307 自跳转。本轮在 Chromium 的 375px 视口直接加载生产构建的 HTML 与 CSS，逐一检查整卡 22 个课程页。语言、标题与描述、canonical、双语互链、JSON-LD、八周计划和本轮 40 项可见正文断言均通过，各页无文档级横向溢出。本次验收覆盖站点输出与课程材料，未运行各课程作业或专用硬件。

## 第十二轮评审返工

2026-12-23（新加坡时间）复核。修前版本为 `fcedb5ddc0539cc9c1e59abd4bb57a8ab7cb8a4d`。正文经 `loadCourse` 读取并渲染为课程页，独立的指南文案由 `CourseStudyGuide` 输出。本轮同步修改这两个内容入口。

| 评审项与提交 | 官方依据及修正 | 回归 |
| --- | --- | --- |
| CS149 第 1–4 周、自学验收与指南 · `3e4edc5` | [Assignment 1](https://github.com/stanford-cs149/asst1) 的 Environment Setup 允许本机运行，并要求校内评分使用 Stanford myth 的性能数据。[Stanford CS107 的 myth 登录说明](https://web.stanford.edu/class/archive/cs/cs107/cs107.1268/getting-started.html) 要求 SUNet ID。[Assignment 2](https://github.com/stanford-cs149/asst2) 说明 AWS `c7g.4xlarge` 的评分条件及本机参考二进制文件。[Assignment 3](https://github.com/stanford-cs149/asst3) 说明课程的 NVIDIA T4 环境及 CUDA 检查器。自学者用兼容本机记录设备、正确性与速度对比，保留本地报告和 `runtasks` 结果。没有兼容 GPU 时，用小输入核对独立的 CPU SAXPY 和排他前缀和练习。 | 16 项双语断言由失败转为通过，覆盖第 1–4 周、三项作业和指南。 |
| MIT 6.824 第 6–8 周、Lab 5 与指南 · `c910a67` | [Spring 2026 Lab 5 Part D](https://pdos.csail.mit.edu/6.824/labs/lab-shard1.html) 要求为选定扩展自编测试并提供 `extension.md`。第 6 周先选实验或期末项目。实验路线分别用 `make shardkv` 验证随附的 5A–C 测试，用自编测试验收 5D。 | 10 项双语断言由失败转为通过，覆盖第 6–8 周、Lab 5 段落和指南。 |
| 已结束的公开课次 · `b12a034`、`9f284ad` | [MIT Spring 2026 日程](https://pdos.csail.mit.edu/6.824/schedule.html) 列明期末为 2026-05-15，[Berkeley 2026–27 校历](https://registrar.berkeley.edu/calendars/academic-calendar/) 列明 Fall 2026 于 2026-12-18 结束。MIT Spring 2026 和 CS168 Fall 2026 标为本页核对的公开课次，保留原官网和归档链接。12 月 23 日访问 `cs168.io` 返回 HTTP 200，最终 URL 仍为 `https://cs168.io/`。页面直接链接 `fa26.cs168.io`。 | 6 项双语课次断言由失败转为通过。整卡 SEO 首跑发现核对日期断言仍沿用旧值，按课程同步预期后通过。 |

- 正文提交后用 `npm run data:generate` 更新并提交六条课程修订记录（`2067ff7`）。生成器共输出 296 条修订和 148 条搜索记录，搜索索引与目录路由保持一致，构建重生后派生文件无未提交差异。
- 修前回归组为 60/92，32 项新增用例全部按预期失败。修后定向检查 92/92。随后串行通过 `npm run test:seo`（533/533）、`npm run test:ui`（30/30）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。构建保留已有的 Next.js `middleware` 命名弃用提示。
- 用 Chromium 在 375px 视口加载生产构建的 HTML 和 CSS，验证整卡 22 个课程页的元数据、双语链接、JSON-LD、八周计划及 70 项可见正文和指南断言。页面均无文档级横向溢出。课程作业和专用硬件未实测。

## 第十三轮评审返工

2026-12-23（新加坡时间）复核，修前为 `499652fc60e1dd70f0a84dd9447b864e08e02257`。本轮修复一项 P1，涉及 CS149 Assignment 1 的校外自学路线。

- 对照 Stanford [Assignment 1 README 的 Program 5 和 6](https://github.com/stanford-cs149/asst1/blob/master/README.md#L357-L392)、[Program 6 公开目录](https://github.com/stanford-cs149/asst1/tree/master/prog6_kmeans)、[数据读取源码](https://github.com/stanford-cs149/asst1/blob/master/prog6_kmeans/main.cpp#L90-L93)和 [Makefile](https://github.com/stanford-cs149/asst1/blob/master/prog6_kmeans/Makefile)。公开目录缺少 `data.dat`。有权限时可通过 Stanford AFS 链接或用 SUNet ID 从 myth 复制，程序固定读取 `./data.dat`。
- `38a0dc7` 同步更新双语正文和指南。第 1 周保留 Program 1–4，第 2 周在本机比较 Program 5 SAXPY 启用与不启用 ISPC 任务的耗时。无数据时提交给自己核对的本地报告覆盖 Program 1–5 并注明跳过 Program 6。有授权数据时补做 Program 6，在 `prog6_kmeans` 构建运行，核对收敛与聚类结果并记录优化前后耗时。保留校内评分条件及 Assignment 2 的 `runtasks` 验收。定向检查覆盖双语第 2 周、Assignment 1 段落和指南，修前 0/6，修后 6/6。
- 正文提交后运行 `npm run data:generate`。仅两条 CS149 修订记录变化（`fcfcdd1`），目录路由和搜索索引无差异。提交后再生成，派生文件无差异。
- 串行通过 `npm run test:seo`（533/533）、`npm run test:ui`（30/30）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445/445 页）。构建保留已有的 Next.js `middleware` 命名弃用提示。
- Chromium 在 375px 视口加载生产 HTML 和 CSS，整卡 22 页的元数据、双语链接、JSON-LD、八周计划和 70 项可见正文及指南检查通过，无文档级横向溢出。未运行课程作业，也未使用专用硬件或课程数据实测。

## 第十四轮评审返工

2026-12-23（新加坡时间）复核。修前 PR #15 为 `6a700fae91b4ca728c1a210820f1154bd41e0278`。

| 评审项与提交 | 核验依据及修正 | 定向回归 |
| --- | --- | --- |
| CS144 · `3f113b1` | [Fall 2026 课程说明第 1 页](https://cs144.github.io/logistics.pdf#page=1) 列明正式先修 CS111，并要求熟悉 C++ 和标准调试工具。双语 Markdown 的简介字段经 `extractCourseFacts` 供速览、课程比较、FAQ 和 Course JSON-LD 使用。正文与同路径指南分别说明正式先修和实验准备。 | 两种语言各核对正文和消费先修字段的位置，另核对双语指南。修前 5 项失败，修后 5 项通过。 |
| 15-799 · `a41ddce` | 直连超时后核对 [Spring 2025 大纲的 Grading Scheme](https://15799.courses.cs.cmu.edu/spring2025/syllabus.html#grading) 的 Internet Archive 归档。双语概述列齐 Project #1 20%、Project #2 40%、随堂期末笔试 15%、阅读作业与论文摘要 15%、课堂记录 10%，合计 100%。 | 两种语言的渲染概述各 1 项，修前失败，修后通过。 |
| 合入 `main` · `8ee0690`、`db6325a` | 合入 `96185f9758d2688228dda7f453be7279300cce24`，解决 `tests/seo.test.ts` 的两处冲突，保留双方用例。整卡标题断言适配主分支的 `{ absolute: seo.title }` 返回形状。 | 复核两边新增用例均保留。相对新基线仍为 28 个文件、11 对双语课程及 7 份既有指南。 |

源文提交后运行 `npm run data:generate`（`c7c4fb2`）。296 条修订中仅更新 CS144 与 15-799 的四条双语记录，148 条搜索记录中仅更新 CS144 的中英文描述。目录路由无差异。构建重新生成后，三个文件的校验和均未变化。

- 合入新基线后串行通过 `npm run test:seo`（1020/1020）、`npm run test:ui`（32/32）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（443/443 页）。构建仍提示 Next.js `middleware` 命名弃用。
- Chromium 在 375px 视口加载生产构建的 HTML 与 CSS。22 个双语课程页的页面标题与描述、canonical、双语互链、JSON-LD 类型、8 周计划及 76 项可见正文或指南断言均通过。CS144 的 Course JSON-LD 先修、两种语言的课程说明链接和 15-799 的完整评分另行核对。各页无文档级横向溢出。未运行课程实验或专用硬件。
- 搜索缺口套件 `npm run test:gaps` 在 `main` 的 `96185f9` 为 124/124，在修前 PR 的 `6a700fa` 和本轮为 123/124。失败来自中文 CS144 资源标签「可选教材」。`extractCourseFacts` 将该组链接归类为配套教材，导致中文 FAQ、FAQPage JSON-LD 和搜索缺口索引与「课程教材：无」冲突。英文标题 `Optional Texts` 下的选读链接没有触发教材分类。基线及英文页均保持教材缺口。

## 第十五轮评审返工

2026-12-23（新加坡时间）复核。基线为 `96185f9758d2688228dda7f453be7279300cce24`，修前 PR #15 为 `f6325781724ba287e9a91ffce7cc09c832330588`。

- `c4c4116` 将 CS144 中文资源标签改为「补充阅读（选读）」，保留三本书、原链接和双语页面的无指定教材说明。双语回归覆盖正文链接、可见 FAQ 和 FAQPage JSON-LD。修前英文通过、中文出现教材问答而失败，修后两项通过。现有搜索缺口测试由 123/124 恢复至 124/124，双语索引均无教材能力，中文查询「CS144 教材」为 `page_gap`。共享解析器及索引断言均未改动。
- 正文提交后运行 `npm run data:generate`。只更新中文 CS144 一条修订的哈希与提交时间，搜索索引和目录路由文件无差异。构建重生后三份文件的校验和一致。
- 串行通过 `npm run test:seo`（1022/1022）、`npm run test:ui`（32/32）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（443/443 页）。构建仍提示 Next.js `middleware` 命名弃用。
- Chromium 在 375px 视口加载本地构建的 HTML 和 CSS。全卡 22 页的标题与描述、canonical、双语互链、课程 JSON-LD 和八周计划均通过，另复核 40 处课程段落，无文档级横向溢出。两种语言的 CS144 页面均保留三本选读及无指定教材说明，可见 FAQ 和 FAQPage JSON-LD 均没有教材问答。未运行课程作业或专用硬件。

## 第十六轮评审返工

2026-12-23（新加坡时间）复核。修前 PR #15 为 `1104ebb1a0218c01bf2730ac4d7b8893731d376e`。合并提交 `73ff2ea` 纳入 `main` 的 `8930ba9abc984ba189a94da9f0851ee0fa6a4a73`，解决 `tests/seo.test.ts` 一处冲突。CS149 与主分支的 Cambridge 等用例均保留。相对新基线，整卡仍覆盖 28 个文件和 11 对双语课程。

| 评审项与提交 | 核验依据及修正 | 双语回归 |
| --- | --- | --- |
| MIT 6.824 · `89a0952` | [Spring 2026 官网](https://pdos.csail.mit.edu/6.824/) 列明 6.1910 加 6.1800 或 6.1810 中的一门，接受同等基础，并说明编程经验有助于实验。统一双语简介、概述和学习指南。简介经 `extractCourseFacts` 进入速览、FAQ、课程对比和 Course JSON-LD。 | 修前 2 项失败，修后 2 项通过。 |
| CS168 · `6442bd2` | [Project 3 Workflow](https://fa26.cs168.io/proj3/#workflow) 列出 `leo`、`datacenter` 和 `sensor`，起始仓库的 [Makefile help](https://github.com/berkeley-cs168/cs168-fa26-transport-it-your-way-student/blob/main/Makefile#L25) 示例为 `make run SCENARIO=leo`。双语第 7 周和 Project 3 都给出可复制的命令，项目段另列替换值。Bash 参数检查中旧命令退出 127，新示例及两种替换值均向 `make` 传递 `run` 和一个 `SCENARIO` 参数。 | 修前 4 项失败，修后 4 项通过，覆盖双语两处渲染后的示例。 |

- 正文提交后运行 `npm run data:generate`。296 条版本记录中只更新 MIT 6.824 和 CS168 的四份双语修订，148 条搜索记录中只更新 MIT 6.824 的双语摘要，目录路由无差异。标准构建重生后三份文件的校验和一致。
- 串行通过 `npm run test:seo`（1122/1122）、`npm run test:ui`（32/32）、`npm run test:gaps`（124/124）、`tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（443/443 页）。构建保留已有的 Next.js `middleware` 命名弃用提示。
- Chromium 以 375px 视口加载标准构建的 HTML 和 CSS。整卡 22 个课程页的元数据、双语链接、JSON-LD、八周计划及 40 处既有正文断言通过，无文档级横向溢出。另外核对双语 MIT 速览、可见 FAQ、两类 JSON-LD、学习指南、分类对比卡片及表格，以及双语 CS168 可复制命令。环境未安装 `make`，未运行 ns-3 或课程作业。

## 第十七轮评审返工

2026-12-23（新加坡时间）复核。基线为 `8930ba9abc984ba189a94da9f0851ee0fa6a4a73`，修前 PR #15 为 `ac8b94201270603a42918c43c86bb2e30af4f9d8`。

- `ce9bf8f` 修正 15-799 双语简介、课次说明和项目步骤。[Spring 2025 Project #1 讲义](https://15799.courses.cs.cmu.edu/spring2025/project1.html) 提供 Java 起始代码。官方仓库的 [setup.sh](https://github.com/cmu-db/15799-s25-project1/blob/main/setup.sh) 安装 OpenJDK 17，并下载 DuckDB 和 `workload.tgz`。[optimize.sh](https://github.com/cmu-db/15799-s25-project1/blob/main/optimize.sh) 通过 Gradle Wrapper 构建后用 Java 执行。双语本地示例使用实际下载的文件名 `./optimize.sh workload.tgz output_dir`。Spring 2022 的 C++ 说明限定在 NoisePage Pilot 的组件。
- 双语编程语言字段经课程事实提取供速览、FAQ、FAQPage JSON-LD 和目录 API 使用，也写入搜索索引并由搜索 API 返回。新增双语断言覆盖这些消费端及项目和课次正文，修前 0/6，修后 6/6。共享解析逻辑未改。
- 正文提交后运行 `npm run data:generate`。296 条修订中只更新 15-799 的两条双语记录，148 条搜索记录中只更新 15-799 的一条共享记录及其双语摘要。目录路由无差异。标准构建重生后，三份派生文件的校验和一致。
- 串行通过 `npm run test:seo`（1124/1124）、`npm run test:ui`（32/32）、`npm run test:gaps`（124/124）、`tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`（443/443 页）。构建保留已有的 Next.js `middleware` 命名弃用提示。
- Chromium 在 375px 视口加载生产 HTML 和 CSS，整卡 22 个课程页的元数据、双语互链、JSON-LD、八周计划与 40 处既有正文检查通过，无文档级横向溢出。两种语言的 15-799 速览、展开后的 FAQ、FAQPage JSON-LD、课次语言及可见项目命令均通过。未运行课程作业。

## 第十八轮评审返工

2026-12-23（新加坡时间）复核。基线为 `8930ba9abc984ba189a94da9f0851ee0fa6a4a73`，修前 PR #15 为 `8a676891ac066f310b80b8ffba1c70c89de1542c`。整卡仍覆盖 28 个文件和 11 对双语课程。

| 评审项与提交 | 核验依据及修正 | 双语回归 |
| --- | --- | --- |
| FAIL · MIT 6.824 · `d42c36f` | [官方 Lab 5A](https://pdos.csail.mit.edu/6.824/labs/lab-shard1.html) 给出 `TestStaticOneShardGroup5A` 的运行示例。双语正文说明该测试在固定配置和可靠网络下验证单个分片组的读写，原有测试命令及 5D 要求保留。 | 新增的双语正文断言修前 0/2，修后 2/2。同名的其余 4 项既有检查继续通过。 |
| P1 · CS346 · `7d2f691` | 只改双语资源列表中的课程网站。事实提取按资源顺序供速览、FAQ、FAQPage JSON-LD 和 Course `sameAs` 使用。[Spring 2015 归档](https://web.archive.org/web/20260924064932/https://web.stanford.edu/class/cs346/2015/) 实测 HTTP 200，原址实测 HTTP 404，以正文代码保留地址和 2026-12-21 的记录。RedBase 项目归档保持原样。 | 双语断言覆盖正文、速览、可见 FAQ 和两类结构化数据。修前 0/2，修后 2/2。 |

- 正文提交后重生派生数据。296 条修订中只更新两门课程的四份双语记录，搜索索引和目录路由无差异。标准构建重生后三份文件的 SHA-256 一致。
- 串行通过 `npm run test:seo`（1126/1126）、`npm run test:ui`（32/32）、`npm run test:gaps`（124/124）、`tsc --noEmit`、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build`（443/443 页）和 `git diff --check`。构建仍提示 Next.js 的 `middleware` 命名弃用。
- Chromium 以 375px 视口加载生产 HTML 与 CSS，整卡 22 页的元数据、双语链接、JSON-LD、八周计划与 40 处既有正文检查通过，无文档级横向溢出。另核对两种语言的 Lab 5 描述与相邻命令，以及 CS346 正文、速览、展开后的 FAQ 和结构化数据。未运行课程实验。

## 第十九轮评审返工

2026-12-23（新加坡时间）复核。基线为 `8930ba9abc984ba189a94da9f0851ee0fa6a4a73`，修前 PR #15 为 `195d1abb6dfb95ef14cdb11d95e0a6b79d1bc5c8`。整卡覆盖 28 个文件和 11 对双语课程。

| 评审项与提交 | 核验依据及修正 | 回归 |
| --- | --- | --- |
| CS186 · `a5bccaa` | [P1 SQL 讲义](https://cs186berkeley.net/projects/1/getting-started/)与 [P6 MongoDB 讲义](https://cs186berkeley.net/projects/6/getting-started/)分别说明数据准备及本地测试。[P1 骨架](https://github.com/berkeley-cs186/fa26-proj1)和 [P6 骨架](https://github.com/berkeley-cs186/fa26-proj6)各有 `test.py`。[P6 任务说明](https://cs186berkeley.net/projects/6/your-tasks/)确认无隐藏测试。双语正文与指南分清 P2–5 的 Java RookieDB 和各自独立的 P1/P6，给出入口与各自目录下的 `python3 test.py`，并说明 P6 的自动评分全部来自公开测试。 | 概述、项目步骤与指南新增 8 项双语断言，修前 0/8，修后 8/8。生产页面核对了链接、命令、指南和元数据。 |
| 中科大自顶向下 · `3bed817` | [教材作者的 TCP Reno 练习](https://gaia.cs.umass.edu/kurose_ross/interactive/tcp_evolution.php)把超时与三次冗余 ACK 设为同一传输轮次的不同结果。中文第 4 周分别手算两种情形下下一轮的 cwnd，与既有自拟练习检查一致。 | 中文第 4 周渲染断言修前 0/1，修后 1/1。 |

- 用 `npm run data:generate` 重建派生数据。296 条修订中更新 CS186 双语和中科大中文共三条记录，148 条搜索记录中只更新 CS186。路由无变更。Cloudflare 构建重生后，三个派生文件的 SHA-256 均一致。
- 串行通过 `npm run test:seo`（1135/1135）、`npm run test:ui`（32/32）、`npm run test:gaps`（124/124）、`npm run test:analytics`（119/119）、`npm run test:admin`（53/53）、`npx --no-install tsc --noEmit`、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build:cf`（443/443 页）及 `git diff --check`。构建仍有既有的 `middleware` 弃用提示。
- Chromium 在 375px 下复核 22 个课程页的元数据、双语链接、结构化数据、八周计划、40 处既有正文与本轮修复，未发现文档级横向溢出。未运行伯克利作业测试，命令及准备步骤按公开讲义和仓库核对。

## 第二十轮评审返工

2026-12-23（新加坡时间）复核。基线为 `8930ba9abc984ba189a94da9f0851ee0fa6a4a73`，修前 PR #15 为 `5c4a04601f1313452538e11bd7147fc7663a5aab`。整卡覆盖 28 个文件和 11 对双语课程。

- 匿名访问 [Fall 2026 官网](https://fa26.cs168.io/)及第 1、13、26 讲幻灯片均返回 HTTP 200。同三讲的 YouTube 播放状态均为 `LOGIN_REQUIRED`，原因为 `Private video`。[Fall 2026 播放列表](https://www.youtube.com/playlist?list=PLC-TJxRRxRyA)显示隐藏 27 条不可用录像，匿名响应中没有可播放条目。
- 双语正文的概述和资源列表区分公开课表、课件与受限录像。沿用既有的资源可用性标记，速览、FAQ、FAQPage 结构化数据和搜索缺口均按原有规则处理。新增 6 项断言覆盖双语渲染及资源提取，修前 0/6，修后 6/6。
- 用 `npm run data:generate` 重建派生数据。296 条修订中只更新 CS168 的两条记录，148 条搜索记录和目录路由无变化。Cloudflare 构建重生后，三个派生文件的 SHA-256 均一致。
- 串行通过 `npm run test:seo`（1141/1141）、`npm run test:ui`（32/32）、`npm run test:gaps`（124/124）、`npm run test:analytics`（119/119）、`npm run test:admin`（53/53）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build:cf`（443/443 页）。构建仍有既有的 `middleware` 弃用提示。
- Chromium 加载构建产物，在 375px 下复核 22 页元数据、双语链接、结构化数据、八周计划与 40 处既有正文检查。另验证 CS168 双语概述、资源列表、速览和 FAQ 的录像限制。未发现文档级横向溢出。

## 第二十一轮评审返工

2026-12-23（新加坡时间）复核。基线为 `8930ba9abc984ba189a94da9f0851ee0fa6a4a73`，修前 PR #15 为 `0e10ca1a7c359c648c62b5cad289f81a6ee325fe`。整卡覆盖 28 个文件和 11 对双语课程。

| 评审项与提交 | 核验依据及修正 | 回归 |
| --- | --- | --- |
| CS144 · `0277aa9` | Stanford 的 [Check 3 发送窗口测试](https://github.com/cs144/imp/blob/check3-startercode/tests/send_window.cc#L130-L168)覆盖 ACK 不变时窗口从 3 增至 8，发送排队的 `4567` 和 FIN，也覆盖窗口从零重开。英文 Checkpoint 3 说明发送方按可用窗口发送尚未发送的数据，保留原有超时重传说明和中文正文。 | 双语渲染断言分别核对窗口打开后的发送和超时重传，旧英文措辞触发失败。 |
| CMU 15-445 · `66598ed` | 对照 [原资源说明](https://github.com/PKUFlyingPig/cs-self-learning/blob/ea99fb1/docs/数据库系统/15445.md#L56-L58)与 [作业目录](https://github.com/ysj1173886760/Learning/tree/master/db)，重写中文资源段，保留署名和链接，说明 Homework 解答、Homework 1 的本地 `autograde.sh` 及资料不含课程项目实现。 | 中文渲染断言核对署名、链接、解答、判分脚本和资源范围，旧段落触发失败。 |

- 同一组定向回归修前 3/5、修后 5/5，两项失败分别对应本轮两条评审意见。
- 用 `npm run data:generate` 重建派生数据。296 条修订中只更新英文 CS144 和中文 15-445，148 条搜索记录与目录路由无变化。Cloudflare 构建重生后，三个派生文件的 SHA-256 均与构建前一致。
- 串行通过 `npm run test:seo`（1142/1142）、`npm run test:ui`（32/32）、`npm run test:gaps`（124/124）、`npm run test:analytics`（119/119）、`npm run test:admin`（53/53）、`npx --no-install tsc --noEmit`、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build:cf`（443/443 页）和 `git diff --check`。构建仍提示既有的 `middleware` 命名弃用。
- Chromium 在 375px 视口加载构建产物，复核整卡 22 页的元数据、双语链接、结构化数据、八周计划、40 处既有正文检查和本轮两项修复。各页无文档级横向溢出。课程原生作业脚本未运行，行为依据来自上游测试和公开目录。

## 第二十二轮评审返工

2026-12-23（新加坡时间）复核。修前 PR #15 为 `93d3f1eb1f00c29ad6deb5e507d39f08444bcb3e`。本轮合入 C06 并以 `e98d17494ec9fa10c9a2f3beab3926e5b5607741` 为复审基线。

- [Stanford CS149 Fall 2025 课表](https://gfxcourses.stanford.edu/cs149/fall25/)列出 Trainium2 作业与内核作业。[Assignment 5 说明](https://github.com/stanford-cs149/asst5-kernels)指定 H100，符合条件的团队可以用剩余额度改用 Trainium。[CMU 15-418 Spring 2018 作业归档](https://www.cs.cmu.edu/afs/cs/academic/class/15418-s18/www/assignments.html)的 Assignment 3、4 分别是共享内存 OpenMP 与消息传递 MPI。
- 双语 Markdown 简介和指南描述明确两项作业属于 Stanford Fall 2025，另句介绍 CMU Spring 2018 归档。Markdown 简介进入搜索索引，由搜索 API 返回并显示在结果列表。指南描述供页面 SEO、Open Graph 和 Twitter 使用。
- 搜索 `15-418` 的双语 API 摘要与双语指南、分享描述共四项回归，修前 0/4，修后 4/4。用 `npm run data:generate` 更新 CS149 的一条共享搜索记录及两条语言修订，目录路由保持原样。

- 以 C06 为基线串行通过 `npm run test:seo`（1276/1276）、`npm run test:ui`（32/32）、`npm run test:gaps`（124/124）、`npm run test:analytics`（119/119）、`npm run test:admin`（53/53）、`npx --no-install tsc --noEmit`、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build:cf`（443/443 页）及 `git diff --check`。构建仍提示已有的 Next.js `middleware` 命名弃用。三个派生文件的 SHA-256 与构建前一致。
- Chromium 用 375px 视口核对整卡 28 个文件对应的 22 个课程页。全部通过元数据、双语链接、结构化数据、八周计划和 40 处既有正文检查，无文档级横向溢出。CS149 双语正文及 meta、Open Graph、Twitter 描述均保留 Stanford 学期和 CMU 归档归属。未运行课程原生作业。

## 第二十三轮评审返工

2026-12-23（新加坡时间）复核。基线为 `e98d17494ec9fa10c9a2f3beab3926e5b5607741`，修前 PR #15 为 `c9aa42848ca59f7e6e805daa142b00de50b7a2a9`。整卡覆盖 28 个文件和 11 对双语课程。

- [Fall 2026 Checkpoint 0 讲义第 4 页 §4.2](https://cs144.github.io/assignments/check0.pdf#page=4) 指定用 SUNet ID 登录 `cardinal.stanford.edu`，并用自己的斯坦福邮箱收信。双语 Checkpoint 0 步骤补上这两个条件，说明无账号的自学者可跳过 SMTP 发信练习，继续 `netcat`、`webget`、`ByteStream` 和本地 `check0`。依据讲义核对，未实际发信或运行课程 Lab。
- 双语正文渲染回归修前 0/2、修后 2/2。`npm run data:generate` 只更新 CS144 双语的两条修订记录，搜索索引和目录路由保持原样。构建前后三份派生文件的 SHA-256 一致。
- 串行通过 `npm run test:seo`（1278/1278）、`npm run test:ui`（32/32）、`npm run test:gaps`（124/124）、`npm run test:analytics`（119/119）、`npm run test:admin`（53/53）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build:cf`（443/443 页）。构建仍提示已有的 `middleware` 命名弃用。
- Chromium 在 375px 下核对整卡 22 个课程页的元数据、双语链接、结构化数据、八周计划及 40 处既有正文检查，未发现文档级横向溢出。另核对了两种语言的 SMTP 条件和本地练习路径。

## 第二十四轮评审返工

2026-12-23（新加坡时间）复核。复审基线为 `e98d17494ec9fa10c9a2f3beab3926e5b5607741`，修前 PR #15 为 `1329af6b0406d1b34a3b032eaf96682f85e89d9e`。

- [Pearson 第 9 版作者栏](https://www.pearson.com/en-us/subject-catalog/p/computer-networking-a-top-down-approach/P200000013385/9780135415603)将 James F. Kurose 列为 University of Massachusetts Amherst，将 Keith Ross 列为 NYU Abu Dhabi。双语概述删去错接在 Keith Ross 名后的机构括注，保留两位作者的署名及其余正文。
- 双语概述渲染回归修前 0/2、修后 2/2。`npm run data:generate` 更新双语课程的两条修订记录，搜索索引和目录路由保持原样。
- 串行通过 SEO 1280 项、UI 32 项、搜索 124 项、分析 119 项、管理 53 项，以及 TypeScript、lint 和 Cloudflare 构建（443/443 页）。构建仍提示既有的 `middleware` 命名弃用。构建前后三份派生文件的 SHA-256 一致。
- Chromium 在 375px 视口复核整卡 22 个课程页，核对元数据、双语链接、结构化数据、八周计划及 40 处既有正文检查，未发现文档级横向溢出。另确认两种语言的 Top-Down 概述均保留两位作者，且未出现错误的机构括注。

## 第二十五轮评审返工

2026-12-23（新加坡时间）复核。复审基线为 `e98d17494ec9fa10c9a2f3beab3926e5b5607741`，修前 PR #15 为 `eb97a4a7fafcdc09e41f4dd38cf7109225053771`。整卡覆盖 28 个文件和 11 对双语课程。

- Fall 2026 RookieDB 的 [恢复阶段说明](https://github.com/berkeley-cs186/fa26-rookiedb/blob/main/src/main/java/edu/berkeley/cs186/database/recovery/ARIESRecoveryManager.java#L462-L556)和 [testSimpleRestart](https://github.com/berkeley-cs186/fa26-rookiedb/blob/main/src/test/java/edu/berkeley/cs186/database/recovery/TestRecoveryManager.java#L1301-L1344)明确了阶段顺序。该用例记录一个未提交的页更新并模拟停机，重启后先检查更新被重演，再检查回滚产生补偿日志。
- 双语 CS186 Project 5 易错点说明 analysis 重建事务表和脏页表，redo 按日志、脏页表和 `pageLSN` 重演必要的页更新，包括未提交写入，undo 随后回滚需要中止的未完成事务。保留写前日志要求。课程页直接渲染这两份 Markdown。
- 双语正文渲染回归修前 0/2、修后 2/2。未运行 RookieDB 原生测试，本轮依据公开起始代码和测试断言核对。
- 用 `npm run data:generate` 更新 CS186 的两条双语修订记录。搜索索引和目录路由无变更。Cloudflare 构建重生后三份派生文件的 SHA-256 一致。
- 串行通过 SEO 1282 项、UI 32 项、搜索 124 项、分析 119 项、管理 53 项，以及 TypeScript、lint、Cloudflare 构建（443/443 页）和 `git diff --check`。构建仍提示既有的 `middleware` 命名弃用。
- Chromium 在 375px 视口复核整卡 22 个课程页、2 个对比页与 40 处既有正文断言，并核对双语 Project 5 的阶段顺序、未提交写入和写前日志说明。

## 第二十六轮评审返工

2026-12-23（新加坡时间）复核。复审基线为 `e98d17494ec9fa10c9a2f3beab3926e5b5607741`，修前 PR #15 为 `658559cf131d0fd6bdf4caf2570581fbbb035d9c`。整卡覆盖 28 个文件和 11 对双语课程。

- CS122 [Assignment 7](https://courses.cms.caltech.edu/cs122/assignments/lab7.html) 的双语易错点区分了换出脏页前的 WAL 刷盘和重启重演。按 [NanoDB 起始代码](https://gitlab.caltech.edu/cs122-19wi/nanodb-base) 核对，`TransactionManager.beforeWriteDirtyPages` 的实现说明使用内存页上的 `pageLSN`，`DBPage` 构造时将其置空。`WALManager.performRedo` 的框架从 `firstLSN` 扫描到 `nextLSN` 之前，要求沿途更新 `RecoveryInfo` 并重演页更新。保留逆序 undo 与 CS186 的说明。双语正文渲染回归修前 0/2、修后 2/2。
- CS122 [Assignment 2](https://courses.cms.caltech.edu/cs122/assignments/lab2.html) 与第 2 周均采用起始代码的 `getNextTuple()`，并标出旧讲义中的 `getTuple`。`PlanNode.java` 第 334 行声明该入口，`NestedLoopJoinNode.java` 第 178–182 行覆盖该方法并调用辅助方法 `getTuplesToJoin()`。四项正文渲染回归修前 0/4、修后 4/4。
- 两处均从双语 Markdown 修正，经 `loadCourse` 和 `markdownToHTML` 进入课程页。本轮以起始代码为核对依据，未运行 NanoDB 原生作业。

- `npm run data:generate` 只更新 CS122 双语的两条修订记录。搜索索引与目录路由保持原样，三个派生文件在构建重生前后的 SHA-256 一致。
- 串行通过 SEO 1288 项、UI 32 项、搜索 124 项、分析 119 项、管理 53 项，以及 TypeScript、lint、Cloudflare 构建（443/443 页）和 `git diff --check`。构建仍提示既有的 `middleware` 命名弃用。
- Chromium 在 375px 视口离线复核 22 个课程页、2 个对比页和 40 处既有正文断言。另在双语 CS122 构建页核对第 2 周和 Assignment 2 的真实方法名、旧讲义的异名，以及 Assignment 7 的刷盘条件与重启 redo 范围。

## 回滚

回滚本卡时撤销 22 个目标 Markdown、7 个同路径指南更新、两份测试文件中的本卡断言、本说明与派生数据。在回滚后的正文上重新运行 `npm run data:generate` 核对 `course-revisions.json` 与 `course-search-index.json`，保留其他卡片与 `catalog-routes.json`。
