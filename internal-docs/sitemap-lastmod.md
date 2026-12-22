# 修复全站 sitemap 更新日期

2026-12-22 需求评审 · Kandev `d4271677-93a8-432d-8e1e-7c3b8e09aff7`

## 交付决定

本卡独立交付一个小型 PR，修复构建时课程修订日期被统一覆盖的问题。风险中等，影响所有课程页向搜索引擎声明的更新时间。无需迁移数据，无前置卡，生成逻辑和对应回归一起验收、一起回滚。

- 沿用 `feature/sitemap-dyt`，目标 `main`。评审时工作分支起点为 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6`，落后本地跟踪的 `origin/main`（`df505b2aa09066000547e9a3b9d043d8369fd93b`）4 个提交。开发前核对最新 `origin/main`，在其上保留本卡改动，记录实际 base 和最终 HEAD。
- PR 负责人为本卡开发及「开 PR」执行人 `omp`（工作流配置 `916bf250-fb21-4262-9419-f9aad4e07699`）。开发交付代码、测试和核验记录，最终 HEAD 独立评审通过后由「开 PR」阶段提同一个 PR。本阶段不合并、不部署。
- 预计改动 `scripts/generate-course-seo-data.ts`，在已纳入 `test:seo` 的 `tests/course-update-workflow.test.ts` 复用临时 Git 仓库测试方式，核验结果补在本文件。现有简介卡均涉及 `tests/seo.test.ts` 和 `src/data/generated/course-revisions.json`，本卡只读这两处，保留先合入主干的课程变更。无需等待简介卡或建立集成分支。
- 不改页面正文、指南、视频数据、URL、语言互链、收录范围、部署权限或自动更新流程。不手填日期，不引入依赖或新配置。本文件仅置于根目录 `internal-docs/`，禁止放进公开目录、文档 bundle 或 `/api/docs`。

## 现状与证据

只读获取 `https://www.cs61bbeyond.com/sitemap.xml`。434 个不同 URL 中，296 个中英文课程详情页均为 `2026-12-22T13:11:22.000Z`，等于 `df505b2` 的提交时间。其余 138 个静态、分类和院校等页面均未输出日期，沿用现状。数量用于本次核对，后续按待验收版本的实际路由计算。

`.github/workflows/deploy-cloudflare.yml` 的 checkout 没有指定拉取深度。`npm run deploy:cf` 经 `build:cf` 运行 `data:generate`。生成器把 Git 命令成功当作历史完整，对每个课程文件采用日志里首次出现的提交时间 `%cI`。深度 1 的检出把当前快照当作根提交，导致全部路径拿到同一个时间。用临时仓库对 `df505b2` 做深度 1 检出，复用脚本的 Git 参数和现有日期合成规则复算，296 个路径和日期逐条重现线上结果。

该版本已提交清单的 296 个 SHA-256 均与对应 Markdown 匹配。完整主干历史与清单的正文日期仍有 28 处差异，恰好是 PR #20 变更的 28 个文件。清单时间和内容均能对应到该 PR 原分支上的逐文件提交。单靠拉取完整历史仍会把这些修订替换成压缩合并时间。

## 日期规则

1. 以 `course-content/{en,zh}/…md` 的完整相对路径和当前内容哈希查 `src/data/generated/course-revisions.json`。同路径、哈希匹配且 `lastModified` 有效时优先保留，避免无关提交、压缩合并或重复构建改写日期。
2. 缺记录、哈希变化或日期无效时，只在能确认该文件已提交且历史可靠时使用该文件最近一次内容提交时间。浅历史边界和缺失的 Git 历史都不能证明修订时间。未提交改动不得沿用旧内容日期。没有可靠来源时保留路径与哈希，省略正文日期。禁用全站 HEAD、构建时间、文件 mtime、纪元或占位值补缺。
3. 沿用 `src/app/sitemap.ts`，逐 URL 取正文日期、`src/data/course-guides.ts` 中该语言确有指南时的 `updatedAt`、`src/data/course-videos.json` 中该课程共享的 `courseUpdatedAt` 三者中最新的有效时间，统一为 UTC。忽略链接检查 `checkedAt`。三者都缺失时省略 `lastmod`。允许同批真实修订同日同秒。

## 验收

- 回归覆盖不同时间提交的两页及一次无关提交。对完整历史、深度 1 和无 Git 的匹配清单检查日期稳定，覆盖压缩合并、实际修改一页、未提交改动、哈希失配及无可靠日期。验证旧逻辑可复现，修复后重复生成不漂移。沿用现有指南语言隔离、视频日期、哈希和互链测试。
- 在干净基线上串行运行 `npm run data:generate`、`npm run test:seo`、`npm run test:ui`、`./node_modules/.bin/tsc --noEmit`、`npm run lint` 和 `npm run build:cf`，记录结果并检查 `git diff --check`。重活前看负载、正在运行的任务和 MemAvailable，已有重活或可用内存不足 2 GiB 时等待并说明。禁止并行重活、子 agent 或后台 AI。
- 从构建产物读取实际 XML。用生成前的已提交清单、正文哈希、必要的逐文件提交及编辑日期独立计算期望，按 URL 全量比较，不能仅检查日期是否分散。确认无漏页、重复、额外日期或语言互链变化，无无关生成物差异。核对公开产物、文档 bundle 和 `/api/docs` 不暴露本稿。
- 获授权发布后，由部署与验收阶段读取线上 XML，记录版本、URL、来源、期望与实值。至少抽查以下不同来源的页面及一个无日期页。若课程随后更新，按实际发布版本重算。线上复验完成前不记为验收通过。

