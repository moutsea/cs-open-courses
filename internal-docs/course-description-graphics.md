# 计算机图形学双语课程简介重写（C10）

2026-12-21 实施。Kandev 卡 `1e21fa70-c0a3-431d-9ae2-faba0080e589`（C10，`csopencourses-seo-20261217-04-graphics`）。基线为本分支起点与本地 `origin/main` `f1f8cb23e8bb1da2aeb65b535d713d4af000ca74`，已包含 C09（`9214b634-2b5d-40ae-a15b-0e9c1e03e24a`）的合并提交 PR #12；任务说明 2026-12-21 04:29 已解除对 C09 的等待要求，本卡按独立原子卡开发、验证和交付，未修改其他卡片范围。

本卡为单卡单 PR，分支 `feature/1e21fa70-c0a3-431d-9-pgr`，目标分支 `main`。合并与部署由「部署与验收」流程处理，本卡不建集成分支，不等待父卡统一发布。每个提交信息均带本卡号 `[1e21fa70]`。

实现提交：

- 正文、指南、测试与本说明初稿：`1e7a03cd267d267890fbeed3f1b7b9fe0fbda447`
- 派生数据：`d415434554fc2eebb4fcc2b20ea63de9040c5158`
- 首次验证记录：`d2bbc7c833a97d5240eb333eb8168b8d7beed30d`
- 合并最新 `main`（`b191994d4dc933eaf912c0849b5ca2e8432825d9`，含 C11 PR #14）：`f534665e678ca482374f6df5a7f6ef21a78fa0ed`；`tests/seo.test.ts` 尾部冲突保留本卡与 C11 两侧全部用例及本卡 `courseCatalog` 导入，`course-guides.ts` 与派生数据保留两卡内容。
- 本次验证记录补记提交见本文件后续提交，最终 head 见 PR。

## 交付范围

仅修改 `course-content/{en,zh}/` 下 `computer-graphics/` 的 6 对双语页、同路径既有指南 `computer-graphics/GAMES101`、`tests/seo.test.ts` 的针对性回归、`src/data/generated/` 派生数据与本说明。范围外未改：其他目录课程、共享分类指南与 FAQ（`src/data/category-guides.ts`）、页面模板、解析器、标题策略、自动更新流程、`src/data/course-videos.json`。

| 路径 | 英文正文 | 中文正文 | 本次处理概要 |
| --- | --- | --- | --- |
| `computer-graphics/15462` | 重写 | 重写 | 对齐 Fall 2026 当前 15-362/662 学期（Oscar Dadfar，周二/周四 12:30–1:50，DH A302）；保留 15-462 旧域名与 Fall 2022 归档；补齐 A0–A5、Scotty3D 构建与测试命令、评分比例；先修更新为 15-213/18-213、21-259、21-240/241 或 18-202 及向量微积分/线代/C++；保留 3 本补充教材、YouTube/Bilibili 资源与角色 |
| `computer-graphics/CS148` | 重写 | 重写 | 对齐 Fall 2026 官网（Ron Fedkiw，周二/周四 12:00–13:20，NVIDIA Auditorium，可全程远程）；补先修 CS 107/MATH 51/Python；写明 50% 作业 + 50% 期末项目、无考试、A+ Mastery Points、8 次作业与 1 个期末项目、Zoom 现场演示与抽问、双人合作规则、不迟交/不延期；说明 Canvas/Panopto 限制，课程视频标公开不可用 |
| `computer-graphics/GAMES101` | 重写 | 重写 | 对齐 2020 春季固定版（闫令琪，22 讲，8 次编程作业 + 1 次期末大作业，无考试）；核对先修为线代/微积分/算法与数据结构/C++；补齐作业 0–8 与期末选题归档的步骤、检查与避坑；保留 B 站/官网/教材/BBS 与 @ysj1173886760 署名；更新同路径既有指南 |
| `computer-graphics/GAMES103` | 重写 | 重写 | 对齐 2021 版（王华民/Huamin Wang，OSU 与 Style3D，12 讲，2021-11 至 2022-01）；先修更新为线代/微积分/编程能力（C/C++/C#/JavaScript）/基础图形学，注明大学物理有帮助；补齐 4 个 Unity/C# 实验（Angry Bunny、Cloth Simulation、Bouncy House、Pool Ripples）及附加题、截止日期、环境与检查；保留官方页面、PPT、B 站、作业链接与 @indevn 署名 |
| `computer-graphics/GAMES202` | 重写 | 重写 | 对齐 2021 春季（闫令琪，15 讲，5 次小作业 + 1 次大作业，另有可选作业 0）；先修更新为 GAMES101/同等课程 + 微积分，GLSL/HLSL 与 C++ 有帮助；编程语言更新为 C++、GLSL/JavaScript（WebGL）；补齐作业 0–5（阴影/PRT/SSR/Kulla-Conty/时域降噪）环境、检查与避坑；说明期末大作业公开细则缺失，按自拟项目标注 |
| `computer-graphics/USTC ComputerGraphics` | 重写 | 重写 | 对齐 2020 春夏学期（刘利刚，课程号 00106501，24 讲 + 附加课，50%/20%/30% 评分）；保留先修与教材参考信息；补齐作业 0–9（C++ 热身、MiniDraw、图像变形、泊松编辑、极小曲面/参数化、ARAP、质点弹簧、Taichi、着色器、路径追踪）与期末项目的步骤/检查/避坑；保留 UEngine 失修提示、GAMES102 Utopia 建议与全部原始 URL；清理 B 站链接跟踪参数并保留路径 |

