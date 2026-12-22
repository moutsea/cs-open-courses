# 计算机图形学双语课程简介重写（C10）

2026-12-21 实施。Kandev 卡 `1e21fa70-c0a3-431d-9ae2-faba0080e589`（C10，`csopencourses-seo-20261217-04-graphics`）。基线为本分支起点与本地 `origin/main` `f1f8cb23e8bb1da2aeb65b535d713d4af000ca74`，已包含 C09（`9214b634-2b5d-40ae-a15b-0e9c1e03e24a`）的合并提交 PR #12；任务说明 2026-12-21 04:29 已解除对 C09 的等待要求，本卡按独立原子卡开发、验证和交付，未修改其他卡片范围。

本卡为单卡单 PR，分支 `feature/1e21fa70-c0a3-431d-9-pgr`，目标分支 `main`。合并与部署由「部署与验收」流程处理，本卡不建集成分支，不等待父卡统一发布。每个提交信息均带本卡号 `[1e21fa70]`。

实现提交：

- 正文、指南、测试与本说明初稿：`1e7a03cd267d267890fbeed3f1b7b9fe0fbda447`
- 派生数据：`d415434554fc2eebb4fcc2b20ea63de9040c5158`
- 首次验证记录：`d2bbc7c833a97d5240eb333eb8168b8d7beed30d`
- 合并最新 `main`（`b191994d4dc933eaf912c0849b5ca2e8432825d9`，含 C11 PR #14）：`f534665e678ca482374f6df5a7f6ef21a78fa0ed`；`tests/seo.test.ts` 尾部冲突保留本卡与 C11 两侧全部用例及本卡 `courseCatalog` 导入，`course-guides.ts` 与派生数据保留两卡内容。
- 两轮复审修订及最终验证见下文。原 PR #16 的基线为 `b191994d4dc933eaf912c0849b5ca2e8432825d9`，最终 HEAD 以该 PR 为准。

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

首轮实现时在 `tests/seo.test.ts` 增加两项覆盖完整交付范围的回归。

1. `computer graphics rewrites keep complete metadata, visible content and derived indexes`：对 6 路径 × 2 语言检查核对日期、源文件无联系方式/引流、SEO 标题与完整描述（≤158、句末标点、无省略号）、Course/WebPage/FAQPage JSON-LD、canonical 与 en/zh/x-default 互链、渲染后可见正文无第一人称/旧自述、生成搜索索引摘要与页面一致且无截断、目录 API（`/api/{locale}/courses`）与目录条目覆盖 6 路径、搜索 API 6 组查询命中、GAMES101 指南更新字段与清洁度。
2. `computer graphics pages document verified versions, projects, environments and access limits`：逐路径 × 语言检查 H1、关键版本/作业/环境/访问限制事实、先修字段、≥8 周且每周含主题/练习/可检查产出标记，并核对 15462 教材/视频/官网、CS148 无公开视频、GAMES101/GAMES103/GAMES202/USTC 资源角色与 sameAs。

派生数据由内容提交后执行 `npm run data:generate` 生成，未手改日期或索引。

### 两轮复审修订与最终验证

