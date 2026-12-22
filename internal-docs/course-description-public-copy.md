# 课程 FAQ 与全站公共文案第一人称清理（F）

2026-12-22 实施。Kandev 卡 `1b97ca05-1e21-45e3-9727-83cb86d0e34e`（登记编号 `csopencourses-seo-20261217-04-public-copy`）。登记卡 `993bf2c1-13cb-4c14-b517-311722dc5e08`，需求文档 `internal-docs/course-description-rewrite.md`（位于评估分支 `feature/993bf2c1-13cb-4c14-b-zlo`）。本卡无前驱，按原子卡独立开发、验证、提交并开 PR，目标分支 `main`；不建集成分支，不合并、不部署。

## 基线与分支

- 登记基线：`origin/main` `5852ac343ad65b4770442e432fa8a147c4858d91`
- 实际实现基线：`origin/main` `b191994d4dc933eaf912c0849b5ca2e8432825d9`（已包含后续合入的 #12–#14；分支 `feature/faq-tlg` 起点与本地 `origin/main` 一致）
- 实现提交（代码、测试）：`bbdc63a6bcc5eaef4b99f9c77db078f5470052ca`
- 说明文档提交与最终 head：见 PR 记录（本文件为验证记录补记提交）

## 范围与改动

只改公共可见文案及其必要断言，不修改课程 Markdown、逐课指南、生成索引、后台、未引用历史 JSON、功能、布局、路由或全局标题策略。

| 文件 | 改动 | 保留与影响 |
| --- | --- | --- |
| `src/lib/courseFacts.ts` | 英文课程 FAQ 模板 `Where do I find ${label} assignments and labs?` → `Where are ${label} assignments and labs?` | 保留问题意图、中文问句、答案中的作业/官网 URL 与 `answerParts` 链接渲染；可见 FAQ 与 FAQPage 继续共用同一 `CourseFaqItem`。 |
| `src/data/category-guides.ts` | 39 条含第一人称的英文分类 FAQ 问句改为不含 I/my 的等价问法（如 `Which ... should I take first?` → `Which ... comes first?`、`Can I ...` → `Can ... be ...`、`Should my first language ...` → `Is Python or C the better first language?`）；同步修正 CS61B 作业数的学期限定 | 保留每条问答的意图、答案、课程名称、内链与中英文条目数量；中文问答原本无第一人称，未改。CS61B 不再无条件写 `14 个 lab / 14 labs / 3 projects`，改为 Spring 2026 公开资料的口径并说明每学期会调整。 |
| `src/app/[locale]/about/page.tsx` | 元数据标题/描述、H1（关于本站）、使命标题与正文、联系方式标题与正文去除「我们/我们很乐意」「Us/Our Mission/We believe/we provide/We'd love」 | 保留 About 路由、邮箱、地点、Header/Footer、所有链接与原页面结构；英文 OG/Twitter 标题保持 `About CS61B & Beyond`。 |
| `src/components/CourseLearningActions.tsx` | 学习入口标题「我的学习 / My learning」→「学习记录 / Study progress」 | 保留收藏、进度选择、禁用态、localStorage 学习记录与 analytics 事件；按钮和 select 交互未改。 |
| `src/components/Footer.tsx` | 页脚栏目 `We Also Build` → `Other Projects`，`我们的其他产品` → `其他项目` | 保留全部外链、语言链接、快速导航和版权文案。 |
| `src/components/MDXRenderer.tsx` | 英文语言回退提示去除 `we're showing`，改为 `this course has no English version yet; the Chinese version is shown instead.` | 中文回退提示与回退显示逻辑、语言芯片、正文渲染不变。 |
| `src/components/SearchResults.tsx` | 英文零结果提示 `We couldn’t find results ...` → `No results found for ...` | 保留中文提示、查询词插值、Browse all courses 链接与搜索重试行为。 |
| `messages/zh.json` | 首页学习引导 `chooseDescription`「我们会把你带到最相关的课程」→「直接进入最相关的课程」 | 保留翻译键、其他语言文案与所有首页引导链接；英文文案原本无第一人称。 |
| `tests/course-facts.test.tsx` | 更新 LLM 分类 FAQ 的英文问句断言；新增分类指南/FAQ 第一人称扫描、可见 FAQ 与 FAQPage 同步、CS61B 学期限定、课程 FAQ 问句/链接/schema、About/Footer/学习入口/MDX 回退/消息文案断言 | `tests/seo-home-links.test.tsx` 中既有 deep-learning FAQ 问句未改，仍通过。 |
| `tests/ui-regressions.test.tsx` | 新增中英文空搜索第一人称断言与链接保留；新增学习入口按钮/进度交互持久化断言（测试 harness 补充 `window.Event`） | 既有 UI 回归用例全部保留。 |

### CS61B 作业数学期核对

2026-12-22 实际访问课程 Markdown 当前指向的 Spring 2026 官方资料：

- `https://sp26.datastructur.es/homeworks/` 的目录列出 7 个作业页（HW01、HW02、HW03、HW04、HW06、HW08、HW09）。`https://sp26.datastructur.es/` 的课表还列出三份理论作业 HW5、HW7、HW10。
- `https://sp26.datastructur.es/policies/` 明确本学期至少有 10 次必做作业。每次作业 20 分，140 分是作业计分上限。
- `https://sp26.datastructur.es/projects/` 与站点导航列出 Project 0–5；旧 `14 labs / 10 homework / 3 projects` 是早期课次口径。

