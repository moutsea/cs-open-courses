# 移除课程资源标题后的微信号推广注入（R）

核对日期：2026-12-22。任务卡 `75b18704-0950-409f-9217-0844420d8296`，登记基线 `origin/main` 为 `b191994d4dc933eaf912c0849b5ca2e8432825d9`。本卡无前驱依赖，基于该基线独立开发、验证与交付，不建集成分支、不合并或部署。

范围仅限：

- `src/lib/markdownProcessor.ts`：删除 `renderer.heading` 对中文二级「课程资源」标题的推广注入，沿用 `createCourseMarkdownRenderer()` 的共用标题渲染。
- `tests/course-rendering.test.tsx`：将原有奖励推广正向断言改为防回归断言，覆盖同一输入的中英文渲染及真实中文课程页。
- 根目录 `internal-docs/course-description-resource-promotion.md`（本文件，仅内部文档）。

未重写课程、FAQ 或产品模块；未改动 Markdown 链接解析、清洗策略、标题策略或推广位布局（`CoursePromotions` 与 `WeChatAI` 产品名保留）；未手工修改派生数据。

## 改动

- `markdownProcessor.ts` 不再覆盖 `renderer.heading`，移除中文 `## 课程资源` 后插入「🎁 添加微信 liangtangjhz 免费领取互联网大厂面试资料」的 `<div>`。标题现在完全走共用渲染器，中英文输出均为普通的 `h2` + 原列表。
- `tests/course-rendering.test.tsx` 的资源标题用例改为 `course resource headings use the shared renderer without promotion injection`：
  - 同一 Markdown 输入（含 `## 课程资源` 与资源链接）分别在 `zh`、`en` 下渲染，断言输出只有 `h2`、`ul`，无 `strong`、无推广容器，链接保持原地址，标题文字保持「课程资源」，并断言最终 HTML 不含 `liangtangjhz`、`添加微信`、`加微信`、`微信号`、`免费领取`、`互联网大厂面试资料`。
  - 通过真实 `CoursePage` 组件渲染中文课程页 `zh /course/system-security/CS161`，断言最终页面 HTML 无上述推广/账号残留，保留「课程资源」标题，并保留资源列表中的 `https://fa26.cs161.org/`、YouTube 播放列表与 `https://textbook.cs161.org/` 链接。
  - 其他防 XSS/净化、锚点与链接用例保持不变。

## 公开来源与最终 HTML 扫描

扫描日期：2026-12-22。修改后构建并启动 `next start -p 3191` 实际请求扫描。

### 内容源

扫描 `course-content/`、`src/`、`messages/`、`public/`、`automation/`、`scripts/`、`README.md`，匹配 `liangtangjhz`、`加微信`、`添加微信`、`微信号`、`WeChat ID`、`Weixin ID`、`wxid_`、`vx`、`v信`、`薇信`、`扫码`、`二维码`、`公众号`、`免费领取`、`互联网大厂面试资料`、`面试资料` 等：**0 命中**。修改前唯一公开命中为 `src/lib/markdownProcessor.ts` 的注入，已删除。

宽泛复核 `微信|WeChat|Weixin` 仅剩以下合法产品/平台引用，全部保留：

- `src/components/CoursePromotions.tsx`：产品名 `WeChatAI`，中文文案「把前沿 AI 接进微信」，英文文案「Bring cutting-edge AI to WeChat.」，推广链接 `https://wechatai.app`。
- `src/lib/projectLinks.ts`：`WeChatAI` 产品链接。
- 课程正文中的正常平台/社区资料引用（如 `essential-tools/information-retrieval` 的 QQ 群说明、`Haskell-MOOC`/`fullstackopen` 的 Telegram 课程群链接）不属于微信号或添加引流，保留。

未发现 `liangtangjhz` 之外的其他微信公众号、微信号或添加引流账号。

### 构建后最终 HTML

`npm run build` 后通过本地 `next start` 请求 439 条路径：`/sitemap.xml` 中 436 条公开路径，加上动态页面 `/search`、`/zh/search`、`/en/search`。结果为 438 条 `200`、1 条 `307`（`/en/search` 重定向，`/search` 本身已单独扫描），共检查 41,205,635 字节 HTML。对原始 HTML 和去脚本/样式/标签后的可见文本分别匹配 `liangtangjhz|加微信|添加微信|微信号|wechat id|weixin id|wxid_`：**0 命中**。

宽泛命中仅见保留的合法产品：`WeChatAI` 页脚/产品链接及中文轮播文案「把前沿 AI 接进微信」（中文页 148 处、全站页脚 219 处量级），无其他微信账号或引流文案。

### 第一人称与旧自述（其他卡来源，仅登记）

按本卡要求对所负责公开输出做了复核；课程正文与共享文案的第一人称清理属于其他卡（C01–C11、F），本卡未改。为便于最终合入卡复扫，对当前 `course-content/{en,zh}` 去掉 fenced code、行内代码、链接地址、裸 URL、HTML 标签后扫描，并人工排除误报（`Michael I. Jordan` 人名缩写、`R.I.P`、`Nand2Tetris I`/`Algorithms I`/`Systems I&II` 课程名罗马数字、中文「自我修正」术语）：

- 英文：148 个文件，30 个文件含 103 处第一人称候选；旧自述命中包括 `en/data-structures-algorithms/CS61B.md` 的 `I took the version`、`en/computer-systems-basics/CSAPP.md` / `en/programming-introduction/DeCal.md` / `en/programming-introduction/cpp/CS106B_CS106X.md` 的 `I recommend`、`en/programming-languages-design/NJU-SoftwareAnalysis.md` 与 `en/web-development/CS571.md` 的 `in my opinion`。
- 中文：148 个文件，26 个文件含 80 处第一人称候选；旧自述命中包括 `zh/mathematics-basics/MITLA.md` 的「我当时」、`zh/programming-introduction/DeCal.md` 与 `zh/programming-introduction/cpp/CS106B_CS106X.md` 的「我推荐」。
- 页面共享组件中的 `My learning`/`We Also Build Code By AI`、FAQ/分类文案及上述正文残留均不在本卡范围，归对应正文卡与 F 卡处理；与 `internal-docs/course-description-*.md` 的记录一致。

## 验证记录

验证日期：2026-12-22。基线 base：`b191994d4dc933eaf912c0849b5ca2e8432825d9`。功能提交（代码与测试）：`7c05fdb0366f3b770a018a2652f8d2e8ce0c5e2e`；本文件补记提交在其后，最终 head 见 PR 记录。

在功能提交对应的代码状态下（并复核提交后工作树）实际执行：

- `npx tsx --test tests/course-rendering.test.tsx`：`# tests 40`、`# pass 40`、`# fail 0`（含本卡 3 个新子用例：same input zh、same input en、real Chinese course page）。
- `npm run test:seo`：`# tests 391`、`# pass 391`、`# fail 0`。
- `npm run test:ui`：`# tests 30`、`# pass 30`、`# fail 0`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `npm run build`：退出码 0；构建后 `git status` 无派生数据变化（`data:generate` 未产生额外改动）。
- 构建后本地 HTTP 扫描见上：439 条路径，推广/账号 0 命中。
- 内部文档隔离：`public/`、`course-content/`、`.next/server/`、`.next/static/` 不包含本文件名或正文（不进入公开树、文档 bundle）；构建路由表无 `/api/docs`。

## 回滚

仅回滚本卡功能提交（`src/lib/markdownProcessor.ts`、`tests/course-rendering.test.tsx`）及本内部说明提交即可；无派生数据、配置或迁移需要回退。`WeChatAI` 产品推广位不属于本卡，保留。