| 评审项 | 修订提交 | 来源与复核 |
| --- | --- | --- |
| CS148 HW6–8 与期末项目 | `c806f8b` | 按 Stanford Fall 2026 作业页所链讲义核对渲染通道、运动模糊、景深、体渲染、场景原型与 UV。按 `FinalProject.pdf` 第 1、4–5 页列出 Cycles 场景的主图、报告、变视角图、无纹理图和打包的 `.blend` 源文件链接。自拟练习单列。 |
| GAMES103 院校 | `4536164`、`9e8291d` | 按官网王华民简介将英文院校纠正为 Ohio State University，中文正文为俄亥俄州立大学。双语搜索与目录 API 返回纠正后的院校。重新生成的双语院校目录及站点地图均移除 `oregon-state` 路由。共享院校定义保留。 |
| GAMES101 作业 3 与 SmartChair | `34a12b3` | BBS 更正帖指向的清华云盘在核对时返回 404，SmartChair 返回 500。双语正文、资源区和既有指南同步说明限制，并将使用自己的光栅化器标为自学练习。 |
| CS148 HW3–5 | `8889ad5`、`943d9a9` | Fall 2026 HW3 第 6、14 页明确通过 Blender `scene.ray_cast` 求交，补全 SimpleRT Python 脚本，准备六张检查图并现场演示透射。HW4 第 11 页列出 Cycles 材质、布光与构图演示。HW5 第 11 页要求在 SimpleRT 中实现面光源、低差异采样与间接漫反射，检查三张 480 × 480 渲染图与采样代码。双语作业说明、周计划和检查产出同步更新。 |
| GAMES202 作业 5 环境 | `30d2284` | 解压 BBS 官方 `GAMES202-homework5.zip`，核对 `CMakeLists.txt` 的 C++17 `Denoise` 可执行目标及 `src/main.cpp` 的 EXR 输入输出。两种语言均明确 WebGL 框架覆盖作业 0–4，作业 5 使用 CMake/C++17。未运行降噪工程或下载百度云输入数据。 |

五条针对性回归在原 PR 版本 `8f4bd3baa72ec86b33ab7a77b76787fcbf10520f` 上均因对应断言失败，在修复版本上全部通过。另以修复前的派生路由清单复现了 GAMES103 的旧路由断言失败。全量相关验证串行通过，覆盖 SEO 395/395、搜索缺口 124/124、UI 30/30、`tsc --noEmit`、`npm run lint` 和生产构建静态页面 443/443。`npm run data:generate` 生成 148 条搜索记录和 296 条修订记录，构建中再次生成无额外差异。

通过本地 `next start` 核验 12 个详情页、2 个分类页、2 个课程目录 API、12 次搜索和 12 条站点地图更新时间。英文 `/universities/oregon-state` 与中文 `/zh/universities/oregon-state` 均返回 404，且不在目录链接、预渲染清单或站点地图中。`/api/docs` 与本内部文档的公开路径均为 404，公开目录、派生数据及构建产物对本记录的文件名、标题和卡片外部标识均零命中。

最终站点地图上的更新时间与生成的正文修订记录一致。下表时间均为 **2026-12-21 UTC**，每门课的两个语言版本一致。

| 课程 | 英文与中文 `lastmod` |
| --- | --- |
| CMU 15-362/662、USTC 00106501 | `13:55:37Z` |
| Stanford CS148 | `20:06:34Z` |
| GAMES101 | `14:41:33Z` |
| GAMES103 | `14:36:44Z` |
| GAMES202 | `17:07:33Z` |

### 2026-12-22 复审返工与验证

