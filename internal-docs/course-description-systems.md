# 电子、计算机体系结构与系统基础课程简介重写

2026-12-21 实施。Kandev 卡 `ce4d1981-1f01-4655-8609-df9986fbebc8`（C06）。本卡依赖清理记录显示对 C05 的依赖已于 2026-12-21 04:29 解除，按原子卡规则独立开发、验证与交付，不等待上游。基线为本分支起点与本地 `origin/main` `e60fed00a93adde377ed6108c0d8c77eb2db4610`（已包含 C12 essential-tools 合并提交）。分支 `feature/ce4d1981-1f01-4655-8-mj4`，目标分支 `main`。本卡单 PR、可单独回滚；合并与部署由「部署与验收」流程处理。

本次实现提交：

- 正文、指南与测试：见 `git log` 中首条 `[ce4d1981]` 功能提交
- 派生数据：见紧随其后的 `chore(courses): regenerate systems course data [ce4d1981]`
- 验证记录补记：见本文件最后一次 `docs(internal)` 提交

## 交付范围

仅修改 `course-content/{en,zh}/` 下 16 对双语页、`src/data/course-guides.ts` 中同路径的 6 个既有指南、`tests/seo.test.ts` 的本卡回归、`src/data/generated/` 派生数据和本说明。

| 路径 | 英文正文 | 中文正文 | 本次处理 |
| --- | --- | --- | --- |
| `electronics-basics/EE16` | 重写 | 重写 | 以 EECS 16A/B 电路—信号—控制—分类主线重写；标注 2026-12-21 核对、CalNet 受限、16B Spring 2024 公开站点、2020 线上实验仓库、S1XT33N/Arduino 硬件环境，区分硬件实验与无套件自拟替代 |
| `electronics-basics/Signals_and_Systems_AVO` | 重写 | 重写 | 对齐 MIT OCW RES.6-007 Spring 2011；列 26 套带解答习题、1982/第二版教材口径，明确无官方编程作业并区分自拟代码练习 |
| `electronics-basics/signal` | 重写 | 重写 | 依据 Fall 2019 六个 Python 实验与公开仓库重写；标注 CalNet 受限，逐实验给出步骤/检查/易错点 |
| `computer-architecture/CA` | 重写 | 重写 | 对齐 ETH Fall 2026 课程与 2026-12-06 更新的 Labs 1–4 + Bonus 5（存储层次、PIM、Ramulator2 调度、虚存、预取）；保留无指定教材事实字段与 Moodle 限制 |
| `computer-architecture/CS61C` | 重写 | 重写 | 对齐 Fall 2026：Labs 0–8、Projects 1–3（snek、CS61Classify、CS61CPU）与可选 Lab 8/61kaChow，Venus/Logisim/Gradar 环境；保留 CS61C→CS61B 内链、Nand2Tetris 内链、Su20/Fa20 资料与全部署名 |
| `computer-architecture/DDCA` | 重写 | 重写 | 对齐 Spring 2026 九个线下双人实验（Basys 3 + Vivado）、手册/报告硬截止与 Moodle；保留两本教材、讲义视频与 Spring 2023/2020 归档；更新指南 |
| `computer-architecture/N2T` | 重写 | 重写 | 对齐 nand2tetris.org 12 个项目（Part I 硬件 1–6、Part II 软件 7–12）与软件套件 `.hdl/.tst/.cmp` 流程；保留中文教材引用链接定义与署名 |
| `computer-architecture/Princeton-Computer-Architecture` | 重写 | 重写 | 核对 Coursera 课程页免费/不提供证书与模块范围；保留 Topics/Access 锚点，明确无公开项目并单列自拟流水线/Cache/预测器/乱序练习 |
| `computer-systems-basics/COS217` | 重写 | 重写 | 对齐 Fall 2026 公开页 7 个作业（0–6）、armlab/gcc217/ARMv8 工具链与两本教材；保留 Fall 2023 归档链接，标注 Canvas/Ed/armlab 权限 |
| `computer-systems-basics/CS110` | 重写 | 重写 | 核对 Winter 2022 页面与 Winter 2020 归档（7 个带解答 Lab、8 个 Assignment）。区分作业 8 不计分背景，按学期记录两本教材及 CS:APP 版次，保留 @xuzheng465 署名与上游目录的非官方 PDF 链接 |
| `computer-systems-basics/CSAPP` | 重写 | 重写 | CMU 站点直连超时，按 Internet Archive 快照（2026-12-21 获取）与检索页核对 Fall 2026 讲师、Spring 2026 L0–L8/50% 实验权重及 Autolab 限制；保留 Panopto 和 CS:APP 3e 的 11 个实验骨架链接。Spring 2026 课表公开提供 L0 讲义和起始包，Autolab 提交需 CMU 账号 |
| `operating-systems/COS318` | 重写 | 重写 | 核对 Fall 2020/2021 公开归档与 Fall 2026 归档 404；Bochs/GCC/createimage/IA-32 环境、Fall 2020 项目 1–3 为双人组、项目 4–6 重新组成三人组，项目 1–5 有设计评审，项目 6 随代码提交 PDF 设计文档及独立 Python 测试；保留中文测试要求的 Fall 2020 projects 链接 |
| `operating-systems/CS162` | 重写 | 重写 | 对齐 Fall 2026：Project 0 Pregame–Project 3 File Systems、Homework 0–6、Anderson & Dahlin 第 2 版；保留 Pintos 文档、论文、Quora 链接引用与北大实验记录，标注 bCourses/Autograder 限制 |
| `operating-systems/HITOS` | 重写 | 重写 | 依据 icourse163 公开数据（41 讲、12 配套实验、3–5 学时/周、2020 归档学期）与蓝桥课程 115 的九个 Linux 0.11 实验单元；核对 Bochs/Ubuntu 替代环境与 as86/Bochs 易错点；保留 `100 hours+` 事实、@TonyWriting 署名 |
| `operating-systems/MIT6.S081` | 重写 | 重写 | 区分 6.1810 Fall 2026（9 个 Lab、23 次作业）、Fall 2025 归档与 6.S081 Fall 2021 归档（10 个 Lab 含 thread、2021 版 xv6 book）；核对 QEMU 7.2+/GDB 8.3+/RISC-V 工具链、WSL2 与 MIT handin 限制；保留全部 xv6 资源、博客与署名引用 |
| `operating-systems/NJUOS` | 重写 | 重写 | 对齐 Spring 2026：九 个 MiniLab M1–M9、评分比例、2026-07-02/2026-07-31 时间、Online Judge 限南大、Ubuntu 22.04/GCC 11.4.0/binutils 2.38/Make 4.3/4GB/SYS_PTRACE 环境与 AIGC 政策；注明 2022 归档 M1–M5+L0–L4 |

范围外未改动：其他目录课程、通用 FAQ 与分类指南（`src/data/category-guides.ts`）、页面模板、解析器、渲染器、标题策略、自动更新流程与 `src/data/course-videos.json`。

## 逐页来源、版本、核对日与受限入口

除特别注明外，核对日期均为 2026-12-21。每页在元数据后以完整首段作为摘要（≤150 字符，无省略号），并在 `### Overview`/`### 概述` 或后文记录来源、具体版本、核对日与访问限制；每页含 8 周计划，每周固定包含主题、练习与可检查产出。