| 路径 | `df505b2` 下的决定性来源 | 期望 lastmod（UTC） |
| --- | --- | --- |
| `/course/machine-learning/CS189` | 英文正文 | `2026-12-17T11:23:07.000Z` |
| `/zh/course/machine-learning/CS189` | 中文正文，英文指南不参与 | `2026-12-20T22:59:06.000Z` |
| `/course/advanced-mathematics/6.042J` | PR #20 的正文提交 `598bd45` | `2026-12-22T09:04:56.000Z` |
| `/course/compilers/CS143` | 英文指南 | `2026-10-23T00:00:00.000Z` |
| `/zh/course/computer-networks/CS168` | 课程视频修订 | `2026-10-14T00:00:00.000Z` |
| `/about` | 无日期来源 | 省略 |

## 开发与核验（2026-12-22）

- 分支 `feature/sitemap-dyt` 从评审起点 `496a04cbab9f162fb0b84599fccb2a6c2dd901f6` 快进同步到开发时最新 `origin/main` `df505b2aa09066000547e9a3b9d043d8369fd93b`，保留本文件未跟踪状态。
- 实现提交：`d6ec0ae63cf77bda604209e34fc908b806ce864f`。本文件补记提交为最终 HEAD，见 PR 记录。改动仅 `scripts/generate-course-seo-data.ts`、`tests/course-update-workflow.test.ts` 与本文件；未改页面正文、指南、视频数据、生成物、URL 或部署配置。
- 生成器现在优先采用路径与正文哈希均匹配且日期有效的清单记录；仅在清单缺失、哈希变化或日期无效时，回退到完整（非浅克隆）、已跟踪且无未提交改动的逐文件 Git 提交时间。浅历史、缺失 Git 历史或未提交文件均省略日期，不以构建时间、mtime 或纪元值补缺。`src/app/sitemap.ts` 的指南按语言、视频按课程取最新日期的规则未改。
- 修复前运行新增回归，3 项失败并复现旧逻辑：深度 1 将两页日期都改写为 tip 提交 `T3`；模拟压缩合并将功能分支日期 `T4` 改写为 squash 提交 `T5`；深度 1 忽略哈希匹配清单。修复后 `tests/course-update-workflow.test.ts` 4/4 通过，重复生成输出逐字节稳定。

串行核验（代码提交 `d6ec0ae`，每次重活前检查负载与 MemAvailable，均无其他重活且可用内存 > 24 GiB）：

- `npm run data:generate`：exit 0，生成 148 条搜索索引与 296 条课程修订；`src/data/generated/` 相对基线无差异。
- `npm run test:seo`：exit 0，410 个子测试 / 499 项全部通过。
- `npm run test:ui`：exit 0，32/32 通过。
- `./node_modules/.bin/tsc --noEmit`：exit 0，无输出。
- `npm run lint`：exit 0，0 error / 0 warning。
- `npm run build:cf`：exit 0，生成 443/443 静态页，OpenNext 构建完成。
- `git diff --check`：通过，无输出。

构建产物核对：

- 实际 XML 读取自 `.next/server/app/sitemap.xml.body`；`.open-next/cache/*/sitemap.xml.cache` 的响应正文与之一致；本地 `next start` 的 `/sitemap.xml` 返回 200（204205 字节）且与构建 XML 逐字节一致。
- 用基线已提交清单（`git show HEAD:src/data/generated/course-revisions.json`）、全部 296 个当前正文 SHA-256、指南与视频数据独立计算期望，按 URL 全量比较：期望与实际均为 434 个 URL（296 课程 + 138 其他），无漏页、重复或额外 URL/日期；296 个课程 URL 有 `lastmod`（来源：正文 227、指南 37、视频 32），138 个非课程 URL 无日期，共 56 个不同日期。434 个 URL 的 `en`、`zh`、`x-default` 互链逐项一致且互相指向存在的 URL。抽查 CS189 中英文、6.042J、CS143 指南、CS168 中文视频及 `/about`、`/zh/about` 均与上表期望一致。
- 内部文档隔离：在 `public/`、`course-content/`、`src/data/generated/`、`.next/server/`、`.next/static/`、`.open-next/` 搜索文件名 `sitemap-lastmod`、标题“修复全站 sitemap 更新日期”与卡号 `d4271677-93a8-432d-8e1e-7c3b8e09aff7` 均为 0 命中；源码与构建路由均无 `/api/docs` 或 `internal-docs` 路径；本地生产服务访问 `/api/docs`、`/internal-docs/sitemap-lastmod.md`、`/internal-docs` 均返回 404。

## 回滚

若日期失真或 URL 集合发生意外变化，整体回退本 PR，沿用届时主干的课程和清单，重建核对。回滚会恢复原有浅检出风险，无需恢复课程内容或数据库。