| 评审项 | 修订提交 | 来源与复核 |
| --- | --- | --- |
| CS148 HW2 交付物 | `6fbf1ca` | 核对 Stanford Fall 2026 [HW2 讲义](https://web.stanford.edu/class/cs148/hws/hw2/cs148-hw2.pdf) 第 2–4 页。双语作业段和第 2 周均列出单位立方体 OBJ 与导入演示、脚本和 Blender GUI 各完成四组圆锥变换并比对、参考图与自建模型。移除了误列的三角形渲染和相机投影检查。 |
| CS148 HW1 样例访问和演示 | `5e226fa` | 核对 Stanford Fall 2026 [HW1 讲义](https://web.stanford.edu/class/cs148/hws/cs148-hw1.pdf) 第 9–10 页。匿名访问讲义所链的 Google Drive 样例文件夹返回 302，跳转到 Google 登录。双语作业段和第 1 周补齐 UV 球、Workbench 渲染、Scripting 脚本和场景操作流畅度检查。正式演示需要通过 Stanford 邮箱获取 `DemoFinished.blend`，自制场景仅用于自学替代练习。未登录下载受限样例或代跑 Blender 作业。 |

`tests/seo.test.ts` 的两条新增回归分别在修复前的双语正文上失败。HW2 缺少立方体 OBJ 与导入说明，HW1 缺少样例的 Stanford 邮箱访问说明。修复后两条测试及四个语言子测试全部通过（6/6）。

串行全量验证通过。`npm run test:seo` 为 401/401，`npm run test:gaps` 为 124/124，`npm run test:ui` 为 30/30。`tsc --noEmit`、`npm run lint` 和生产构建均通过，生成静态页面 443/443。构建保留既有的 Next.js `middleware` 弃用提示。

`npm run data:generate` 生成 148 条搜索记录和 296 条修订记录。本轮仅两条 CS148 正文修订记录有变化，构建时再次生成无新增差异。绑定 `localhost` 的 `next start` 核对通过，覆盖 12 个详情页、2 个目录页、2 个目录 API、12 次搜索和 12 条站点地图更新时间。两种语言的 CS148 页面均显示修订后的作业说明和周计划，`lastmod` 均为 `2026-12-22T07:34:11.000Z`。旧 GAMES103 院校路径和内部文档公开路径继续返回 404，公开构建产物未发现本记录。

### 2026-12-22 GAMES101 与 GAMES103 复审返工

| 评审项 | 修订提交 | 来源与复核 |
| --- | --- | --- |
| GAMES101 作业 5–7 | `4129058` | 三份起始工程的 `CMakeLists.txt` 第 6 行均生成 `RayTracing`。双语作业段分别核对 `./RayTracing` 并排除旧大小写。 |
| GAMES101 作业 0 与第 1 周 | `0b8800a` | `pa0.pdf` 第 8 页要求使用齐次坐标将 `(2, 1)` 绕原点逆时针旋转 45° 再平移 `(1, 2)`。`pa0/CMakeLists.txt` 第 7 行生成 `Transformation`。双语作业与周计划补齐程序名称、变换顺序和推算坐标 `(1.70711, 4.12132)`。作业 1 与第 2 周核对 `./Rasterizer -r 20 image.png`。 |
| GAMES103 中文资源汇总 | `b1ed06e` | 对照 cs-self-learning 的 `docs/计算机图形学/GAMES103.md` 第 31 行，改写重复首句并去掉上文重复的仓库介绍。保留 `@indevn` 和原链接，说明如何按讲次查资料及完成实验后如何对照参考实现。 |

三条针对性回归均在修复前触发对应断言失败，修复后全部通过（含双语子测试共 7 项）。验证依据为讲义、归档构建目标、课程正文与渲染页面。未运行课程作业程序。

正文提交后执行 `npm run data:generate`，生成 148 条搜索记录与 296 条课程修订记录。仅 GAMES101 双语和 GAMES103 中文三条修订记录更新，搜索索引与目录路由无差异。生产构建再次生成数据后无新增差异。

串行验证通过。SEO 408/408、搜索 124/124、UI 30/30、类型检查、lint 和生产构建 443/443 均通过。构建沿用既有的 Next.js `middleware` 弃用提示。本地生产 HTTP 核对覆盖六门课的 12 个详情页、2 个目录页、2 个目录 API、12 次搜索及 12 条站点地图更新时间。更新后的 GAMES101 双语 `lastmod` 均为 `2026-12-22T08:25:09.000Z`，GAMES103 中文为 `2026-12-22T08:25:57.000Z`。已复核双语 CS148 HW1/HW2 正文、旧 GAMES103 院校路由与内部文档入口。

### 2026-12-22 CMU 15-462 与 GAMES202 复审返工

- **CMU 15-462 A1/A4**（`af36cf2`）。核对 Scotty3D `7a3dda4` 的 `assignments/writeup-A1.html` 第 26 行和 `assignments/writeup-A4.html` 第 55 行。两个模板在 `assignments/` 中，分别以相对路径读取 `A1-writeup/` 和 `A4-writeup/` 中的素材。双语作业说明现分别给出模板和素材的位置。
- **GAMES202 作业 2**（`f1c2645`）。按官方 `GAMES202_HW2.pdf` 第 2.5 节和第 12 页，将 C++ 离线环境光投影及光传输预计算、WebGL 数据读取、以及 `WebGLRenderer.js` 中的可选实时旋转依次写明。开启旋转后，将旋转后的 `precomputeL` 实时传给着色器。两类必交截图为 `PRT_Unshadowed_*.png` 和 `PRT_Shadowed_*.png`，提高项为 `PRT_InterRef_*.png` 和 `PRT_Rotation_*.gif`。双语第 4 周同步区分必交与提高项。

两组定向回归在改动前均失败，修复后共 6/6 通过（含语言子测试）。验证以课程材料、页面源文件和渲染页面为依据，未运行课程作业程序。合入 `main` 的 `ef99e27`（合并提交 `1323bf2`）后，课程标题使用主线 PR #21 的绝对标题对象，整卡 SEO 测试中的标题断言同步适配。

正文提交后执行 `npm run data:generate`，生成 148 条搜索记录和 296 条修订记录。与合入主线后的版本相比，派生数据仅更新 CMU 15-462 与 GAMES202 双语四条正文修订，`lastModified` 均为 `2026-12-22T09:02:16.000Z`。搜索索引与目录路由无差异，生产构建再次生成后无额外差异。

串行验证中，SEO 441/441、UI 32/32、类型检查、lint 和生产构建 443/443 通过。六门课的 12 个双语详情页均返回 HTTP 200，375px 视口下均可见正文且无横向溢出。核对了本轮四页和前几轮修订的可见正文、2 个分类页、2 个目录 API、12 次课程搜索及 12 条站点地图更新时间。2 个旧院校路径和 2 个内部文档入口均返回 404。

`npm run test:gaps` 在功能分支和 `ef99e27` 的独立主线快照中均为 120/124，第 11、13、39、41 项失败。两种语言的 `lab-03_6031.pdf` 与 `lab_0003_6031.pdf` 查询仍匹配 MIT 6.031，实际只报告缺少 `download`，断言同时要求 `assignment`。该问题已在主线复现，超出本次课程正文返工范围，未修改相关逻辑或用例。全量验证仍有失败，暂缓发出复审信号。

### 2026-12-22 GAMES103 实验复审返工

- Lab 4（`73624ec`）。对照官方 [实验讲义](https://games103.games-cn.org/HW4/lab4.pdf) 第 1 页 1.d 与式 (2)。双语正文明确 `Av = b` 求得虚拟压力 `v`，缩放后用其离散拉普拉斯修正水面高度。
- Lab 1（`e2ceb13`）。对照官方 [实验讲义](https://games103.games-cn.org/HW1/lab1.pdf) 第 1 页 1.a 的提示。英文正文明确避免频繁直接写入 `transform`，使用临时状态并保持四元数积分一致。中文原有表述由回归覆盖。
- 中文推广状态（`f1ba053`）。主线提交 `b143e4b` 已从共享 Markdown 渲染器移除中文资源标题后的推广注入。下文 2026-12-21 的历史验证保留当时观察。 本轮 6 个中文静态页面和浏览器正文均为零命中。

定向回归在修复前复现 Lab 4 中英文及 Lab 1 英文的断言失败，修复后 6/6 通过，含两个父测试及四个语言子测试。本轮核对讲义与页面，未运行 Unity 作业。

正文提交后运行 `npm run data:generate`，生成 148 条搜索记录及 296 条修订记录。仅 GAMES103 英文和中文的正文修订更新，时间分别为 `2026-12-22T10:10:48.000Z` 与 `2026-12-22T10:10:32.000Z`。搜索索引、目录路由及其他课程的修订无变化。

串行验证通过的项目包括 SEO 447/447、UI 32/32、`tsc --noEmit`、lint 和生产构建 443/443。生产服务的 12 个双语详情页均返回 HTTP 200，在 375px 视口无横向溢出。GAMES103 两页可见正文通过 Lab 1、Lab 4 检查。两个分类页、两个目录 API、12 次课程搜索及 12 条站点地图更新时间均通过核对。两个旧院校路由及两个内部文档公开入口均为 404。

`npm run test:gaps` 为 120/124，仍仅第 11、13、39、41 项失败。上轮在纯 `main`（`ef99e27`）已复现相同结果。两种 MIT 6.031 文件名查询的四项过时断言由 PR #20 修复，按已确认的豁免提交整卡复审，本卡未重复修改。

### 2026-12-22 CMU A2 与 Stanford CS148 复审返工

- **CMU A2 测试范围**（`e687c70`）。核对 [Scotty3D `7a3dda4` 的 A2 规格](https://github.com/CMU-Graphics/Scotty3D/blob/7a3dda4/assignments/A2.md)、`src/test.cpp`、`src/geometry/halfedge-global.cpp` 和 `tests/a2/test.a2.go3.cpp`。A2 至少完成一项可选全局操作。测试运行器按名称查找匹配项，`--run-tests a2.` 也会运行未选项。仅做 Loop 时，简化桩返回 `false`，其测试报 `Simplification rejected!`。双语作业说明、自学完成条件与第 5 周均核对必做和实际选做项。
- **CS148 期末几何要求**（`3fb0f83`）。按 Stanford Fall 2026 [FinalProject.pdf](https://web.stanford.edu/class/cs148/materials/FinalProject.pdf) 第 3 节，双语项目说明与第 10 周都明确主体和至少一半的全场景几何须从零制作。
- **CS148 HW8 日期**（`d68dc74`）。[Fall 2026 作业表](https://web.stanford.edu/class/cs148/assignments.html) 列出 HW8 于 2026 年 11 月 17 日发布、11 月 30 日截止。[HW8 讲义](https://web.stanford.edu/class/cs148/hws/hw8/cs148-hw8.pdf) 首页也确认 11 月 30 日评分。双语说明将下周一截止写为通常安排，并单列 HW8 日期。

三组定向回归在 `305ab38` 的双语正文上均失败，修后六个语言子测试全部通过。串行验证通过 SEO 456/456、UI 32/32、`tsc --noEmit`、lint 和生产构建 443/443。`test:gaps` 为 120/124，仍仅第 11、13、39、41 项失败，与纯 `main`（`ef99e27`）一致，沿用 PR #20 的四项授权例外。

正文提交后运行 `npm run data:generate`，生成 148 条搜索记录及 296 条修订记录。仅 CMU 15-462 和 CS148 的四条双语修订更新，`lastmod` 均为 `2026-12-22T10:53:08.000Z`。构建再次生成后无额外差异。

本地生产服务通过 12 个详情页、2 个分类页、2 个目录 API、12 次搜索和 12 条站点地图更新时间核对。12 页在 375px 视口无横向溢出，四页可见正文通过本轮三项检查。CMU A1/A4 模板与素材路径、GAMES202 HW2 流程与交付物继续通过。两个旧院校路由及两个内部文档入口均返回 404。未运行 Scotty3D、Blender 或 Unity 作业。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **F 卡 / 共享文案：** `src/data/category-guides.ts` 中 computer-graphics 分类指南与 FAQ 仍保留旧的 GAMES101/GAMES103 先修口径（如 GAMES103 写“需要大学物理、C#”），共享 FAQ 模板中的第一人称问句与其他目录课程文案亦未在本卡范围内处理，归 F 与对应课程卡。
- **其他课程卡：** 其他目录课程正文中的旧自述与译写由 C01–C12 各卡负责，本卡未触碰。

## 历史验证记录（2026-12-21，首次提交复审前）

首次验证基线为 `f1f8cb23e8bb1da2aeb65b535d713d4af000ca74`（内容提交 `1e7a03cd267d267890fbeed3f1b7b9fe0fbda447`，派生数据提交 `d415434554fc2eebb4fcc2b20ea63de9040c5158`），首次 SEO 结果为 334/334。合入当时的 `origin/main`（`b191994d4dc933eaf912c0849b5ca2e8432825d9`，PR #14）后，在 `f534665e678ca482374f6df5a7f6ef21a78fa0ed` 上串行重跑全部检查。以下结果属于当时的版本。构建前 load average 3.20，MemAvailable 21 GiB。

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
