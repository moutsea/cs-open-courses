# 深度学习及机器学习系统课程简介重写

2026-12-21 实施。Kandev 卡 `9214b634-2b5d-40ae-a15b-0e9c1e03e24a`（C09）。基线为本分支起点与本地 `origin/main` `e60fed00a93adde377ed6108c0d8c77eb2db4610`（已包含 C12 essential-tools 合并提交）。任务说明 2026-12-21 04:29 已解除对 C08 的依赖，本卡按原子卡规则独立开发、验证与交付，未等待上游，也未修改其他卡片范围。

本次实现提交：

- 正文、指南与测试：`af9d4f8fe7ca77108c4cf4be5049ef1a6a9b094c`
- 派生数据：`6bfcc9ab7b6a6db97fef3560fd3688817aadf6d4`
- 分支：`feature/9214b634-2b5d-40ae-a-ft2`，目标分支 `main`。本卡单 PR、可单独回滚；合并与部署由「部署与验收」流程处理。

## 交付范围

初次交付修改了 `course-content/{en,zh}/` 下的 14 对双语页、`src/data/course-guides.ts` 中同路径的 3 个既有指南、`tests/seo.test.ts` 的针对性回归、`src/data/generated/` 派生数据和本说明。初审返工范围见下方记录。

| 路径 | 英文正文 | 中文正文 | 本次处理 |
| --- | --- | --- | --- |
| `deep-learning/CS224n` | 重写 | 重写 | 对齐 Winter 2026：4 次作业 + GPT-2 默认或自选期末项目（不再沿用旧的 5 个作业与 SQuAD 项目）；标明公开 2024 视频、Canvas/Gradescope 限制与项目算力赞助 |
| `deep-learning/CS224w` | 重写 | 重写 | 对齐 Fall 2026：3 次书面作业、5 次 Colab 加 Colab 0、线下考试与课程项目；补充 LaTeX、图表项目步骤与访问限制 |
| `deep-learning/CS230` | 保留 #8 已核实英文标题/摘要/资源并补充课时计划与项目 | 重写 | 保留 Stanford CS230 与 Coursera DeepLearning.AI 专项的区分；英文摘要、H1 与资源归属原样保留，中文 H1 由 `Coursera: Deep Learning` 更正为 `CS230` 并补齐相同事实 |
| `deep-learning/CS231` | 重写 | 重写 | 对齐 Spring 2026：3 次作业、期中、项目提案与三次里程碑、报告和海报；更新官方先修与云额度说明 |
| `deep-learning/CS285` | 重写 | 重写 | 对齐公开页面当前的 Spring 2027 安排与 Spring 2026 公开录像：5 次作业（含 LLM RL 与 Offline RL）、评分构成、项目 20% 与组队规则；明确项目 PDF 链接返回 404 |
| `deep-learning/EECS498-007` | 重写 | 重写 | 原 Winter 2022 官网 404，使用 2026-08-24 Internet Archive 快照核对；重写 6 次 PyTorch 作业、可选 Mini-Project、Colab 与 UMich Autograder 限制；保留推荐教材和 @Michael-Jetson 资源并去除第一人称 |
| `deep-learning/LHY` | 重写 | 重写 | 对齐 Spring 2026 页面：10 次作业与工具教程、免责与引用规则；补充 2025/2023 归档差异、YouTube 频道与 NTU COOL/Kaggle 限制 |
| `deep-learning/MIT6.S191` | 重写 | 重写 | 对齐 2027 年 1 月 4–8 日线下版与 2026 年归档：9 次讲座、3 个 Colab 软件实验、项目提案与展示、2027 不计学分与旁听规则 |
| `deep-learning/fastai` | 重写 | 重写 | 对齐 course.fast.ai Part 1 9 课与 Part 2 30+ 小时课程：PyTorch/fastai/Transformers/Gradio、Kaggle/Paperspace 免费算力与自学部署项目 |
| `machine-learning-systems/AICS` | 重写 | 重写 | 官方站点 2026-12-21 无法直连，使用 2026-07-26 官方归档与 2026-06-02 更新的社区仓库核对；重写第 2 版九章、2024 起 PyTorch/大模型实验、MLU370 云平台与自动评测 |
| `machine-learning-systems/CMU10-414` | 重写 | 重写 | 保留既有事实字段与英文摘要开头；对齐 Fall 2026：Tianqi Chen 与 Tim Dettmers、HW0–HW4、mugrade、Needle 期末项目、Colab GPU 与权重 |
| `machine-learning-systems/CMU15-442` | 重写 | 重写 | 对齐 Spring 2026：3 个实验（纯 Python 自动微分、MPI 分布式训练、Blackwell TIRx GEMM）、Modal/GHC 算力条件、项目交付物；保留自动更新来源注释与署名 |
| `machine-learning-systems/EML` | 重写 | 重写 | 对齐 Fall 2026：5 个实验（GPU 基础、剪枝、NAS、量化、笔记本大模型部署）、Canvas/Piazza、6 个迟交日、最终项目与往年归档 |
| `machine-learning-systems/MLC` | 重写 | 重写 | 对齐 2022 暑期 10 讲：Apache TVM/Relax/TensorIR、TensorIR 练习与作业 1、中英文材料与 CPU/GPU 条件；明确未核实到官方期末项目，补充自拟综合项目 |

范围外未改动：其他目录课程、共享 FAQ 与分类指南（`src/data/category-guides.ts`）、页面模板、解析器、渲染器、标题策略、自动更新流程与 `src/data/course-videos.json`。

## 逐页来源、版本、访问与核对日期

除 AICS 官方快照日期与 EECS498 归档快照日期外，所有课程页面均在 2026-12-21 实际访问核对；CS230 英文既有段落保留 #8 的 2026-12-18 核对日并在 2026-12-21 复核当期 Fall 2026 大纲与项目页。

