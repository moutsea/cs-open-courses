# 数据结构、算法与数学基础课程简介重写（C01）

2026-12-22 实施。Kandev 卡 `b7fa44c1-97a5-4d20-83ae-0148d702a1c1`（C01，来源登记卡 `993bf2c1-13cb-4c14-b517-311722dc5e08`）。本卡无前驱，按原子卡规则独立开发、验证与交付。分支 `feature/b7fa44c1-97a5-4d20-8-hca`，目标分支 `main`；基线为本地 `origin/main` `b191994d4dc933eaf912c0849b5ca2e8432825d9`（已包含 R/F 之外此前合入的正文卡及 #12、#14 安全卡变更），分支起点与该基线一致。本卡单 PR、可单独回滚；不建集成分支，不合并、不部署。

## 交付范围

仅修改 `course-content/{en,zh}/` 下 3 个目录的 14 对双语页、`src/data/course-guides.ts` 中同路径的 4 个既有指南、回归测试、`src/data/generated/` 派生数据和本说明：

| 路径 | 中文 | 英文 | 关键变更 |
| --- | --- | --- | --- |
| `data-structures-algorithms/6.006` | 重写 | 重写 | Fall 2011 OCW：7 套编程+理论习题、两次测验、期末；Demaine/Devadas；CLRS；Python；Gradetacular 不再提供、用 ZIP 测试数据自评；更新指南 |
| `data-structures-algorithms/6.046` | 重写 | 重写 | Spring 2015 OCW：10 套证明题、两次各 2 小时晚间测验、期末；Demaine/Devadas/Lynch；CLRS；补全试卷页与证明练习 |
| `data-structures-algorithms/Algo` | 重写 | 重写 | Coursera Algorithms Part I/II：Part I 5 周、Part II 6 周（每周 10 小时）；每部分 5 个编程作业（共 10 个）；Java；Coursera 免费选课，两门课均不颁发结课证书 |
| `data-structures-algorithms/CS170` | 重写 | 重写 | Fall 2026：14 次可选不计分书面习题、3 次课堂测验、两次线下期中、线下期末；成绩测验 10%/参与 5%/考试 85%；DPV 教材；补策略/资源页；更新指南 |
| `data-structures-algorithms/CS61B` | 重写 | 重写 | 区分 Spring 2026 CS61B 与 Summer 2026 CS61BL；按学期核实 10 次作业、Mini-project 0–3、设计项目 4–5、CS61BL 21 个实验/8 次作业/4 个项目/300 分制；Gradescope/Beacon/Ed/bCourses 入口与限制；复核旧邀请码 MNXYKX 与 MB7ZPY；保留 #9 中文指南标题及 CS61A、CS61C 关联 |
| `mathematics-basics/MITLA` | 重写 | 重写 | 18.06SC Fall 2011 OCW：Strang、三单元、3 次单元考试+期末、习题与解答、约 150 小时、教材第 4/5 版、2023-05-15 最后一课；保留封面图 |
| `mathematics-basics/MITmaths` | 重写 | 重写 | 18.01SC/18.02SC Fall 2010 OCW Scholar：Jerison/Auroux；自包含、不要求教材；5+4 单元、习题与单元考试+期末；保留自动更新块 |
| `mathematics-basics/information` | 重写 | 重写 | 6.050J Spring 2008 OCW：Penfield/Lloyd；13 单元、Problem Set 1–11 及解答、期中/期末、开放获取教材；保留中文参考式教材链接 |
| `advanced-mathematics/6.042J` | 重写 | 重写 | Spring 2015 OCW（Meyer/Chlipala）及 Fall 2010（Leighton/van Dijk）、Fall 2005（Rubinfeld/Meyer）归档区分；先修 18.01；翻转课堂、三次 80 分钟期中、期末 25%、开放教材 |
| `advanced-mathematics/CS126` | 重写 | 重写 | 官方目录 EE 126（4 学分、先修 EE 64 与 EE 66）；当前页面 CalNet 受限、Fall 2020 归档 14 次作业/Lab 0–10（Lab 10 可选）/14 次讨论/三次考试；Walrand 2021 开放获取教材与 Jupyter Book |
| `advanced-mathematics/CS70` | 重写 | 重写 | Fall 2026：Hug/Sabin；规格化评分 14 离散+14 概率共 28 主题；周五测验、14 次作业、engagement points、期中 2026-10-15、期末 2026-12-18；bCourses 录像受限 |
| `advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks` | 重写 | 重写 | David MacKay 官方教材网站：CUP 2003、免费 PDF（2005 年第 4 次印刷）、EPUB、16 讲第三方播放列表；保留 `R.I.P Prof. David MacKay` 锚点并改为客观纪念说明 |
| `advanced-mathematics/convex` | 重写 | 重写 | Stanford EE364A Winter 2026–2027：Boyd/Ayazifar；2027-01-05 开课；成绩作业 10%、期中 20%+20%、期末 50%；Ed/Gradescope/CGOE 受限；CVXPY 与公开教材 |
| `advanced-mathematics/numerical` | 重写 | 重写 | MIT 18.330 Fall 2023 GitHub 归档：Urschel；7 套习题（大纲预告每套 6 题。实发 p1–p4 每套 8 题、p5–p7 每套 7 题，均任选 4 题）占 70%、期末项目 30%（提案 5%、报告 25%、5–10 页）；先修微积分 II 与 18.03；FNC 在线教材 |

未改其他目录课程、通用 FAQ、页面模板、解析器、标题策略、更新流程、`catalog-routes.json` 或 `category-guides.ts`。

