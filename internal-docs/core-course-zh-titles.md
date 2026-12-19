# 核心课中文页标题加中文说法

2026-12-19 核对仓库，依据 Kandev 卡 `3bc9134f-ed1c-4939-b80d-6c96bdddc0c6`。卡片引用的 `docs/dev-requirements/seo-review-2026-12-17.md` 在当前基线及本地可查历史中缺失。按卡片点名的 CS61 系列划定范围，首页 `FEATURED_COURSES` 也将 CS61B、CS61A、CS61C 分别列为核心、先修和系统课。

**一张卡，一个小型 PR，技术风险低。** 两处中文标题共用课程指南的同一字段，一次评审即可核对全部差异，整单回退即可恢复。唯一排名目标是让搜索「cs61b 中文版」的读者找到现有 CS61B 中文自学指南。

## 标题范围

- `/zh/course/data-structures-algorithms/CS61B` 当前为「CS61B 数据结构：Java 项目与自学路线」。建议改为「CS61B 中文版自学指南（数据结构与 Java 项目）」。用「中文版」限定本站指南，避免让人误以为有官方全译课程。
- `/zh/course/programming-introduction/python/CS61A` 当前为「CS61A 自学指南：Python、递归与程序抽象」。建议改为「CS61A 中文自学指南（Python、递归与程序抽象）」。仅随本次统一措辞，不设独立排名目标，不建专题页。
- `/zh/course/computer-architecture/CS61C` 保留「CS61C 计算机组成中文资料：先修、难度与教材」作为对照。每页围绕本课一个主词，不堆叠同义词。

只改 `src/data/course-guides.ts` 中 CS61B、CS61A 的 `zh.title`，复用 `getCourseSeo`。不扩大到其他课程、英文页、通用标题回退、品牌后缀、课程正文或外链采购。沿用资料的已有日期，PR 记录实际核对日期和依据。仅改标题不推定资料已复核，不刷新两种语言共用的 `updatedAt`。

## 分支、依赖与冲突

沿用 `feature/3bc9134f-ed1c-4939-b-bz0`，评估时 HEAD 与 `origin/main` 均为 `54cf6fe73a5c4553c3ad08e670b79beee7746d89`，PR 目标为 `main`。无前置卡或新增运行依赖。PR 负责人为本卡开发执行人，负责改动、验证、提 PR 和跟进评审。合并与部署另由维护者处理。

共享文件为 `src/data/course-guides.ts` 和相关 SEO 测试。若「课程描述段原创重写」或「去品牌后缀与年度更新口径」也改到同一文件，按本卡先合入的 `main` 作为后续卡基线。后续卡保留本卡的中文主词及测试，分别处理描述和品牌模板。若实际合入顺序变化，后合卡同步先合卡的 `main` 再复测。回滚只撤销本 PR 的差异，保留其他卡的改动。

## 工程验收

1. 核对三条原路径的最终 HTML。CS61B 的 `<title>` 连续包含「CS61B 中文版」，说明是自学指南，并保留数据结构和 Java 项目。CS61A 明示中文自学指南并保留原主题。CS61C 标题不变。布局按原规则追加站名，指南中不手写后缀。
2. 通过 `src/app/[locale]/course/[...path]/page.tsx` 核对 Open Graph、Twitter 和 JSON-LD 的 `WebPage.name` 与对应的指南标题一致。抽查 `CourseStudyGuide` 的相关课程链接，新文案随标题更新，链接仍指向原语言和路径。三门课的英文标题、H1、摘要、canonical、语言互链和正文链接保持原样。
3. 复用 `tests/seo-home-links.test.tsx` 的课程元数据用例和 `tests/seo.test.ts`，覆盖中文主词、CS61C 对照和英文回归。运行 `npm run test:seo`，在同一 PR 交付测试结果、标题前后对照和本文。全量测试与构建串行，开始前检查负载、已有重活和 MemAvailable，有重活或不足 2 GiB 时等待并说明。
4. 本文只存放在根目录 `internal-docs/`。现有课程采集和构建追踪使用 `course-content/`，基线未发现公开文档 bundle 入口或 `/api/docs` 路由。核对公开目录、生成索引与交付产物均不含本文，不能从公开页面或 API 取到本文。