| 路径 | 一手来源与核对版本 | 受限入口 / 算力说明 | 处理与保留理由 |
| --- | --- | --- | --- |
| `deep-learning/CS224n` | `https://web.stanford.edu/class/cs224n/`（Winter 2026，Diyi Yang、Yejin Choi）；`project.html`；2026 作业 ZIP/PDF；2024 YouTube 播放列表 | 课程主页、作业讲义、项目页、2024 视频公开；Canvas/Panopto 当期视频、Ed、Gradescope 需斯坦福权限；XCS224N/Stanford Online 为外部报名路径；项目团队获 Google、Kimi、Modal、Qwen 算力额度 | 原页“5 个编程作业 + SQuAD 大作业”已被 4 次作业 + GPT-2 默认项目取代；同步更新指南标题与描述 |
| `deep-learning/CS224w` | `https://web.stanford.edu/class/cs224w/`、`info.html`、`projects.html`（Fall 2026，Jure Leskovec、Charilaos Kanatsoulis） | 课件、讲义、作业 PDF、Colab、项目页公开；Fall 2026 视频在 Canvas，Ed/Canvas/Gradescope 与线下考试需选课；非选课者不评分 | 补齐 3 次 LaTeX 作业、5 次 Colab、11 月 18 日线下考试与 30% 项目权重 |
| `deep-learning/CS230` | `https://cs230.stanford.edu/`、`/syllabus/`、`/project/`（Fall 2026）；Coursera Deep Learning Specialization 页面；#8 既有 2026-12-18 已核实英文段落 | Stanford 学生按课程邀请进入 Coursera，Canvas/Panopto/Ed/Gradescope 需注册；独立学习者可直接报名 Coursera 专项；项目提供 AWS GPU 额度及 GCP/Azure 学术额度；仅提示大模型不构成有效项目 | 保留 #8 英文 H1 `CS230`、首段摘要与全部资源归属；英文补充 8 周计划、评分与项目；中文按同源事实重写并将误标 H1 更正为 `CS230`；`tests/course-facts.test.tsx` 原断言保持通过 |
| `deep-learning/CS231` | `https://cs231n.stanford.edu/`、`schedule.html`、`assignments.html`、`project.html`（Spring 2026，Fei-Fei Li 等） | 日程、课件、作业、项目页与在线笔记公开；当期视频在 Canvas/Panopto，Ed/Canvas/Gradescope 与期中需选课；项目云算力由 Modal、AWS、GCP 提供 | 更新先修为 Python/微积分/线代/概率统计；保留原 `http://cs231n.stanford.edu/schedule.html` 供既有事实测试；补充三次里程碑与海报要求 |
| `deep-learning/CS285` | `http://rail.eecs.berkeley.edu/deeprlcourse/`、`/syllabus`、`/resources`（2026-12-21 显示 Spring 2027 安排与 Spring 2026 公开录像；Sergey Levine） | 课件、主页、往期 YouTube 与 Spring 2026 播放列表公开；Ed、Gradescope、bCourses 仅校内；`project_assignment.pdf` 返回 HTTP 404 | 更新 5 次作业为 Imitation Learning、Policy Gradients、Q-Learning/Actor-Critic、LLM RL、Offline RL 与 50/20/20/10 评分；明确项目 PDF 失效并给出自拟研究项目与访问限制 |
| `deep-learning/EECS498-007` | 原 `https://web.eecs.umich.edu/~justincj/teaching/eecs498/WI2022/` 返回 HTTP 404；使用 `https://web.archive.org/web/20260824025045/https://web.eecs.umich.edu/~justincj/teaching/eecs498/WI2022/` 的 Winter 2022 归档（首页、syllabus、schedule、assignment1–6、project） | 归档页面、Notebook 与 Fall 2019 YouTube 公开；UMich Autograder 与 Fall 2020/WI2022 录像限本校；Colab 无需本地安装；可选教材免费在线 | 保留原官网、YouTube、Deep Learning 教材与 @Michael-Jetson 链接；去除“I have taken”等自述；核对 6 个作业主题与 Mini-Project 交付物、评分方案 A/B/C |
| `deep-learning/LHY` | `https://speech.ee.ntu.edu.tw/~hylee/ml/2026-spring.php`、2025 与 2023 归档、YouTube 频道（Spring 2026） | 课程主页、课件、作业 PDF、YouTube 公开；NTU COOL 与 Kaggle 平台用于部分提交/竞赛；Colab/Kaggle 教程与 JudgeBoi 指南 | 按 2026 年 10 次作业（防御、Agent、加速推理、训练 Transformer、不遗忘微调、模型编辑、模型合并、测试时扩展、流匹配、口语模型）与课程规则重写；保留 2025/2023 归档入口 |
| `deep-learning/MIT6.S191` | `https://introtodeeplearning.com/`（2027 版：2027-01-04 至 01-08，MIT 32-123）；`/2026/index.html`；`https://github.com/MITDeepLearning/introtodeeplearning` 与 `setup.py` | 2027 不计学分、无正式 MIT 注册、欢迎旁听；2026 归档与讲座/实验以 MIT 许可开源；实验需 Google 账号与 Colab GPU 运行时，安装 `mitdeeplearning`；仓库含 TF 与 PyTorch 两套 lab Notebook | 保留原课程网站；补齐 2027 安排、2026 九讲与三个软件实验、Colab/GPU 条件与独立学习标注 |
| `deep-learning/fastai` | `https://course.fast.ai/`、`/Lessons/lesson1.html`、`/Lessons/lesson2.html`、`/Lessons/part2.html`、`/Resources/book.html` | 全部课程页面、视频与在线书免费；推荐 Kaggle Notebooks 与 Paperspace Gradient 免费 GPU，可局部在笔记本完成；需 Google 账号运行 Colab；软件为 PyTorch、fastai、Transformers、Gradio | 保留课程/Part 2/教材链接，补充第 1 课、Kaggle、Paperspace；9 课 Part 1 与 Part 2 主题；明确无评分期末项目，部署练习与自拟结课项目分开标注 |
| `machine-learning-systems/AICS` | 官网 `https://novel.ict.ac.cn/aics/` 直连 TLS/空响应失败；使用 Internet Archive 2026-07-26 快照（`kcjj`、`kcdg`、`kcsy`、`kcjc`）及 `https://github.com/Yuichi1001/2024-AICS-EXP` README（最新记录 2026-06-02 更新） | 官方云平台需申请账号，实验基于思元 370（MLU370），自动评测使用希冀平台；官网/旧论坛可能无法直连；Bilibili 课程视频、社区仓库与旧版仓库公开；教材需自行购买 | 保留原官网、Bilibili、旧论坛手册、@Yuichi 与 @ysj1173886760 仓库及 PyToy 链接；去除“我做了 2,3,4,5 实验”等自述；重写九章、2024 年 PyTorch/大模型实验与 100% 实验考核的可调整说明 |
| `machine-learning-systems/CMU10-414` | `https://dlsyscourse.org/`、`/lectures/`、`/assignments/`、`/project/`、`/staff/`（Fall 2026，Tianqi Chen、Tim Dettmers） | 讲义、作业仓库、Colab Notebook 与 2022 YouTube 录像公开；mugrade 新账号限 CMU 注册/候补学生；推荐 Colab GPU 运行时；参与分需至少 5 次 Ed 讨论 | 保留元数据多行续行、难度/学时与英文摘要开头 `The rise of deep learning`；补充 HW0–HW4、Needle 项目交付与权重、负责人/版本差异；保留 Zico Kolter、Tianqi Chen、@PKUFlyingPig、@Crazy-Ryan 链接 |
| `machine-learning-systems/CMU15-442` | `https://mlsyscourse.org`、`/logistics`、`/schedule`、`/materials`；`mlsyscourse/assignment1`（2026-02-11 截止）、`assignment-distributed-training`、`assignment-tirx-gemm` README（Spring 2026） | 讲义公开；Piazza、Autolab、GHC 集群需 CMU 账号；Modal 提供课程算力额度；Lab 2 需 ≥8 核 MPI 环境；Lab 3 需 Modal B200 或本地 Blackwell B200/B100 + 驱动 ≥570 + Python ≥3.10 + mlc-ai-tirx-cu130 + torch 2.9.1+cu130 | 保留自动更新注释、来源提交与全部原仓库链接；补齐三个实验步骤、检查、易错点与项目交付；记录 Logistics 页海报/报告子比例前后两种写法，正文只采用总项目 45% 与组成部分 |
| `machine-learning-systems/EML` | `https://hanlab.mit.edu/courses/2026-fall-65940`（Fall 2026，Song Han、Shang Yang）、2024/2023 归档页、`live.efficientml.ai` | 课件、视频与 Colab 实验链接公开；Piazza/Canvas 提交限 MIT 注册学生；先修 6.191 与 6.390 不批准豁免、无跨校注册；Lab 0 加 5 个实验，至少提交 4 个；6 个迟交日；无考试 | 保留原 2023/2024 页面、YouTube 播放列表、Song Han 与 @PKUFlyingPig 链接；更新先修字段；补齐 Fall 2026 五实验名称（GPU 基础、剪枝、NAS、量化、笔记本大模型部署）与最终项目日期 |
| `machine-learning-systems/MLC` | `https://mlc.ai/summer22-zh/`、`/summer22`、`/summer22-zh/schedule`、`/summer22/schedule`；`mlc-ai/notebooks` 与 `assignment/assignment1(.zh).ipynb`（2022 暑期 10 讲） | 中英文主页、课件、讲义、Notebook 与 Bilibili/YouTube 录像开源；核心 Notebook 可用 CPU，GPU 加速两讲需 CUDA GPU 或云 Notebook；无教材，未核实到官方期末项目 | 保留 TVM、mlc.ai、notebooks、Bilibili 引用链接；保留 `Course Videos：[Bilibili][Bilibili_link]` 的参考式写法（事实提取为 1 条视频）；中文“所属大学”由“Bilibili 大学”更正为“在线课程”，更新先修要求；作业 1 与自拟综合项目分开说明 |