## 对照来源与人工复核

- 上游底本：README 署名的 [cs-self-learning](https://github.com/pkuflyingpig/cs-self-learning/) 仓库 `master` 提交 `ea99fb127d15cceb553002a81fe3b8a4f38d0b30`（2026-12-22 获取）。逐页核对了 `docs/数据结构与算法/`、`docs/数学基础/`、`docs/数学进阶/` 的同名中英文文件，用于确认原段与资源归属；本卡正文按一手资料独立组织，不逐句翻译。
- 全部 28 页均在正文写入实际核对日期 `2026-12-22`，并区分公开资料、需登录/选课/CalNet 的入口与第三方镜像。

| 路径 | 一手来源与核对版本（2026-12-22 实际访问） | 受限入口与权限 | 人工复核要点 |
| --- | --- | --- | --- |
| `6.006` | OCW Fall 2011 课程页、Syllabus、Calendar、Assignments、Exams（均 200）：Demaine/Devadas；7 套习题（编程 Python + 理论）；两次 quiz + final；30%/20%/20%/30%；CLRS 第 3 版；Gradetacular 不在 OCW 提供；Bilibili 链接 200 | OCW 公开无登录；Bilibili 第三方 | 删除“MIT-EECS 瑰宝/算法奇才/个人感觉/大家”等；保留与 CS106B/X 的中文内链；补 7 周习题与 8 周计划 |
| `6.046` | OCW Spring 2015 课程页、Syllabus、Calendar、Assignments、Exams（均 200）：Demaine/Devadas/Lynch；明确“Ten problem sets”；两次 2 小时晚间 quiz + final；30/20/20/30；CLRS 第 3 版；Bilibili 链接 200 | OCW 公开无登录；Bilibili 第三方 | 纠正“主要是 Python 编程/6.854 第三部”式介绍；改成证明导向；补试卷页链接 |
| `Algo` | Coursera Part I / Part II（200）：Part I 5 周@10h、Part II 6 周@10h；两页均说明所有课程功能免费且无结课证书；Part I 每周练习/编程作业/面试题/final，Part II 每周编程作业/面试题；各 5 个编程作业（Part I: Percolation, Deques and Randomized Queues, Collinear Points, 8 Puzzle, Kd-Trees；Part II: WordNet, Seam Carving, Baseball Elimination, Boggle, Burrows–Wheeler）；algs4 课本/代码页 200；CUvids 为第三方 | 使用 Coursera 账号免费选课后可看视频并使用自动评测；CUvids 第三方（本环境连接超时，保留原链接） | 删除“最高评分/魔法/困扰我多年/光说不练”等；不再声称“生产级/工业级”；核对 10 个作业名称与自动评测说明；新增 10 周计划 |
| `CS170` | Fall 2026 主页、Policies、Resources（均 200）：Haghtalab/Wright；TueTh 9:30–10:59；先修 CS61B+CS70；DPV 教材；14 次可选不计分作业（周日出、周六 22:00+119 分钟宽限、Gradescope、周一 22:00 解答）；3 次课堂 quiz、2 次线下期中、线下 final；quiz 10%/参与 5%/考试 85%（25/25/35）；日期 2026-10-01、11-05、12-15；资源页列 Spring 2020、Fall 2020、Fall 2022 录像 | 课程页公开；候补学生可访问全部课程资料并通过 Gradescope 交作业；测验在课堂上举行，考试须到场，课程未计划安排补测、补考或远程参加方式；YouTube Fall 2022、B 站为往期第三方 | 纠正旧“13 次书面作业/只有书面作业”与指南中“无教材”说法；改为 DPV；补 policies/resources；保留原 CS170 YouTube/B 站链接并标为往期 |
| `CS61B` | 详见下节专项复核 | 详见下节 | 详见下节 |
| `MITLA` | OCW 18.06SC Fall 2011 课程页、Syllabus（200）：Strang；三单元；problem sets/3 次 unit exam/final 均含解答；估计约 150 小时；教材 4th ed (2009)/5th ed (2016)；2023-05-15 最后一课页 200；封面图 `linearalgebra5_Front.jpg` 200；3Blue1Brown 播放列表 200 | OCW 公开；3Blue1Brown 第三方 YouTube | 删除“数学大牛/年逾古稀/盗版 PDF/含泪购买/清华官方教材/向老先生致敬”等无来源或亲历表述；改为三项计算/证明核对与 8 周计划 |
| `MITmaths` | OCW 18.01SC Fall 2010（Jerison，5 单元）与 18.02SC Fall 2010（Auroux，4 单元，先修 18.01）课程页/Syllabus（200）；自包含、不要求教材；每部分习题+单元考试及解答、final；3Blue1Brown 播放列表 200；自动更新块保留 | OCW 公开；3Blue1Brown 第三方 YouTube | 删除“油管数学网红/食用更佳/对自己数学基础自信的同学”等；保留全部原链接与自动更新块；数值核对与 8 周计划 |
| `information` | OCW 6.050J Spring 2008 课程页/Syllabus/Resource Index（200）：Penfield/Lloyd；物理 I 先修；9 学分、每周约 9 小时；13 单元；Problem Set 1–11 及解答；第 8 单元后闭卷 quiz（1 张纸）与 final（2 张纸）；参与 15%/习题 20%/quiz 20%/final 30%/staff 15%；课程讲义 PDF；MATLAB 作业出现在原作业说明 | OCW 公开；原课堂管理/Matlab 环境不提供 | 纠正旧“先修无”为物理 I；保留中文首段参考式 `[课程教材][textbook]` 且摘要不泄露定义；删除“深入浅出/生动有趣”；补 8 周计算与证明计划 |
| `6.042J` | OCW Spring 2015（Meyer/Chlipala）Syllabus/Readings/课程页（200），Fall 2010（Leighton/van Dijk）与 Fall 2005（Rubinfeld/Meyer）页（200）；先修 18.01；翻转课堂、团队参与 25%、在线反馈 5%、习题 15%、三次 80 分钟期中 30%、期末 25%；教材 PDF 200；B 站两链接保留 | OCW 公开；B 站第三方 | 纠正旧“Spring 2015 由 Tom Leighton 主讲”与“Python preferred”；Leighton 归属 Fall 2010；补教材链接；删除“大名鼎鼎/Akamai 联合创始人”宣传式介绍；数学推导用 k 计数避免 i 误报 |
| `CS126` | Berkeley 官方目录 EE 126 页（200）：4 学分、Fall/Spring 3h 讲授+1h 讨论、先修 EE 64 与 EE 66；当前 `inst.eecs.berkeley.edu/~ee126/` 与 `fa20`/`fa26` 均跳转 CalNet 登录；Internet Archive `20201219194241` 快照（200，跳转 `20201214040802`）显示 Fall 2020：14 次作业、Lab 0–10（Lab 10 可选）、14 次讨论、两次期中+final 及解答、补充讲义；Crossref/OpenAlex 与 Jupyter Book（200）确认 Walrand 2021 教材开放获取 | 当前课程站点需 CalNet；归档快照公开；SpringerLink 可能跳转身份认证；Jupyter Book 外部运行 | 纠正旧“9 个 Lab/14+9 作业/CS70+微积分+线代先修”与“课程设计者”说法；明确当前成绩比例无法从公开网络核实；保留 PDF/EPUB/Jupyter 3 个教材链接（course-facts 测试依赖）；删除“我在上这门课的时候”等 |
| `CS70` | Fall 2026 主页、Policies、Calendar、Resources（均 200）：Hug/Sabin；TueTh 15:30–17:00 Li Ka Shing 245；specifications grading（14 离散+14 概率=28 主题）；周五 30 分钟测验、14 次作业（周四发、周三 18:00 截止、周五 18:00 宽限）、engagement points、期中 2026-10-15、期末 2026-12-18；bCourses 录像；无先修/无编程语言 | 课程页/notes/作业公开；bCourses 录像需 CalNet；Ed/Gradescope/测验与考试需选课 | 删除“个人觉得/让计算机系学生跳脱符号”等；用当前实际主题顺序重写 8 周计划；保留先修无与语言无字段（course-facts 测试依赖） |
| `The_Information_Theory_Pattern_Recognition_and_Neural_Networks` | 官方 inference.org.uk 主页与 book.html（200）：CUP 2003，ISBN 9780521642989；免费 PDF 第 4 次印刷（2005-03）、2014 EPUB、勘误/软件/插图；主页最后修改 2014；16 lectures（YouTube 第三方上传，oEmbed 标题匹配；B 站 `BV1rs411T71e` 200）；MacKay 1967–2016（Wikipedia 页面核对） | 教材网站公开；YouTube/B 站第三方 | 删除“可惜天妒英才/God loves die young/非常有名”等；保留 `R.I.P Prof. David MacKay` 锚点，改为客观纪念；明确 YouTube 非官方；补 8 周计算与 LDPC/推断计划；更新指南 |
| `convex` | Stanford EE364A 页（200）：Winter quarter 2026–2027、Boyd/Ayazifar、TueTh 10:30–11:50 Hewlett 200、首讲 2027-01-05；weekly homework on Ed due Fri 23:59、Gradescope 0/1、solutions；期中 2027-01-28、期中 2027-02-18、期末 2027-03-18 15:30–18:30 线下；作业 10%、期中各 20%、期末 50%；先修 EE263 线代+概率+Python/CVXPY；CGOE 视频限注册学生；讲座 PDF/教材/CVXPY 公开；原 YouTube 链接 oEmbed 解析失败但保留 | 课程页/讲义/教材/CVXPY 公开；Ed/Gradescope/CGOE 受限；YouTube/B 站第三方 | 纠正旧“Boyd 团队开发框架（未指名）/作业 9 个 Python 编程”式含糊说法，明确 CVXPY；删除“大牛/现实生活中”；补建模与对偶检查、8 周计划与 CVXPY 链接 |
| `numerical` | Fall 2023 GitHub 归档 `mitmath/18330`（200）：README、syllabus.pdf（200）、final.pdf（200）、p1–p7.pdf（7 套）；Urschel；先修 Calculus II 与 18.03（18.06 有帮助非必需）；无官方教材；习题 70%（每套 10%）+期末项目 30%（提案 5%+报告 25%，5–10 页，评分 5/5/8/5/2）；fncbook.com 200（FNC 在线版，Driscoll & Braun，Julia/MATLAB/Python） | GitHub/fncbook 公开；Fall 2023 归档 | 纠正旧“10 个 Julia 作业/课程设计者编写教材”与先修字段；按 syllabus 7 主题+项目重写 8 周计划；保留原 GitHub/fncbook/个人资源链接 |

### CS61B 专项复核

- **Spring 2026 CS 61B**（`sp26.datastructur.es`，2026-12-22 访问）：讲师 Josh Hug、Kay Ousterhout；MWF 1–2pm Wheeler 150；公开 calendar、policies、讲义、lecture code、YouTube 播放列表（oEmbed 标题 `Spring 2026 - Live Lecture Recordings`）、在线教材与作业/项目页。政策：12 次 weekly survey（每次 6 分、上限 60，十次计入）；讨论出勤 Track D 75 分/Track ND 0 分且设计项目按 875/800；至少 10 次作业（每次 20、上限 140，HW 1–10 在日历中列出，公开菜单有 7 个作业页）；Mini-project 0–3 页面各 90 分、上限 300；设计项目 4–5 各 400 分、上限 800/875；Midterm 1 CBTF 225 分、Midterm 2 550 分、Final 850 分，总分 3000；无曲线（clobbering 除外）；成绩用 Beacon 而非 bCourses，编程作业用 Gradescope（HW4 CBTF Practice 例外），Ed 论坛；旁听者无 Beacon/学生仓库，跳过 HW1 Beacon 步骤直接克隆骨架；政策仍提到 Spring 2021 公开自动评测 Gradescope 代码 `MB7ZPY`。
- **Summer 2026 CS 61BL**（`cs61bl.org`，2026-12-22 访问）：独立 8 周、两倍进度；讲师 Peyrin Kao、Sherdil Niyaz；MW 9–10 Li Ka Shing 245；bCourses Media Gallery 录像需 CalNet；公开站点列出 21 个实验页（Lab 01–12、14–22，无 Lab 13）、每周作业（工作量页称 8 次）、4 个项目（0–3，Project 3 必须两人合作并同步 checkoff）；3 小时+1 小时讨论/周、4 次 2 小时实验/周、周五 Exam Prep；总分 300 不曲线：实验 40（13%）、Exam Prep/Recitation 15（5%）、作业 15（5%，2.5 分/次上限 15）、Project 0/1/2/3 分别 15/24/39/39（5/8/13/13%）、期中 54（18%）、期末 59（20%）；线下考试。
- **Spring 2018 归档**（`sp18.datastructur.es`，200）：公告写明自动评测对公众开放，Gradescope entry code `MNXYKX`；页面资源链接为 13 个实验页（Lab 1–6、Lab 9–15 及 setup 页）、8 个作业页（HW0–HW7，HW0 可选）、projects proj0、proj1a、proj1b、proj1gold、proj2、proj3。旧简介中的“14 labs / 10 homeworks / 3 projects”与 Spring 2018 归档及 Spring 2026 页面均不一致，未在正文继续沿用；旧 Gradescope 邀请码对应不同学期，已明确标注，不再作为当前课程入口。
- **#9 保留项**：`src/data/course-guides.ts` 中 CS61B 中文标题保持 `CS61B 中文版自学指南（数据结构与 Java 项目）`、英文标题保持 `CS61B: Java, Data Structures & Self-Study Guide`；`related` 保持 `programming-introduction/python/CS61A` 与 `computer-architecture/CS61C`，`tests/seo-home-links.test.tsx` 与 `tests/seo.test.ts` 的原断言通过。

## 事实字段与摘要

- 事实字段保留并校正：CS61B 先修改为 CS61A/CS88/E7 或同等背景；CS170 语言保留 LaTeX（用于书面作业排版）并明确无编程作业；MITLA 先修改为英文+向量矩阵基础；MITmaths 先修改为无；6.042J 先修改为 18.01 单变量微积分、编程语言改为无；6.050J 先修改为物理 I：经典力学，编程语言保留“无”（OCW 测试依赖），正文说明原课程有 MATLAB 作业；CS126 先修改为 EE 64 与 EE 66；convex 先修改为 EE263 线性代数与概率、Python/CVXPY；numerical 先修改为微积分 II 与 18.03（18.06 有帮助）。MITLA/MITmaths/information/CS70 的“无”编程语言字段保留，`tests/course-facts.test.tsx` 的 None/无 回归测试继续覆盖。
- 4 个既有指南：`data-structures-algorithms/CS61B`、`data-structures-algorithms/CS170`、`data-structures-algorithms/6.006`、`advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks` 更新 `updatedAt: 2026-12-22`、来源与版本说明；描述均 ≤158 字符、完整句号、无省略号（此前 6.006/CS170/ITILA 的描述超过上限导致 SEO 截断，已修复）。
- 首段摘要：全部 28 页 ≤150 字符、以句末标点结束、无 `...`/`…`；`getCourseSeo` 描述 ≤158；测试中的 `MIT6.050J` 摘要期望已同步为新的可见参考链接摘要（仍检查“只含可见标签、不含引用定义”）。

## 完整输出与保留性核对

- H1 与既有 H2/H3：28 个文件 `H1 changed 0`、`Existing H2/H3 missing 0`（保留 `Descriptions`/`课程简介`、`Course Resources`/`课程资源`、`Resources`、`Personal Resources`/`Personal resources`、`资源汇总`、`Latest Course Updates`/`最新课程动态`、`R.I.P Prof. David MacKay` 等）。
- 链接：对比基线，28 页共 123 处 URL 出现（66 个去重 URL）全部保留，缺失 0；新增 19 个去重 URL（OCW 试卷/教材页、CS170 policies/resources、CS61B/CS61BL policies/labs、EE126 目录与 Internet Archive 快照、CS70 policies、ITILA book 页、CVXPY、18.330 syllabus/final PDF 等）均实际访问 200（CUvids 采集时连接超时，仅保留原链接不声称可用）；中文 6.006 的 `../编程入门/cpp/CS106B_CS106X.md` 内链保留，`tests/course-links.test.ts` 通过。
- 正文中的第一人称与旧自述扫描：对 28 个 Markdown 源文件、首段摘要、SEO 描述、目录、搜索索引与渲染正文检查英文 `I/me/my/mine/we/us/our`、中文 `我/咱/笔者/本人/亲测` 及 `I took the version`、`我上的是 2018 年春季学期`、`个人感觉`、`数学大牛`、`天妒英才`、`保姆级`、`绝绝子`、`微信号`、`加微信`、`liangtangjhz` 等，零命中。人工排除的误报：课程名/章节名中的罗马数字（`Algorithms I & II`、`Algorithms, Part I/II`、`Convex Optimization I`、`Physics I`、`Unit I`、`asymptotics I–III`、`渐近分析 I–III`）、`R.I.P` 锚点、数学公式变量、URL/代码/HTML 标签；这些在回归扫描中按固定语境剔除，不计为第一人称。
- 中英文未互译：各页按自身语言重组事实，英文摘要与中文摘要独立成句，周计划主题/练习/产出表述不同；未逐句复制上游底本。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **R 卡（`75b18704-0950-409f-9217-0844420d8296`）**：`src/lib/markdownProcessor.ts` 仍在中文 `## 课程资源` 标题后注入 `liangtangjhz` 微信推广；本卡 28 个源文件本身无该字符串，渲染后的中文页面会出现该共享注入，由 R 处理。
- **F 卡（`1b97ca05-1e21-45e3-9727-83cb86d0e34e`）**：共享 FAQ/分类指南和页面组件（如 `CourseLearningActions`、`Footer`、课程 FAQ 模板）仍生成第一人称，由 F 处理；本卡只负责逐课正文及派生输出。
- **其他正文卡 C02–C12**：其他目录课程正文与共享文案中的第一人称/旧自述不在本卡范围；最终合入卡在全站复扫时按来源区分。

## 新增回归测试

`tests/seo.test.ts` 追加两项：

1. `algorithms and math rewrites keep metadata, weekly plans, clean wording and derived indexes`：14 路径 × 2 语言检查核对日期、H1/原 H2 标题、摘要/SEO 长度与句末标点、无省略号、渲染正文/元数据/搜索/目录无第一人称与禁用旧自述和联系方式、Course/FAQ 结构化数据、canonical/OG/Twitter/语言互链、每周计划 ≥7 周及三类标记计数、项目/自检/自拟/易错点、生成搜索摘要与解析一致、3 个分类目录条目数（5/3/6）、4 个指南日期与描述长度及 CS61B 标题/关联。
2. `algorithms and math rewrites document verified versions, access limits and course facts`：逐路径核对版本、学期、教师、作业/实验/项目数量、评分入口/权重、受限入口、关键日期与保留 URL；并检查 CS61B 旧自述排除。

`tests/course-facts.test.tsx` 更新 `MIT6.050J` 摘要期望为新的可见参考标签摘要（测试目的仍是验证引用定义不泄露到摘要/SEO/schema）。

## 派生数据流程

正文与测试提交后执行 `npm run data:generate`：`course-search-index.json` 仅本卡 14 个路径的标题/摘要/描述变化；`course-revisions.json` 更新本卡 28 个文件的 hash 与 lastModified（来自正文提交的 Git 时间，不手填）；`catalog-routes.json` 无变化。

## 验证记录

验证日期 2026-12-22。基线 base：`b191994d4dc933eaf912c0849b5ca2e8432825d9`（`origin/main`，分支起点一致，无上游阻塞）。

实现提交（提交信息均含卡号 `[b7fa44c1]`）：

- `127ed8918ef2827f85c5c668dda509012cf426e4`：指南、测试与内部说明
- `3567962f9db768f3745e95a78cb01a0f550b577a`：28 个双语课程正文文件
- `8bbb25a5f36b07537872c259faff5d54af98d6ae`：`npm run data:generate` 生成的搜索索引与修订记录
- 本验证记录补记提交在其后，最终 head 以分支/PR 记录为准。

以下检查均在内容/派生数据最后修改（`8bbb25a5f36b07537872c259faff5d54af98d6ae`）后串行执行；检查前负载约 1.7–2.2，可用内存约 21 GiB，无并行重活或后台 AI。

- `npm run test:seo`：退出码 0；`1..326`，`# tests 390`、`# pass 390`、`# fail 0`，`duration_ms 19896.134436`（含本卡新增两项测试及既有回归）。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`，`duration_ms 1654.63619`。
- `npm run test:gaps`：退出码 0；`# tests 124`、`# pass 124`、`# fail 0`，`duration_ms 1455.427194`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`✓ Compiled successfully in 8.5s`；`✓ Generating static pages using 19 workers (445/445) in 26.8s`；构建后 `git status` 干净（生成步骤未产生额外派生差异）。
- 静态 HTML 核对（`.next/server/app/{en,zh}/course/<path>.html`，14 路径 × 2 语言 = 28 页）：`STATIC_HTML_CHECKED=28 FAILURES=0`。逐页检查唯一 H1、`<title>`（含站点后缀）与 OG/Twitter 标题一致、meta description 与 OG/Twitter description 一致、JSON-LD `WebPage.description` 与 `Course.description` 等于 meta description、`FAQPage` 存在、canonical 指向对应路径、`en`/`zh`/`x-default` 互链、article 可见正文含核对日期 `2026-12-22`、正文/元数据无旧自述/第一人称/引流（人工剔除课程名罗马数字、`R.I.P` 锚点及 R 卡 `课程资源` 注入）。静态检查另发现 3 个英文页的共享 FAQ 问题模板仍含 `Where do I find ...?`（F 卡来源，非本卡正文），已在“其他卡尚未处理”登记。
- 本地生产服务 `npx next start -p 3110` 实测：28 个目标详情页全部返回 200；6 个分类页（3 目录 × 2 语言）返回 200；`/api/en/courses` 与 `/api/zh/courses` 返回 200，14 路径 × 2 语言的课程条目均可匹配生成索引，locale 摘要与生成索引一致、无 `...`/`…`、无旧自述/第一人称/微信号；8 次搜索 API 查询（CS61B en/zh、6.006 en、CS170 zh、CS70 en、EE364A en、18.330 zh、Algorithms en）全部返回 200 并命中预期路径；`/api/docs` 与内部文档路径均返回 404。
- 派生数据核对：`catalog-routes.json` 相对基线无 diff；`course-search-index.json` 148 条中仅本卡 14 条变化；`course-revisions.json` 296 条中仅本卡 28 条变化，`lastModified` 由正文提交 `3567962` 的 Git 时间生成（示例 `2026-12-21T21:52:23.000Z`，即本地 2026-12-22），未手填。
- 保留性审计：`H1 changed 0`、`Existing H2/H3 missing 0`；基线 123 处 URL 出现（66 个去重）全部保留，`missing_urls 0`；新增 19 个去重 URL 均实际访问返回 200（CUvids 采集时超时，仅保留原链接）；`git diff --check b191994..HEAD` 退出码 0。
- 内部文档隔离：`public/`、`course-content/`、`.next/server/` 与 `.next/static/` 未检出 `course-description-algorithms-math` 文件名或正文内容，构建路由无 `/api/docs`。

## 独立评审问题修复验证

- 以评审版本 `ec9d6df` 的课程正文和指南运行 4 项新增回归测试，4 项均因内容断言失败。修复后，同一组测试全部通过，覆盖两门 Coursera 课程的证书及访问说明、Fall 2026 CS 170 候补学生提交作业的权限，以及课堂测验和线下考试要求。
- `npm run test:seo` 通过 394 项测试，`npm run lint` 通过，生产构建生成了全部 445 个页面。
- 构建只更新了 4 份双语课程正文对应的修订记录，搜索索引和路由索引没有变化。


## 第二轮评审返工

2026-12-22 以评审头 `9b085d4684fe9b05e557d679538d9141402149a0` 复现问题。保留上轮已通过的 Coursera 证书与 CS 170 候补生权限说明。

| 提交 | 修复 | 同一组双语回归测试的结果 |
| --- | --- | --- |
| `0cb9124` | MIT 微积分练习改用九次泰勒多项式，保留 `x = 1` 时误差小于 `1e-6` 的判据。 | 2 项失败后转为 2 项通过。绝对误差从约 `2.73e-6` 降至 `2.49e-8`。 |
| `5e98963` | MIT 数值分析的复合 Simpson 练习改为四阶收敛。 | 2 项失败后转为 2 项通过。对 `[0, 1]` 上的 `x⁴` 用 8、16、32 等分验证，步长每减半一次，误差约缩至原来的 `1/16`。 |
| `bb98992`、`a305305` | Princeton Algorithms 补齐七份作业的步骤、完成判据和易错点，十份作业与十周逐项对应。英文正文展开 `I/O`，消除既有第一人称检查的误报。 | 2 项失败后转为 2 项通过，覆盖 Markdown 中十项作业的练习说明、按周映射及渲染后的作业标签。 |
| `3858db8` | 合入评审指定的 main `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`。 | 用共同祖先 `b191994d4dc933eaf912c0849b5ca2e8432825d9` 对评审头与该 main 做 `git merge-file -p --object-id` 检查，退出码为 5，共五处冲突。处理后保留本卡的完整 SEO 测试及 main 的 380 行新增内容，课程事实测试也保留双方改动。 |
| `76c9359`、`f980f50` | 更新三门课的六条双语修订记录，再同步 main `b143e4b7a4c1cb1d819d8fff0dd5fc10bf39d1a1`，纳入共享资源标题清理。 | 再生成 148 条搜索数据和 296 条课程修订。生成与构建前后三个派生 JSON 的校验和一致。 |

在 `f980f50` 串行复验全部 14 门双语课程。SEO 426/426、UI 32/32、TypeScript 和 lint 均通过，生产构建生成 445/445 页。用 `localhost` 启动本地生产服务后，28 个详情页返回 200，28 条 API 摘要与索引一致，28 次搜索命中目标课程，`/api/docs` 和本文档路径返回 404。未创建新 PR、合并 PR 或部署。

纯 main `b143e4b` 经 `git archive` 导出后用相同依赖运行 `npm run test:gaps`，与修复前的本卡均为 120/124。6.031 双语正文已列出公开作业，内容索引据此包含 `assignment`。经用户授权，独立提交 `b06444f` 修正三种 6.031 实验文件名写法的过时断言，保留课程匹配、下载缺口和混合查询检查。生产代码与课程正文保持原样。修复后全套搜索缺口测试为 124/124，原先四项失败全部通过。

随后在 `b06444f` 串行重跑全部相关检查。SEO 426/426、UI 32/32、TypeScript 和 lint 均通过。生产构建生成 445/445 页及 148 条搜索条目、296 条课程修订，三个派生 JSON 的校验和均未变化。生产预览覆盖全部 14 门双语课程，28 个详情页正常、28 条 API 摘要与索引一致、28 次搜索全部命中，两个内部路径均返回 404。

## 第三轮评审返工

2026-12-22 以评审头 e7202c6 复现。详情页由课程 Markdown 经 loadCourse 读取，再通过 markdownToHTML 渲染。修正双语正文中的错误，保留已有渲染路径。

| 提交 | 改动 | 回归 |
| --- | --- | --- |
| 61797cb | CS 70 的 2-of-3 练习改用次数至多为 1 的多项式，保留任意两份恢复常数项的判据和独立的三点二次插值练习。 | 两项语言用例均从失败转为通过。 |
| 946a004 | 6.042J 说明联合界适用于任意事件，包括重叠事件，易错点改为误将上界当作等式。 | 两项语言用例均从失败转为通过。 |
| 598bd45 | 按 [MIT Spring 2015 教材目录](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/) 核对自学计划的章节引用。概率单元由第 16 章开始，第 6 周读第 16–18 章，第 7 周读第 18–19 章。同步校正同一计划中其余错引并保留各周练习。 | 两项语言用例均从失败转为通过，覆盖八周章节引用。 |
| 915d0fe | MIT 线性代数先修自测改为画单个二元一次方程 x + y = 2 的解集。 | 两项语言用例均从失败转为通过。 |
| d63de58、992b37c | 同步 main ef99e274d1f7fc7142e2c40e1156aa773e417dfc。回归断言覆盖 main 的课程标题规则，含 CS61B 的品牌后缀例外。 | 合并后先复现本卡旧标题断言失败，修订后九项针对性测试全部通过。 |
| ddf6af4 | 重新生成课程修订。 | 只更新上述三门课的六条双语修订，搜索和路由索引未变。 |

串行验证通过 SEO 435/435、UI 32/32、搜索缺口 124/124、TypeScript、lint，生产构建生成 445/445 页。构建重新生成的 148 条搜索记录和 296 条修订记录与已提交文件一致，三个派生文件的校验和保持不变。构建仍提示 Next.js 的 middleware 命名约定将弃用，本轮未改动中间件。

本地生产服务核对全部 14 门双语课程。详情页 28/28 返回 200，标题符合当前 main 规则，三门数学课的 6 个语言页面均显示修订内容。两种语言课程 API 的 28 条摘要均与索引一致，28 次搜索全部命中，内部文档路径和 /api/docs 均返回 404。复审覆盖 PR #20 最终提交相对 main 的全部 35 个文件及原始验收。

## 第四轮评审返工

2026-12-22 在 PR #20 的评审头 `59f03b5` 上复现三处双语错误。六项新增测试通过 `loadCourse` 读取实际课程正文，修订前均因内容断言失败，修订后全部通过。远端 `main` 与评审基线 `ef99e27` 一致，且已经包含在分支历史中。

| 提交 | 修复与复现证据 |
| --- | --- |
| `36b3312` | MIT 18.330 第 1 周按 Fall 2023 习题 1 第 8(a) 题明确诱导矩阵范数。参考 [Julia LinearAlgebra 文档](https://docs.julialang.org/en/v1/stdlib/LinearAlgebra/) 使用 `opnorm(A, p)`，`p` 取 `1`、`2`、`Inf`。手算最大绝对行和为 7，最大绝对元素为 4。本机未安装 Julia，回归核对正文调用及最大行和。 |
| `cbbc8a4` | Berkeley CS 126 第 6 周改为从状态 0 出发的两状态连续时间马尔可夫链，转移率为 `q01 = 1`、`q10 = 2`。原练习的单位速率泊松计数在 `t = 1` 时已有约 26.42% 的概率落在两个计数状态之外。用固定种子模拟 50,000 条路径，三个指定观测时刻的状态 1 概率与解析值 `(1 − exp(−3t)) / 3` 的绝对误差均小于 0.004。 |
| `4e1a036` | Princeton WordNet 在构造时建立名词索引，查询时从两组词义各做一次多源 BFS，选择距离和最小的共同祖先。按 [官方作业规格](https://coursera.cs.princeton.edu/algs4/assignments/wordnet/specification.php) 核对构造与查询时限。在 400 和 800 点有根链上，旧步骤分别访问 80,200 和 320,400 个顶点，两次多源搜索的用例分别访问 799 和 1,599 个顶点，并核对了多义名词查询结果。 |
| `ed0225d` | 重新生成派生数据，只更新上述三门课的六条双语修订记录。搜索索引和路由索引保持不变。 |

串行验证通过搜索缺口 124/124、SEO 441/441、UI 32/32、TypeScript 和 lint。生产构建生成 445/445 页，三个派生 JSON 的校验和在构建前后保持一致。构建仍提示 Next.js 的 middleware 命名约定将弃用。

在 localhost 的生产预览中，28 个双语课程详情页和 6 个目录页均返回 200，28 个页面的标题与当前 main 规则一致。本轮和上轮修订的 12 个页面均显示正确内容，课程 API 的 28 条摘要与搜索索引一致，28 次搜索全部命中，两个内部路径均返回 404。复审以 PR #20 更新后的提交为准，覆盖相对 main 的全部 35 个文件、14 门双语课程及原始验收。

## 第五轮评审返工

2026-12-22 在 PR #20 的评审头 `5dceacf` 上复现两门课的三项问题。六项回归通过 `loadCourse` 读取双语正文，修订前全部因目标断言失败，修订后全部通过。

| 提交 | 修复与复现证据 |
| --- | --- |
| `39bd404` | MIT 18.330 的 [官方期末说明](https://github.com/mitmath/18330/blob/master/final.pdf) 第 1 页要求提交一页选题说明。提纲和拟用文献均可选，无最低篇数。双语提案清单按此修正，报告仍须引用所有使用的来源。 |
| `af1de1a` | [大纲](https://github.com/mitmath/18330/blob/master/syllabus.pdf)预告每套 6 题。逐份核对实发题单首页，p1–p4 每套 8 题，p5–p7 每套 7 题，均含两道编程题且任选 4 题提交。双语正文和本记录同步区分预告与实发数量，保留第 1 套第 8(a) 题的练习。 |
| `6c24639` | MIT 6.050J 第 7 周双语检查要求迹为 1 且矩阵半正定。纯态 `diag(1, 0)` 的迹为 1，特征值为 1、0，按旧中文的正定判据会被排除，新判据接受该纯态。 |
| `c7a9c32` | 重算派生数据，只更新这两门课的四条双语修订记录。搜索索引与路由索引保持一致。 |

串行验证通过搜索缺口 124/124、SEO 447/447、UI 32/32、TypeScript 和 lint。生产构建生成 445/445 页，三个派生 JSON 的校验和在构建前后保持一致。构建仍提示 Next.js 的 middleware 命名约定将弃用。

本地生产预览核对 28 个双语详情及标题、6 个目录、28 条 API 摘要、28 次搜索、14 个本轮及前轮修订页面。两个内部路径均返回 404。以 PR #20 更新后的提交为复审对象，相对 main 基线 `ef99e274` 核对全部 35 个差异文件、14 门双语课程与原始验收。

## 第六轮评审返工

2026-12-22 在 PR #20 的评审头 `38eb21d849ddca615aecdac1dfe7ef5ba36f81a8` 复现三项双语问题。六项新增回归在该提交上全部因对应断言失败，修订后全部通过。

| 提交 | 修复与复现证据 |
| --- | --- |
| `2ac83d7` | MacKay 第 4 周把连续硬币偏置的求和改为积分。按 [NIST DLMF 5.12.1](https://dlmf.nist.gov/5.12#E1) 核对，均匀 Beta(1, 1) 先验下，先正面后反面的边际似然为 ∫₀¹ p(1−p) dp = 1/6，后验为 Beta(2, 2)。 |
| `1b17a45` | 6.046 的项目与第 7 周分开说明精确算法和顶点覆盖 2-近似的对照判据。精确结果须等于暴力解，近似结果须覆盖每条边且大小不超过 2 × OPT。12 点环上极大匹配的端点覆盖大小为 12，最优值为 6，符合近似判据。 |
| `0361940` | 按 [MIT 6.046J Spring 2015 大纲](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/syllabus/#prerequisites) 从双语 Markdown 的先修字段补齐 6.006 与 6.042J/18.062J，保留同等背景。正文说明可申请豁免，仍须掌握先修内容。FAQ、Course JSON-LD、目录和搜索沿用原有数据路径。 |
| `f55a60a`、`78de5a2` | 无冲突同步 main `58eccfdccf78094771178a0d31e3406273b2824a` 并重算派生数据。更新 6.046 的双语修订时间，并按合入后的 Git 历史刷新 12 条图形学课程修订时间。图形学正文与内容哈希均未变化。 |

在 `78de5a2` 串行通过 SEO 494/494、UI 32/32、搜索缺口 124/124、TypeScript 和 lint。生产构建生成 443/443 页。重复构建前后三个派生 JSON 的校验和一致，共 148 条搜索记录和 296 条课程修订。Next.js 仍提示现有 middleware 命名约定将弃用。

本地生产预览验证 28 个双语详情和标题、6 个目录、28 条 API 摘要、28 次搜索及 18 个本轮和前轮修订页面。6.046 两种语言的可见 FAQ、Course JSON-LD、目录与搜索描述一致。两个内部路径均返回 404。预览核验脚本先展开 JSON-LD 的 `@graph` 再读取 Course 字段，应用代码无需调整。复审以 PR #20 最终提交相对当前 main 的完整差异为准，覆盖 35 个文件、14 门双语课程及原始验收。

## 第七轮评审返工

2026-12-22 在 PR #20 的评审头 `5e43431` 复现 CS126 的双语当前入口误指 Fall 2020。伯克利 EE 126 官网根页当天通过 HTML 刷新指向 `./fa26`。提交 `eff4887` 把双语正文的当前入口和课程网站字段统一到[伯克利官网根页](https://inst.eecs.berkeley.edu/~ee126/)，保留 CalNet 说明与明确标注的 Fall 2020 历史归档。官网字段沿用原有数据路径进入资源卡、可见 FAQ 和 `Course.sameAs`。

两条页面渲染回归在修订前均因正文链接指向 `fa20/content.html` 失败，修订后均通过，并检查官网字段的三个展示位置、旧直链消失与归档保留。数据重算只更新 CS126 的两条双语修订记录。148 条搜索记录和路由索引保持一致，三个派生文件在生产构建前后的校验和一致。

串行通过 SEO 496/496、UI 32/32、搜索缺口 124/124、TypeScript 和 lint，生产构建生成 443/443 页。Next.js 仍提示现有 middleware 命名约定将弃用。生产预览核对了 28 个详情与标题、6 个目录、28 条 API 摘要、28 次搜索和此前的 18 个修订页面，两个内部路径均返回 404。CS126 的两种语言均显示正确的当前入口、资源卡、FAQ、Course JSON-LD 和历史归档。

完整复审以 PR #20 最终提交相对 main `58eccfdccf78094771178a0d31e3406273b2824a` 的 36 个差异文件、14 门双语课程及原始验收为准。增加的一个差异文件是覆盖双语页面渲染的现有测试文件。
