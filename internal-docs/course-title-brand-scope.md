# 去品牌后缀与年度更新口径

2026-12-22 核对仓库。依据 Kandev 卡 `0d0e10b9-8746-4b4e-9a11-eb3a44f0b9b1`。卡片引用的 `docs/dev-requirements/seo-review-2026-12-17.md` 在基线和本地可查历史中均未找到，按卡片原文验收。

**保留本卡，交付一个小型 PR。** 课程详情页的标题只围绕本课主词。唯一的运行时改动是限定 CS61B 品牌后缀的使用范围。年度维护只补一段说明，随标题和回归测试一起评审、独立发布及回滚。

## 范围和风险

- `src/app/[locale]/layout.tsx` 用 `%s | ${SITE_NAME}` 拼接标题。`src/app/[locale]/course/[...path]/page.tsx` 的 `generateMetadata` 通过 `getCourseSeo` 和 `collectionMetadata` 返回字符串标题，因此非 CS61B 详情页也带上了站名。
- 只在该详情路由按完整课程路径 `data-structures-algorithms/CS61B` 区分。该课沿用原模板，其余课程复用首页已有的 `title: { absolute: title }` 写法，保留原本地化标题。不要按标题、描述或正文是否提到 CS61B 判断。
- **风险低**。共用路由覆盖所有中英文课程，改错层级会影响集合页，仅测函数返回值又容易漏掉布局后缀。用最终 HTML 和对照页验证。保留全站布局、站名、导航、课程正文及内链，排除分类页、大学页和其他非详情页的改版。
- 首页已有独立标题，`tests/seo-home-links.test.tsx` 明确要求首页标题和 H1 不含 CS61B。卡片中的首页例外按保留现状处理，不向首页补词。

## CS61B 年度维护说明

每年 8 月在现有中英文 CS61B 详情页核对并更新秋季年号、课程官网和对应学期的 GitHub 仓库链接。对照当期官方课程资料，注明学期、来源及实际核对日期。新学期资源尚未公开时保留标明学期的已核实链接，避免把往年材料改标为当年。围绕 CS61B 一个主词维护原页面，`cs61b fall 2026` 等季节词不单建页面、不投外链。外链采购另行决策，本卡无支出。

本次交付限于记录上述口径，保留现有 Spring 2026 固定参考和资料日期，不执行换季、不新增定时任务。维护说明保留在仓库内部，和本评估稿一起随 PR 交付。

## 验收标准

1. 检查构建后的中英文课程详情页，除 CS61B 外，解码后的文档 `<title>` 等于本课 `getCourseSeo` 的标题，无 ` | CS61B & Beyond` 后缀。PR 至少列出 `/course/machine-learning/CS189`、`/course/deep-learning/CS230`、`/course/computer-architecture/CS61C` 及对应 `/zh/course/…` 页的前后对照。覆盖有指南和使用通用标题的课程。
2. `/course/data-structures-algorithms/CS61B` 和对应中文页各保留一次品牌后缀。核对 `/`、`/zh` 与一组课程分类页的标题和基线一致。课程 H1、摘要、canonical、语言互链、回退页 noindex、社交标题与 JSON-LD 的 `WebPage.name` 保持原值。
3. 逐项核对年度说明包含每年 8 月、年号、课程网站、GitHub、实际核对日期、沿用原页和季节词不投外链。确认没有新建季节页、变更学期资料或采购外链。
4. 在同一 PR 补齐课程元数据回归测试。检查 `tests/seo-home-links.test.tsx`、`tests/course-rendering.test.tsx` 与 `tests/seo.test.ts` 中涉及详情页标题的断言，区分页面绝对标题与仍为字符串的社交标题，保留原文案断言。运行 `npm run test:seo`、类型检查、`npm run lint` 和 `npm run build`，记录结果及 HTML 核对日期。测试与构建串行，开工前检查负载、已有重活和 MemAvailable，已有重活或可用内存低于 2 GiB 时等待并说明。
5. 本文只放仓库根目录 `internal-docs/`。现有课程读取和构建追踪指向 `course-content/`，未发现 `/api/docs` 路由。核对公开目录、生成索引、文档 bundle 及构建产物不含本文，公开页面和 `/api/docs` 均无法获取本文。

## 分支与交付

- 沿用 `feature/0d0e10b9-8746-4b4e-9-gza`，基线 `origin/main` 为 `b191994d4dc933eaf912c0849b5ca2e8432825d9`，PR 目标为 `main`。无前置卡或新增依赖。
- 冲突面为课程详情路由及上述测试。先前的核心课中文标题卡 `3bc9134f` 已合入基线，保留其标题与断言。若在审课程简介或 FAQ 卡改到同一测试文件，以这些卡先合入后的 `main` 为基线，保留新用例并复测标题。无重叠时可独立推进。
- PR 负责人为本卡开发执行人，负责实现、测试和评审跟进，独立评审通过后由本卡「开 PR」执行人提交唯一 PR。回滚时整体回退本 PR 并复核样例标题，无数据迁移。需求评审和开发阶段均不合并、不部署。