## 内容与事实核对要点

- **去除亲历口吻与翻译腔：** 删除 CS224w “这门课我没有上过…朋友力荐…年轻帅气”、CS230 中文“网红课程/圣经级”、CS285 “个人感觉/Levine 教授人真的很 nice”、EECS498 “我推荐/我个人觉得/Autograder 缺失没有影响”、fastai 及其他页面的第二/第一人称与主观评价；全部 28 个文件正文改为围绕课程主词的第三人称客观说明，中英文各自组织而非逐句对译。
- **核对日期与版本：** 每页正文明确写出 2026-12-21 核对（CS230 英文既有段落保留 2026-12-18 核对日，2026-12-21 复核并记录 Fall 2026 信息）；AICS 标注官方站点无法直连与 2026-07-26 归档快照；EECS498 标注原站 HTTP 404 与 2026-08-24 Internet Archive 快照。
- **每周计划与可检查产出：** 14 对页面均包含 8–10 周自学计划，每周固定包含主题、练习与可检查产出；无公开官方项目或官方项目受限时明确标注自拟练习/自学适配（CS224n、CS224w、CS230、CS231、CS285、EECS498、LHY、MIT6.S191、fastai、AICS、CMU10-414、CMU15-442、EML、MLC 均区分官方项目与自学者练习）。
- **CS230 专项：** 英文 `course.title` 保持 `CS230`，`course.summaryEn` 保持 "Stanford CS230 is a flipped deep learning course pairing weekly in-person lectures with DeepLearning.AI's Deep Learning Specialization on Coursera."，`getCourseSeo(...).title` 保持 `CS230 Study Guide: Prerequisites & Videos`，官网 `sameAs`、Coursera 视频/作业归属与 `courseGuides['deep-learning/CS230'] === undefined` 均未改变。中文 H1 由错误的 `Coursera: Deep Learning` 改为 `CS230`，并按 Stanford 与 DeepLearning.AI 区分重写；中英文均未改动已有资源归属。
- **指南更新：** 仅更新同路径既有指南 `deep-learning/CS231`、`deep-learning/CS224n`、`machine-learning-systems/MLC`；描述缩短至 154、146、154 字符（均 ≤158 且不带省略号），CS224n 标题与描述更新为 4 次作业 + GPT-2 项目并移除 SQuAD；未为其他路径新增指南。
- **保留与修正事实字段：** 保留所有原路径、H1（唯一中文例外为 CS230 的错误 H1 更正）、既有 H2/H3 锚点、canonical 与双语互链；CS224n 修正 "Fundations" 拼写并更新先修表述，CS224w/CS231/CS285/EECS498/EML/MLC 按官方页面更新先修字段，CMU10-414 元数据多行续行保持原值。
- **已知官方页面不一致：** CMU15-442 Logistics 页的 Grading 与 Course Project 两节对海报/报告子比例分别写作 20%/20% 与 15%/25%，正文只写总项目 45% 与组成部分；CS285 的 `project_assignment.pdf` 返回 404，正文明确说明需按当期页面核对；MLC 的公开材料未核实到官方期末项目，按自拟综合项目处理。
- **公式、代码与链接：** 保留所有原外部链接与署名（@PKUFlyingPig、@Michael-Jetson、@Yuichi、@ysj1173886760、@Crazy-Ryan 等）；新增官方来源链接均经 2026-12-21 实际访问或对应归档核对；未改动 `course-videos.json`。

