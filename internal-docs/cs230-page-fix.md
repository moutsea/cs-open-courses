# CS230 页修错

2026-12-18 评审，卡片 `b43c4d4a-ab85-478f-8056-7475557eb2a8`。基线缺少卡片引用的 `docs/dev-requirements/seo-review-2026-12-17.md`，以卡片原文为准。

## 交付边界

一个小型、低风险 PR，独立验收和回滚。唯一目标是让英文 `/course/deep-learning/CS230` 准确介绍 Stanford CS230。PR 负责人为本卡开发执行人（Kandev 指派标识 `92d67037-1df0-4f19-bf5e-8cb0c4965f2b`），负责实现、验证及提 PR。沿用 `feature/cs230-b36`，以 `origin/main`（评审时 `b631ce9`）为基线，目标分支 `main`。无前置卡。回滚时整体回退该 PR。

范围外包括中文页、站点级 SEO 规则调整、其他课程、外链采购、合并和部署。本文件仅供内部评审，禁止纳入公开目录、文档 bundle 或 `/api/docs`。

## 实施与风险

1. `course-content/en/deep-learning/CS230.md` 的一级标题和简介主讲 Coursera，官网、视频和作业也都指向专项课。重写标题、英文介绍和相关资源标注，以 CS230 为唯一主词。开发时查阅 Stanford 课程官网和 Coursera Deep Learning Specialization 官方页，在资料旁标实际核对日期。说明两者的授课安排、学习路径及经证实的材料关联，删去无依据的评价和课时承诺。
2. 课程路由的 `generateMetadata` 与 WebPage 数据共用 `getCourseSeo`。先验证 Markdown 经现有提取逻辑产出的标题和摘要，检查截断和重复标题风险。优先用现有内容字段解决。
3. `tests/course-facts.test.tsx` 的 CS230 用例将专项课当作官网，连带影响 FAQ 和 `sameAs`。同一 PR 修正对应预期并覆盖标题、摘要与 H1。共享冲突面是该测试及按仓库流程确需刷新的 `src/data/generated/` 课程索引。其他卡若先合入同文件，以其合入后的 `main` 为基线重放本卡差异，复用现有生成脚本并核查无关变动。

## 验收

- 本地打开原英文路径，检查最终 HTML。Title 和唯一可见 H1 均明确标识 CS230，H1 文本精确为 `CS230`，保留已正确的 Title 课程标识。
- `meta[name=description]` 是以 CS230 为主题、有完整谓语和句末标点的自然英文，去掉旧开头 `Yet another popular online course`，无截断残句。核对 WebPage 描述与页面摘要一致。
- 正文读者能辨认 Stanford 课程和 Coursera 专项课，分别找到对应入口及核对日期。课程官网、FAQ 官网及 Course `sameAs` 均指向 Stanford，专项课链接标明用途，视频和作业归属准确。
- 运行仓库已有课程事实与相关 SEO 测试，在 PR 记录结果和上述页面核验。核查公开内容索引、文档 bundle 和 `/api/docs` 均无法取得本评审稿。全量测试或构建前检查负载和 MemAvailable，已有重活或可用内存低于 2 GiB 时等待，重活串行。