## 排名验收

上线并重新抓取后，由 PR 负责人记录中文搜索环境下原样查询 `cs61b 中文版` 的实测结果。固定并记录搜索引擎、地区、界面语言、设备、日期和登录状态，附结果截图或可复查记录。只数自然结果，目标为 `https://www.cs61bbeyond.com/zh/course/data-structures-algorithms/CS61B`。该 URL 排第 1 至 10 位才算达标，其他页面或其他查询不能替代。

排名会随地区、抓取和搜索结果标题改写而变化。工程验证与排名分别记录，实测未进前十写明结果，尚未获取有效样本标为待验证。

## 实施与核对记录

2026-12-19 实施并核对。基线 `origin/main` 为 `54cf6fe73a5c4553c3ad08e670b79beee7746d89`，沿用分支 `feature/3bc9134f-ed1c-4939-b-bz0`。

### 标题前后对照

| 路径 | 修改前中文 `zh.title` | 修改后中文 `zh.title` |
| --- | --- | --- |
| `/zh/course/data-structures-algorithms/CS61B` | CS61B 数据结构：Java 项目与自学路线 | CS61B 中文版自学指南（数据结构与 Java 项目） |
| `/zh/course/programming-introduction/python/CS61A` | CS61A 自学指南：Python、递归与程序抽象 | CS61A 中文自学指南（Python、递归与程序抽象） |
| `/zh/course/computer-architecture/CS61C` | CS61C 计算机组成中文资料：先修、难度与教材 | 保持不变（对照） |

仅修改 `src/data/course-guides.ts` 中 CS61B、CS61A 的 `zh.title`；沿用 `getCourseSeo`、`updatedAt`、英文 `title`、`description`、课程正文和其他课程均未改动。`tests/seo-home-links.test.tsx` 补充页面元数据、社交标题、WebPage 数据与相关课程链接用例；`tests/seo.test.ts` 补充三条课程的中英文标题回归与 CS61C 对照检查。

### 工程验证（2026-12-19）

- `npm run test:seo`：`# tests 179`、`# pass 179`、`# fail 0`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `npm run build`：退出码 0，生成中文与英文三条原路径静态 HTML。
- 构建 HTML 核对（`.next/server/app/`）：
  - CS61B 中文页 `<title>` 为 `CS61B 中文版自学指南（数据结构与 Java 项目） | CS61B &amp; Beyond`，包含连续「CS61B 中文版」、自学指南、数据结构和 Java 项目；CS61A 中文页 `<title>` 为 `CS61A 中文自学指南（Python、递归与程序抽象） | CS61B &amp; Beyond`；CS61C 中文页 `<title>` 保持 `CS61C 计算机组成中文资料：先修、难度与教材 | CS61B &amp; Beyond`。
  - 三页的 `og:title`、`twitter:title` 与 JSON-LD `WebPage.name` 均与各自指南标题一致，H1、摘要、canonical 和 `en`/`zh`/`x-default` 语言互链与英文页原值一致。
  - `CourseStudyGuide` 中文相关课程链接显示新标题并保持 `/zh/course/...` 路径；英文页相关课程链接仍显示原英文标题和目标英文路径。
- 内部文档隔离：`public/`、`course-content/`、`src/data/generated/`、构建输出 `.next/server/` 与 `.next/static/` 均未检出本文或文件名；仓库无 `/api/docs` 路由。本文仅位于根目录 `internal-docs/`，不进入公开页面或 API。

### 排名验收状态（2026-12-19）

待验证：本 PR 不合并、不部署，尚未上线重抓，未获取 `cs61b 中文版` 的自然搜索样本。上线后按固定环境实测并补记日期、环境、目标 URL、自然位次和证据。