## 测试与派生数据

新增回归测试位于 `tests/seo.test.ts`：

- `deep learning and machine learning systems rewrites keep complete metadata, visible content and derived indexes`：对 14 路径 × 2 语言检查 2026-12-21 核对日、SEO 标题与完整描述（≤158、有句末标点、无省略号）、无第一人称/旧自述/联系方式、Course/WebPage JSON-LD 与 canonical/OG/Twitter/语言互链、FAQPage 数量、渲染后可见正文、生成搜索索引摘要与条目、目录 API 数据，并检查两个分类共 14 条目录项。
- `deep learning and machine learning systems pages document verified projects, versions and access limits`：逐路径核对关键版本、项目、实验、算力与访问限制事实，核对 CS230 中英文标题/摘要/资源与空指南，以及三个更新指南的日期与描述长度。
- 既有 `tests/course-facts.test.tsx`、`tests/course-rendering.test.tsx`、`tests/seo-home-links.test.tsx` 断言全部保持通过，未删除或放宽既有断言。

派生数据命令与输出（在内容提交后执行）：

```text
$ npm run data:generate
> cs-courses@0.1.0 data:generate
> tsx scripts/generate-course-search-index.ts && tsx scripts/generate-course-seo-data.ts
Generated 148 course search entries
Generated SEO routes and 296 course revisions
```

核对结果：

- `src/data/generated/catalog-routes.json` 无 diff。
- `src/data/generated/course-search-index.json` 仅 14 个目标路径条目更新（标题、描述、中英文摘要同步为新手写概述；摘要均完整、无 `...` 或 `…`）。
- `src/data/generated/course-revisions.json` 中本卡 28 个文件更新为内容提交 `af9d4f8fe7` 的哈希与 `2026-12-21T02:44:45.000Z`；生成脚本同时使 28 个 `essential-tools` 条目的 `lastModified` 由 `2026-12-20T21:22:40.000Z` 改为 `2026-12-21T01:13:00.000Z`（哈希未变）。原因是本地基线提交 `e60fed0` 为合并后的 squash 提交且其时间晚于原内容提交，`git log` 现在解析到该提交；为坚持“不手改生成文件、不手填日期”，保留了脚本的确定性输出，并在提交 `6bfcc9ab7b` 中记录。构建再次运行 `data:generate` 后生成的 `course-revisions.json` 与 `course-search-index.json` 与本提交逐字节一致，`git status` 干净。

## 验证结果（2026-12-21）

所有检查在最后代码/派生数据提交 `6bfcc9ab7b` 之后串行执行，构建前负载约 4.74，可用内存约 17GiB；无并行重活或后台 AI。

- `npm run test:seo`：退出码 0；`# tests 202`、`# pass 202`、`# fail 0`，`duration_ms 25193.214259`。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`。
- `npm run test:gaps`：退出码 0；`# tests 124`、`# pass 124`、`# fail 0`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`✓ Compiled successfully in 12.7s`；`✓ Generating static pages using 19 workers (445/445) in 17.4s`；构建后 `git status` 干净。
- 静态 HTML 核对（`.next/server/app/{en,zh}/course/...html`，14 路径 × 2 语言 = 28 页，`CHECKED=28 FAILURES=0`）：每页唯一 H1 与 `course.title` 一致；`<title>` 以 SEO 标题开头；`meta[name=description]`、OG/Twitter description 与 `getCourseSeo.description` 一致；canonical 与 en/zh/x-default 互链一致；JSON-LD `WebPage.name/description`、`Course.name/description/url` 与 `FAQPage.mainEntity` 数量一致；每页可见正文含 `2026-12-21`，旧自述扫描零命中。
- 本地 `next start -p 3100` 实际请求：28 个目标详情页全部返回 200；`/courses/deep-learning`、`/zh/courses/deep-learning`、`/courses/machine-learning-systems`、`/zh/courses/machine-learning-systems` 与 `/api/en/courses`、`/api/zh/courses` 均返回 200。目录 API 两种语言各 171 门课程，目标 14 路径全部存在，`summary`/`summaryEn` 为完整新摘要，`description` 无旧自述/第一人称；搜索 API 抽查 `CS224n`、`CS230`、`Machine Learning Compilation`、`TinyML`、`智能计算系统` 均返回目标课程（`MLC` 缩写因既有分词规则无结果，`Compilation`/`TVM`/`陈天奇` 可检索到 MLC）。
- 内部文档隔离：本文件仅位于仓库根 `internal-docs/`；`public/`、`course-content/`、`src/data/generated/`、`.next/server/`、`.next/static/` 中未检出文件名或正文特征串，构建路由表无 `/api/docs`；`next.config.ts` 与 `wrangler.jsonc` 的公开资源采集限定 `course-content/**`。