| 路径 | 一手来源与核对版本 | 受限入口 / 实验环境 | 处理与保留理由 |
| --- | --- | --- | --- |
| `electronics-basics/EE16` | `inst.eecs.berkeley.edu/~ee16a/`（跳转 Spring 2026 CalNet 登录）、`eecs16b.org`（Spring 2024 日程/notes/lab notes）、`PKUFlyingPig/EE16A` README/labs | EE16A 与旧归档需 CalNet；EECS 16B 页面公开；硬件为 Arduino Leonardo、面包板、运放、S1XT33N 小车与 DataHub notebook | 不把旧“疫情远程 lab 适合自学”当作现状；公开 16B 站点与 GitHub notebook 可做练习，硬件替代明确标为自拟 |
| `electronics-basics/Signals_and_Systems_AVO` | MIT OCW `res-6-007-signals-and-systems-spring-2011` 首页、assignments、readings | OCW 全站公开无需登录；B 站链接为第三方镜像；无官方编程实验 | 核对 26 套习题与解答、1982 教材引用及第二版说明；清除“老师名字就足够”口吻 |
| `electronics-basics/signal` | `inst.eecs.berkeley.edu/~ee120/`（跳转 Spring 2026 CalNet）、`~ee120/fa19/`（CalNet）、`PKUFlyingPig/UCB-EE120` 六个 Lab notebook | 伯克利站点需 CalNet；公开 GitHub notebook 使用 numpy/scipy/matplotlib/scikit-learn | 逐 Lab 核对 Lab 1 Python、Lab 2 LTI 滤波、Lab 3 FFT、Lab 4 FastICA 心率、Lab 5 哈勃/音频去卷积、Lab 6 控制与倒立摆 |
| `computer-architecture/CA` | `safari.ethz.ch/architecture/fall2026/` 首页与 labs 页（更新于 2026-12-06）、fall2025/fall2022 归档 | 课程 wiki、讲义、阅读、考试与 lab handout/code 公开；Moodle 提交/论坛受限；Fall 2026 实验室 w/ SystemVerilog 与 C 模拟器描述，实际 Labs 1–4 + Bonus 5 | 旧页“Fall 2025 当前”已过时；保留无指定教材字段以维持事实表与既有测试；不虚构未在页面出现的项目内容 |
| `computer-architecture/CS61C` | `cs61c.org/fa26/`、`/fa26/projects/proj1..3`、`/fa26/labs/lab00` 与 `/fa26/labs/lab08`、policies、`/su26/` 归档、`61c-teach` starter 链接 | 课程页与讲义公开；bCourses 录像、Ed、Gradescope/Gradar、in-person 考试限选课学生；正式 Project 1 需教学账号与 Hive，使用 VS Code Remote-SSH 在远端录制；工具为 Venus、Logisim Evolution、Git、Java | 保留 CS61C→CS61B 内链与 N2T 内链；记录 Fall 2026 项目名与截止日期，区分 Project 1 本地自学和需提交 Provenance 日志的正式路线，以及可选 61kaChow 沿用 Fall 2025；保留全部旧录像与三家署名 |
| `computer-architecture/DDCA` | `safari.ethz.ch/ddca/spring2026/` 首页与 labs 页（更新于 2026-05-26）、spring2023/spring2020 归档 | wiki、slides、手册/报告模板、YouTube 公开；Moodle 提交与论坛、线下实验需 ETH 参与；Basys 3 + Vivado，九实验两人组 | 按 Spring 2026 实际实验名与顺序重写；指南同步更新；保留两本教材与旧归档 |
| `computer-architecture/N2T` | `nand2tetris.org/course`、`project01`、`project07`、`project09`、`project12`、Coursera Part I/II 页面 | 课程页与项目规格公开；Coursera 需账号；软件套件在 `nand2tetris/tools` 本地运行 | 旧页“10 projects”更正为官网 12 projects。第 5 周按 Project 7 区分 VM 模拟器运行 `.vm` 与 CPU 模拟器用 `.tst` 和 `.cmp` 验收 `.asm`。保留中文教材引用链接与 @PKUFlyingPig 仓库 |
| `computer-architecture/Princeton-Computer-Architecture` | Coursera `coursera.org/learn/comparch` 页面 JSON/描述 | Coursera 账号，页面称所有功能免费且不提供证书；无独立公开实验仓库 | 保留 Topics/Access 锚点和 Coursera 链接；明确自拟实践，不冒充官方作业 |
| `computer-systems-basics/COS217` | `cs.princeton.edu/courses/archive/fall26/cos217/{info,classes,assignments,exams}.php`、assignment5/1/4 页、fall23 归档 | 课程页、作业说明、往年考试公开；Canvas/Ed/Zoom/电子保留与 armlab 提交限普林斯顿；armlab 上 gcc217 wrapper + ARMv8 + bash/Emacs/gdb/make/gprof | 对齐 Fall 2026 七个作业（0–6）与教材 K. N. King、Pyeatt/Ughetta；保留 fall23 归档链接与 Topics/Access 锚点 |
| `computer-systems-basics/CS110` | `web.stanford.edu/class/cs110/`（Winter 2022）、`class/archive/cs/cs110/cs110.1204/`（Winter 2020）、YouTube Spring 2019、ScienceDirect 教材页 | 课程页/归档 Lab 与作业页公开；Gradescope/Ed/Canvas/Panopto 限斯坦福；Winter 2020 的正式先修为 CS107，另需具备 C/C++、Unix、gdb、Valgrind、Make 等技能 | [Winter 2020 课程说明](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/static/handouts/CS110-Course-Information.pdf)的 Readings 指定 CS:APP 第 2 或第 3 版和 Saltzer 与 Kaashoek 的教材为必读。[Winter 2022 第一讲](https://web.stanford.edu/class/cs110/lectures/cs110-win2122-lecture-1.pdf)幻灯片第 23 页同样列出两本教材，CS:APP 为第 3 版。保留上游目录的非官方 PDF 链接、7 个实验、8 个作业、作业 8 取消计分的说明和 @xuzheng465 署名 |
| `computer-systems-basics/CSAPP` | Internet Archive 快照（`213/labs.html` 归档于 2026-05-20、`213/schedule.html` 归档于 2026-12-17、`syllabus.pdf` Spring 2026）、检索到的 Fall 2026 列表；`csapp.cs.cmu.edu` 链接 | 2026-12-21 直连 CMU 域名超时。2026-12-23 已访问 Spring 2026 官方课表并匿名下载 L0 起始包。Autolab 提交、Canvas、Ed 和 Panopto 需 CMU 账号。公开 CS:APP 3e 站点另列 11 个实验骨架 | 明确标注核对限制与来源；保留 Panopto 视频 URL、CS:APP 教材与 11 Lab 链接；指南同步 L0–L8/50% 事实 |
| `operating-systems/COS318` | `cs.princeton.edu/courses/archive/fall20/cos318/`（info/schedule/projects/policies/project1/project6）、fall21 归档；fall26 路径 404 | Fall 2020/2021 页面与项目说明公开；录像、Piazza、Canvas 不公开；环境 Bochs + GCC + Make + IA-32 汇编 + createimage | 保留中文测试要求的 fall20 projects 链接；纠正“设计评审与提交公开”的误解，区分项目 1–5 的设计评审与项目 6 的 PDF 和自编测试；保留 Topics/Access 锚点 |
| `operating-systems/CS162` | `cs162.org/` Fall 2026 首页/日程/resources、Pintos docs 与 proj-pregame/proj-userprog/proj-threads/proj-filesys、benpfaff 论文、PKU gitbook | 课程页、讲座 PDF、项目说明、Pintos 文档公开；bCourses 视频、Zoom、Ed、Gradescope、Autograder 限伯克利；环境为 Pintos + gdb + C/x86 | 对齐 Fall 2026 P0–P3 与 HW0–HW6，替代旧“4 projects/3 projects”混用；保留论文/Quora/PKU 记录链接与 Personal Resources 说明 |
| `operating-systems/HITOS` | `icourse163.org/course/HIT-1002531008` 课程数据（41 讲、12 实验、3–5 学时/周、2020 学期）、`lanqiao.cn/courses/115` 九个实验单元、`TonyWriting/Linux0.11` README | MOOC 公开可看、认证证书可选付费；蓝桥平台部分功能/SSH 可能需账号或会员；本地 Ubuntu + Bochs + as86/ld86 可复现；Linux 0.11 源码约两万行 | 保留 `100 hours+` 事实字段与全部资源/署名链接；纠正“只看视频”等旧口吻，实验步骤与 Bochs 易错点来自公开实验记录 |
| `operating-systems/MIT6.S081` | `pdos.csail.mit.edu/6.1810/`（2026 首页、schedule、tools 与 util、syscall、net、fs 讲义）、`/6.1810/2025/`、`/6.828/2021/schedule.html`、xv6 book 2021 PDF 与 mit-pdos xv6 仓库 | 课程站点、讲义、xv6、往年测验公开；Piazza、MIT handin 与线下考试限 MIT；QEMU 7.2+、GDB 8.3+、RISC-V GCC/binutils、make、WSL2/Linux VM | 保留 `Offered by: MIT` 与 xv6/博客/署名链接。返工复核 Fall 2026 的 `xv6-labs-2026`、`util`/`syscall`/`net` 分支、sandbox 与 Tulip；2021 日程列出十项 Lab 作业（含 thread），另有 Guidance，不计入实验 |
| `operating-systems/NJUOS` | `jyywiki.cn/OS/2026/` 首页/lectures、`/OS/2026/labs/Labs.md` 与 `M8.md`、`/OS/2022/index.html` | 课程页面、视频、阅读、OSTEP 公开；Online Judge 与提交 token 仅南大选课学生；评测环境 Ubuntu 22.04 x86-64、GCC 11.4.0、binutils 2.38、Make 4.3、4GB 内存、SYS_PTRACE；含 AIGC 政策 | 对齐 2026 九 MiniLab M1–M9、成绩构成与截止日；注明 2022 归档 M1–M5+L0–L4；保留全部课程/视频/OSTEP/实验链接与教授要求说明 |

## 内容与事实核对要点

- **去除亲历口吻与翻译腔：** 删除“the best computer architecture course I have ever taken”“The name of the instructor…enough reason”“这门课最精华的部分…就更牛了”“之前一直听说…有幸…”“I had always heard…”等自述与宣传语气；全部改为围绕课程、版本、实验与检查点的第三人称客观说明。中英文按各自语言组织，不逐句翻译。
- **每页摘要与元数据：** 摘要段均 ≤150 字符并以句号/。结束，无 `...`/`…`；6 个既有指南（`DDCA`、`CS61C`、`CSAPP`、`CS162`、`MIT6.S081`、`NJUOS`）的 `description` 同步重写为 ≤158 字符完整句并更新 `updatedAt: 2026-12-21`，CS61C 中英文标题保持既有测试要求不变。目录、搜索索引与 API 摘要由同一摘要生成。
- **H1/锚点/链接保留：** 32 个文件保留了既有 H1–H3 标题。CS61C 双语正文保留 `[CS61B](../data-structures-algorithms/CS61B.md)` 与 `Nand2Tetris` 链接，中文版保留 `./N2T.md` 内链。首次评审确认，中文 CSAPP 相对基线缺少 12 个 URL。第九轮按已定决定保留其中 11 个 URL，包括课程录像、九曲阑干与 Arthals 的署名及七篇实验笔记。第 12 条 Attack Lab 教程链接移除，无替代链接。双语课程实验范围与中文既有署名继续保留。Panopto 入口仍保留，访问需 CMU 账号。
- **第一人称与旧自述扫描：** 对 32 个 Markdown 源文件、摘要、SEO 描述、搜索索引与目录摘要扫描英文 `I/me/my/we/us/our` 与中文 `我/咱/笔者/本人/亲测`，以及 `I took the version`、`微信号`、`加微信`、`liangtangjhz` 等残留；正文、摘要与元数据均零命中。人工排除的误报：EE16 H1 中的罗马数字 `I&II`、N2T 课程名 `Nand2Tetris I/II` 与 `Part I/II`、技术缩写 `I/O`、中文书名《程序员的自我修养》。
- **电路/架构/系统/OS 实验环境：** EE16 核对 Arduino Leonardo、面包板、运放、S1XT33N 小车与 DataHub；EE120 核对 Python/NumPy/SciPy/scikit-learn 六个 notebook；DDCA 核对 Basys 3 + Vivado 九个线下实验；CS61C 核对 Venus、Logisim Evolution、Gradle/Gradescope 与 `61c-teach` starter；CA 核对 SystemVerilog/C 模拟器与 Fall 2026 Labs 1–4 + Bonus 5；COS217 核对 armlab/gcc217/ARMv8；CS110 核对 C/C++/Unix/gdb/Valgrind/Make；COS318 核对 Bochs/GCC/createimage/IA-32；HITOS 核对 Bochs/as86/Linux 0.11；CS162 核对 Pintos/gdb/C/x86；MIT6.S081 核对 QEMU 7.2+/GDB 8.3+/RISC-V 工具链；NJUOS 核对 Ubuntu 22.04 容器与本地测试。
- **版本配套：** CS61C 标明 Fall 2026 与 Su26/Fa24/Fa20 归档；MIT 6.S081 区分 2021 6.S081（10 labs 含 thread + 2021 book）与 Fall 2026 6.1810（9 labs + 当前 book）、Fall 2025 归档；CSAPP 区分 15-213 L0–L8 与 CS:APP 3e 11 个公开骨架；CS162 以 Fall 2026 日程替代旧目录项目数；NJUOS 区分 2026 M1–M9 与 2022 M1–M5+L0–L4；COS318 标注 Fall 2026 归档 404；EE16/EE120 标注伯克利页需 CalNet；CSAPP 标注 CMU 直连超时与快照来源。
- **项目与自拟练习边界：** 公开官方项目均按步骤/检查/易错点拆解（EE16 labs、CA/DDCA labs、CS61C projects、N2T 12 projects、COS217 7 assignments、CS110 7 labs + 8 assignments、CSAPP L0–L8、COS318 6 projects、CS162 P0–P3 + HW、HITOS 9 experiments、MIT6.S081 9 labs、NJUOS M1–M9）。无公开官方项目或受限的课程明确标注自拟练习：Princeton Computer Architecture、MIT 6.007 代码练习、EE16 无硬件替代，以及 CSAPP 使用公开 CS:APP 教材骨架开展独立练习。Spring 2026 官方 L0 资料可从课表下载。所有页面均含 8 周计划，每周含主题/练习/可检查产出，每页含课程特有易错点。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **R 卡：** `src/lib/markdownProcessor.ts` 仍在中文 `## 课程资源` 标题后注入 `liangtangjhz` 推广。本卡 32 个 Markdown 源文件均无 `liangtangjhz`/微信号/加微信，但构建后的中文页仍会出现该共享注入，由 R 处理。
- **F 卡：** 共享 FAQ/页面组件中的第一人称文案（如 `CourseLearningActions.tsx`、`Footer.tsx`、`courseFacts.ts` 模板）未改动，由 F 处理。
- **C01–C11 及其他卡：** 其余目录课程正文与本卡无关的共享文案不在范围，按各自卡片处理；最终合入卡再做全站双语复扫。

## 测试与派生数据

新增/扩展回归位于 `tests/seo.test.ts`：

- `electronics, architecture, systems and OS rewrites keep complete metadata, weekly plans, clean wording and derived indexes`：对 16 路径 × 2 语言检查 SEO 标题/描述长度与句末标点/无省略号/无第一人称与旧自述/无联系方式、Course schema 与 canonical/OG/Twitter/语言互链、可见核对日期、8 周计划与三类标记数量、每页易错点、网站资源；核对生成搜索索引与目录条目的标题/摘要/完整性与指南日期/描述长度。
- `systems rewrites document verified versions, lab environments, access limits and preserved facts`：逐路径核对版本、实验环境、受限入口与关键事实，并检查既有回归依赖的保留字段（CA 难度/无教材、EE16 链接、HITOS 学时、N2T 单一教材引用、CSAPP 视频、COS318 中文作业链接、MIT 提供方、CS61C→CS61B 与 N2T 内链）。
- 未删除或放宽既有断言。

派生数据流程：正文/指南/测试提交后执行 `npm run data:generate`，不改 `catalog-routes.json` 的预期结构，不手填日期或覆盖其他卡结果。

## 验证记录（2026-12-21）

基线：`origin/main` = `e60fed00a93adde377ed6108c0d8c77eb2db4610`（分支起点与 `origin/main` 一致，无 C05 依赖阻塞）。

实现提交：

- 正文、指南、测试与本说明：`b62f995fe140edc8ecfb2ef5435f5172904ba29a`
- 派生数据：`b14a3505d0085f7e9e60331abde474f3b0035da1`
- 验证对应的代码/内容 HEAD：`b14a3505d0085f7e9e60331abde474f3b0035da1`（验证记录补记提交在此之后）

所有检查在 `b14a3505d0` 之后串行执行；检查前负载约 2.2，可用内存约 20GiB，无并行重活或后台 AI。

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
- `src/data/generated/course-search-index.json` 仅 16 个本卡路径条目更新（共 106 行变化），摘要/描述同步为新正文；搜索索引中 16 个路径的 `title/titleEn/summary/summaryEn` 与页面解析结果一致。
- `src/data/generated/course-revisions.json` 共 60 个条目变化：本卡 32 个文件哈希与 `lastModified` 更新为 `2026-12-21T05:11:49.000Z`（对应内容提交 `2026-12-21T13:11:49+08:00`）；另有 28 个 `essential-tools` 条目因 `git log` 解析到合并 squash 提交 `e60fed0` 的时间，`lastModified` 由 `2026-12-20T21:22:40.000Z` 改为 `2026-12-21T01:13:00.000Z`，其内容哈希全部保持不变（已逐条核对）。未手改生成文件或日期；构建内再次运行 `data:generate` 后 `git status` 干净。

### 测试、类型、lint 与构建

- `npm run test:seo`：退出码 0；`# tests 202`、`# pass 202`、`# fail 0`，`duration_ms 23480.4951`；其中本卡新增两项测试均通过（`ok 184`、`ok 185`）。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`，`duration_ms 2774.802406`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`✓ Compiled successfully in 13.4s`；`✓ Generating static pages using 19 workers (445/445) in 22.9s`；构建后 `git status` 干净。

### 静态 HTML 与本地 HTTP 核对

- 构建静态 HTML（`.next/server/app/{en,zh}/course/<path>.html`，16 路径 × 2 语言 = 32 页）：每页唯一 H1 与 `course.title` 一致；`<title>` 以 `getCourseSeo.title` 开头；`meta[name=description]`、`og:description`、`twitter:description` 与 `getCourseSeo.description` 一致；`og:title`/`twitter:title` 包含 SEO 标题；canonical 与 `en`/`zh`/`x-default` 语言互链一致；JSON-LD `WebPage.name/description/url/inLanguage` 与 `Course.name/description/url` 一致；全部页面可见正文含核对日期 `2026-12-21`。32 页中除下述共享注入外无旧自述或联系方式残留。
- 中文页每页出现 1 处共享渲染器注入 `添加微信liangtangjhz免费领取互联网大厂面试资料`（来自基线 `src/lib/markdownProcessor.ts`，归属卡 R，未合入本卡）；32 个 Markdown 源文件内 `liangtangjhz`/微信号/加微信均为 0 命中。英文页无该注入。
- 构建 HTML 中英文共享组件仍有 `My learning`（每页 1 处）与 `We Also Build Code By AI`（每页 1 处）以及共享 FAQ 问句中的 `I`（如 `Where do I find CS61C assignments and labs?`），均来自 F 卡范围；本卡 32 页正文源文件扫描无真实第一人称（人工排除 `I/O`、罗马数字 `Part I`/`Virtual machine I`/`编译器 I`、中文书名《程序员的自我修养》）。
- 本地 `npx next start -p 3100` 实测：32 个目标详情页全部返回 200（`HTTP_PAGES checked=32 failures=0`）；8 个分类页（中英文各 4）全部 200；`/api/en/courses` 200（188805 bytes）、`/api/zh/courses` 200（218980 bytes），两种语言各 16 个本卡路径全部存在，`description`/`summary`/`summaryEn` 无空值、无截断、无旧自述/联系方式（`issues 0`）；搜索 API 抽查 `CS61C`、`CSAPP`、`6.S081`、`NJU OS`、`EE16`、`DDCA`、`Nand2Tetris`、`CS110`、`COS 217`、`COS 318`、`Bochs`、`MIT xv6` 均返回 200 并命中对应课程（`COS217` 无空格写法按既有分词规则无结果，`COS 217` 命中 `computer-systems-basics/COS217` 与 `operating-systems/COS318`）。
- 内部文档隔离：本文件仅位于根目录 `internal-docs/`；在 `public/`、`course-content/`、`src/data/generated/`、`.next/static/`、`.next/server/` 中未检出文件名或正文特征串；构建路由表无 `/api/docs` 路由（`.next/server/app/api/` 仅有 `[locale]`、`analytics`、`course-ai`、`cron`、`search`、`track`）。

### 责任边界复扫

本卡 32 个 Markdown 源文件、摘要、SEO 描述、目录卡片、搜索索引与课程 API 输出：英文真实第一人称/旧自述/微信号/引流零命中，中文真实第一人称（排除书名）零命中。构建 HTML 的剩余命中仅来自其他卡共享来源：R 卡 `markdownProcessor.ts` 的微信注入（中文页），F 卡的 `My learning`/`We Also Build` 与共享 FAQ 模板第一人称；C01–C11 其他目录课程不在本卡范围，最终合入卡再做全站双语复扫。

## 首次评审后的返工验证（2026-12-21）

复验覆盖完整 C06。原始基线为 `e60fed00a93adde377ed6108c0d8c77eb2db4610`，首次评审对应 `376dc20ba125c8a9b2ae9bde8e80eec5bd0fe10e`。

| 评审项 | 修复和证据 |
| --- | --- |
| MIT xv6（`6733225`） | 按 Fall 2026 讲义改用 `xv6-labs-2026`，核对 `util`、`syscall`、`net` 三个分支。浅克隆的 `util` 分支 Makefile 提供 `qemu` 和 `grade` 目标。双语正文与指南同步区分 Fall 2026 和 Fall 2021 的实验，逐条统计 2021 日程中的十项 Lab 作业。环境未安装 RISC-V 工具链和 QEMU，未实际运行评分。 |
| Nand2Tetris（`6a9e935`） | 双语第 5 周依 Project 7 规格用 VM Emulator 运行 `.vm`，再用 CPU Emulator 执行 `.tst` 并按 `.cmp` 核对生成的 `.asm`。核对了项目说明与正文，未运行模拟器。 |
| 中文 CSAPP（`26c38e4`） | 恢复 12 个缺失 URL 并逐条核对。回归检查覆盖渲染后的 URL、作者署名和视频资源识别。 |

- 三项定向回归均在返工前复现失败，返工后通过。串行执行 `npm run test:seo` 通过 205 项，`npm run test:ui` 通过 30 项，`tsc --noEmit` 和 `npm run lint` 均通过。生产构建生成 445/445 个静态页面。
- `npm run data:generate` 生成 148 条搜索记录与 296 条版本记录。相对首次评审，只更新了本轮修改的 5 份正文的哈希和版本日期。搜索索引与路由表无变化。
- 本地生产服务复验 32 个双语详情页的 HTTP、H1、SEO 元数据、canonical、语言互链和 JSON-LD。8 个分类页、32 条双语目录条目、24 次双语搜索抽查均通过。目录的 `summary` 和 `summaryEn` 与正文一致，旧 `description` 字段与首次评审版本一致。内部文档隔离检查通过，`/api/docs` 返回 404。

## 二次评审后的返工验证（2026-12-22）

评审对应 `4491de2e6ddbac6175621bec5055ef4f591de82d`，原始基线为 `e60fed00a93adde377ed6108c0d8c77eb2db4610`。本轮只改评审指出的事实、相关断言和派生数据，复验覆盖完整 C06。

| 评审项 | 来源与修复 |
| --- | --- |
| 双语操作系统实验（`78ffa67`） | [NJU M8](https://jyywiki.cn/OS/2026/labs/M8.md) 要求从快速格式化的 FAT32 镜像恢复 BMP，标准输出每行先列 SHA-1 再列文件名，两者均须匹配。同步修正正文和学习指南，由 M9 保留崩溃恢复练习。[蓝桥课程 115](https://www.lanqiao.cn/courses/115) 的九个实验分列，恢复独立的环境、引导及信号量实验，将综合复习单列为自拟。按 [MIT 6.1810 Fall 2026 文件系统实验](https://pdos.csail.mit.edu/6.1810/2026/labs/fs.html) 改为二级间接块和符号链接，用 `bigfile`（65803 块）、`symlinktest` 和 `usertests -q` 验收。 |
| 双语 Nand2Tetris（`9e24f3f`） | [Project 9](https://www.nand2tetris.org/project09) 恢复自选 Jack 应用，使用官方编译器和 VM Emulator 验证。[Project 12](https://www.nand2tetris.org/project12) 将八个 OS 类复制到 `projects/11/Pong`，编译并在 VM Emulator 运行。按各项目要求选用测试脚本和对照文件。首轮修复的 Project 7 验收流程保留。 |
| 合入远端 `main`（`f1b4849`） | `git ls-remote` 确认远端为 `b191994d4dc933eaf912c0849b5ca2e8432825d9`。合并前 `tests/seo.test.ts` 的两个分支在同一位置追加测试，经三方比较产生 8 个冲突块。按文件内容核对合并结果，完整保留 `main` 测试和本卡相对原始基线追加的测试。此后的既有断言仅将 HITOS 八项改为九项，其他卡资料保留。 |

- 四个事实回归分别覆盖 NJU M8、HITOS、MIT `fs` 和 Nand2Tetris Project 9/12。先在合并后的旧正文上运行，同一 SEO 文件其余 170 项通过，这 4 项在各自待修事实处失败。正文修正后 4 项通过，并纳入全量 SEO。NJU 测试对缺失的任一语言指南给出明确的断言失败。
- 串行验证通过 `npm run test:seo`（397/397）、`npm run test:ui`（30/30）、`tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。构建生成 445/445 个静态页面。等待同机其他构建退出后才启动本轮检查。
- 重新生成 148 条搜索记录和 296 条课程版本记录。相对合并提交，搜索索引仅 HITOS 一条更新，版本记录仅本轮修改的 8 份正文更新。路由表无变化。构建内重跑生成后，三个派生文件与构建前逐字节一致。
- 本地生产服务上，32 个双语详情页和 8 个分类页均返回 200。核对 32 页的唯一 H1、SEO 元数据、canonical、语言互链、JSON-LD 以及四门课的修正内容。两种语言的课程 API 各核对 16 条目录记录，搜索按对应语言课程名查询共命中 32/32。测试使用 `localhost` 与 Next 的内部重写主机名保持一致。`/api/docs` 返回 404，公开文件和构建输出无本核验文档。
- 本轮核对公开实验规格和本地生产输出，未运行课程实验、判题器或模拟器。

## 第三轮返工（2026-12-22）

本轮从评审版本 `29a5e58edb3bb203a2d2674671721ba716de6d4d` 开始。远端 `main` 经 `git ls-remote` 核对仍为 `b191994d4dc933eaf912c0849b5ca2e8432825d9`，已在本分支提交历史中。三处错误均来自双语 Markdown 正文。详情页通过 `loadCourse` 读取正文，由 `markdownToHTML` 渲染进 `article`。本轮改动集中在评审点名的三对正文、回归测试、课程版本记录及本说明。

| 评审项与提交 | 规格依据与修正 |
| --- | --- |
| Nand2Tetris Project 5（`088dd2a`） | 按[官方 Project 5](https://www.nand2tetris.org/project05) 的 Contract 和 Testing，分别测试 `Memory.hdl` 和 `CPU.hdl`，再用 Hardware Simulator 加载自写的 `Computer.hdl`。核对 Add、Max、Rect 三组结果与各自的 `.cmp` 一致。 |
| Stanford CS110 Lab 3（`b9246c1`） | 按 [Winter 2020 Lab 3](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/lab3/) 的三题修正步骤与判据。追踪多进程 mergesort 和信号的作用，计算虚拟内存页边界，判断进程在阻塞与就绪间的转换。移除原文误列的线程改写和加速比。 |
| Berkeley EECS 16B Labs 7–8（`7d765ad`） | 按 Spring 2024 的 [Lab 7](https://links.eecs16b.org/lab7-note) 验证小车左右轮等速直行，按 [Lab 8](https://links.eecs16b.org/lab8-note) 划分录音，仅用训练集拟合 PCA 基底和类别质心，仅用留出集评估准确率。 |

- `tests/seo.test.ts` 为每项新增英文、中文各一条定向回归。六条断言在 `29a5e58` 的正文上全部失败，在三项修正后全部通过。串行复跑 `npm run test:seo`（403/403）、`npm run test:ui`（30/30）、`tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`，均退出 0。生产构建生成 445/445 个静态页面。
- `npm run data:generate` 生成 148 条搜索记录与 296 条课程版本记录。与评审版本相比，仅六份修订正文的版本条目更新，且逐条核对了正文 SHA-256。搜索索引与路由表逐字节不变。构建内再次生成后，三个派生文件的 SHA-256 均与构建前一致。
- 本地生产服务复验完整 C06。32 个双语详情页与 8 个分类页返回 200。核对详情页唯一 H1、SEO 元数据、canonical、语言互链、JSON-LD、此前修正内容及本轮六个实际 HTTP 响应的 `article`。双语课程 API 共核对 32 条记录，搜索共命中 32/32。`/api/docs` 返回 404，公开文件与构建输出未发现本内部说明。
- 本轮核验覆盖公开实验规格、测试与站点生产输出。未运行课程实验、判题器或模拟器。

## 第四轮返工（2026-12-22）

本轮以 `828224b` 为起点。三项偏差均来自双语 Markdown，经 `loadCourse` 和 `markdownToHTML` 进入详情页的 `article`。修复集中在六份正文、对应回归和生成的版本记录。官方资料以评审留存的讲义、项目说明和配套软件包核对。

| 评审项与提交 | 双语修复与核验 |
| --- | --- |
| Berkeley EECS 16B Labs 4–5（`aba23b5`） | 按 Spring 2024 [Lab 4](https://links.eecs16b.org/lab4-note) 恢复麦克风偏置电路、扬声器与麦克风系统频率响应和 RC 低通。按 [Lab 5](https://links.eecs16b.org/lab5-note) 恢复高通、RLC 带通和 CR-RC 带通，验收不同频率分别点亮对应 LED。分类仍在 Lab 8。 |
| Nand2Tetris Project 6（`046756a`） | 按[项目说明](https://www.nand2tetris.org/project06)和软件包内容，用配套 Assembler 将七份 `.asm` 输入生成参考 `.hack`，再比对自写汇编器对相同输入的输出。 |
| Stanford CS110 Labs 4 和 7（`b1034d1`） | 按 Winter 2020 [Lab 4](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/lab4/) 恢复作业 3 回顾、线程与进程、线程与互斥锁、选做多线程快速排序。按 [Lab 7](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/lab7/) 恢复线程池和代理两组讨论，去掉实作代理与并发客户端测试的要求。 |

- 编辑正文前，新增的八条渲染回归分别因旧事实失败。修正后，EECS 16B 两条、Nand2Tetris 两条、CS110 四条全部通过。随后串行执行 `npm run test:seo`（411/411）、`npm run test:ui`（30/30）、`npx tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`，均退出 0。构建生成 445/445 个静态页面。
- `npm run data:generate` 生成 148 条搜索记录和 296 条版本记录。相对 `828224b` 仅六份修改正文的 SHA-256 和提交日期更新，逐条复算一致。搜索索引与路由表逐字节不变。构建后再次生成，三个派生文件的 SHA-256 均未变化。
- 本地生产服务复验完整 C06。32 个双语详情页与 8 个分类页均返回 200。详情页核对唯一 H1、SEO 元数据、canonical、语言互链、JSON-LD，并从实际 HTTP 响应的 `article` 核对本轮修订。课程 API 核对 32 条双语目录记录，搜索命中 32/32。`/api/docs` 返回 404，公开文件和构建产物未发现内部核验记录。
- 核验覆盖讲义、站点渲染和生产输出。未实际运行课程实验、判题器或模拟器。

## 第五轮返工（2026-12-22）

从评审版本 `cad0cdea1f023aca2aa9e5d51503b68cbc75e989` 开始。三项偏差都源于双语 Markdown 的实验或练习说明。详情页经 `loadCourse` 读取正文，由 `markdownToHTML` 渲染进 `article`。修正集中在六份正文和八条对应渲染回归。

| 评审项与提交 | 来源与修正 |
| --- | --- |
| MIT 6.1810 lock（`9c683cc`） | 按 [Fall 2026 lock 讲义](https://pdos.csail.mit.edu/6.1810/2026/labs/lock.html)，自学计划与实验说明均写明每 CPU 空闲链表和内核写者优先读写自旋锁。实验说明补充了本地链表为空时借用其他 CPU 空闲页的步骤。核对 `kalloctest`、`rwlktest`、`usertests -q`，提交时运行 `make zipball` 并上传 `lab.zip` 到 Gradescope。 |
| Stanford CS110 Lab 5（`169c920`） | 按 [Winter 2020 Lab 5](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/lab5/)，分析给定的 `rwlock`，唯一编码任务是补全 `EventBarrier`，用 `ebtest` 检查。 |
| Stanford CS110 Lab 6（`a8f62e8`） | 按 [Winter 2020 Lab 6](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/lab6/)，恢复 `hello-server` 简答题、网络问答和给定 `file-server` 的代码分析，删除额外的 socket 编程要求。 |
| Berkeley CS61C（`2d23061`） | 按 [Fall 2026 课程日程](https://cs61c.org/fa26/)，第 6 周缓存和虚存练习分别引用 Discussion 10 和 13。保留 Lab 6 的 CPU 流水线与 Lab 7 的并行主题。 |

- 四项各有两条渲染回归，覆盖英语和中文。八条在评审版本的旧正文上全部失败，修正后全部通过。
- 合并提交 `99b7ba3` 合入 `origin/main` 的 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`。核对 `tests/seo.test.ts` 共有前缀为 1825 行，逐字保留主分支追加的 380 行和本卡追加的 489 行。
- `npm run data:generate` 生成 148 条搜索记录和 296 条版本记录。相对合并提交仅六份修订正文的版本记录更新，逐条复算 SHA-256 并核对提交日期。搜索索引和路由表逐字节不变，构建内再次生成后，三个派生文件的校验值均未变化。
- 串行验证通过 `npm run test:seo`（442/442）、`npm run test:ui`（32/32）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。构建生成 445/445 个静态页面。Next.js 仍提示现有 middleware 文件约定已弃用。
- 本地生产服务复验完整 C06。32 个双语详情页与 8 个分类页返回 200。核对详情页唯一 H1、SEO 元数据、canonical、语言互链、JSON-LD，以及本轮六个 HTTP 响应的 `article`。课程 API 核对 32 条双语记录，以各语言课程名搜索共命中 32/32。首次抽查脚本仍用早期版本比对 HITOS 的实验数量，改用包含此前修正的 `99b7ba3` 重新核对后通过。 `/api/docs` 返回 404，公开目录和构建输出未出现本说明文件名。
- 本轮核验覆盖公开讲义、站点回归和本地生产输出。未执行课程实验或判题器。

## 第六轮返工（2026-12-22）

本轮从评审版本 `909d0cc3b7edc54ebddadccac220358fb075b93c` 开始，完整 C06 复审基线为 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`。三项问题均源于课程 Markdown 的练习说明。详情页通过 `loadCourse` 读取正文，经 `markdownToHTML` 渲染进 `article`。

| 评审项与提交 | 双语修正与证据 |
| --- | --- |
| Berkeley CS162 Project 3（`4760844`） | 按[可扩展文件讲义](https://cs162.org/static/proj/proj-filesys/docs/tasks/extensible-files/)修正第 7 周练习。原连续区间相邻的块被占用时，磁盘别处的空闲块无法用于增长。新说明要求消除外部碎片并支持跨不连续块增长，允许索引分配及其他满足要求的方案。 |
| Stanford CS110 Lab 2（`43a9e7e`） | 按 [Winter 2020 讲义](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/lab2/)说明白板实现 `exargs`、重定向分析和简答题。子命令正常退出且状态为 `0` 时返回 `0`，其余返回 `1`。本地输入 `item` 给 GNU `xargs false`，复现返回 `123`。 |
| Berkeley EE120 第 2 周（`7f085fd`） | 用单位冲激输出核对解析冲激响应。其他输入对照手算或同模式的 `scipy.signal.convolve`。独立复算全卷积，输入 `[1]` 与 `[0.5, 0.5]` 得 `[0.5, 0.5]`，输入 `[1, 1, 1, 1]` 与同一滤波器得 `[0.5, 1, 1, 1, 0.5]`。 |

- 三项各新增两条渲染回归，覆盖中文和英文。旧正文下六条均失败，修正后六条均通过。串行验证通过 `npm run test:seo`（448/448）、`npm run test:ui`（32/32）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。生产构建生成 445/445 个静态页面，仍有基线的 Next.js middleware 弃用提示。
- `npm run data:generate` 生成 148 条搜索记录和 296 条课程版本记录。相对评审版本，仅六份修订正文的 SHA-256 和提交日期更新，逐条核对一致。搜索索引与路由表逐字节不变，构建重新生成后，三个派生文件的校验值均未变化。
- 本地生产服务复验完整 C06。32 个双语详情页和 8 个分类页均返回 200。详情页核对唯一 H1、SEO 元数据、canonical、语言互链和 JSON-LD，实际 HTTP 正文覆盖本轮六处双语修订和第五轮已修内容。目录 API 核对 32 条双语记录，搜索命中 32/32。`/api/docs` 返回 404，公开目录及构建产物未出现本核验文件。
- 本轮核验覆盖讲义、渲染和站点输出。未执行课程实验或判题器。基线渲染器的微信提示仍归 R 卡。

## 第七轮返工（2026-12-22）

本轮从评审版本 `35b2ba114030213b39e419759fb78db1a8a1bbac` 开始。三项偏差均源于双语 Markdown。详情页通过 `loadCourse` 读取正文，经 `markdownToHTML` 渲染进 `article`。完整 C06 复审基线仍为 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`。

| 评审项与提交 | 双语修正与依据 |
| --- | --- |
| Princeton COS217 作业 3（`ddeb74d`） | 按 [Fall 2026 作业 3](https://www.cs.princeton.edu/courses/archive/fall26/cos217/assignment3.php) 写明链表和哈希表两种实现。表负责复制和释放键，`SymTable_replace` 返回旧值，调用者管理值的生命周期。 |
| Princeton COS318 项目 2（`8a008da`） | 按 [Fall 2020 项目 2 讲义与检查清单](https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects/project2/p2.html) 区分给定的 `bootblock.S` 和学生实现。写明非抢占式轮转、线程和进程切换、FIFO 互斥、切换计时，以及先跑单任务再运行全部给定任务的验证流程。第 2 周练习同步从给定的引导代码开始。 |
| Princeton COS318 分组（`edc3a2c`） | 按 [Fall 2020 项目总览](https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects.html)，项目 1–3 双人完成，项目 4–6 重新组成三人组，新组不得包含原搭档。同步更新概述、项目段和本说明的核验表。 |

- 每项各两条双语渲染回归，六条在修订前均因旧正文失败，修订后全部通过。串行验证通过 `npm run test:seo`（454/454）、`npm run test:ui`（32/32）、`npx --no-install tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。构建生成 445/445 个静态页面，保留基线的 Next.js middleware 弃用提示。
- `npm run data:generate` 生成 148 条搜索记录和 296 条课程版本记录。相对本轮评审版本，四份修订正文的 SHA-256 和 Git 提交时间逐条复算一致。搜索索引与路由表逐字节不变，生产构建重新生成后，三个派生文件的校验值均未变化。
- 本地生产服务用 `localhost` 复验完整 C06。32 个双语详情页和 8 个分类页均返回 200。核对详情页唯一 H1、SEO 元数据、canonical、语言互链、JSON-LD 和本轮双语修订的实际 HTTP 正文。目录 API 核对 32 条双语记录，搜索命中 32/32。`/api/docs` 返回 404，公开目录和构建产物均无内部核验记录。首次用 `127.0.0.1` 请求详情页收到 307，复验沿用上轮的 `localhost`，站点代码未改动。
- 核验覆盖课程讲义、站点渲染和本地生产输出。未执行课程实验或判题器。基线渲染器的微信提示仍归 R 卡。

## 第八轮返工（2026-12-22）

本轮对应第八轮评审，原始基线为 `b18e82e7c34ceb42a449040b748b704dd4c46f30`，完整 C06 复审基线为 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`。只修评审点名的 NJUOS M6、M7 和 COS318 项目 3 双语周计划及验收标准。三项正文与回归分别提交。

| 评审项与提交 | 来源与修正 |
| --- | --- |
| NJUOS M6（`13c6f90`） | 按 [M6 讲义第 2.3 与第 3 节](https://jyywiki.cn/OS/2026/labs/M6.md) 写明手动下载 `gpt2_124M.bin`，并行化给定的串行 GPT-2 推理。对相同输入逐个比对输出 token，排除模型加载时间后测量多轮推理，并检查近线性加速。 |
| NJUOS M7（`99c9c9c`） | 按 [M7 讲义第 2.2 与第 3 节](https://jyywiki.cn/OS/2026/labs/M7.md) 补充 CGI 实际执行和响应状态码、最多同时执行 4 个请求，以及慢请求先到时日志仍按到达顺序逐条刷新。 |
| Princeton COS318 项目 3（`974d611`） | 按 [Fall 2020 项目 3 的 Testing、Hints 和 Checklist](https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects/project3/p3.html) 修正抢占测试对象，说明内核线程 `nested_count` 为 1，用两个不会主动让出的用户进程测抢占。补上阻塞睡眠、条件变量、信号量和屏障，并按 `test_preempt`、`test_blocksleep`、`test_barrier` 和 `test_all` 验收。 |

- 正文修订前，六条双语针对性断言全部失败（0/6）。修订后 M6、M7 和 COS318 各自的中英文回归均通过（6/6）。完整相关 SEO 测试套件通过，8 个测试文件全部通过；UI 回归文件通过。TypeScript 检查和 lint 均通过。
- 受限环境中的 `tsx` CLI 因创建 `/tmp/tsx-1001/20.pipe` 收到 `EPERM`，所以数据生成和测试使用相同 `tsx` loader 由 Node 直接执行。Next.js 默认构建也受沙箱本地 worker 通信限制。获准进行本地构建后，生产模式以 4 个 worker 生成全部 445/445 页，调试 prerender 也通过。构建日志保留既有 middleware 命名约定弃用提示。
- 用 Node 的 `tsx` loader 顺序运行搜索索引与 SEO 数据生成脚本，生成 148 条搜索记录和 296 条课程版本记录。相对第七轮 head，只有本轮四份双语正文的 SHA-256 与修改时间更新。搜索索引和路由表未变化。生产构建后再次生成，三个派生文件的 SHA-256 均保持不变。
- 三项每一项都是独立的原子提交，均包含针对性回归。课程实验、判题器和模拟器没有在本轮实际运行。

## 第九轮返工（2026-12-22）

第九轮被评审版本为 `1a68e8825a6ed1940259bb5efa07fed9efc92fd0`。完整 C06 复审仍以 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6` 为基线。合并提交 `373c19f` 纳入当日确认的 `main`（`58eccfdccf78094771178a0d31e3406273b2824a`），其中包括图形学改写和课程标题调整。

| 提交 | 修正与回归 |
| --- | --- |
| `882a1ef` | EE16 暴露出系统课页面标题断言仍期待字符串。按课程页面的返回结构检查 `{ absolute: seo.title }`，继续检查社交标题字符串。 |
| `b850d95` | 依据 [Fall 2020 项目 1](https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects/project1/p1.html)，双语周计划和项目说明要求实现 `createimage.c`。先用给定工具验证引导器，再用自编工具构建镜像并在 Bochs 验证。 |
| `818f104` | 依据 [Fall 2020 项目 6](https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects/project6/p6.html)，项目 1–5 有设计评审。项目 6 随最终代码提交五页以内的 PDF 设计文档和独立的自编 Python 测试，写明各项测试用途。双语周计划保留重新挂载后的一致性检查。 |
| `e86d9a0` | 重写中文 CA 资源段，解释当期实验讲义与旧录像的用途，并检查页面渲染结果。 |
| `28b669f` | 重写 MIT 6.S081 双语资源段，区分历史题解、自查、Rust 与 C 实现对照及当期讲义，检查署名和链接。 |
| `b004ad2` | 按已定决定移除中文 CSAPP 第 12 条教程链接。回归检查保留的 11 条链接、署名及视频资源识别。 |

- EE16 标题断言和八条正文渲染断言均先复现失败，再验证通过。这里验证的是站内文案和渲染，未运行课程实验。
- 重新生成搜索索引和 SEO 数据，共 148 条搜索记录、296 条版本记录。搜索索引和路由表与合并后版本一致。六份本轮正文的哈希更新。12 份图形学正文和哈希保持与 `main` 一致，版本时间由生成器按照主分支合入提交计算。
- 串行全量测试执行 31 个文件，共 840 条，836 条通过。四条失败都来自 `tests/searchGapIndex.test.ts` 对 MIT 6.031 作业资源的旧预期。在未经 C06 修改的 `58eccfd` 上单独运行该文件，同样四条失败（59/63）。课程已有可用作业，对应查询只缺下载资源。该断言已在另一任务分支的 `b06444f` 修正，尚未进入 `main`。将该补丁应用到独立的主分支快照后，搜索索引测试 63/63 通过。本轮保留现有搜索实现和断言，复审步骤等待全量通过。
- `npx --no-install tsc --noEmit` 与 `npm run lint` 均通过。生产构建用 4 个 worker 生成 443/443 页，保留基线的 middleware 弃用提示。构建前后三个派生文件的 SHA-256 一致。

### 合入数据结构与数学基础改写

合并提交 `38557d2` 纳入最新 `main`（`df505b2`）。MIT 6.031 搜索缺口断言随上游合入，沿用「已有作业、缺少下载」的预期。重新生成派生数据后，只更新了该合入提交涉及的 28 份课程正文的修订时间，296 条正文哈希、148 条搜索记录和路由表保持一致。CSAPP 的 11 条资源链接与原署名保持不变。

## 独立复审返工（2026-12-22）

按 [Princeton COS318 Fall 2020 项目 5 讲义](https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects/project5/p5.html) 的 Checklist、Page Allocator、Paging to/from Disk 和 Page Fault Handler 修订中英文第 6 周及项目 5。旧周计划把写时复制作为换页的可选替代，项目说明也没有要求磁盘双向换页。正文现要求按需分页，明确 `page_fault_handler`、`page_replacement_policy`、`page_swap_out` 与 `page_swap_in`，并要求调低 `PAGEABLE_PAGES`，确认发生页替换和磁盘换出，再次访问时检查缺页换入后的内容。保留非法访问检查。

- 两条回归经 `loadCourse` 和 `markdownToHTML` 检查实际渲染出的第 6 周与项目 5。旧正文下 0/2 通过，双语修订后 2/2 通过。本轮未运行课程内核或 Bochs。
- 串行全量测试 885/885 通过，TypeScript、lint 和 `git diff --check` 通过。重新生成 148 条搜索记录和 296 条版本记录，仅两条 COS318 版本记录的哈希与日期变化，搜索索引和路由表保持不变。
- 合并提交 `9bf1db6` 纳入 `main` 的 `9c14ba6`，保留 sitemap 修订。CSAPP 第 12 链仍移除，前 11 条与署名保持原样。完整复审继续以 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6` 为基线。

## 独立复审第二次返工（2026-12-23）

评审版本为 `32f544f680a6b3456bf45122d804cfa178e2a88e`。合入数据结构与数学基础改写后，28 条正文未变的记录采用了压缩合并时间 `2026-12-22T13:11:22.000Z`。现行 SEO 生成器会保留哈希匹配的清单日期，因此从 `main` 的 `9c14ba62076988b732dddacc7d8db26c92139f8f` 恢复清单源数据。生成后，264 条正文哈希匹配的记录均与基线一致，另外 32 条记录保持原样。搜索索引和目录路由表也保持原样。

- 6.042J 中英文各加一条以正文哈希为条件的日期回归，恢复前 0/2 通过，重新生成后 2/2 通过。用 sitemap 路由和 Next.js 的 XML 序列化器生成 434 个 URL，逐条核对 28 个受影响 URL 的日期。两种语言的 6.042J 均输出 `2026-12-22T09:04:56.000Z`。
- 串行运行全部测试，887/887 通过。TypeScript 检查、lint 和 `git diff --check` 通过。
- 已通过复核的 COS318 项目 5 与 CSAPP 前 11 条链接及署名保持原样。完整复审基线继续使用 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`。

## 独立复审第三次返工（2026-12-23）

评审版本为 `e67cf5f725ede61533f970431091f31a3125c304`。根据 [Fall 2020 项目资源页](https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects.html) 所列的 [Precept 4 课件](https://www.cs.princeton.edu/courses/archive/fall20/cos318/precepts/4-ipc-pm.pdf) 第 5、14–17 页，在 COS318 双语第 5 周与项目 4 补上 IRQ1 键盘输入。项目说明要求解码扫描码，经 `putchar` 写入键盘邮箱，缓冲区满时立即丢弃新输入，`get_char` 在缓冲区为空时阻塞。两处都给出 Bochs 验收场景，验证按键唤醒等待读取的进程并返回字符，以及缓冲区满时多按一个键后仍只按顺序读出原有字符。原有分组、IPC 与进程管理要求保留。

- 两条回归通过 `loadCourse` 和 `markdownToHTML` 检查双语第 5 周及项目 4。旧正文 0/2 通过，修订后 2/2 通过。串行全量测试 889/889 通过，TypeScript、lint 和 `git diff --check` 均通过。本轮验证站点内容和渲染，未运行课程内核或 Bochs。
- 用 Node 的 `tsx` loader 重新运行数据生成脚本。296 条版本记录中仅双语 COS318 的正文哈希和日期更新，148 条搜索记录及路由表保持原样。核对序列化后的 434 个 sitemap URL，确认双语 COS318 日期与正文修订一致，6.042J 的双语日期仍为 `2026-12-22T09:04:56.000Z`。相对 `main` 的 `9c14ba6`，264 条正文哈希相同的记录保持一致。
- 保留 COS318 项目 5、CSAPP 前 11 条链接及署名，CSAPP 第 12 条链接继续移除。完整复审基线为 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`。

## 独立复审第四次返工（2026-12-23）

评审版本为 `cd83fedef6bdccdb54a7abd2ce5b1395203ab33d`，完整 C06 复审基线仍为 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`。

- CS110 作业 2。复核 [Winter 2020 公开讲义](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/assign2/)的 Getting started 与 Building, running, testing。双语概述、首周和项目说明区分公开讲义与 Myth 个人 starter 仓库、v6 测试镜像及 `.gold` 输出。校外练习用自制 v6 小镜像和手写预期，通过 `diff`、`cmp` 及路径缺失检查验证目录查找和文件读取。双语页面渲染回归从 0/2 通过变为 2/2 通过。

- NJUOS M3。按 [M3 讲义](https://jyywiki.cn/OS/2026/labs/M3.md)第 2–3 节，将双语第 3 周和项目验收改为启动指定命令、按系统调用耗时占比输出前五项。每轮以 80 个 NUL 字节结束并刷新，持续有调用时每秒约 10 轮。用管道检查进程运行时的输出。双语页面渲染回归从 0/2 通过变为 2/2 通过。

- NJUOS M4。按 [M4 讲义](https://jyywiki.cn/OS/2026/labs/M4.md)第 2–3 节，双语第 3 周和项目验收要求在同一进程加载函数，后续函数和表达式可跨行调用，表达式结果立即输出并刷新，非法输入报错且不中断会话。项目给出两行输入，在 EOF 前检查结果 `42`，并追加错误恢复检查。双语页面渲染回归从 0/2 通过变为 2/2 通过。

## NJUOS 公开版本标注（2026-12-23）

- 双语概述和课程资源链接统一标注 2026 年春季为最新公开版本。保留该学期的期末考试日期 `2026-07-02`、实验截止日期 `2026-07-31` 和原链接。
- 双语回归通过 `loadCourse` 和 `markdownToHTML` 核对读者看到的概述、两项日期以及原课程链接的标签。旧正文 0/2 通过，修订后 2/2 通过。
- [Spring 2026 官方课程页](https://jyywiki.cn/OS/2026/)可访问，列出 7 月 2 日考试和 7 月 31 日实验截止。课程总入口返回 500，2027 归档地址返回 404，未发现更新的公开版本。
- 重新生成派生数据，296 条正文修订记录中只更新 NJUOS 双语两条。检查 434 个 URL 的 sitemap XML，两个 NJUOS 页面的 `lastmod` 均为 `2026-12-22T19:58:21.000Z`，两个 6.042J 页面的 `lastmod` 仍为 `2026-12-22T09:04:56.000Z`。搜索索引和路由表无变化。
- 串行验证通过 SEO 测试 569/569、全量测试 897/897、TypeScript、lint 和 `git diff --check`。

## COS318、NJUOS M1 和 DDCA 复审返工（2026-12-23）

评审版本为 `fc825f464c38773d66807308d0a011af7469c907`。完整 C06 复审仍以 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6` 为基线。

| 提交 | 双语修订与依据 |
| --- | --- |
| `e590280` | 按 [Princeton COS318 Fall 2020 项目 1](https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects/project1/p1.html) 的 Setup 与 Building，概述、首周及项目说明区分公开讲义和 CourseLab SSH 权限。仅能取得 `/u/318/code/project1/` 文件的读者使用给定内核验证两种镜像工具。校外读者可用自拟启动扇区在 Bochs 检查 `0x7C00` 的控制权转移和屏幕标记。项目总览的 Tools Guide 返回 404，项目 1 的 Bochs quickstart 可访问。 |
| `e8430f3` | 按 [NJUOS M1 第 2–3 节](https://jyywiki.cn/OS/2026/labs/M1.md)，第 2 周和项目说明覆盖地图加载、校验、显示、移动和写回。用新进程确认成功移动持久化，撞墙返回 `1` 且地图保持原样。 |
| `a7b652e` | 按 [ETH Spring 2026 首页](https://safari.ethz.ch/ddca/spring2026/)和 [Labs 页](https://safari.ethz.ch/ddca/spring2026/doku.php?id=labs)，末次实验为 2026-05-29，末次报告截止 2026-06-12。统一页面和指南的公开版本标注。课程事实、指南与分类问答都区分 ETH 无正式先修要求和上游对 CS50 同等课程及 C 基础的建议。 |

- 三组回归经 `loadCourse` 和 `markdownToHTML` 验证双语页面，DDCA 同时检查课程事实、指南及分类问答。旧正文下 0/6 通过，修订后 6/6 通过。本轮验证站点内容和渲染，未运行课程实验、判题器或 Bochs。
- 顺序重跑搜索与 SEO 数据生成。296 条修订记录中仅 COS318、NJUOS、DDCA 的双语正文哈希及日期变化，148 条搜索记录中仅 DDCA 的双语摘要变化，目录路由表保持原样。序列化 sitemap XML 后核对了六个更新页面的日期，双语 6.042J 均仍为 `2026-12-22T09:04:56.000Z`。CSAPP 的前 11 条链接及署名保持原样，第 12 条继续移除。

- 最终串行验证通过 SEO 测试 573/573、全量测试 901/901、TypeScript、lint 和 `git diff --check`。默认沙箱限制了测试启动器的本地 IPC，最终在获准的本地执行环境完成检查。

## C06 原子范围复核（2026-12-23）

此前以 `496a04cb` 为基线恢复文件，误撤销了之后已经合入 main 的其他卡成果。退回版本为 `4287fa41e589b76f74af47102feedca4ae791623`，该版本与主线的共同基线为 `9c14ba62076988b732dddacc7d8db26c92139f8f`。本次以最新主线 `96185f9758d2688228dda7f453be7279300cce24` 为完整复审基线，只恢复 C06 的四个分类正文与配套指南、断言、核对记录及派生数据。

- 已保留 main 上范围外的课程正文、既有文档、页面模板、更新流程、课程标题和测试。中文渲染继续走 main 的共享渲染器，资源区不注入微信推广。禁止推广回归在退回版本的有、无资源小节两个场景均失败，恢复 main 后均通过。SEO 生成器也沿用 main，浅克隆清单错哈希用例从失败恢复为通过。
- 6.031 的双语搜索回归沿用 main 的资源预期。退回版本在 `lab-03_6031.pdf` 和 `lab_0003_6031.pdf` 的四个用例失败，恢复后均确认现有作业可以匹配，仅记录 `download` 缺口。
- 按 [NJUOS M1 讲义](https://jyywiki.cn/OS/2026/labs/M1.md) 第 3.2、3.3 节，双语项目检查先原样打印新地图，首次带 `--move right` 只放置并保存玩家 0。重新运行检查保存结果，撞墙时检查返回 1 和地图未变。双语渲染断言修前 0/2，修后 2/2。COS318、NJUOS、DDCA 双语共六页的核对日期为 2026-12-23，NJUOS 与 DDCA 的对应指南日期已同步。CSAPP 保留前 11 条链接和署名，第 12 条教程链接维持移除。
- `npm run data:generate` 生成 296 条版本记录和 148 条搜索记录。与 main 逐条比较，仅 32 条正文哈希变化的版本记录和 16 条目标课程搜索记录更新。目录路由表保持一致。用站点路由和 Next.js 的序列化器生成 434 个 URL 的 sitemap XML。COS318、NJUOS、DDCA 双语共六页的 `lastmod` 均为 `2026-12-23T01:19:52.000Z`，双语 6.042J 均保留 `2026-12-22T09:04:56.000Z`。
- 串行全量测试 1,214/1,214 通过，包括 SEO 886/886、搜索缺口 124/124、UI 32/32、analytics 119/119 和 admin 53/53。TypeScript、lint 和 Git 差异检查通过。

## COS217、EE16 和 Nand2Tetris 复审返工（2026-12-23）

本轮退回版本为 `483263c751f57a421a87f5182d2099c838c1b69d`，完整 C06 复审基线为 `96185f9758d2688228dda7f453be7279300cce24`。

- COS217。按 [Princeton Fall 2026 作业 4](https://www.cs.princeton.edu/courses/archive/fall26/cos217/assignment4.php)的 Setup、Step 3.1 和提交要求，双语第 5 周、资源说明和作业清单要求在 `armlab` 排查预编译 BDT，补全 `checkerDT.c`，并实现 FT 和 Makefile，与课程提供的 `ft_client.c` 构建验证。校外只做标为自拟的源码检查，额外客户端命令属于可选扩展。
- EE16。按 [EECS 16A APS2 notebook](https://github.com/PKUFlyingPig/EE16A/blob/master/labs/eecs16a_aps2/eecs16a_aps_lab2.ipynb)的 Task 3a，用给定信号估计麦克风位置，比较真值 `(0, 0.4)` 与示例估计 `(-0.0011, 0.4011)`，并以米报告误差。
- Nand2Tetris。核对 [Coursera Part I](https://www.coursera.org/learn/build-a-computer)和 [Part II](https://www.coursera.org/learn/nand2tetris2)的入口说明。分阶段同步正文和速览字段，以及体系结构分类简介、问答、结构化数据和搜索摘要。Part I 无先修要求，Part II 需要大学计算机导论水平的编程能力。全量首跑发现分类文案的一人称检查误判正式名称 `Nand2Tetris Part I`，已按现有模式把例外限定在该名称。

六条针对性双语回归修订前 0/6 通过，修订后 6/6 通过。本轮验证课程说明在站点中的呈现，未运行 `armlab` 作业或定位 notebook。

`npm run data:generate` 产出 296 条修订记录和 148 条搜索记录。相对本轮修订前，仅更新六份目标正文的哈希与日期，以及 Nand2Tetris 的双语搜索摘要。目录路由表保持原样。逐条核对 434 个 sitemap URL，仅六个目标页面的 `lastmod` 更新。双语 COS217、EE16 为 `2026-12-23T01:56:59.000Z`，双语 Nand2Tetris 为 `2026-12-23T01:57:16.000Z`，双语 6.042J 保留 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,220 项。SEO 892 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint 和 Git 差异检查通过。

## EECS 16B 复审返工（2026-12-23）

本轮退回版本为 `e96ffd5547bae5c16e521b412fc0c01cc7072665`。完整 C06 复审基线仍为 `96185f9758d2688228dda7f453be7279300cce24`。

- `4a9358e` 按 Berkeley [Lab 6 Spring 2024 notebook](https://github.com/ee16b/public-sp24-lab-notebooks/blob/main/lab6_sp24/Lab6_Sp24.ipynb) 的 §3.2–3.5、Part 4 和 CHECKOFF 修订双语验收。补粗、细两组 PWM 与轮速采样，用细采样分别拟合左右轮的 θ 和 β，并比较模拟和实测轮速。验收展示两组数据、拟合参数、工作点图及共同可达速度区间，取区间中点为目标速度。移除旧的留出轨迹和稳定性检查。
- `0ea4954` 依据 [Lab 2 Spring 2024 notebook](https://github.com/ee16b/public-sp24-lab-notebooks/blob/main/lab2_sp24/Lab2_Sp24.ipynb) §1–2 和 [Lab 3 Spring 2024 notebook](https://github.com/ee16b/public-sp24-lab-notebooks/blob/main/lab3_sp24/Lab3_Sp24.ipynb) §1–3，补用示波器核对三位、四位 DAC 输出和 SAR ADC 转换波形，并搭建测试电机驱动、5 V 稳压和编码器。运行 `encoder_test_0_ticks.ino`，核对双轮静止、仅左轮、仅右轮和双轮转动时的计数。

四条双语回归经 `loadCourse` 和 `markdownToHTML` 核查对应实验条目，修前 0/4 通过，修后 4/4 通过。也核对了两种语言的生产 HTML。本轮未运行实体硬件。

`npm run data:generate` 和生产构建后，296 条修订记录中仅 EE16 双语条目的哈希和日期更新。搜索索引与目录路由表保持原样。逐条对比 434 个 sitemap URL，仅 EE16 双语页面的 `lastmod` 更新为 `2026-12-23T02:36:38.000Z`。双语 6.042J 保留 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,224 项，其中 SEO 896 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint 和 Git 差异检查通过，生产构建生成 443/443 页，保留已有的 middleware 弃用提示。完整差异为四个系统分类及配套的 39 个文件。CSAPP 前 11 条链接及署名保留，第 12 条继续移除。


## Nand2Tetris 分类与 CS110 窄屏复审返工（2026-12-23）

本轮退回版本为 `fc656b978a84c8bef62af893a7fa6a3636108025`。完整 C06 复审基线为 `96185f9758d2688228dda7f453be7279300cce24`。

- `cb7ef4b` 移除中文体系结构分类简介的俄罗斯方块结尾。保留两阶段先修说明，并在一致性回归中同时核对分类简介与双语课程正文。Project 9 可自选 Jack 应用，Project 12 保留 Pong 验收。
- `352659a` 将 CS110 双语作业 2 的 Myth 仓库路径和测试目录分别写入纯文本代码块，保留访问说明及原有校外练习。共享渲染器保持原样。

三条针对性回归修前 0/3 通过，修后 3/3 通过。用 Chromium 在 375 px 复现退回版的双语路径裁切。修订后，每种语言的两条路径分别横滚 105 px 和 168 px 即可显示末尾，四次剪贴板比对均与原路径完全一致，页面宽度仍为 375 px。同时核对中文分类页的简介。本地预览英文路由出现重定向循环，英文复测直接加载同一生产构建的预渲染 HTML，样式和脚本从同源预览服务加载。

重新生成 148 条搜索记录和 296 条修订记录。搜索索引与目录路由表保持原样。哈希相同的修订记录均保留原日期。逐条对比 434 个生产 sitemap URL，仅中英文 CS110 的 `lastmod` 更新为 `2026-12-23T03:07:38.000Z`。中英文 6.042J 仍为 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,224 项。SEO 896 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 通过，构建仍提示 middleware 弃用。CSAPP 保留前 11 条链接及署名，第 12 条维持移除。

## CS110 教材、先修与 DDCA 工具链接复审返工（2026-12-23）

本轮退回版本为 `76087e91a2480021e2a304d853518d7885dcefc2`。完整 C06 复审基线仍为 `96185f9758d2688228dda7f453be7279300cce24`，范围仍为四个系统分类的 32 份双语正文和 7 个配套文件。

- `719a485` 对照 [Stanford Winter 2020 课程说明](https://web.stanford.edu/class/archive/cs/cs110/cs110.1204/static/handouts/CS110-Course-Information.pdf)的 Readings 和 [Winter 2022 第一讲](https://web.stanford.edu/class/cs110/lectures/cs110-win2122-lecture-1.pdf)的教材页，修正双语概述与教材区。两学期均列两本教材，Winter 2020 的 CS:APP 可用第 2 或第 3 版，Winter 2022 使用第 3 版。原 SFU PDF 链接标为非官方来源。
- `c98ca09` 按 Winter 2020 课程说明的 Prerequisites 恢复双语 CS107 正式先修说明和中文原课表链接，保留现有技能说明。
- `3b3dd28` 在双语 DDCA 概述与实验 2 恢复原 AMD Vivado 链接。

六条双语渲染回归修前 0/6 通过，修后 6/6 通过。逐页核对四份生产 HTML，确认正文中的教材版次、PDF 来源标签、先修与课表，以及两处 Vivado 链接。

重新生成 148 条搜索记录和 296 条修订记录。搜索索引与目录路由表保持原样。只有双语 CS110 和 DDCA 的四条修订哈希及日期发生变化。生产 sitemap 有 434 个 URL，双语 CS110 的 `lastmod` 为 `2026-12-23T03:36:36.000Z`，双语 DDCA 为 `2026-12-23T03:36:37.000Z`，双语 6.042J 仍为 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,230 项。SEO 902 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 及 Git 差异检查通过。构建保留已有的 middleware 弃用提示。CSAPP 保留前 11 条链接及署名，第 12 条维持移除。


## COS217 作业 0 与作业 2 复审返工（2026-12-23）

本轮退回版本为 `206f134c58b91a378cbcba1830bf2ee3b0bc4f18`。完整 C06 复审基线为 `96185f9758d2688228dda7f453be7279300cce24`，范围为四个系统分类的 32 份双语正文及 7 个配套文件。

- `f661e22` 对照 Princeton Fall 2026 [作业 0](https://www.cs.princeton.edu/courses/archive/fall26/cos217/assignment0.php) 的 The Tasks、Step 3.4 和 Grading，补齐双语的 LabTA 匿名调查、课程主题调查、个人仓库和 Bash 练习。完成时在 `armlab` 核对 `submit` 输出，确认 `survey` 和 `readme` 均已提交。
- `369dab5` 对照 [作业 2](https://www.cs.princeton.edu/courses/archive/fall26/cos217/assignment2.php) 的 Steps 3–10、Step 14 和 Grading，修订双语第 2 周及作业条目。两版无状态字符串模块共用 `str.h`，分别结合 `teststr.c` 构建并运行。完成提供的 `replace.c`，以同样的输入和参数对照 `samplereplace` 检查 `stdout` 与 `stderr`，并指向官方文件提交清单。

四条双语回归经 `loadCourse` 和 `markdownToHTML` 检查相应条目，修前 0/4 通过，修后 4/4 通过。也检查了两种语言的生产 HTML。未登录 Princeton `armlab` 或代交作业。

重新生成 148 条搜索记录和 296 条修订记录。搜索索引和目录路由表按字节比对一致，修订记录只有双语 COS217 的哈希和日期更新。逐条比对 434 个生产 sitemap URL，仅双语 COS217 的 `lastmod` 从 `2026-12-23T01:56:59.000Z` 更新为 `2026-12-23T04:25:23.000Z`。双语 6.042J 保持 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,234 项。SEO 906 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建保留已有的 middleware 弃用提示。CSAPP 保留前 11 条链接及署名，第 12 条维持移除。

## CA 与 DDCA 实验验收复审返工（2026-12-23）

本轮退回版本为 `8391d7c694530ee1b04b3c140f3e7aa4b441339a`。完整 C06 复审从 `96185f9758d2688228dda7f453be7279300cce24` 起算，覆盖四个系统分类的 32 份双语正文及 7 个配套文件。

- `7df18c0` 按 [ETH Fall 2026 实验讲义](https://safari.ethz.ch/architecture/fall2026/doku.php?id=labs)修订双语 CA。Lab 1 §§4–8、11 要求实现 L2、DRAM 时序、两级写回和刷新，用 `make run` 核对输出，提交写回和刷新报告。配置探索列为加分。Lab 3 的 FCFS、ATLAS、BLISS 实现及基线比较和 Lab 4 的 TLB、LLC 替换与 DRAM 感知分配同时写入周计划与实验栏。
- `6b6b97f` 按 [ETH Spring 2026 实验讲义](https://safari.ethz.ch/digitaltechnik/spring2026/doku.php?id=labs)修订双语 DDCA 正文和指南。Lab 5 使用表 1 的七项运算、`Result`、`Zero` 以及 Part 3 的资源和时序评估。Lab 9 按 To Do 扩展 MIPS，记录扩展前后性能，复测原有指令及 `$t2` 的结果。
- `c3686df` 独立改写 CA 英文资源段，区分同学期讲义和起始代码的实验用途，以及旧录像对数据通路、流水线的复习用途。原有中文核验保留。

六条定向渲染回归在退回版为 1/6 通过，在修订版为 6/6 通过。已从四份生产 HTML 的 `article` 核对双语实验判据与 CA 资源说明。验收覆盖页面文案和渲染，未执行课程实验。

重新生成 148 条搜索记录和 296 条修订记录。搜索索引和目录路由表内容未变。逐条比对 434 个生产 sitemap URL，只有双语 CA 和 DDCA 的四个 `lastmod` 更新为 `2026-12-23T05:21:42.000Z`。双语 6.042J 均保留 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,239 项。SEO 911 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建仍有既存的 middleware 弃用提示。CSAPP 保留前 11 条链接及署名，第 12 条维持移除。NJUOS 仓库地址的窄屏裁切为本轮非阻塞项，暂未改动。

## HIT OS 实验 3 与实验 9 复审返工（2026-12-23）

本轮退回版本为 `be70dc24943f932459a30f5c0f1a0624505dfbf0`。依照[蓝桥云课 115 的实验清单](https://www.lanqiao.cn/courses/115)和 [Linux 0.11 实验说明](https://github.com/TonyWriting/Linux0.11)，按实验标题对应两份资料中的编号。

- `12bd823` 在双语第 2 周和实验 3 补齐 `iam()` 存名和 `whoami()` 读回。用户程序核对读回的名字和两次调用返回的字符数，实验条目还列出名字过长和缓冲区过小的错误检查。
- `47af0a5` 在双语第 8 周和实验 9 指定实现 `/proc/psinfo`，从用户态读取并对照内核进程表核对所有当前进程的 PID 和状态。

四项双语渲染回归在退回正文上均失败，在修订正文上均通过。已在双语生产 HTML 中核对两周的练习和产出，以及两个实验的完成判据。未执行 Linux 0.11 实验。

生成 148 条搜索记录和 296 条修订记录。搜索索引和目录路由表内容未变。逐条比对生产 sitemap 的 434 个 URL，只有双语 HITOS 的 `lastmod` 从 `2026-12-23T01:19:52.000Z` 更新为 `2026-12-23T05:50:11.000Z`。双语 6.042J 保持 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,243 项。SEO 915 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建仍有既存的 middleware 弃用提示。完整复审以 `96185f9758d2688228dda7f453be7279300cce24` 为基线，覆盖四个系统分类的 32 份双语正文与 7 个配套文件。CSAPP 保留前 11 条链接及署名，第 12 条维持移除。

## EE120、CSAPP 与 HIT OS 实验验收复审返工（2026-12-23）

本轮退回版本为 `73244579a168ebde21233fc8a0d736934c10f31f`。完整 C06 复审基线为 `96185f9758d2688228dda7f453be7279300cce24`，覆盖四个系统分类的 32 份双语正文和 7 个配套文件。

- `6166c1b` 按 [EE120 Fall 2019 Lab 5 notebook](https://github.com/PKUFlyingPig/UCB-EE120/blob/master/labs/lab5/lab5.ipynb) 的 Q1d 和 Q2c 修订双语第 6 周和实验 5。对照频谱记录噪声放大的频段，扫描高斯 σ 和核尺寸，记录相对参考图的最小 RMSE 与对应参数。移除正则化及噪声不得放大的通过条件。
- `855b19a` 按 [CMU Spring 2026 C Programming Lab](https://www.cs.cmu.edu/afs/cs/academic/class/15213-s26/www/labs/cprogramminglab.pdf) 第 7、8 节拆开双语第 1 周和作业清单中的 L0 与 L1。L0 实现单链表队列并以 `qtest` 验证给定轨迹。L1 保留位运算、边界测试和 `dlc` 检查。CSAPP 保留前 11 条链接及署名，第 12 条维持移除。
- `6928e0c` 按 [Linux 0.11 实验说明](https://github.com/TonyWriting/Linux0.11)的终端设备控制一节修订双语第 7 周和实验 8。在同一目录三次运行同一条 `ls`，依次核对正常输出、按 F12 后字母变为 `*`、再次按 F12 后恢复。

六条双语回归通过 `loadCourse` 和 `markdownToHTML` 检查周计划和实验条目。退回版 0/6 通过，修订版 6/6 通过。已从六份生产 HTML 核对正文。本轮验证的是课程说明与渲染，未执行课程实验。

生成 148 条搜索记录和 296 条修订记录。搜索索引与目录路由表按字节比对一致。逐条核对生产 sitemap 的 434 个 URL，只有六个目标页面的 `lastmod` 更新。双语 EE120 与 CSAPP 为 `2026-12-23T06:30:34.000Z`，双语 HITOS 为 `2026-12-23T06:30:35.000Z`。双语 6.042J 保持 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,249 项。SEO 921 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建保留已有的 middleware 弃用提示。

## NJUOS M2 与实验评分复审返工（2026-12-23）

本轮退回版本为 `94379e02b68c2ded9db641b58a6b2a75646fac89`。完整 C06 复审基线为 `96185f9758d2688228dda7f453be7279300cce24`，覆盖四个系统分类的 32 份双语正文和 7 个配套文件。

- `ce39aff` 按 [Spring 2026 M2 讲义](https://jyywiki.cn/OS/2026/labs/M2.md)第 2、3 节修订双语周计划和实验条目。进程树可自由排版，进程列表允许轻微差异。核对父子关系，并验证 `-p` 显示 PID、`-n` 按 PID 升序排列直接子进程、`-V` 输出版本。
- `559c5d8` 按 [Spring 2026 实验须知](https://jyywiki.cn/OS/2026/labs/Labs.md)第 3 节修订双语评分说明。修改 Makefile 时保留 Git 追踪供检查。Git 历史不计分，评分以 `make` 保存到 `.shadow` 的代码为准。

四条双语回归通过 `loadCourse` 和 `markdownToHTML` 检查正文。退回版 0/4 通过，修订版 4/4 通过。已核对双语生产 HTML，未执行课程实验。

重新生成 148 条搜索记录和 296 条修订记录。搜索索引与目录路由表按字节比对一致。逐条比对生产 sitemap 的 434 个 URL，只有双语 NJUOS 的 `lastmod` 从 `2026-12-23T01:19:52.000Z` 更新为 `2026-12-23T07:10:41.000Z`。双语 6.042J 保留 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,253 项。SEO 925 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建保留已有的 middleware 弃用提示。CSAPP 保留前 11 条链接及署名，第 12 条维持移除。

## CSAPP Proxy 与 EE120 FFT 复审返工（2026-12-23）

退回版本为 `716c84ce64749008ea314b1cb8e5bf7e08e388c1`。完整 C06 复审基线为 `96185f9758d2688228dda7f453be7279300cce24`，覆盖四个系统分类的 32 份双语正文及 7 个配套文件。

- `14ea92a` 按 [CMU Spring 2026 Recitation 11](https://www.cs.cmu.edu/afs/cs/academic/class/15213-s26/www/recitations/rec11_slides.pdf) 第 26、29 页修订双语第 8 周与项目清单。L7 Part I 转发 HTTP 请求和响应，Part II 使用 POSIX 线程处理并发，缓存不计入 L7 验收。[CS:APP 3e 教材讲义](https://csapp.cs.cmu.edu/3e/proxylab.pdf) 的 Part III 单列内存缓存。CSAPP 前 11 条链接及署名维持原样，第 12 条继续移除。
- `6d102eb` 按 [EE120 Fall 2019 Lab 3 notebook](https://github.com/PKUFlyingPig/UCB-EE120/blob/master/labs/lab3/lab3.ipynb) 修订双语实验检查。Q3a 观察不补零时自写 FFT 和朴素 DFT 的耗时曲线大致重合，以及 FFT 在长度为 2 的幂时的低谷。Q3b 核对补零到下一个 2 的幂后的阶梯状耗时。

四条双语页面渲染回归修前 0/4 通过，修后 4/4 通过。核对生产构建中四页正文和中英文互链。未执行课程实验。

重新生成 148 条搜索记录及 296 条正文修订记录。搜索索引与目录路由表按字节比对一致。逐条核对 434 个 sitemap URL 及其语言互链，仅双语 CSAPP 与 EE120 的四个 `lastmod` 更新至 `2026-12-23T08:04:56.000Z`。双语 6.042J 保留 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,257 项。SEO 929 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建保留已有的 middleware 弃用提示。

## CA Lab 2 与加分 Lab 5 复审返工（2026-12-23）

退回版本为 `58a1dc85980d40d624c242eaebc0bd80f3d716db`。完整 C06 复审基线为 `96185f9758d2688228dda7f453be7279300cce24`，覆盖四个系统分类的 32 份双语正文及 7 个配套文件。

- `56ad42f` 对照 [ETH Fall 2026 Lab 2](https://safari.ethz.ch/architecture/fall2026/lib/exe/fetch.php?media=lab2.pdf) 第 2–6、10 节同步双语实验条目。补充 UPMEM SDK、主机与 MRAM 的传输带宽图、AXPY 验证及每个 tasklet 的指令数图、六类数据的算术指令计数、四种向量归约与提交产物。
- `5d499d6` 对照 [ETH Fall 2026 Lab 5](https://safari.ethz.ch/architecture/fall2026/lib/exe/fetch.php?media=lab5.pdf) 第 3.1–3.5、4 节同步双语第 7 周与加分实验条目。用 ChampSim 跑 14 条轨迹，三种预取器分别对照同带宽的无预取基线，提交两种带宽下逐轨迹 IPC 加速比及几何均值、代码、配置和报告。双语易错点保留同带宽比较和避免只凭单条轨迹下结论的提醒。

四条双语渲染回归修前 0/4 通过，修后 4/4 通过。核对了两页生产 HTML 的 Lab 2、Lab 5 和第 7 周正文。未执行课程实验或判题器。CSAPP 前 11 条链接与署名维持原样，第 12 条继续移除。

重新生成 148 条搜索记录和 296 条正文修订记录。搜索索引和目录路由表按字节比对一致。核对生产 sitemap 的 434 个 URL 和语言互链，仅双语 CA 的 `lastmod` 从 `2026-12-23T05:21:42.000Z` 更新为 `2026-12-23T08:39:11.000Z`。双语 6.042J 保留 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,261 项。SEO 933 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建保留已有的 middleware 弃用提示。

## CSAPP L0 与 CS162 Project 0 复审返工（2026-12-23）

退回版本为 `a59fadcba45b1b523ebdd0e40daa65cd3d640313`。完整复审从 `96185f9758d2688228dda7f453be7279300cce24` 起，覆盖四个系统分类的 32 份双语正文及 7 个配套文件。

- `fae96ce` 按 [CMU Spring 2026 课表](https://www.cs.cmu.edu/afs/cs/academic/class/15213-s26/www/schedule.html) 核对 1 月 13 日的 `L0-writeup` 和 `L0-tar-file`。匿名请求起始包返回 HTTP 200，共 112640 字节。双语第 1 周指向公开下载入口，项目说明区分下载、需 CMU 账号的 Autolab 提交，以及教材的另一套 11 个实验骨架。原约定保留的 11 条资源链接及署名维持原样，第 12 条继续移除。
- `341ae13` 按 Berkeley CS162 Project 0 的 [调试任务](https://cs162.org/static/proj/proj-pregame/docs/tasks/debug/)和[交付要求](https://cs162.org/static/proj/proj-pregame/docs/deliverables/)补齐双语第 1 周和项目检查。用 GDB 定位崩溃、修复 Pintos 内核并检查 `do-nothing`、`do-not-much` 与 `stack-align-v`。实现 `practice(i)` 返回 `i + 1`，以 `practice-rc` 验收，完成 17 道书面题。

四条双语渲染回归在修前全部失败，修后全部通过。核对四页生产 HTML 的正文、官方链接和语言互链。未执行课程实验或校内判题。

重新生成 148 条搜索记录及 296 条正文修订记录。搜索索引和目录路由表与退回版本一致。核对生产 sitemap 的 434 个 URL 和语言互链，只有 CSAPP 与 CS162 双语共四页的正文哈希和修订记录变化，`lastmod` 均更新为 `2026-12-23T09:12:16.000Z`。双语 6.042J 保留 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,265 项。SEO 937 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建保留已有的 middleware 弃用提示。

## DDCA Lab 6 与 Lab 7 复审返工（2026-12-23）

退回版本为 `00976fa214af1cf7e685456b3236983f5b926038`。完整复审从 `96185f9758d2688228dda7f453be7279300cce24` 起，覆盖四个系统分类的 32 份双语正文及 7 个配套文件。

- `f9a91b0` 对照 [ETH Spring 2026 Lab 6](https://safari.ethz.ch/ddca/spring2026/doku.php?id=labs) Manual 第 6–7 页及 Report 第 1 页，修订双语第 4 周和实验条目。复用测试台执行 `bad_ALU.v` 的 12 个向量，确认修复前至少报 7 个错误。定位故障、修复、复测并演示。报告包含 Lab 4 FSM 测试台、源码、输入文件及 `right=1` 时当前和下一状态的转换波形。
- `40d343a` 对照同一实验页的 Lab 7 Manual 第 1、8–9 页及 Report 第 2 页，修订双语实验条目。用 MARS 核对区间求和与灰度图像 SAD，检查 `$t2` 和内存中的 SAD 数组。提交 `abs_diff_color` 和说明，前四个参数通过 `$a0` 至 `$a3` 传递，后两个通过栈传递。

四条双语渲染回归在修前全部失败，修后全部通过。已核对两份生产 HTML 的周计划和实验判据，未执行课程实验。

重新生成 148 条搜索记录及 296 条正文修订记录。搜索索引和目录路由表按字节比对一致，正文修订记录仅双语 DDCA 的哈希及日期变化。逐条核对生产 sitemap 的 434 个 URL 及语言互链，仅双语 DDCA 的 `lastmod` 从 `2026-12-23T05:21:42.000Z` 更新为 `2026-12-23T09:42:45.000Z`。双语 6.042J 保留 `2026-12-22T09:04:56.000Z`。

五组测试串行通过，共 1,269 项。SEO 941 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建保留已有的 middleware 弃用提示。CSAPP 公开 L0、CS162 Project 0 及 CSAPP 资源链接与署名的既定处理均未改动。AVO 措辞按评审延后。

## CS61C Project 1 复审返工（2026-12-23）

退回版本为 `03611718e84bb37dccbc07120244dd31be7c011e`。完整复审从 `96185f9758d2688228dda7f453be7279300cce24` 起，覆盖四个系统分类的 32 份双语正文及 7 个配套文件。

对照 Berkeley Fall 2026 [Project 1 的录制与提交说明](https://cs61c.org/fa26/projects/proj1/#provenance)及 [Lab 0 的教学账号和 Hive 设置](https://cs61c.org/fa26/labs/lab00/#exercise-3-instructional-accounts-and-servers-hive-machines)。双语第 1 周和项目说明区分本地自学与正式提交，补齐教学账号、Hive 访问和 VS Code Remote-SSH。学生在 Hive 安装 Provenance Recorder，首次编辑前检查 `Provenance: recording`，提交时附上 `.provenance/` 和 `.provenance-manifest`。缺少日志扣 100 分。速览将要求限定在 Project 1。

两条双语渲染回归在修前均失败，修后均通过。核对双语生产 HTML 的项目说明和官方链接。五组测试串行通过，共 1,271 项。SEO 943 项、搜索缺口 124 项、UI 32 项、analytics 119 项、admin 53 项。TypeScript、lint、生产构建 443/443 和 Git 差异检查通过。构建保留已有的 middleware 弃用提示。未登录 Hive、运行课程实验或提交 Gradescope。

按现有流程生成 148 条搜索记录及 296 条正文修订记录。搜索索引和目录路由表与退回版本逐字节一致。核对生产 sitemap 中 434 个 URL 和语言互链，仅双语 CS61C 的正文哈希与修订日期变化，`lastmod` 更新为 `2026-12-23T10:16:50.000Z`。已通过的 DDCA Lab 6、Lab 7、CSAPP L0、CS162 Project 0 与 CSAPP 资源链接处理均保持原样。

## 回滚

回滚本卡时撤销 32 个目标 Markdown、6 个同路径指南更新、计算机体系结构分类中的 Nand2Tetris 文案、`tests/seo.test.ts` 和 `tests/course-facts.test.tsx` 中的本卡改动及本说明，并基于回滚后的正文重新运行 `npm run data:generate` 核对 `course-revisions.json` 与 `course-search-index.json`，保留其他卡片与 `catalog-routes.json`。
