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