### 公开页面复扫与责任归属

- 本卡 28 个 Markdown 源文件、摘要、SEO 描述、目录卡片、搜索索引与 API 输出：英文第一人称/旧自述/微信号/引流零命中，中文“我/咱/笔者/本人/亲测”零命中。
- 构建 HTML 中英文页仍有共享组件命中：`My learning`、`We Also Build Code By AI Claude Code`（Footer）、`Where do I find ... assignments and labs?`（共享 FAQ），均来自 F 卡（`src/lib/courseFacts.ts`、`CourseLearningActions.tsx`、`Footer.tsx`），未合入本卡范围。
- 构建 HTML 中文页每页出现 2 次共享渲染器注入 `添加微信liangtangjhz免费领取互联网大厂面试资料`（来自基线 `src/lib/markdownProcessor.ts`，归属 R 卡），本卡 28 个 Markdown 源文件零命中；R 合入后消失。
- 其他目录课程正文与共享 FAQ/分类文案中的旧描述由 C01–C12 与 R/F 各自负责，本卡未改动；最终合入卡再做全站复扫。

## 回滚

回滚本卡时撤销 28 个目标 Markdown、CS231/CS224n/MLC 指南、深度学习分类的先修文案、相关测试文件中的本卡断言及本说明。基于回滚后的正文重新运行 `npm run data:generate`，核对 `course-revisions.json` 与 `course-search-index.json`，保留其他卡片与 `catalog-routes.json`。

## 初审返工记录

初审版本为 `7e5a50db415cef6089400eb63f87bf359a159c4f`。复审仍从 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 对照最终提交，覆盖 14 对双语页和全部关联改动。

| 初审问题 | 修前回归结果 | 修法与验收 |
| --- | --- | --- |
| CS224n 与 MIT 6.S191 先修不符 | 两门课的双语事实字段断言失败。深度学习分类另有统一要求 PyTorch 的旧说法。 | 对照 Stanford Winter 2026 和 MIT 2026 归档修正事实字段、CS224n 指南与相关分类文案。英文 CS224n 的短句保留全部要求并适配现有目录截取长度。核对双语速览、FAQ、Course 和 FAQPage JSON-LD、目录及搜索 API。 |
| AICS 归档资源误分类 | 双语简介归档均被识别为教材。 | 按简介、大纲、实验、教材拆分 Markdown 列表项，复用现有解析。双语速览显示正确类别，教材 FAQ 的实际链接与 FAQPage 均指向 `/kcjj/kcjc/`。 |
| CS224w 周计划截止日期错位 | 双语页面都把 Colab 3 标到了第 6 周。 | 周表对照 Fall 2026 官方课表，Colab 3 在第 7 周的 11 月 5 日截止，Colab 4 和 5 在第 10 周的 12 月 1 日和 3 日截止。同步修正相关发布与里程碑安排，提前练习标为自学目标。双语回归核对五次 Colab 的日期与所在周。 |

最终串行验证通过。SEO 214/214，UI 30/30，搜索缺口 124/124，`tsc --noEmit`、lint 和生产构建均退出 0。构建生成 445 页，复核本卡 28 个静态详情页的标题、描述、canonical、双语互链、Course/WebPage/FAQPage 和可见核对日期，全部通过。与初审版本相比，返工的 8 个 Markdown 保留全部标题与外部链接，派生数据仅更新 8 条修订记录和两门先修课程的搜索条目。构建重跑生成脚本后，派生文件无差异。

## 二次返工记录

二次评审版本为 `d8089728f9af46738a3526a862cccfa0b3fa18e0`。初审三项修复保留，完整复审范围仍从 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 到本轮最终提交，共 36 个文件、14 对双语课程。

