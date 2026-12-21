# 机器学习、人工智能与数据科学课程简介重写

2026-12-21 实施。Kandev 卡 `f53e9c63-1cd0-457b-923f-07dd60a36a9c`（C02）。基线与本地 `origin/main`、`HEAD` 起点均为 `5852ac343ad65b4770442e432fa8a147c4858d91`。任务说明 2026-12-21 04:29 已解除对 C01 的依赖，本卡按独立原子卡开发，未等待上游，也未修改其他卡片内容。

本次实现提交：

- 内容、指南与测试：`3b63af3c6dae728312f8947962d62ffe2b8c06af`
- 派生数据：`3d6e302bd5f574550e0437ffe0888ee898aa29a8`
- 分支：`feature/f53e9c63-1cd0-457b-9-p56`，目标分支 `main`。本卡单 PR、可单独回滚；合并与部署由「部署与验收」流程处理。

## 交付范围

仅修改 `course-content/{en,zh}/` 下的以下 12 对双语页及同路径指南、对应测试、派生数据和本说明：

| 路径 | 英文正文 | 中文正文 | 本次处理 |
| --- | --- | --- | --- |
| `machine-learning/CS189` | 保留 #7 内容，未修改 | 重写 | 清除“没有系统上过”等旧自述；保留英文 H1、2026-12-17 核对日、12 周计划与来源；中文改用 Fall 2026 已核实内容并补齐 12 周计划 |
| `machine-learning/CS229` | 重写 | 重写 | 对齐 Summer 2026 / Spring 2026 官网信息；保留公开主讲义与 2022 春季视频；标注 Stanford 权限与作业不公开；更新双语指南 |
| `machine-learning/ML` | 重写 | 重写 | 按 2026-12-21 的 Coursera 三门专项课程重写；保留自动更新块、H1 与站内 CS229/CS189 链接 |
| `advanced-machine-learning/CMU10-708` | 重写 | 重写 | 依据公开 Spring 2019 站点、讲次、作业、项目与评分政策；标注 Panopto/Piazza/Gradescope 权限 |
| `advanced-machine-learning/CS229M` | 重写 | 重写 | 依据公开 Autumn 2021–22 页面、教学安排、GitHub 笔记与 YouTube。注明正式作业与提交权限 |
| `advanced-machine-learning/STA4273` | 重写 | 重写 | 依据 Winter 2021 公开日程与 12 周主题；保留官方考核比例、日期与 Quercus 限制 |
| `advanced-machine-learning/STAT8201` | 重写 | 重写 | 原 URL 核对返回 HTTP 403，改用 Internet Archive 的 Spring 2019 快照并明确标注；补齐讨论班与项目说明 |
| `advanced-machine-learning/roadmap` | 重写 | 重写 | 保留 Yao Fu 署名、原体裁与阅读次序；清除“我”的第一人称示例；增加核对日期与指南条目 |
| `artificial-intelligence/CS188` | 重写 | 重写 | 对齐 Fall 2026 当前版本与 Spring 2026 归档；列明 6 个 Pac-Man Project 的步骤、检查与易错点；注明 Gradescope/bCourses 权限 |
| `artificial-intelligence/CS50` | 重写 | 重写 | 核对七周、Project 0–6 共 12 个项目；保留 @PKUFlyingPig 署名；区分免费 OpenCourseWare、edX 账号与付费证书 |
| `artificial-intelligence/Neural Networks：Zero to Hero` | 重写 | 重写 | 依据 karpathy.ai 官方页面、YouTube 与 GitHub；核对为 8 讲约 14.5 小时；重写讲师信息与 8 周计划 |
| `data-science/Data100` | 重写 | 重写 | 对齐 Fall 2026 日程、教学大纲与公开仓库；核对 12 次作业/项目、评分、Project A1/A2/B 与访问限制 |

范围外未改动：其他目录课程、共享 FAQ 与分类指南（`src/data/category-guides.ts`）、页面模板、解析器、渲染器、标题策略、自动更新流程与 `src/data/course-videos.json`。

## 逐页来源、版本与核对日

除 `machine-learning/CS189` 英文按 #7 保留核对日 2026-12-17 外，其余核对日期均为 2026-12-21（UTC 记录为 2026-12-20T22:59:06Z 的提交时间，页面日期使用本地日期口径）。每页正文在元数据后单列“概述/Overview”段落，首段即为完整摘要，不含 `...` 截断。