中英文分类指南和首条 FAQ 均按课程政策写明 Spring 2026 学期至少有 10 次必做作业，并保留项目说明和每学期安排会调整的提示。分类页从同一条 FAQ 数据生成可见答案与 `FAQPage`。CS61B 课程 Markdown 归 C01 卡范围。

双语回归渲染数据结构与算法分类页，检查指南和首条 FAQ 的学期与作业数，并逐字比对可见答案和页面 `FAQPage`。旧文案上两个用例均因作业数断言失败，修正后两个用例均通过。

返工后复跑完整 SEO 与 UI 测试，分别通过 393 项和 32 项。类型检查、lint 与生产构建均退出 0。两种语言的静态 HTML 均通过作业数和 canonical 检查，52 个分类页的 182 条可见 FAQ 与 `FAQPage` 逐条一致。构建后没有生成文件差异。

## 自动与人工检查

- `npm run test:seo`：退出码 0；`# tests 391`、`# pass 391`、`# fail 0`（含 `tests/course-facts.test.tsx` 新增回归）。
- `npm run test:ui`：退出码 0；`# tests 32`、`# pass 32`、`# fail 0`（含空搜索与学习入口新增用例）。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`✓ Compiled successfully in 7.6s`；`✓ Generating static pages using 19 workers (445/445) in 15.2s`；`data:generate` 输出 `Generated 148 course search entries` / `Generated SEO routes and 296 course revisions`，构建后 `git status` 无生成文件变化。
- `git diff --check`：退出码 0。

### 真实构建输出复扫

对 `.next/server/app` 下 437 个构建 HTML 文件做中英文可见文本、meta/JSON-LD 扫描（排除已确认的罗马数字、代码、URL 误报）：

- 共享第一人称旧文案全站零命中：`My learning`、`我的学习`、`We Also Build`、`我们的其他产品`、`We couldn`、`we're showing`、`Where do I find`、`About Us`、`Our Mission`、`Contact Us`、`We'd love`、`关于我们`、`我们的使命`、`联系我们`、`我们会把你带到`。
- 共享 Header/Footer 区域全站第一人称命中数为 0。
- About、Tutorial、Courses 索引、Universities 索引页可见文本与 meta 第一人称命中数为 0。
- 52 个分类页的 FAQPage JSON-LD 共 182 条问答第一人称命中数为 0；分类指南和分类 FAQ 可见文本与 schema 由同一数据生成并通过回归测试。
- Home 页可见文本的 1 处 `my` 来自 `/programming-introduction/python/CS61A` 的课程摘要（C03 范围课程 Markdown），不是首页引导文案；分类页/大学页的候选来自课程卡片摘要或课程标题（如 `Systems I&II` 罗马数字、`in my opinion` 来自 CS571 课程 Markdown），均非本卡共享文案。
- 264 个课程页 FAQPage JSON-LD 共 1223 条问答：模板问句无第一人称；2 处候选为 `Coursera: Algorithm I` 的罗马数字误报，以及 CS571 先修字段中课程 Markdown 原文 `in my opinion`（归属 C05 范围正文）。
- 本地 `npx next start -p 3109` 实际请求：`/about`、`/zh/about`、`/courses/data-structures-algorithms`、`/zh/courses/data-structures-algorithms`、`/courses/programming-introduction`、`/zh/courses/programming-introduction`、`/search?q=zzz`、`/zh/search?q=zzz`、`/` 均返回 200；`/en/courses/operating-systems` 按既有规则 307 到默认语言路径。

## 其他卡尚未处理的来源（本卡未修改）

- **R 卡**：`src/lib/markdownProcessor.ts` 仍在中文「课程资源」标题后注入 `liangtangjhz`；构建后的 131 个中文课程 HTML 页仍有该字符串。
- **C01–C12 课程正文**：中英文课程 Markdown 中尚未重写的课程自述与第一人称仍在，例如 `course-content/en/data-structures-algorithms/CS61B.md` 的 `I took the version`、`course-content/en/programming-introduction/python/CS61A.md` 的 `my introductory course`、`course-content/zh/mathematics-basics/MITLA.md` 的「我当时」、`course-content/en/web-development/CS571.md` 的 `in my opinion`、`course-content/zh/deep-learning/EECS498-007.md` 的「我推荐」；它们经课程详情、首页/分类/大学卡片摘要与课程 FAQ 答案展示。
- **未引用历史 JSON**：`src/data/tutorial-en.json` 与 `src/data/tutorial-zh.json` 仍含旧第一人称教程文本，但未被任何公开页面引用（公开 Tutorial 读取 `TutorialContent.tsx` 与 `messages/`），按卡面排除。
- **人工误报**：`Algorithms I & II`、`Algorithm I`、`Nand2Tetris I`、`Part I`、`EE16A&B: Designing Information Devices and Systems I&II` 为课程名/罗马数字或产品名；`WeChatAI`、`Bring cutting-edge AI to WeChat` 为产品名与推广位，按原引用保留。

## 回滚

仅回滚本 PR 的文案、测试和本说明即可；本卡未改课程 Markdown、课程指南或生成索引，回滚无需重生成派生数据。回滚后重新运行 `npm run test:seo` 与 `npm run test:ui`，并复核上述共享文案扫描。