| 评审问题 | 修前失败 | 修后验证 |
| --- | --- | --- |
| AICS 先修字段与正文冲突 | 双语事实提取仍得到体系结构、深度学习，各失败一次。 | 按 [2026-07-26 官方大纲归档](https://web.archive.org/web/20260726230943/https://novel.ict.ac.cn/aics/kcjj/kcdg/) 更新双语事实字段为线性代数、概率论与数理统计、计算机组成原理。重建派生数据，双语速览、FAQ、Course/FAQPage、目录和搜索 API 断言全部通过。 |
| 深度学习分类 FAQ 的 CS231n 与 CS285 先修不符 | 双语分类页渲染的四条问答均命中旧事实。 | 对照 [Stanford CS231n](https://cs231n.stanford.edu/) 与 [Berkeley CS285 大纲](https://rail.eecs.berkeley.edu/deeprlcourse/syllabus#prereqs)。CS231n 先修为 Python、大学微积分、线代、基础概率与统计。CS285 要求 CS189 或同等基础，CS188 的马尔可夫决策过程资料用于推荐复习。四条可见答案和页面 FAQPage 断言全部通过。 |
| CS230 第 8 周模块范围遗漏 Transformer 模块 | 双语渲染均将模块范围写成 2–3，各失败一次。 | [DeepLearning.AI 的 Sequence Models](https://www.coursera.org/learn/nlp-sequence-models) 将 Transformer 列在课程 5 的第 4 模块。双语范围改为 2–4，渲染断言通过。现有标题、摘要、资源归属和指南断言继续通过。 |

本轮串行验证通过。`npm run test:seo` 225/225，`npm run test:ui` 30/30，`npm run test:gaps` 124/124，`tsc --noEmit`、`npm run lint`、`NEXT_TELEMETRY_DISABLED=1 npm run build` 均退出 0。生产构建生成 445 个静态页，原卡 28 个静态详情页全部复核。构建重跑生成器后，派生文件无未提交差异。本轮派生改动仅涉及 AICS 搜索条目和 AICS、CS230 的四条修订记录。

## 三次返工记录

2026-12-21 核对本轮评审版本 `8bf0fd96589f6165953cec9ce7f9a9e6cab22ff3`。三项错误均来自双语 Markdown 正文，课程详情页经现有加载和渲染流程显示这些内容。三项修复各自提交，保留前两轮修复和现有解析、渲染、目录及搜索逻辑。

| 评审问题 | 官方依据与修法 | 双语回归 |
| --- | --- | --- |
| LHY HW8 提交物，`a380631` | [Spring 2026 HW8 PDF 第 8、11 页](https://speech.ee.ntu.edu.tw/~hylee/ml/ml2026-course-data/hw8.pdf#page=8) 要求仅提交 NTU COOL 测验，包含 18 道论文阅读题和 2 道编程题。移除本节预测提交和榜单调参的说法，将对比测试时扩展设置列为自学练习。 | 修前两种语言的提交物断言均失败。修后确认仅提交测验、题数正确、额外实验标为自学，旧提交方式没有渲染。 |
| CMU 10-414 期末项目组队，`17292ca` | [Fall 2026 Final Project 的 Groups](https://dlsyscourse.org/project/#groups) 要求 2–3 人，四人及以上不会获批。仅有充分理由的单人项目有机会破例。 | 修前两种语言均未正确说明人数上限。修后核对 2–3 人、四人及以上拒绝、仅单人可破例。 |
| MIT 6.S191 正式项目要求，`7ddaa6c` | [2026 归档的课程简介、展示日程与评分 FAQ](https://introtodeeplearning.com/2026/index.html) 支持提案竞赛、项目展示及按提案完成情况评 P/D/F。将基线、改进、留出集对比和算力记录移至自拟项目。 | 修前两种语言的正式项目段均命中实验要求。修后正式项目段只说明提案竞赛与展示，评分口径保持不变，实验要求出现在自学段。 |

串行验证结果如下。

- `npm run test:seo` 234/234，`npm run test:ui` 30/30，`npm run test:gaps` 124/124，`node_modules/.bin/tsc --noEmit` 与 `npm run lint` 均退出 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build` 退出 0，生成 445 个静态页。复核原卡 28 个静态详情页的 H1、SEO 描述、canonical、双语互链、Course/WebPage/FAQPage 和可见核对日期，再逐节核对本轮 6 页的改动。构建保留 Next.js 对既有 `middleware` 文件约定的弃用提示。
- 以固定本地端口运行生产构建，28 个目标详情页、4 个分类页、2 个目录 API 和 10 个搜索请求均通过。使用随机端口的试跑在英文路径触发 307 自跳转，固定端口复验全部返回 200。相关路由未修改。
- `npm run data:generate` 生成 148 条搜索记录与 296 条课程修订。相比本轮评审版本，只有三门课的 6 条双语修订变化，目录路由和搜索索引保持一致。生产构建重跑生成器后无派生文件差异。

完整复审范围仍从 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 到本轮最终提交，覆盖全部 36 个文件和 14 对双语课程。

## 四次返工记录

2026-12-21 对照第四次评审版本 `5d31c68e794c735bd2be4daa875a451d493278d8` 和台大 Spring 2026 作业 PDF。三处错误来自中英文 LHY 正文，经现有 Markdown 渲染直接显示在课程详情页。本轮只修正三份作业的说明及受误导的第 1 周自学产出，保留前三轮修复。

| 评审问题 | 官方依据与修法 | 双语回归 |
| --- | --- | --- |
| HW4 缺少代码提交，`14687da` | [HW4 PDF 第 19–22 页](https://speech.ee.ntu.edu.tw/~hylee/ml/ml2026-course-data//hw4.pdf#page=19) 规定向 JudgeBoi 提交一个恰好 80 行、每行 400 个数的 `.txt` 文件，另向 NTU COOL 交可复现源码。代码无法复现时作业记零分。 | 修前两种语言均缺少正确的提交说明。修后渲染断言核对文件格式、行列数、两个提交入口及零分条件。 |
| HW1 提交物错误，`e9a4f77` | [HW1 PDF 第 8、13、38 页](https://speech.ee.ntu.edu.tw/~hylee/ml/ml2026-course-data/hw1.pdf#page=8) 规定在 JudgeBoi 提交少于 1000 tokens 的防御提示词，选定两次提交计分。第 1 周自学产出为提示词版本、token 数和本地验证记录。 | 修前两种语言均缺少正确的提交说明。修后核对token 上限、提交和计分方式，以及自学产出。旧预测文件和行数检查说法无命中。 |
| HW9 缺少唯一交付物，`711b734` | [HW9 PDF 第 17、20、61–63 页](https://speech.ee.ntu.edu.tw/~hylee/ml/ml2026-course-data/hw9.pdf#page=17) 规定只在 NTU COOL 提交 19 题测验，含 16 道论文阅读题和 3 道编程题，无需交代码。训练曲线、评估结果和样本对比用于作答。 | 修前两种语言均缺少测验提交说明。修后核对平台、题数、代码提交规则及实验与答题的关系。 |

三项聚焦测试各在旧正文上复现两个语言断言失败，修改后各通过两个语言断言。串行验证通过，SEO 243/243、UI 30/30、搜索缺口 124/124，类型检查、lint 和生产构建均退出 0。生产构建生成 445 个静态页，保留 Next.js 对现有 `middleware` 文件约定的弃用提示。原卡 28 个中英文详情页的 SEO 元数据和结构化数据均复核通过，本轮作业段落在生产构建页中核对 6/6 通过。

生成器产出 148 条搜索记录和 296 条课程修订。本轮只更新 LHY 的两条双语修订，搜索索引和目录路由保持一致。生产构建重跑生成器后，派生文件无差异。完整复审范围为 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 到最终本地 HEAD，包含 36 个文件和 14 对双语课程。

## 五次返工记录

2026-12-21 对照第五次评审版本 `037c0f6736c532093ed35853b005f09eddc16bbb`。两项漏交均源于双语 Markdown 正文缺少提交步骤。课程详情页经 `loadCourse` 加载正文、`markdownToHTML` 转换，再由 `MDXRenderer` 显示。本轮在课程项目段落补齐交付要求，沿用现有加载与渲染流程。官方网页直连未成功，依据留存的官方原页核对。

| 评审问题 | 官方依据与修法 | 双语回归 |
| --- | --- | --- |
| CMU 15-442 海报文件和源码漏交，`fae3ef0` | [Spring 2026 Logistics](https://mlsyscourse.org/logistics) 要求展示截止前将海报文件上传 Autolab，报告截止前向 Autolab 提交项目源码和 MLSys 2025 格式 PDF。补充在 Autolab 标记组员为协作者，并在报告中列出全体组员。 | 旧正文的中英文断言各失败一次。修后两个语言均通过，生产 HTML 核对了海报、源码、PDF 和组员标记。 |
| CMU 10-414 中期检查作业漏交，`b37c829` | [Fall 2026 Final Project 的 Project Check-in](https://dlsyscourse.org/project/#project-check-in) 要求会后由一名组员在 2026 年 11 月 16 日 23:59 前，将助教反馈 PDF 上传到 Gradescope 的 Project Check-in 作业，并添加全体组员。正文补充了这些步骤及按完成情况计分的要求。 | 旧正文的中英文断言各失败一次。修后两个语言均通过，生产 HTML 核对了会后提交、提交人、文件、入口、截止时间和组员。 |

两项聚焦回归共四个语言子测试，旧正文全部失败，修后全部通过。串行验证通过，`npm run test:seo` 249/249，`npm run test:ui` 30/30，`npm run test:gaps` 124/124，`node_modules/.bin/tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build` 均退出 0。生产构建生成 445 个静态页，保留 Next.js 对现有 `middleware` 文件约定的弃用提示。

生产 HTML 核对本轮四页的项目提交步骤，结果为 4/4。完整复核原卡 28 页的 H1、SEO 元数据、canonical、双语互链、Course/WebPage/FAQPage 和可见核对日期，另将目录和搜索索引的语言对应摘要与生产 HTML 正文概述逐一比对，两项复核均为 28/28。生成器产出 148 条搜索记录和 296 条修订，仅两门课程的四条双语修订发生变化。目录路由和搜索索引保持一致，生产构建重跑生成器后无派生文件差异。

完整复审范围从共同基线 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 到最终提交，覆盖 36 个文件和 14 对双语课程。沿用 PR #12。

## 六次返工记录

2026-12-21 从评审版本 `60e6ce4e332977f94308c421d6fe47e0a3827a53` 修正两门 CMU 课程的双语先修字段。旧字段将深度学习入门列为先修，详情页通过同一个事实字段生成速览、FAQ、Course 和 FAQPage JSON-LD，目录与搜索 API 则从 Markdown 摘录生成的索引读到同一旧值。官方网页直连未成功，按留存官方原页及正文大纲段落核对。

| 评审问题 | 修法 | 双语回归 |
| --- | --- | --- |
| CMU 10-414 先修，`e464c9d` | 依据 [Fall 2026 Prerequisites](https://dlsyscourse.org/#prerequisites)，写明 15-213 级别的系统编程、线性代数、微积分、概率论、基础证明、Python、C++ 和机器学习基础。同步修正机器学习系统分类导读及 FAQ 的旧说法。 | 修前双语课程用例、英文续行和分类文案断言均失败。修后保留英文先修的多行解析，并验证后续字段与原摘要。 |
| CMU 15-442 先修，`b12dbf5` | 依据 [Spring 2026 Level and Prerequisites](https://mlsyscourse.org/logistics#level-and-prerequisites)，写明 15-213 级别的系统编程、线性代数、基础数学、Python 和 C/C++、机器学习或人工智能基础。 | 修前中英文各失败一次，修后两个语言均通过。 |

两门课的双语回归覆盖可见速览、FAQ、Course 和 FAQPage JSON-LD、目录及搜索 API。英文先修字段移至大学字段之前，使完整先修值落在现有 200 个 Unicode 码点的 API 摘录范围内。正文概述、大纲段落和第五轮项目提交说明逐字保留。

正文提交后重新生成 148 条搜索记录和 296 条课程修订。比对搜索索引第 1874、1875、1894、1895 行，四条摘录都保有对应语言的完整先修。派生变化仅为这四条摘录及四条相应的修订记录，目录路由一致。构建后再次生成，派生差异保持一致。

串行验证通过。聚焦事实测试 90/90，SEO 256/256，UI 30/30，搜索缺口 124/124，类型检查和 lint 均退出 0。生产构建生成 445 个静态页，仍有现有 `middleware` 文件约定弃用提示。原卡 28 页的 SEO 元数据、canonical、双语互链及结构化数据全部通过。生产目录 API 摘录、搜索索引和正文概述核对为 28/28，本轮生产速览、FAQ、两类 JSON-LD 和两个 API 的先修事实核对为 4/4。

完整复审从共同基线 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 到最终本地提交，覆盖 36 个文件和 14 对双语课程。使用现有 PR #12，远端仍待同步。

## 七次返工记录

2026-12-21 从评审版本 `bbd1861960de02d22543bd55b7d3a90166f9a47d` 修正 Stanford CS230 和 CS224n 的双语 Markdown。课程加载器读取正文，Markdown 渲染器将提交步骤和资源链接输出到课程页。两项修正均写在正文源头。

| 评审问题 | 修法 | 双语回归 |
| --- | --- | --- |
| CS230 提案提交，`1887977` | 依据 [Stanford CS230 项目提案说明](https://cs230.stanford.edu/project/#proposal)，明确须在 Gradescope 提交提案 PDF，并在 Ed 填写用于匹配导师的项目选题表。保留后续项目交付物。 | 在渲染的期末项目步骤中检查两个提交动作。 |
| CS224n 项目指南，`abf15d9` | 依据 [Stanford CS224n Winter 2026 课表](https://web.stanford.edu/class/cs224n/)补上提案、默认期末项目、里程碑、最终报告四份 PDF。保留 Project Reports 页并标为历年项目报告集。四份 PDF 均实测返回 HTTP 200 和 `application/pdf`。 | 检查渲染正文中四份 PDF 和报告集的双语标签与链接目标一一对应。 |

四个语言子测试在旧正文上均因断言失败，修后全部通过。正文提交后生成 148 条搜索记录和 296 条课程修订，仅两门课的四条双语修订发生变化。搜索索引和目录路由保持一致，生产构建重跑生成器后派生差异一致。

串行验证通过。SEO 262/262，UI 30/30，搜索缺口 124/124，类型检查和 lint 均退出 0，生产构建生成 445/445 页。构建仍报告现有 `middleware` 文件约定弃用提示。生产 HTML 的两项双语修正核对为 4/4。原卡 28/28 页的 SEO 元数据、canonical、双语互链和结构化数据通过核对。生产目录 API、搜索 API、索引和正文概述也逐页核对，结果为 28/28。

完整复审从共同基线 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 到最终本地提交，覆盖 36 个文件和 14 对双语课程。沿用 PR #12，本轮提交保留在本地分支。

## 八次返工记录

2026-12-21 从评审版本 `6f002cfbc7cddd6f51a608161a41268447e54cfe` 修正两项正文事实。课程加载器读取双语 Markdown，再由现有渲染器输出到详情页。两处均在 Markdown 源头修正。

| 评审问题 | 官方依据与修法 | 回归 |
| --- | --- | --- |
| CS230 迟交规则，`ed86532` | 对照 [Stanford CS230 Late Days](https://cs230.stanford.edu/#late-days)，双语考核段写明全学期累计 6 个免罚迟交日。允许迟交的单份作业无论余额多少最多晚 3 天，超出免罚额度后每天扣课程总评的 2%。保留最终报告、海报和考试不接受迟交的说明。 | 限定双语渲染正文的考核小节。旧正文两种语言均失败，修后全部通过。 |
| MIT EML 量化实验，`1dac427` | 对照 [MIT Fall 2026 Labs](https://hanlab.mit.edu/courses/2026-fall-65940)，中文第 3 周的量化主题改为实验 4。实验 3 仍对应神经网络架构搜索。 | 限定两种语言的第 3 周小节。旧正文仅中文失败，修后两种语言均通过。 |

正文提交后重新生成 148 条搜索记录和 296 条课程修订。只有 CS230 中英文与 EML 中文的三条修订发生变化。目录路由与搜索索引无差异，生产构建重新生成的结果一致。

串行验证通过。SEO 268/268、UI 30/30、搜索缺口 124/124，类型检查及 lint 均退出 0，生产构建生成 445/445 页。构建仍报告已有的 `middleware` 文件约定弃用提示。生产 HTML 中本轮两项双语事实通过 4/4，上轮 CS230 项目提交步骤与 CS224n 项目链接通过 4/4。原卡 28 页的 SEO 元数据、canonical、双语互链、结构化数据及可见核对日期均通过。目录 API、搜索 API、索引和正文摘要也逐页核对通过 28/28。

完整复审范围为共同基线 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 到最终本地提交，共 36 个文件、14 对双语课程。沿用 PR #12，本轮提交留在本地。

## 九次返工记录

2026-12-21 从评审版本 `ab7061fb109900601225d2172d35ec624ffb7a87` 修正 MIT EML 实验 0 的截止日期。核对 [MIT 6.5940 Fall 2026 课表](https://hanlab.mit.edu/courses/2026-fall-65940)，9 月 10 日为首课，9 月 15 日发布实验 0，9 月 24 日第 5 讲当天截止。`42897bf` 将双语 Markdown 的「实验与课程要求」改为 2026 年 9 月 24 日截止，保留八周自学计划。新增回归通过课程加载器和 Markdown 渲染器检查该小节的实验 0 条目，两种语言在旧正文上均失败，修后均通过。

正文提交后重新生成 148 条搜索记录和 296 条课程修订。仅 EML 的两条双语修订发生变化，搜索索引和目录路由保持一致。生产构建重跑生成器后，派生差异逐字节一致。

串行验证通过。SEO 271/271、UI 30/30、搜索缺口 124/124，类型检查和 lint 均退出 0，生产构建生成 445/445 页。构建仍有现有的 `middleware` 文件约定弃用提示。两种语言的生产 HTML 均显示实验 0 截止日，原卡 28 页的 SEO、课程目录 API、搜索 API、索引与正文摘要逐页核对通过。

完整复审范围从共同基线 `e60fed00a93adde377ed6108c0d8c77eb2db4610` 到最终本地提交，共 36 个文件、14 对双语课程。沿用 PR #12，本轮提交留在本地。