| 路径 | 一手来源与核对版本 | 受限入口 / 访问说明 | 处理与保留理由 |
| --- | --- | --- | --- |
| `machine-learning/CS189` | `https://eecs189.org/fa26/`、`fa26/syllabus/`、`fa26/faq/`、`fa26/resources/`、`fa26/gradproject/`；Bishop 官方书籍站；`github.com/BerkeleyML/fa26-student` | eecs189.org、Bishop 站、GitHub、YouTube 公开；Springer 代理 PDF 需 CalNet；Pensive、Ed、Askademia 与课程 Google Drive 需选课/登录 | 英文保留 #7 原样（H1、描述、核对日、12 周计划与指南均未改）；中文按同一 Fall 2026 事实独立组织，不逐句翻译 |
| `machine-learning/CS229` | `https://cs229.stanford.edu/`（Summer 2026，Jehangir Amjad 与 Anand Avati；Spring 2026 归档为 Tengyu Ma 与 Chris Ré）；`main_notes.pdf`（2026-08-23）；Spring 2022 YouTube 播放列表 | 公开主页、主讲义 PDF、YouTube 可访问；Ed、Canvas、Google Docs/Sheets 与当前作业仅 Stanford 成员；作业/自动评测不公开 | 事实字段将编程语言由 `None` 改为 `Python (NumPy)`，并在测试中同步说明；取消旧主观推荐语 |
| `machine-learning/ML` | `https://www.coursera.org/specializations/machine-learning-introduction`；页面列 3 门课（33/34/28 小时）、Beginner、约 2 个月每周 10 小时 | 专项页公开；视频、实验室、测验与证书在 Coursera 账号内；付费证书可选 | 保留 2026-02-21 自动更新块与网站入口；区分三门课程与原单门课 |
| `advanced-machine-learning/CMU10-708` | `https://sailinglab.github.io/pgm-spring-2019/` 及 lectures/homework/project/logistics 子页；YouTube 播放列表 | 公开站点、笔记、PDF、YouTube 可访问；Panopto、Piazza、Gradescope 需 CMU/选课账号 | 以公开 Spring 2019 版本为准确认课程主题、评分（无考试）与 4 项项目交付物；保留历史日期限定 |
| `advanced-machine-learning/CS229M` | `https://web.stanford.edu/class/stats214/`（Autumn 2021–22）、[Fall 2021 教学安排](https://docs.google.com/document/d/1fQZOsMzsIjdFOmq34Yv2w1Feq0HkNJP3JKx7f4vQgHE/export?format=txt)、公开笔记与视频 | 教学安排可匿名读取，含评阅要求和评分比例。正式作业在 Ed 发布，在 Gradescope 提交，均需选课权限 | 按教学安排补齐考核说明，保留自拟理论练习 |
| `advanced-machine-learning/STA4273` | `https://www.cs.toronto.edu/~cmaddis/courses/sta4273_w21/` 及 syllabus/presentation/proposal/project PDF | 页面、slides、reading、handout 与部分 Colab 公开；Zoom 同步课堂、录像、Quercus 仅选课学生 | 按 12 周官方主题与 25%/15%/60% 考核重写；保留 2021 年历史截止日期 |
| `advanced-machine-learning/STAT8201` | 原站 `http://stat.columbia.edu/~cunningham/teaching/GR8201/` 核对返回 HTTP 403；使用 `https://web.archive.org/web/20250116194940/http://stat.columbia.edu/~cunningham/teaching/GR8201/`（Spring 2019，John P. Cunningham） | Wayback 快照公开；Piazza、Columbia Habanero/GitHub 项目材料需登录；原站当前状态明确标注 | 不虚构当前学期；按快照列主题、阅读与项目自由度；明确历史版本与权限 |
| `advanced-machine-learning/roadmap` | 作者 [Yao Fu](https://franxyao.github.io/) 路线图；cs-self-learning 归属；所列 PRML/AoS/MLAPP/W&J 等书目 | 无受限入口 | 保留原体裁、作者署名与阅读次序（AoS 6 → PRML 10–11 → AoS 24 → PRML 13 → PRML 8 → CMU 10-708）；清除第一人称示例 |
| `artificial-intelligence/CS188` | `https://inst.eecs.berkeley.edu/~cs188/fa26/`（Fall 2026，Emma Pierson 与 Peyrin Kao）；Spring 2026 归档、projects 页、在线教材、YouTube | 课程站点、slides、在线教材、公开 Project、YouTube 可访问；Gradescope、Ed、bCourses、答疑与考试仅选课/校内账号 | 更新旧“Spring 2026 最新”表述为 Fall 2026 当前、Spring 2026 归档；6 个 Project 分步骤/检查/易错点 |
| `artificial-intelligence/CS50` | `https://cs50.harvard.edu/ai/`、`weeks/`、`projects/0..6/`；YouTube 官方播放列表；`/ai/2020/` 归档 | OpenCourseWare 免费；edX 账号用于提交/成绩册；验证证书付费；Harvard 学分另办 | 核对 7 周与 12 个项目（Degrees、Tic-Tac-Toe、Knights、Minesweeper、PageRank、Heredity、Crossword、Shopping、Nim、Traffic、Parser、Attention）；保留 @PKUFlyingPig 来源 |
| `artificial-intelligence/Neural Networks：Zero to Hero` | `https://karpathy.ai/zero-to-hero.html`、YouTube 播放列表、`https://github.com/karpathy/nn-zero-to-hero`、`https://karpathy.ai/` 讲师主页 | 全部公开，无需登录或付费 | 核对 8 讲合计约 14.5 小时；更新先修要求为官方 Python/入门数学；按 8 讲重写每周计划 |
| `data-science/Data100` | `https://ds100.org/`、`/fa26/`、`/fa26/syllabus/`、`/course-notes/`、`https://github.com/DS-100/fa26-student`、`Learning Data Science` | 站点、notes、教材、公开 GitHub、YouTube 可访问；DataHub、Pensive、PrairieLearn/PrairieTest、EdStem 与 CBTF 仅选课/校内账号 | 对齐 Fall 2026 讲师、先修、12 次作业/项目、评分、三个官方 Project 与访问限制 |

## 内容与事实核对要点

- **去除亲历口吻与翻译腔：** 删除 ML 页“说起吴恩达…白嫖…”“当时重装系统误删了文件，我的代码实现…”；CS229 页改为公开事实与限制说明；Roadmap 中文示例改为第三人称；CS189 中文删除“这门课我没有系统上过…”。中英文各自组织，不逐句对译，也不批量复制同一段计划。
- **每周计划与可检查产出：** 11 门课程均包含 7–12 周计划（CS189 12 周、CS229 10 周、ML 8 周、CMU10-708 10 周、CS229M 8 周、STA4273 12 周、STAT8201 8 周、CS188 8 周、CS50 7 周、Zero to Hero 8 周、Data100 12 周），每周固定包含主题、练习和可检查产出；路线图保留原体裁，不强行套用课程周计划。
- **项目边界** CS188（Pac-Man 0–5）、CS50（Project 0–6）、Data100（Project A1/A2/B）、CMU10-708 与 STA4273 的官方项目均标注为官方材料并拆解步骤、阶段成果、完成判据和易错点。CS229M 单列官方考核的两种报告形式，自拟理论项目独立标注。CS229、CS189、ML、STAT8201 和 Zero to Hero 中无公开官方项目或官方项目受限的部分，明确标记为自拟练习或自学改编。
- **保留与修正事实字段：** CS229 编程语言修正为 `Python (NumPy)`，先修要求补齐官方 CS106A/B、CS109/MATH151、MATH51/CS205L 口径；CS189 中文先修同步为 MATH 53/54、COMPSCI 70；Zero to Hero 时长核对为约 14.5 小时、先修改为官方 Python 与入门数学；CS50 维持无教材不可用标记；CS188 核对项目 0 可选、项目 1–5 必做；ML 事实字段改为基础编程与高中代数先修。
- **保留署名与链接：** CS229、CS50 的 @PKUFlyingPig 链接与说明保留；Roadmap 保留 Yao Fu 主页链接；ML 保留站内 CS229、CS189 链接；所有原路径、H1、canonical 与语言互链保持不变。
- **CS189 专项：** 英文正文与 `course-guides.ts` 中英文-only 指南未动（`git diff` 仅显示中文页变化，英文 revision hash 与 2026-12-17 日期保持原值）；中文页不含字面串 `CS189 Berkeley`，H1 仍为 `CS189: Introduction to Machine Learning`；中文摘要回退为完整 117 字首段，SEO 标题仍为 `CS189 中文课程资料：先修要求、教材与视频`，描述与 `course.summary` 相同（117 字符，以 `。` 结尾）；中文指南仍为 `undefined`，站点地图中文 lastmod 等于中文 revision 时间 `2026-12-20T22:59:06.000Z`，未被英文指南日期带动。
- **指南与派生文件：** 更新 `machine-learning/CS229` 双语指南（核对日 2026-12-21，描述均 ≤158 且完整）；为 `advanced-machine-learning/roadmap` 增加双语指南以替换原通用回退元数据（标题/描述/先修/步骤/易错点/版本）；未对其他路径新增指南（无必要的范围扩张）。`course-videos.json` 未改。

## 测试与派生数据

新增/调整的回归测试：

- `tests/seo.test.ts`：对 11 门课程 × 2 语言检查 SEO 标题、描述 ≤158、句末标点、无 `.../…`、无第一人称与旧自述、Course 名称/描述一致、FAQPage 与 FAQ 数量一致、网站 sameAs、7 个以上周计划的主题/练习/可检查产出标记数量一致、核对日期、生成搜索索引摘要与页面一致且无截断/旧词；另加路线图作者链接、核对日期与阅读次序顺序断言。
- `tests/seo-home-links.test.tsx`：对 12 路径 × 2 语言核对 `generateMetadata` 的 title/description、Open Graph、Twitter、canonical 与 en/zh/x-default 语言互链。
- `tests/course-facts.test.tsx`：在 None/无 回归中移除 CS229（其事实已修正为 Python (NumPy)），并新增 CS229/CS50/Zero to Hero/Data100 事实与资源可用性断言。
- 未删除既有验收断言；`tests/course-rendering.test.tsx` 对 CS189 英文 H1、章节、12 组 Topic/Practice/Checkable output 的既有断言保持通过。

派生数据命令与输出：

```text
$ npm run data:generate
> cs-courses@0.1.0 data:generate
> tsx scripts/generate-course-search-index.ts && tsx scripts/generate-course-seo-data.ts
Generated 148 course search entries
Generated SEO routes and 296 course revisions
```

`src/data/generated/catalog-routes.json` 无 diff；仅 `course-search-index.json` 与 `course-revisions.json` 中本次范围内 23 个改动文件对应条目更新（CS189 英文条目保持原值）。`en/machine-learning/CS189.md` 正文 SHA-256 与 `HEAD` 基线一致（`3a96081e13d0f73ed0ca80cf27d65aede3f696a95fea22aa784fe992153fdb5c`），其 revision hash 与 `lastModified`（2026-12-17T11:23:07.000Z）未改变。

## 验证结果（2026-12-21）

- `npm run test:seo`：退出码 0；`# tests 183`、`# pass 183`、`# fail 0`，`duration_ms 17973.925553`。
- `npm run test:ui`（额外核对，无 UI 代码改动）：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`，`duration_ms 1522.128784`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `npm run build`：退出码 0；`✓ Compiled successfully in 7.7s`；`✓ Generating static pages using 19 workers (445/445) in 13.4s`；构建前已检查负载（load average 1.45，可用内存 21GiB）并串行执行。
- 派生数据核对：`catalog-routes.json` 无 diff；范围内 24 个修订条目中 23 个更新为 `lastModified: 2026-12-20T22:59:06.000Z`，CS189 英文保留 `2026-12-17T11:23:07.000Z`。
- 静态 HTML 实际输出（`.next/server/app/{en,zh}/course/<path>.html`，12 路径 × 2 语言 = 24 页）：每页唯一 H1 与课程标题一致；`<title>` 含对应 SEO 标题并保留站点模板后缀；`meta[name=description]`、`og:title/description`、`twitter:title/description`、canonical（Zero to Hero 路径按 URL 编码为 `Neural%20Networks%EF%BC%9AZero%20to%20Hero`）一致；JSON-LD `WebPage.name/description`、`Course.name/description` 一致；FAQPage 数量与页面 FAQ 一致（路线图按无 FAQ 断言）；每页正文均含核对日期；旧例句 `I did not take this course`、`I took the version`、`没有系统上过`、`重装系统` 等在 24 页 HTML 与源代码中均为 0 命中。机器扫描的剩余命中均为以下共享/既有来源：
  - 中文渲染页在 `## 课程资源` 后出现 `添加微信liangtangjhz免费领取互联网大厂面试资料`：来自基线 `src/lib/markdownProcessor.ts`（归属卡 R，未合入），本次 24 个 Markdown 源文件内 `liangtangjhz`/加微信/微信号均为 0 命中；未来 R 合入后该注入消失。
  - 共享 FAQ 自动问句 `Where do I find ... assignments and labs?` 在 ML、CMU10-708、STA4273、CS50 英文页出现（`I` 为共享模板第一人称，归属卡 F，未合入），本次正文与摘要均不含第一人称。
  - 中文共享导航/页脚包含“我的学习”“我们的其他产品”（全站公共文案，归属卡 F）。
  - CMU10-708 英文正文中的 `Michael I. Jordan` 为作者姓名中间首字母，非第一人称；罗马数字 `I` 已从本次新增标题中移除，人工判定无其他英文第一人称命中。
- 课程 API 与搜索：`GET /api/en/courses` 与 `GET /api/zh/courses` 返回 200、各 148 条目录，本次 12 路径在两种语言下均命中且 `description`/`summary` 无旧自述与第一人称；搜索 API 抽查：`CS189`→`machine-learning/CS189`，`CS229 机器学习`→`advanced-machine-learning/CS229M`/`machine-learning/CS229`，`Data100`→`data-science/Data100`，`CS188 人工智能`→`artificial-intelligence/CS188`，`CS50 AI`→`artificial-intelligence/CS50`，`CMU 10-708`→`advanced-machine-learning/CMU10-708`，`CS229M`→`advanced-machine-learning/CS229M`，`STA4273`→`advanced-machine-learning/STA4273`，`Zero to Hero`/`Karpathy`→`artificial-intelligence/Neural Networks：Zero to Hero`。注：不带空格的 `STAT8201` 与 `CS189 中文版` 在现有按词元包含匹配的搜索实现中不命中（搜索字段/匹配策略不在本卡范围，未改）。
- 内部文档隔离：仅存于仓库根 `internal-docs/course-description-machine-learning.md`；`next.config.ts` 与 `wrangler.jsonc` 的公开资源采集限定 `course-content/**`；`public/`、`course-content/`、`src/data/generated/`、`.next/server/`、`.next/static/` 中未检出本文件名或正文特征串；无 `/api/docs` 路由。
- 其他责任来源（本卡未改，按范围单列）：R 的微信号注入、F 的共享 FAQ/公共文案第一人称；C01 及 C03–C12 的其余课程正文与本卡范围外页面尚未处理，按原卡安排各自合入，最终合入卡再做全站复核。

## 首轮评审返工（2026-12-21）

本轮从评审版本 `c49409ba74bf323a57fa1e8a40f097356047fa08` 开始，继续使用 PR #11。三个问题均出在课程正文，由 `getCourseContent` 读取后经 `loadCourse` 组装，最后由课程详情页渲染。修正只涉及下表所列正文及回归测试，原有页面模板、课程事实表、SEO 设置和价格均未改动。

| 条目 | 正文修正与核对依据 | 提交 | 修前失败 → 修后通过 |
| --- | --- | --- | --- |
| CS50 Traffic | 双语项目步骤、提交前检查和第 5 周产出都要求 `README.md` 记录尝试、成败与观察。曲线、混淆矩阵和错例分析区分为自学补充。核对 [Traffic 的 Specification](https://cs50.harvard.edu/ai/projects/5/traffic/#specification)。 | `6254097` | 2 → 2 |
| CS50 Attention | 双语项目步骤、检查和第 6 周产出覆盖所有层及注意力头的制图，以及 `analysis.md` 中至少两个注意力头、每头至少两个例句的要求。Parser 的检查保留。核对 [Attention 的 Specification](https://cs50.harvard.edu/ai/projects/6/attention/#specification)。 | `8acee51` | 2 → 2 |
| Data 200 评分 | 大纲的 Data 200 列规定作业与项目 10%、讨论 0%、课堂参与 5%、先修测验 5%、三次 Quizterm 各 10%、期末 30%、研究生期末项目 20%，共 100%。双语正文保留 Data 100 的两种方案。核对 [Fall 2026 Grading Scheme](https://ds100.org/fa26/syllabus/#grading-scheme)。 | `a7a5766` | 2 → 2 |
| Data 100 中文 LLM 指引 | Project B 提醒学习者避免在未明确允许的章节使用 LLM，与正文规则和 [Fall 2026 Collaboration Policy](https://ds100.org/fa26/syllabus/#collaboration-policy-and-academic-honesty) 一致。 | `57aa225` | 1 → 1 |
| 进阶机器学习路线图 | 按[上游固定版本](https://github.com/PKUFlyingPig/cs-self-learning/blob/ea99fb127d15cceb553002a81fe3b8a4f38d0b30/docs/机器学习进阶/roadmap.en.md#L38-L43)辨认两处重复句并重写英文开头。按 Springer 的[第 8 章](https://link.springer.com/chapter/10.1007/978-0-387-21736-9_8)（The Bootstrap，107–118 页）与[第 9 章](https://link.springer.com/chapter/10.1007/978-0-387-21736-9_9)（Parametric Inference，119–148 页）核对双语章号。保留 Yao Fu 署名与原阅读顺序。 | `864c288` | 4 → 4，另有原署名与次序用例通过 |

针对性用例通过 `loadCourse` 读取实际课程详情页的数据，使用 `node --import tsx --test --experimental-test-isolation=none --test-name-pattern=… tests/seo.test.ts` 分组记录失败与通过。共新增 11 项，均已并入全量 SEO 测试。

- 串行验证通过。`npm run test:seo` 194/194，`npm run test:ui` 30/30，`tsc --noEmit` 与 `npm run lint` 均退出 0。`npm run build` 编译通过并生成 445/445 页。
- 正文提交后运行 `npm run data:generate`，构建重跑后结果一致。搜索索引仍为 148 条，修订表仍为 296 条。与首轮评审版本相比，只有上述 3 对双语页面的修订哈希与 `lastModified` 更新，日期均与最近一次正文提交一致。搜索索引和分类路由无变动。
- 复核原卡列出的 24 个构建结果，核对唯一 H1、SEO 与社交元数据、canonical 和语言互链、Course 与 WebPage 结构化数据、FAQ 数量、核对日期和旧自述清理。另在 6 个返工页面的正文 HTML 确认可见的项目交付物、评分与 LLM 指引、路线图章号与署名。

## 第二轮评审返工（2026-12-21）

本轮基于评审版本 `97a054277f029114355ba82db128e4beb2a194ed`，沿用 PR #11。课程正文经 `getCourseContent` 和 `loadCourse` 读入，再由 `markdownToHTML` 和 `MDXRenderer` 渲染。CS229 指南的版本说明由 `CourseStudyGuide` 读取 `src/data/course-guides.ts`。本轮只修正这些来源的文案，保留首轮五项修复与原卡 12 对双语页验收范围。

| 条目 | 修正与一手依据 | 提交 | 修前失败 → 修后通过 |
| --- | --- | --- | --- |
| CS188 Project 5 | 双语项目步骤和第 7 周补齐 Q2 非线性回归、Q5 卷积与数字分类 CNN、Q6 因果掩码注意力，合计 10 分。核对 [Fall 2026 Project 5](https://inst.eecs.berkeley.edu/~cs188/fa26/projects/proj5/) 及公开起始包，列出 Q1–Q6 完整本地评测、`models.py`、`train.py`、`losses.py` 与个人 Q8。准确率报告和训练曲线放入自学补充。 | `4285d25` | 2 → 2 |
| CS50 Project 0 | 按哈佛的 [Degrees](https://cs50.harvard.edu/ai/projects/0/degrees/) 和 [Tic-Tac-Toe](https://cs50.harvard.edu/ai/projects/0/tictactoe/#understanding) 说明，Degrees 从命令行运行，Tic-Tac-Toe 补全 `tictactoe.py` 后用 `python runner.py` 启动官方提供的图形界面对弈。 | `0cd1152` | 2 → 2 |
| Stanford 讲师姓名 | 据[讲师主页](https://ai.stanford.edu/~tengyuma/)更正为马腾宇，覆盖 CS229 中文正文与指南、CS229M 中文正文三处实际渲染结果。 | `5026719` | 3 → 3 |
| CS229M 课程术语 | 对照 [STATS 214 / CS229M](https://web.stanford.edu/class/stats214/) 的课程主题，将中文主题列表和第 7 周标题统一为“多臂老虎机”，与当周正文一致。 | `8b44aab` | 1 → 1 |

八项回归均在修前失败、修后通过。`tests/seo.test.ts` 经 `loadCourse` 核对项目段落与周计划，`tests/seo-home-links.test.tsx` 渲染详情页后核对姓名。伯克利的本地评测命令按公开起始包核对，本次执行的是本站测试。

- 串行检查全部通过。`npm run test:seo` 202/202，`npm run test:ui` 30/30，`./node_modules/.bin/tsc --noEmit` 与 `npm run lint` 均退出 0。`NEXT_TELEMETRY_DISABLED=1 npm run build` 编译并生成 445/445 页。构建仍有既有的 Next.js `middleware` 弃用提示。
- 正文提交后运行 `npm run data:generate`，构建再生成后结果一致。296 个修订条目中只更新本轮涉及的 6 个正文条目的哈希和时间，`lastModified` 与各页最近一次正文提交匹配。148 条搜索索引和分类路由文件逐字节不变。
- 复核原范围 24 个静态详情页的唯一 H1、SEO 与社交元数据、canonical、语言互链、Course/WebPage/FAQ 结构化数据、核对日期、旧自述清理和站点地图 `lastmod`。在 6 个返工页面的构建 HTML 中核对本轮项目指引、指南姓名和课程术语。公开构建产物中未检出内部核验文档文件名。

## 第三轮评审返工（2026-12-21）

本轮从评审版本 `29895a3631cc69dea470e8d2b8fc1db49974a426` 开始，沿用 PR #11。三项问题都来自 Markdown 正文。`getCourseContent` 读取对应语言的源文件，`loadCourse` 组装详情页数据，再由 `markdownToHTML` 和 `MDXRenderer` 渲染。仅修正下列正文并补对应回归。

| 条目 | 修正与核对依据 | 提交 | 修前失败 → 修后通过 |
| --- | --- | --- | --- |
| Data 100 A1 | 明确保存 notebook 后导出 ZIP 并提交 Pensive Coding 作业，核对自动提交的书面答案 PDF。两张手绘图 `q1bii`、`q1cii` 合成 PDF 后另交 Project A1 Plot Sketch。核对 [A1 notebook](https://github.com/DS-100/fa26-student/blob/b3cf1636a64b7a563e10f1509923cce9a27c32ab/proj/projA1/projA1.ipynb) 的对应题目和 Submission。 | `bb00084` | 2 → 2 |
| Data 100 A2 | 将 `q5f` 生成的 CSV 另交 Project A2 Test Set Predictions。自学保留公开测试和有标签数据的交叉验证，正式测试集 RMSE 在 Pensive 查看。核对 [A2 notebook](https://github.com/DS-100/fa26-student/blob/b3cf1636a64b7a563e10f1509923cce9a27c32ab/proj/projA2/projA2.ipynb) 的 Question 5 和 Submission。 | `12f9ec7` | 2 → 2 |
| Data 100 B 的交付物 | 项目清单与第 12 周均列出 notebook 和 `q8b` CSV，并说明 CSV 另交 Project B Test Set Predictions。区分本地交叉验证与 Pensive 的正式测试集准确率。核对 [B notebook](https://github.com/DS-100/fa26-student/blob/b3cf1636a64b7a563e10f1509923cce9a27c32ab/proj/projB/projB.ipynb) 的 Question 8 和 Submission。 | `e44a5c7` | 2 → 2 |
| Data 100 B 的模型限制 | 双语步骤明确只允许训练逻辑回归模型。核对同一份 B notebook 的 Question 7。 | `dcd9790` | 2 → 2 |
| CS229 第 1、6 周 | 查阅 [Stanford 主讲义](https://cs229.stanford.edu/main_notes.pdf) 2026-08-23 版第 1、8 章（纸面第 9–20、115–136 页），未找到周计划所指的题集。删除对应习题交付，保留参数容差、学习曲线、欠拟合到过拟合的曲线与证明提纲。 | `0b5c9e2` | 2 → 2 |
| STAT8201 课程范围 | 对照 [Spring 2019 快照](https://web.archive.org/web/20250116194940/http://stat.columbia.edu/~cunningham/teaching/GR8201/) 的 Course Description 和阅读安排，重写双语首段。用 VAE、GAN、结构化隐变量与 Wasserstein GAN 阅读讨论隐变量的不确定性和对抗训练问题。保留归档来源、学期和课程形式。 | `eda04e5` | 2 → 2 |

- 12 个新增回归在返工前的正文上全部失败，修正后分项通过。测试经 `loadCourse` 检查双语项目段落和周计划，也核对讨论班的归档链接。验证使用公开 notebook，未向 Pensive 提交或获取受限测试集分数。
- 串行全量检查通过。`npm run test:seo` 214/214，`npm run test:ui` 30/30，`./node_modules/.bin/tsc --noEmit` 和 `npm run lint` 均退出 0。运行 `NEXT_TELEMETRY_DISABLED=1 npm run build` 成功生成 445/445 页，保留既有的 Next.js `middleware` 弃用提示。
- 正文提交后运行 `npm run data:generate`。构建再次生成，结果一致。296 条修订中仅六个双语正文条目的哈希与时间更新，均与正文和提交记录匹配。148 条搜索索引与分类路由文件逐字节未变。
- 复核原验收范围内全部 24 个详情页的构建 HTML，核对 H1、SEO 与社交元数据、canonical、语言互链、Course/WebPage/FAQ 结构化数据、核对日期、旧自述清理及站点地图 `lastmod`。六个返工页面均渲染了更新后的指引，前两轮修正仍可见。公开产物未检出内部核验记录。

## 第四轮评审返工（2026-12-21）

本轮从评审版本 `e22dd60432acdcbfcdd9e26f196b52a029c0f6f6` 开始，沿用 PR #11。完整复审仍从 `5852ac343ad65b4770442e432fa8a147c4858d91` 起算，涵盖原卡 12 对双语页。本轮仅修正 CS188 两份 Markdown 并补对应回归。

| 条目 | 根因、修正与依据 | 提交 | 修前失败 → 修后通过 |
| --- | --- | --- | --- |
| CS188 先修 | 速览与 Course JSON-LD 共用 `loadCourse` 提取的先修字段。按[课程政策的 Prerequisites](https://inst.eecs.berkeley.edu/~cs188/fa26/policies/#prerequisites)补全两组替代路径。三门 CS 课程都修过属于推荐背景，另在正文说明。双语渲染测试检查速览与 `coursePrerequisites` 一致。 | `5480cb1` | 2 → 2 |
| CS188 课程日历 | 原活动日历没有 Slides 入口。将材料段和资源区的链接都指向[官网课程日历](https://inst.eecs.berkeley.edu/~cs188/fa26/#course-calendar)。核对了该页面锚点和 26 个 Slides 入口。双语渲染测试检查两个链接及旧链接移除。 | `e3c8873` | 2 → 2 |
| CS188 Project 1 | 原检查把所有算法都纳入最优性验收。按[项目说明](https://inst.eecs.berkeley.edu/~cs188/fa26/projects/proj1/)区分 DFS 的合法到达与路径代价、等步代价下 BFS 的最少步数、非负代价下 UCS 的最低总代价及一致启发式下 A* 图搜索的最优性。Q8 允许合法的次优路线。保留本地评测和扩展节点检查。使用官方起始包中的 `mediumMaze.lay` 与 `getSuccessors` 默认顺序复算，DFS 为 130 步，BFS 为 68 步。 | `ab34df0` | 2 → 2 |

- 三组双语回归在修前各失败 2 项，在对应修复后各通过 2 项。串行全量检查通过。`npm run test:seo` 220/220，`npm run test:ui` 30/30，`./node_modules/.bin/tsc --noEmit` 和 `npm run lint` 均退出 0。`NEXT_TELEMETRY_DISABLED=1 npm run build` 编译成功并生成 445/445 页，仍有既有的 Next.js `middleware` 弃用提示。
- 正文提交后运行 `npm run data:generate`，构建时再次生成。296 条修订中仅 CS188 双语条目的哈希和时间更新，分别与正文 SHA-256 及最近一次正文提交时间 `2026-12-21T03:21:46.000Z` 一致。148 条搜索索引中仅 CS188 的 `description` 和 `descriptionEn` 正文摘录更新，英文摘录仍按已有长度规则截取。完整双语课程摘要未变，与详情页 SEO 描述一致。`catalog-routes.json` 逐字节不变。
- 复核原范围 24 个静态详情页的 H1、SEO 与社交元数据、canonical、语言互链、Course/WebPage/FAQ 结构化数据、核对日期、旧自述清理和站点地图 `lastmod`。在两版 CS188 构建页核对速览与 `coursePrerequisites`、两处日历链接及 Project 1 判据。前三轮的修正在构建页保留。直接调用两种语言的目录 API 处理函数，均返回 200 和 148 条课程并覆盖原 12 个路径，CS188 搜索返回 200 且摘要与目录一致。公开产物中未检出内部核验记录。

## 第五轮评审返工（2026-12-21）

本轮从评审版本 `945a4628901c00c516f6e4df787d419cfb6d39f0` 开始，沿用 PR #11。完整复审基线仍为 `5852ac343ad65b4770442e432fa8a147c4858d91`，覆盖原卡 12 对双语页。

| 条目 | 根因、修正与依据 | 提交 | 修前失败 → 修后通过 |
| --- | --- | --- | --- |
| CS229M 中文标题 | “不需要教材”未命中 `courseFacts.ts` 的资源不可用规则。将资源字段改为“无指定教材”。由 `loadCourse` 解析后，`getCourseSeo` 生成的 title、Open Graph、Twitter、WebPage JSON-LD 均不再列出教材，原视频入口保留。 | `384fedb` | 1 → 1 |
| STAT8201 中文标题 | “归档页面未列出教材”同样未命中该规则。改为“无，归档页未列出教材”，保留归档说明。四处标题均不再列出教材。两门课程均未改解析器或 SEO 生成逻辑。 | `acd03d9` | 1 → 1 |
| CS50 Crossword | [官方起始包](https://cdn.cs50.net/ai/2023/x/projects/3/crossword.zip)包含脚本、谜题数据和字体。按[官方 Testing](https://cs50.harvard.edu/ai/projects/3/crossword/#testing)区分本地 `python generate.py data/structure1.txt data/words1.txt` 和另行安装后可选运行的 `check50 ai50/projects/2024/x/crossword`。保留交叉字母、填满槽位、用词唯一和词表约束。 | `ab7c904` | 2 → 2 |
| CS188 第 1 周 | [Fall 2026 第 5 讲第 24 页](https://inst.eecs.berkeley.edu/~cs188/fa26/assets/lectures/cs188-fa26-lec05.pdf#page=24)开始讲局部搜索，双语周计划据此扩至第 1–5 讲。 | `e64914d` | 2 → 2 |
| CMU 10-708 第 2、3 周 | [Spring 2019 讲次表](https://sailinglab.github.io/pgm-spring-2019/lectures/)将部分观测贝叶斯网络和 EM 列在第 6 讲，无向图模型最大似然列在第 7 讲。双语第 2 周改为第 5–6 讲，第 3 周改为第 7–10 讲。 | `4d075d8` | 2 → 2 |

- 新增 8 项回归，分别验证课程详情页的四类中文标题和资源说明，以及双语项目检查和周计划。修前全部失败，修后全部通过。Crossword 命令按官方说明和起始包核对，本站验证未执行课程的远程 `check50`。
- 正文提交后串行运行 `npm run data:generate`、`npm run test:seo`、`npm run test:ui`、`./node_modules/.bin/tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。SEO 228/228，UI 30/30，类型和 lint 均退出 0，构建生成 445/445 页。构建保留既有的 Next.js `middleware` 弃用提示。
- 生成结果含 296 条修订，只有本轮改动的 8 页更新。逐页核对了正文哈希和最新正文提交时间 `2026-12-21T04:20:58.000Z`。148 条搜索索引和目录路由文件逐字节不变。
- 复核原范围 24 个静态详情页的 H1、SEO 与社交元数据、canonical、语言互链、Course/WebPage/FAQ 结构化数据、核对日期、旧自述清理和站点地图 `lastmod`。8 个返工页均渲染本轮修正，前四轮已核实的修改保留。两种语言的目录 API 均返回 200 和 148 条课程，原范围 12 个摘要均与课程数据一致。每种语言各抽查 10 条搜索，均命中预期课程且摘要与目录一致。公开产物未检出本核验记录。

## 第六轮复审返工（2026-12-21）

PR #11，本轮起点 `40ca137ac14a3b14f0f7a6254f4794de65f0e10f`。完整复审仍从 `5852ac343ad65b4770442e432fa8a147c4858d91` 起算，覆盖原 12 对双语页及前五轮修复。两项问题都源于课程简介的先修字段，同一字段用于课程速览、先修 FAQ 和 Course JSON-LD。仅修改这两个字段的双语正文，通用模板与解析器保持不变。

| 问题 | 正文与回归提交 | 修正依据与结果 | 定向回归通过数（修前 → 修后） |
| --- | --- | --- | --- |
| STA4273 将贝叶斯推断和强化学习列作先修 | `e78bac6` | [Winter 2021 大纲第 2 页](https://www.cs.toronto.edu/~cmaddis/courses/sta4273_w21/syllabus.pdf#page=2)区分硬性要求与建议背景。双语明确无硬性先修，强烈建议修过机器学习并具备扎实的线性代数、多元微积分、概率和编程基础。 | 0/2 → 2/2 |
| STAT8201 将图模型列作先修并遗漏编程要求 | `26d1e0b` | [Spring 2019 归档](https://web.archive.org/web/20250116194940/http://stat.columbia.edu/~cunningham/teaching/GR8201/)的 Prerequisites 与正文详述一致。双语写明概率机器学习（FoGM 或以上）、深度学习（AML 或以上），以及使用 Python 和机器学习库编程。 | 0/2 → 2/2 |

- `tests/seo-home-links.test.tsx` 新增四项实际课程页面渲染回归。各自用旧正文复现速览字段错误，修后验证速览、可见 FAQ 与 `Course.coursePrerequisites` 和 `FAQPage` JSON-LD 一致。
- 正文提交后串行运行 `npm run data:generate`、`npm run test:seo`、`npm run test:ui`、`./node_modules/.bin/tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。SEO 232/232、UI 30/30，类型检查与 lint 退出 0，生成 445/445 个静态页。构建仍提示既有的 Next.js `middleware` 弃用。
- 296 条修订中仅四个本轮正文的哈希与时间改变。四页站点地图 `lastmod` 与最新正文提交一致，STA4273 为 `2026-12-21T05:01:43.000Z`，STAT8201 为 `2026-12-21T05:02:48.000Z`。148 条搜索索引中仅两门课的双语 `description` / `descriptionEn` 更新，显示用摘要与目录路由保持不变。
- 静态产物复核覆盖原范围 24 页的 H1、SEO 与社交元数据、canonical、语言互链、Course/WebPage/FAQ JSON-LD、核对日期、旧自述清理、站点地图及前轮返工断言。本轮四页逐一核对速览、可见 FAQ、Course 和 FAQPage JSON-LD。两种语言的目录 API 各返回 148 条，范围内 12 条摘要与课程数据一致。每种语言各抽查 10 次搜索，均命中预期课程且与目录一致。公开产物未检出本核验记录。

## 第七轮复审返工（2026-12-21）

沿用 PR #11，本轮起点 `ecbb757241fe9a5328ce183e9865c64201e5ba63`。完整复审仍从 `5852ac343ad65b4770442e432fa8a147c4858d91` 起算，覆盖原 12 对双语页与历轮修复。以[斯坦福 Fall 2021 教学安排的公开文本](https://docs.google.com/document/d/1fQZOsMzsIjdFOmq34Yv2w1Feq0HkNJP3JKx7f4vQgHE/export?format=txt)核对，本轮仅改 CS229M 双语正文及其回归、派生数据和内部记录。

| 问题 | 正文与回归提交 | 修正依据与结果 | 定向回归通过数（修前 → 修后） |
| --- | --- | --- | --- |
| CS229M 先修缺少数学基础，并误列深度学习 | `d398554` | 第 2 节列出微积分、线性代数、概率和机器学习，EE364A 与 CS168 仅为建议。修正的先修字段经 `loadCourse` 供速览、可见 FAQ、`Course.coursePrerequisites` 与 `FAQPage` JSON-LD 使用，四处一致。 | 0/2 → 2/2 |
| CS229M 遗漏官方评阅与项目考核 | `283794a` | 按第 4 节写明作业与评阅或项目各占 50%。项目步骤和第 8 周覆盖同主题双论文评阅（最多 8 页）与单篇评阅加同主题小项目（合交一份 8 页报告）。按第 7、8 节区分公开教学安排与选课学生使用的 Ed、Gradescope。保留单独标注的自拟理论项目。 | 0/2 → 2/2 |

- 两个正文提交完成后串行运行 `npm run data:generate`、`npm run test:seo`、`npm run test:ui`、`./node_modules/.bin/tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。SEO 236/236、UI 30/30，类型检查与 lint 退出 0，构建生成 445/445 个静态页。构建仍提示既有的 Next.js `middleware` 弃用。
- 296 条修订中仅 CS229M 双语页更新，两页正文哈希与源文件匹配，站点地图 `lastmod` 均为最新正文提交时间 `2026-12-21T05:49:12.000Z`。148 条搜索索引中仅 CS229M 的 `description` 与 `descriptionEn` 更新，显示用摘要与目录路由保持不变。
- 复核原范围 24 个静态详情页的 H1、SEO 与社交元数据、canonical、语言互链、Course/WebPage/FAQ JSON-LD、核对日期、旧自述清理及站点地图。保留对前轮修复的断言，并在本轮两个构建页逐一核实先修字段、可见 FAQ、两类 JSON-LD、评分比例、两种报告格式和第 8 周产出。两种语言的目录 API 均返回 148 条，范围内各 12 条摘要与课程数据一致。每种语言各抽查 10 次搜索，命中预期课程且与目录一致。公开产物未检出本核验记录。

## 第八轮复审返工（2026-12-21）

沿用 PR #11。本轮从 `675ed4226db9ed6aa1253e5c6002a78f362d37f3` 起，完整复审仍从 `5852ac343ad65b4770442e432fa8a147c4858d91` 起算，覆盖原 12 对双语页和历轮修复。

- 第六轮修正先修要求后，中文索引的 `description` 在课程网址中的 `sta4273` 之前截断。搜索 API 使用生成索引，两种语言均匹配双语摘要，现有匹配字段不含路径或 ID。提交 `3b2faa1` 将中文简介首句的课程号写为 `STA4273`，经生成脚本进入索引的中文 `summary`。H1、双语先修要求、英文正文、解析器与检索逻辑均保持不变。
- `tests/seo.test.ts` 直接调用搜索 API 的 GET 处理器，验证两种拼写在两个 locale 下均返回 200，并命中 `advanced-machine-learning/STA4273`。修前两种语言的 `STA4273` 均返回 200 和 0 条结果，`STA 4273` 均可命中。重生成后 4 项全部通过，带空格的写法保持可搜。
- 正文提交后串行运行 `npm run data:generate`、`npm run test:seo`、`npm run test:ui`、`./node_modules/.bin/tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。SEO 240/240，UI 30/30，类型与 lint 退出 0，静态生成 445/445。构建保留既有的 Next.js `middleware` 弃用提示。
- 148 条搜索索引中仅中文 STA4273 的 `summary` 变化。296 条修订中仅同页的正文哈希与时间更新，站点地图 `lastmod` 对应正文提交时间 `2026-12-21T06:32:29.000Z`。目录路由文件逐字节不变。
- 复核原范围 24 个静态详情页的标题、SEO 与社交元数据、canonical、语言互链、Course/WebPage/FAQ JSON-LD、核对日期、旧自述清理、站点地图及前轮返工断言。STA4273 保留原 H1，双语速览、FAQ 与结构化数据中的先修口径一致。两种语言的目录 API 各返回 148 条，范围内各 12 条摘要与详情页数据一致，每种语言各抽查 12 次搜索且均命中预期课程。公开产物未检出本核验记录。

## 第九轮复审返工（2026-12-21）

沿用 PR #11。本轮从 `6c39b22c2663d9cf340e5b90f6491aae0e838004` 起，完整复审仍以 `5852ac343ad65b4770442e432fa8a147c4858d91` 为基线，覆盖原 12 对双语页和历轮修复。

- `4913b6d` 合入 `main` 的 `e60fed00a93adde377ed6108c0d8c77eb2db4610`。合入前在本地复现 `tests/seo.test.ts` 导入区冲突。解决时保留 `unified`、`rehypeParse`、`Root`、`RootContent`、`NextRequest` 和两侧全部测试。合入后确认 `main` 是当前分支的祖先，另一张卡的工具文章、测试和内部记录与 `main` 一致。
- `3c41b3c` 修正 CS50 双语 Project 0 和第 0 周产出。核对[官方 Degrees](https://cs50.harvard.edu/ai/projects/0/degrees/)和[官方 Tic-Tac-Toe](https://cs50.harvard.edu/ai/projects/0/tictactoe/)的说明及起始 ZIP，两份 ZIP 均无测试文件。正文给出本地 `python degrees.py small` 和 `python runner.py`，分别验收最短路径与对弈结果。另行安装 check50 后可选跑两个官方检查。第 0 周交路径和对弈记录。扩展后的双语回归覆盖上述检查方法与周产出，旧正文 0/2，修正后 2/2。本站验证核对了官方命令，未执行远程 `check50`。
- 正文提交后串行运行 `npm run data:generate`、`npm run test:seo`、`npm run test:ui`、`./node_modules/.bin/tsc --noEmit`、`npm run lint` 和 `NEXT_TELEMETRY_DISABLED=1 npm run build`。SEO 261/261，UI 30/30，类型检查和 lint 退出 0，静态生成 445/445。构建仍有既有的 Next.js `middleware` 弃用提示。
- 296 条生成修订中，双语 CS50 的哈希匹配最新正文，站点地图 `lastmod` 均为 `2026-12-21T07:03:34.000Z`。28 条工具文章仅更新修订时间，生成器取 `main` 上合并后的正文提交时间 `2026-12-21T01:13:00.000Z`，正文哈希均相同。148 条搜索索引和目录路由文件与合入提交逐字节一致，构建再次生成的三个文件与手动生成结果一致。
- 复核原范围 24 个静态详情页及两个 CS50 构建页的 Project 0 检查方法和周产出。两种语言的目录 API 各返回 148 条，范围内各 12 条摘要与详情页数据一致。每种语言各抽查 12 次搜索，均命中预期课程，包含 `STA4273` 和 `STA 4273` 在两个语言下的四项命中。公开产物未检出本核验记录。

## 回滚

回滚本卡时仅撤销该 PR 中的 24 个目标 Markdown、`src/data/course-guides.ts` 中 CS229/roadmap 条目、对应测试与本说明，并基于回滚后的正文重新运行 `npm run data:generate` 核对 `course-revisions.json` 与 `course-search-index.json`；不改动其他卡片及 `catalog-routes.json`。