所有页面保留原 H1、原路径、原语言互链与 canonical 生成逻辑、原元数据区 H2 标题及资源区 H2 标题（`Descriptions`/`Course Introduction`/`课程简介`、`Course Resources`/`课程资源`，以及 GAMES101/GAMES103 的 `Resource Summary`/`资源汇总`）；仅新增说明性 H2/H3 与每周计划 H3。

## 对照来源、版本、访问与核对日期

上游底本：README 署名的 [cs-self-learning](https://github.com/pkuflyingpig/cs-self-learning/) 仓库 `docs/计算机图形学/` 同名 12 个中英文文件（2026-12-21 从 `master` 获取核对）。基线仓库相较上游已有少量更新（如 CMU 的 Spring 2026 说明），本次按 2026-12-21 一手来源重新核对并保留来源与署名。

| 路径 | 一手来源与核对版本（2026-12-21） | 实际核对方式 / 限制 | 受限入口与访问说明 |
| --- | --- | --- | --- |
| `15462` | 官方 `https://15362.courses.cs.cmu.edu/fall2026/`、`/fall2026/courseinfo`、Fall 2026 第 1 讲 slides、`https://15462.courses.cs.cmu.edu/fall2022/`；公开仓库 `https://github.com/CMU-Graphics/Scotty3D` 的 README 与 A0–A5 规格（A5.md 最近更新 2026-11-10） | 本环境直连 `15362/15462.courses.cs.cmu.edu` 超时，通过公开搜索索引到的官方 Fall 2026 页面与 slides 片段核对当前学期/教师/时间地点/评分（55% assignments、7.5% writtens、35% exams、2.5% participation；A0 5%、A1–A4 各 10%、A5 10%），并直接抓取 GitHub 公开 README 与 A0–A5 规格核对步骤、测试命令与提交物 | 官网、课程表、mini-homework 说明与公开规格可读；Piazza、Gradescope、私有 Scotty3D 仓库与 2026 秋季课堂录像需 CMU 权限；YouTube 为往期公开录像 |
| `CS148` | `https://web.stanford.edu/class/cs148/index.html`、`/lectures.html`、`/assignments.html`（Fall 2026，Ron Fedkiw；页尾链接 Summer 2026 归档） | 三个页面均在 2026-12-21 实际抓取核对：先修 CS 107/MATH 51/Python、50% HW + 50% Final Project、无考试、Mastery Points、8 次作业与 1 个期末项目、Zoom 现场演示与抽问、双人合作与迟交/延期规则、Blender 显卡要求与教材版本 | 课程主页、讲义 PDF、作业说明公开；直播/录像仅通过 Canvas/Panopto 向 Stanford SUNet 开放，Ed 问答与 Canvas 需选课，Zoom 评分仅限选课学生；因此 `Course Videos` 保持公开不可用标记 |
| `GAMES101` | `https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html`；BBS `http://games-cn.org/forums/topic/allhw/` 与作业 0–8 发布/更正帖；作业 ZIP/PDF 0、1、2、4、5、6、7、8；`Final_Project.pdf`（2020-04-14） | 课程页与 BBS 页面实际抓取，作业 0/1/2/4/5/6/7/8 归档下载并提取 PDF 文本核对任务与检查；作业 3 的 UCSB PDF 链接返回 HTTP 404，BBS 更正帖的清华云盘替换链接也返回 404，作业 3 主题（Blinn-Phong、纹理、bump/displacement）由课程安排与公开镜像材料交叉核对；`Final_Project.pdf` 下载中途超时，但已取得发布日期与多重重要性采样等选题片段 | 录像（B 站/官网）、课件与 BBS 归档公开；作业 3 的官方起始包在核对时不可下载；复审时 SmartChair 链接返回 HTTP 500，官方提交与批改已关闭；原始 Ubuntu 18.04 虚拟机为旧环境 |
| `GAMES103` | `http://games-cn.org/games103/`、`https://games-cn.org/games103-slides/`、`http://games103.games-cn.org/` 与 HW1–HW4 页面/`lab1.pdf`–`lab4.pdf`；`https://github.com/games-webinar/GAMES103`；非官方 `https://github.com/indevn/GAMES103` | 课程页、slides 页、作业页与四份 lab PDF 均在 2026-12-21 实际抓取并提取文本，核对先修、12 讲主题、四个 Unity 实验任务、参数（21×21 布料、半径 2.7、阻尼 0.996/rate 0.005 等）、提交物与归档截止日期（2021-12-06、2021-12-20、2022-01-03、2022-01-17）；indevn 仓库 README 核对学习资料与参考实现来源 | 课程页、slides 列表、B 站录像、作业 PDF 与 Unity 包链接公开；阿里云盘 PPT 可能需要账号；2021 SmartChair/CES-Alpha 提交窗口已过；官方 BBS 小程序为历史讨论入口 |
| `GAMES202` | `https://sites.cs.ucsb.edu/~lingqi/teaching/games202.html`；BBS `games202zuoyehuizong` 与作业 0–5 发布帖；`GAMES202_HW0.pdf`–`HW3.pdf`；HW4/HW5 PDF 与 HW5 工程包（BBS 链接及公开镜像 `KillerAery/GAMES-202-Homework` 交叉核对） | 课程页、BBS 汇总与作业帖实际抓取；HW0–HW3 PDF 从 UCSB 官网下载并提取文本；HW4/HW5 PDF 从公开镜像/发布链接核对标题、任务、评分与截止日期；HW5 工程包部分下载并解压核对 `assignment.pdf`、`src/denoiser.*`、`image2video.sh`；HW5 的百度云输入数据未下载 | 官网、BBS、PDF 与多数框架公开；作业 5 数据在带提取码的百度云；SmartChair 提交与反馈关闭；官方页面未给出期末大作业公开细则 |
| `USTC ComputerGraphics` | `http://staff.ustc.edu.cn/~lgliu/Courses/ComputerGraphics_2020_spring-summer/default.htm`；`https://github.com/Ubpa/USTC_CG` 及其 `Homeworks/README.md` 与各次作业 README | 课程页与 Ubpa 仓库 README/各作业 README 均在 2026-12-21 实际抓取，核对课程号 00106501、3 学分、24 讲 + 附加课、先修、评分 50%/20%/30%、9 次作业 + 热身 + 期末项目、依赖（Qt/OpenGL/OpenCV/Eigen/Tetgen/Taichi）、各次作业任务与提交物；官方页面明确说明 UEngine 框架失修并建议 GAMES102 Utopia | 课程主页归档、B 站录像、`rec.ustc.edu.cn` 分享与 GitHub 作业仓库公开；页面称睿客网无需账号，但访问失败时可重试或换浏览器；原 2020 SmartChair 提交、考试与评分已关闭 |

## 内容与事实核对要点

- **去除亲历口吻与翻译腔：** 删除 GAMES101 “个人感觉/国内相当有名/相信你会和我一样/just as I did”、GAMES103 “excellent resource”、GAMES202 “it's manageable/相信完成了 GAMES101 的同学都有能力”、USTC “Mr. Liu Ligang…I personally feel…看起来更加数学化”、CS148 “比起 GAMES101 浅一些”等旧自述；中英文按课程主词分别组织，不逐句翻译，也不批量套话。
- **保留字段与修正先修：** 15462 先修补全 CMU 课程编号与数学/C++ 要求；CS148 先修改为官方 CS 107、MATH 51、Python；GAMES101 先修补算法与数据结构；GAMES103 先修按官方页面写明编程能力（C/C++/C#/JavaScript）与基础图形学，并说明大学物理有帮助；GAMES202 先修改为 GAMES101 或同等入门课 + 微积分，GLSL/HLSL 与 C++ 为基础更佳，编程语言改为 C++、GLSL/JavaScript（WebGL）；USTC 先修保持微积分/线代/C/C++/数据结构。H1 全部保持原样。
- **资源与署名：** 全部原外部链接保留（CMU 新增 Fall 2026/Spring 2026 与旧 15-462 域名链接，保留 3 本补充教材、Fall 2022 归档、YouTube/Bilibili；CS148 新增 Summer 2026 归档，保留官网/讲义/作业；GAMES101、GAMES103、GAMES202、USTC 保留原官网、视频、教材、作业与 GitHub/资源汇总链接；USTC 仅移除 B 站跟踪参数，路径不变；GAMES103 修正“Unoffical”拼写为“Unofficial”，URL 不变）。保留 `@ysj1173886760`、`@indevn` 署名与 USTC 致谢信息。
- **版本、日期与受限入口：** 6 门课在正文均写明来源、具体学期/版本、`2026-12-21` 核对日期与受限入口；GAMES103、GAMES202 的历史提交窗口与阿里云/百度云限制分别说明；CMU/CS148 的 Gradescope/Canvas/Panopto/私有仓库限制写明。
- **每周计划与项目拆解：** 12 个页面均含 10 周计划，每周固定“主题/练习/可检查产出（Topic/Practice/Checkable output）”；每门课按官方作业或实验列出步骤、检查方法与易错点；GAMES202 期末大作业因公开细则缺失标为自拟项目，其他自学限制以“Self-Study Adaptation/自学者适配”单列，不冒充官方安排。
- **主题区分：** CMU 覆盖渲染、几何、动画、成像四条主线；CS148 以 Blender/成像/光线追踪为主线；GAMES101 覆盖光栅化、几何、光传输与动画四支柱；GAMES103 聚焦物理仿真（刚体、布料、FEM、流体）；GAMES202 聚焦实时渲染与实时降噪；USTC 侧重几何处理、仿真与渲染并含 C++/OpenGL 编程。
- **既有指南：** 仅更新同路径既有 `computer-graphics/GAMES101`，`updatedAt` 改为 `2026-12-21`，中英文 `description` 分别为 143 与 58 字符（≤158、有句末标点、无省略号），先修、步骤、易错点与版本说明同步核对结果；未新增其他路径指南，未改动其他指南。

## 测试与派生数据

在 `tests/seo.test.ts` 追加两项针对性回归：

1. `computer graphics rewrites keep complete metadata, visible content and derived indexes`：对 6 路径 × 2 语言检查核对日期、源文件无联系方式/引流、SEO 标题与完整描述（≤158、句末标点、无省略号）、Course/WebPage/FAQPage JSON-LD、canonical 与 en/zh/x-default 互链、渲染后可见正文无第一人称/旧自述、生成搜索索引摘要与页面一致且无截断、目录 API（`/api/{locale}/courses`）与目录条目覆盖 6 路径、搜索 API 6 组查询命中、GAMES101 指南更新字段与清洁度。
2. `computer graphics pages document verified versions, projects, environments and access limits`：逐路径 × 语言检查 H1、关键版本/作业/环境/访问限制事实、先修字段、≥8 周且每周含主题/练习/可检查产出标记，并核对 15462 教材/视频/官网、CS148 无公开视频、GAMES101/GAMES103/GAMES202/USTC 资源角色与 sameAs。

派生数据由内容提交后执行 `npm run data:generate` 生成，未手改日期或索引。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **R 卡：** `src/lib/markdownProcessor.ts` 仍在中文页面 `## 课程资源` 标题后注入 `liangtangjhz` 推广；本卡 12 个 Markdown 源文件与派生摘要均零命中，但中文构建页仍会出现该共享注入，归 R 处理。
- **F 卡 / 共享文案：** `src/data/category-guides.ts` 中 computer-graphics 分类指南与 FAQ 仍保留旧的 GAMES101/GAMES103 先修口径（如 GAMES103 写“需要大学物理、C#”），共享 FAQ 模板中的第一人称问句与其他目录课程文案亦未在本卡范围内处理，归 F 与对应课程卡。
- **其他课程卡：** 其他目录课程正文中的旧自述与译写由 C01–C12 各卡负责，本卡未触碰。

## 验证结果（2026-12-21）

首次验证基线为 `f1f8cb23e8bb1da2aeb65b535d713d4af000ca74`（内容提交 `1e7a03cd267d267890fbeed3f1b7b9fe0fbda447`，派生数据提交 `d415434554fc2eebb4fcc2b20ea63de9040c5158`），首次 SEO 结果为 334/334。合入最新 `origin/main`（`b191994d4dc933eaf912c0849b5ca2e8432825d9`，PR #14）后的合并提交 `f534665e678ca482374f6df5a7f6ef21a78fa0ed` 上重新串行执行全部检查，以下为合并后最终结果，未并行运行重活；构建前 load average 3.20，MemAvailable 21GiB。

- `npm run test:seo`：退出码 0；`# tests 390`、`# pass 390`、`# fail 0`，`duration_ms 20790.41439`（含本卡新增 2 项回归、C11 安全课程回归及全部既有课程/SEO 断言）。
- `npm run test:gaps`：退出码 0；`# tests 124`、`# pass 124`、`# fail 0`，`duration_ms 1972.699009`。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`，`duration_ms 1793.56237`（无 UI 代码改动，执行作回归确认）。
- `./node_modules/.bin/tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0（`eslint` 无告警输出）。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`✓ Compiled successfully in 4.6s`；`✓ Generating static pages using 19 workers (445/445) in 18.0s`；保留基线已有的 Next.js `middleware` 文件约定弃用提示；构建内嵌的 `data:generate` 未产生额外派生文件差异，构建后 `git status` 干净。
- 派生数据命令与输出：

```text
$ npm run data:generate
> cs-courses@0.1.0 data:generate
> tsx scripts/generate-course-search-index.ts && tsx scripts/generate-course-seo-data.ts

Generated 148 course search entries
Generated SEO routes and 296 course revisions
```

- `src/data/generated/catalog-routes.json` 无 diff；本卡派生提交相对内容提交仅更新 6 路径 × 2 语言的 12 条目标搜索记录与 12 条目标正文修订记录，`lastModified` 均为内容提交时间 `2026-12-21T13:55:37.000Z`；合入 `main` 后再次运行 `npm run data:generate` 无新增 diff，C11 的派生结果原样保留。

### 静态 HTML 与 HTTP 核对

- 静态构建 HTML（`.next/server/app/{en,zh}/course/computer-graphics/` 共 12 页，`STATIC_HTML_CHECKED=12 FAILURES=0`）：每页唯一 H1 与课程 `title` 一致；`<title>` 含对应 SEO 标题及站点后缀；`meta[name=description]`、OG/Twitter 标题与描述、canonical、`en`/`zh`/`x-default` 语言互链与 `getCourseSeo` 一致；描述 ≤158 字符、有句末标点、无省略号；JSON-LD `WebPage.name/description/url/inLanguage`、`Course.name/description/url/sameAs`、`FAQPage.mainEntity` 数量与页面 FAQ 一致；文章可见正文含 `2026-12-21`，无第一人称/旧自述/微信号。
- 站点地图核对：12 个目标路径的英文与中文条目 `lastmod` 均为 `2026-12-21T13:55:37.000Z`，与正文修订记录一致。
- `next start -p 3107` 实际 HTTP 核对（`HTTP_PAGES_CHECKED=12 FAILURES=0`）：12 个目标详情页全部 200；`/courses/computer-graphics` 与 `/zh/courses/computer-graphics` 200 且包含 6 门课程；`/api/en/courses` 与 `/api/zh/courses` 200 且 `computer-graphics` 分类含 6 条目标记录、摘要/描述干净；6 组查询 × 2 语言共 12 次搜索 API 均命中预期路径（`15-362`、`CS148`、`GAMES101`、`GAMES103`、`GAMES202`、`00106501`）；`/api/docs` 与 `/internal-docs/course-description-graphics.md` 均返回 404。
- 内部文档隔离：`public/`、`course-content/`、`src/data/generated/`、`.next/server/`、`.next/static/` 对文件名 `course-description-graphics`、正文标题“计算机图形学双语课程简介重写”与外部标识 `csopencourses-seo-20261217-04-graphics` 均为 0 命中；`src/app` 与构建路由无 `/api/docs`；本文仅位于根目录 `internal-docs/`。

### 公开正文复扫与归属

- 本卡 12 个 Markdown 源文件、课程摘要、SEO 描述、目录、搜索索引与课程 API：英文第一人称、中文“我/咱/笔者/本人/亲测”、旧自述与微信号/引流均为 0 命中；构建 HTML 的文章可见正文中，本卡新增正文与旧自述为 0 命中，中文页的共享渲染器注入见下一项（测试与静态扫描分别核对）。人工排除的误报包括 `@indevn`、`C++`、`SDF`、`SVGF`、`SSAA`、`WebGL` 等领域缩写、URL 与代码标识符；GAMES202 第 8 周标题原拟使用罗马数字 `I`，已改写为 `part 1` 以避免第一人称误报；USTC 两页仅将原 CRLF 行尾统一为 LF，并移除 B 站链接的 `spm_id`/`vd_source` 跟踪参数；GAMES103 链接文字中的拼写 `Unoffical` 更正为 `Unofficial`（URL 未变）。
- **R 卡（共享渲染器）：** 中文构建页在 `## 课程资源` 后仍出现 `添加微信liangtangjhz免费领取互联网大厂面试资料`，来自基线 `src/lib/markdownProcessor.ts`，本卡 12 个源文件与派生摘要零命中，待 R 卡修复。
- **F 卡（共享组件/文案）：** 完整 HTML 中仍可见共享组件的 `My learning`/`我的学习`、`We Also Build`/`我们的其他产品` 与共享 FAQ 模板问句（如 `Where do I find ... assignments and labs?`），不属于课程正文与课程摘要，待 F 卡处理；`src/data/category-guides.ts` 的 computer-graphics 分类指南/FAQ 仍保留旧的 GAMES103 先修口径（大学物理、C#）与 GAMES101 统一 C++ 表述，归共享分类文案卡处理。
- **其他课程卡：** 其他目录课程正文尚未由本卡清理，按各课程卡与最终合入卡安排复扫；本卡未改动其他目录文件。

### 已知核对限制

- CMU `15362/15462.courses.cs.cmu.edu` 在本环境直连超时，Fall 2026 学期信息由公开搜索索引到的官方页面/课堂 slides 片段与直接抓取的公开 GitHub Scotty3D README、A0–A5 规格交叉核对；上线前如需更高保证可在可直连网络复访官网。
- GAMES101 作业 3 的 UCSB PDF 链接与 BBS 更正帖替换链接在核对时返回 404，作业 3 任务由课程安排与公开镜像材料交叉核对；`Final_Project.pdf` 下载中途超时，仅核对已取得的发布日期与选题片段。
- GAMES202 作业 4/5 PDF 来自 BBS 链接与公开镜像，作业 5 的百度云输入数据未下载；GAMES103 的阿里云盘 PPT 未登录下载，Unity 工程包仅核对页面链接与 PDF 要求，未运行 Unity 模拟。
