# 程序设计语言与编译原理课程简介双语清理（C04）

核对日期：2026-12-21。任务卡 `c3632cb2-5a2a-4cee-92db-5f177810e052`（`csopencourses-seo-20261217-04-languages-compilers`），登记基线 `origin/main` 为 `5852ac343ad65b4770442e432fa8a147c4858d91`。

## 依赖与基线

- 卡面 2026-12-21 04:29 明确记录：**已解除对 C03「重写编程入门系列双语课程简介」（`90ea5644-bf76-43b4-9184-6a4103bf6964`）的依赖**，按原子卡规则可独立开发与上线，不等待上游。
- 开工核对：C03 仍为 `CREATED`，未检索到其最终评审 PASS 或合入 `origin/main` 的记录；按上述依赖清理说明不阻塞，本卡不假设拥有 C03 提交。
- 开工 `git fetch origin main` 后，本地 `origin/main` 与 `HEAD` 均为 `e60fed00a93adde377ed6108c0d8c77eb2db4610`（包含 #10 essential-tools 清理及 #9 标题提交）；本卡分支为 `feature/c3632cb2-5a2a-4cee-9-wnl`。

范围仅限 `course-content/{en,zh}/` 下的 `programming-languages-design` 4 对、`compilers` 6 对，共 10 对 20 个页面；同时维护 `src/data/course-guides.ts` 中同路径的 3 条已有指南、针对性用例、派生数据与本说明。未改其他目录课程、通用 FAQ、页面模板、解析器、标题策略或更新流程；未新增框架、队列或配置。

## 对照来源

上游底本：README 署名的 [cs-self-learning](https://github.com/pkuflyingpig/cs-self-learning/)（2026-12-21 从 `master`（commit `ea99fb127d15cceb553002a81fe3b8a4f38d0b30`）核对 `docs/编程语言设计与分析/` 与 `docs/编译原理/` 共 20 个文件）。所有页面均按课程自身主题重新组织，不逐句翻译、不替换代词或套用统一模板。

一手资料（均于 2026-12-21 实际访问核对）：

- **Stanford CS242**：[Fall 2026 课程页](https://web.stanford.edu/class/cs242/)、[syllabus](https://web.stanford.edu/class/cs242/materials.html)、[policy](https://web.stanford.edu/class/cs242/policy.html)、[staff](https://web.stanford.edu/class/cs242/staff.html)、[past exams](https://web.stanford.edu/class/cs242/exams.html)、[Fall 2019 归档](https://stanford-cs242.github.io/f19/)及其 [assignments](https://stanford-cs242.github.io/f19/assignments/)、[final](https://stanford-cs242.github.io/f19/assignments/final/)、[starter repo](https://github.com/stanford-cs242/f19-assignments)、[设计论文](https://arxiv.org/abs/1904.06750)。
- **Cambridge Semantics of Programming Languages**：[2023/24 课程页](https://www.cl.cam.ac.uk/teaching/2324/Semantics/)、[course materials](https://www.cl.cam.ac.uk/teaching/2324/Semantics/materials.html)、[past papers](https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-SemanticsofProgrammingLanguages.html)、[YouTube playlist](https://www.youtube.com/playlist?list=PL-2hPK7m5S3hVagseKDPxCBZEqg0PqZhs)（核对标题与 12 讲列表）、官方材料页列出的 `notes.pdf`、`slides.pdf`、L1/L2 模型代码链接（L1 提供 OCaml、Java、SML，两套示例均可用 SML 运行）。
- **NJU Software Analysis**：[课程主页/讲义](https://tai-e.pascal-lab.net/lectures.html)、[实验概述](https://tai-e.pascal-lab.net/intro/overview.html)、[配置指南](https://tai-e.pascal-lab.net/intro/setup.html)、[OJ 指南](https://tai-e.pascal-lab.net/intro/online-judge.html)、[自制用例说明](https://tai-e.pascal-lab.net/intro/selfmade-testcases.html)、[PA1–PA8](https://tai-e.pascal-lab.net/intro/overview.html) 各页、[Tai-e assignments](https://github.com/pascal-lab/Tai-e-assignments)、[Bilibili 录像](https://www.bilibili.com/video/BV1b7411K7P4/)。
- **PKU Software Analysis**：[Fall 2026 主页](https://xiongyingfei.github.io/SA_new/2026/)、[lectures](https://xiongyingfei.github.io/SA_new/2026/lectures.html)、[assignments](https://xiongyingfei.github.io/SA_new/2026/assignments.html)（核对 16 次作业）、[materials](https://xiongyingfei.github.io/SA_new/2026/materials.html)、[2020 archive](https://xiongyingfei.github.io/SA/2020/main.htm)、[SA lab handout](https://github.com/Flying2019/sa-lab-handout)（A1–A5、B1/B2 文档与评分说明）、[2020 燕云直播归档](https://liveclass.org.cn/cloudCourse/#/courseDetail/8mI06L2eRqk8GcsW)。
- **Stanford CS143**：[课程页](https://web.stanford.edu/class/cs143/)、[syllabus](https://web.stanford.edu/class/cs143/syllabus.html)、[course info](https://web.stanford.edu/class/cs143/course_info.html)、PA1–PA5 PDF（PA1 第 3 页确认 `cool.flex`、`test.cl` 与 `make lexer`，PA4 第 3–4 页确认 `mycoolc` 调用学生的 `cgen`，生成的汇编在 SPIM 中验证）、WA1–WA4 与答案链接、COOL 参考手册与 SPIM 手册；核对旧社区仓库 `skyzluo/CS143-Compilers-Stanford` 返回 HTTP 404。
- **KAIST CS420**：[cs420 仓库](https://github.com/kaist-cp/cs420)（README/issue 公告，最后提交 2025-04-03）、[KECC 仓库](https://github.com/kaist-cp/kecc-public)、[KECC User's Manual](https://github.com/kaist-cp/kecc-public/blob/main/bin/README.md)、[YouTube playlist](https://www.youtube.com/playlist?list=PL5aMzERQ_OZ8RWqn-XiZLXm1IJuaQbXp0)、[Google Slides](https://docs.google.com/presentation/d/1SqtU-Cn60Sd1jkbO0OSsRYKPMIkul0eZoYG9KpMugFE/edit?usp=sharing)。
- **NJU Compilers**：[2024 课程文档](http://docs.compilers.cpl.icu/)、`2024/intro`、`2024/lab`、`2024/lab-all/lab-all`、`2024/lab0`–`lab6`（L2 报全量语法错误。L3 同句多种错误报一次，同类错误逐次报告）、`2024/lab8`（一维数组传参，输出 LLVM IR，含 `combine` 样例）、[课件仓库](https://github.com/courses-at-nju-by-hfwei/compilers-lectures)、[习题仓库](https://github.com/courses-at-nju-by-hfwei/compilers-problem-set)、[2024 Bilibili 合集](https://space.bilibili.com/479141149/lists/2312309)、[OJ](https://oj.compilers.cpl.icu/)。
- **PKU Compilers**：[在线文档](https://pku-minic.github.io/online-doc/#/)与 [online-doc 仓库](https://github.com/pku-minic/online-doc)（`master` 最后提交 2026-11-18）；核对 `preface/lab`、`lv0`–`lv9`、`lv9+`、`misc-app-ref/oj`、`misc-app-ref/environment`、`misc-app-ref/examples`、[Koopa 库](https://github.com/pku-minic/koopa)、[kira-rs](https://github.com/pku-minic/kira-rs)、[@MaxXing GitHub](https://github.com/MaxXSoft) 与 [@MaxXing 博客](https://blog.maxxsoft.net/index.php/archives/145/)。
- **SJTU Compilers**：[2026 课程页](https://ipads.se.sjtu.edu.cn/courses/compilers/)（`print.html` 含完整正文）、[Schedule](https://ipads.se.sjtu.edu.cn/courses/compilers/Schedule.html)、[General Information](https://ipads.se.sjtu.edu.cn/courses/compilers/General_Information.html)、[2026 实验要求 PDF](https://ipads.se.sjtu.edu.cn/courses/compilers/assets/2026%E7%BC%96%E8%AF%91%E5%8E%9F%E7%90%86%E8%AF%BE%E7%A8%8B%E5%AE%9E%E9%AA%8C%E8%A6%81%E6%B1%82.pdf)（页面标注最后修订 2026-10-16）、[points](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/points.html)、[tutorial](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/tutorial.html)、[algorithm](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/algorithm.html)、[Prior Materials](https://ipads.se.sjtu.edu.cn/courses/compilers/Prior_Materials.html)、虎书中英文 PDF。
- **USTC Compilers**：[李诚老师 2026 秋季课程主页](https://ustc-compiler-2026.github.io/homepage/)、[2026 Lab 4](https://ustc-compiler-2026.github.io/homepage/lab4/)、[2023 课程归档](https://ustc-compiler-principles.github.io/2023)、[教材与实验资源页](https://ustc-compiler-principles.github.io/textbook)、`lab0`–`lab4` 页（Lab2 核对「提交内容」，Lab4 核对「提交方式」，均通过希冀提交）、[实验平台介绍](https://ustc-compiler-principles.github.io/2023/exp_platform_intro/)、[FAQ](https://ustc-compiler-principles.github.io/2023/faq/)、[Bilibili 实验要点总览](https://www.bilibili.com/video/BV1D7421N7c4)。

## 逐页改动与人工复核

各页保留原 H1、原路径、原元数据字段、原有二级标题锚点（含 CS143 的 `Collection of Course Resources` / `资源汇总`、PKU Compilers 新增的资源段、PKU SA 到 NJU SA 的中英文内链）、语言互链与可用的内链；每页新增 `Resource check`/`资料核对` 日期、版本与受限入口说明、8–12 周自学安排（含主题、练习、可检查产出）、项目步骤与完成判据、课程特有避坑。

| 路径 | 主要改动 | 保留与核对要点 |
| --- | --- | --- |
| `programming-languages-design/CS242` | 区分 Fall 2026 现行课程与公开的 Fall 2019 归档；写明 7 次编程作业、期中/期末比例、2 天迟交政策、独立完成要求与 Canvas 录像限制；按 2019 八次作业与期末四选一拆解产出与检查点。 | 保留 H1、原元数据、TAPL 与 arXiv 论文链接、2019 归档/作业/仓库链接；确认无公开视频，未虚报录像。 |
| `programming-languages-design/Cambridge-Semantics` | 按 2023/24 大纲重写主题（移除旧版“指称语义”误述）；区分公开讲义、幻灯片、12 讲 YouTube 录像、L1/L2 模型代码和往年试题，并标明 Moodle、supervision 与题解的权限。所有往年题题解均需 Raven 登录，带锁题解仅向教学人员开放。8 组自拟练习的第 8 周用公开讲义中的规则自检。 | 保留 H1、原始先修/语言/学时字段、TAPL/Winskel 教材与往年题链接；确认课程属 Part IB CST、12 讲、3 小时 supervisions。 |
| `programming-languages-design/NJU-SoftwareAnalysis` | 按公开课程页重写 16 讲与 8 个 Tai-e 作业（A1–A8）；补充 Java 17/Soot 前端限制、OJ 仅教育邮箱注册与排队、教师教学包受限；给出 10 周安排与自拟扩展。 | 保留 H1、Java/60 小时等字段、课程/作业/OJ 链接；更新 B 站链接去除追踪参数；核对 A6 六种上下文选择器、A7/A8 开放度。 |
| `programming-languages-design/PKU-SoftwareAnalysis` | 更新至 Fall 2026 公开版：16 次作业、20+40+40 评分、A1–A5/B1/B2 实验（含 JavaSMT/Z3、Docker grader、符号执行限制）与自选项目；保留到 NJU SA 的中英文内链；单列教学网/问卷/展示受限。 | 保留 H1、Java/Python/60 小时字段、2020 归档与燕云录像链接；确认无教材（`Course Textbook: None`），更新 2026 课程/讲义/作业/材料/实验仓库链接。 |
| `compilers/CS143` | 按 2026 春季公开页面更正为 C++ 实现、4 次书面作业 + 4 次编程作业 + 选做 PA5（最多 6% 加分）；补齐 PA1–PA4 产出与判据、SPIM/运行时接口、10 周安排；移除已 404 的旧社区仓库链接并保留署名说明。 | 保留 H1、150 小时/五星等字段、课程网站、B 站第三方录像与龙书参考；保留 `Collection of Course Resources`/`资源汇总` 原锚点；同步更新 `course-guides.ts` 指南事实与版本。 |
| `compilers/CS420` | 按公开 README/KECC 手册重写为 AST 打印 → SSA IR → CFG 化简/Mem2Reg/GVN/死代码 → RISC-V 汇编与 Csmith/creduce 流程；写明 2025 公开版、KAIST SSO/GG 限制、禁止公开 fork 与测试栈大小。 | 保留 H1、原元数据、课程仓库、YouTube 播放列表、slides/KECC/LLVM 与 README `#textbook`/`#homework-60` 链接。 |
| `compilers/NJU-Compilers` | 更新至 2024 公开文档：Java 11、ANTLR 4.9.1、LLVM 13.0.1、RARS、Ubuntu 20.04；列出 L0–L6 与选做 L7/L8、60% 实验 + 40% 开卷期末、OJ 账号申请与平台限制；保留“讨论入口以课程网站为准”。 | 保留 H1、Java/80 小时字段、龙书教材、2024 课件/习题/视频/OJ 链接；先修字段补充官方 C/Java/数据结构要求；针对 OJ 申请与输出流等避坑。 |
| `compilers/PKU-Compilers` | 将原先第一人称博客长摘录改写为第三人称：Lv0–Lv9 分阶段产出、Koopa IR 两阶段设计、Docker 镜像、CLI/构建契约、OJ 私有仓库与 HTTPS 限制；新增公开资源段并保留 @MaxXing、@PKUFlyingPig 署名。 | 保留 H1、原元数据、原 H2 `Descriptions`/`课程简介`、@MaxXing GitHub、博客、在线文档链接；核对文档仓库 2026-11-18 更新及 2022 截止时间/TODO 评分说明，不冒充当前学期安排。 |
| `compilers/SJTU-Compilers` | 按 2026 学年重写：课程讲座与课表、60% 占比的新实验（自设计源语言、实现语言不限、基础语义下限、三项选做、两道算法题与 90 个隐藏点、`compilerlab.yaml`/四脚本/GitLab 流水线/截止 2027-01-03/线下答辩）；明确旧 Tiger 六实验与旧 Gitee 链接已过时并移除该链接。 | 保留 H1、150 小时/四星等字段、课程网站、虎书中英文 PDF；先修与编程语言字段按 2026 事实更新；核对要求 PDF、功能点/算法/指南/Prior Materials 全部返回 200。 |
| `compilers/USTC-Compilers` | 按 2023 公开版与教材资源页重写：Lab1 Flex/Bison、Lab2 LightIR 分阶段、Lab3 龙芯栈式后端、Lab4 支配树/Mem2Reg/SSA、Lab5 机器无关优化、Lab6 寄存器分配与建木杯；更正 Lab4 旧概述；单列校内 SSO 录像、希冀平台与公开 B 站总览的区别。 | 保留 H1、原元数据、2023 课程页、`https://ustc-compiler-principles.github.io/textbook` 作为 assignment 资源（满足既有事实测试）、教材信息与 B 站链接；同步更新 `course-guides.ts` 指南。 |

人工复核证据：

- 20 个 Markdown 文件正文（去除代码与 URL 后）第一人称英文命中 0、中文第一人称命中 0、旧自述/联系方式命中 0；H1 与全部原有 H2 标题与基线逐字一致。
- 每页均含可见核对日期 2026-12-21、版本/受限入口说明、周计划（8–12 周）与不少于 8 条可检查产出。
- PKU SA 中英文到 NJU SA 的内链保留并通过渲染断言；其余原有效内部链接保持；外部 URL 集合共 64 个，全部返回 HTTP 200（已移除 404 的 `skyzluo/CS143-Compilers-Stanford` 与过时的 SJTU Gitee Tiger 仓库链接）。
- `course-guides.ts` 中 CS143、Cambridge-Semantics、USTC-Compilers 三条已有指南更新 `updatedAt` 与事实，描述不超过 158 字符；其余路径指南不新增、不触碰。

## 派生数据流程

正文、用例与说明提交后执行 `npm run data:generate`（不手改生成文件），核对 `src/data/generated/catalog-routes.json` 无变化、`course-revisions.json` 仅本卡 20 个正文文件哈希/日期变化、`course-search-index.json` 仅本卡 10 个路径条目的描述/摘要变化，并且不覆盖其他卡结果。

## 其他卡尚未处理的来源（仅登记，不在本卡修改）

- **R 卡**：`src/lib/markdownProcessor.ts` 仍在中文“课程资源”标题后注入 `liangtangjhz` 推广；本卡 20 个 Markdown 源文件零命中，但渲染后的中文课程页仍会出现该共享注入（由既有 `course-rendering` 测试固定）。
- **F 卡/共享组件**：`src/data/category-guides.ts` 仍含旧 SJTU“C++、150 小时、六个实验”与 CS143“Java 或 C++/5 书面 + 5 编程”等描述；共享 FAQ/分类指南、页面模板与页脚未改。
- **其他课程正文卡 C01–C12**：扫描其余 276 个 `course-content` 课程 Markdown（去代码与 URL）仍有英文第一人称 121 处、中文第一人称 91 处、`I took the version` 1 处（`en/data-structures-algorithms/CS61B.md`），由各自卡片处理；本卡未触碰其文件。

## 验证记录

验证日期：2026-12-21。基线 base：`e60fed00a93adde377ed6108c0d8c77eb2db4610`。正文、指南、用例与本文档提交：`994ec0ca144a35cb413dd9606d25069cb35f2c5f`；派生数据提交：`7068676e85a6e35007b3fe18da5d55cc8ecb8c71`（最终 head 见 PR 记录，本说明的结果补记提交在其后）。

- `npm run test:seo`：`# tests 202`、`# pass 202`、`# fail 0`（含本卡 2 个新用例；本卡用例覆盖 10 对页面的 H1、完整摘要、第三人称正文、SEO/OG/Twitter/canonical/语言互链、Course/WebPage JSON-LD、搜索索引与目录输出，以及 CS143/SJTU/PKU SA/CS242 等事实与内链断言）。
- `npm run test:ui`：`# tests 30`、`# pass 30`、`# fail 0`。
- `npm run test:gaps`：`# tests 124`、`# pass 124`、`# fail 0`。
- `npx tsc --noEmit`：退出码 0。
- `npm run lint`：退出码 0。
- `npm run build`：退出码 0，Next.js 16.2.12 构建完成并生成静态课程页；耗时约 38.8s。构建内部的 `data:generate` 因基线为 squash 合并提交，会按 `e60fed0` 的提交时间为 28 个 essential-tools 文件重算 `lastModified`（内容哈希不变）；构建后已恢复 HEAD 中其他卡的修订条目，未将其带入本卡改动。`course-search-index.json` 与 `catalog-routes.json` 在构建后逐字节不变。
- 派生数据核对：`course-revisions.json` 仅本卡 20 个文件键变化，`lastModified` 为正文提交时间 `2026-12-21T05:18:57.000Z`，哈希与正文一致；`course-search-index.json` 仅本卡 10 个路径变化（描述与摘要同步更新）；`catalog-routes.json` 逐字节不变。为遵守“勿覆盖别卡结果”，本卡未提交生成器因 squash 历史重算的 essential-tools 修订日期。
- 静态构建页与 API 核对（`next start -p 3100` 实测）：本卡 20 个中英文课程页全部返回 200；20 个页面的 `<title>`、meta description、OG/Twitter description、canonical、en/zh/x-default 语言互链、JSON-LD `WebPage`/`Course` 的 name/description/url 均一致且通过去代码/URL 后的第一人称与旧自述扫描；20 个 article 可见正文均含 `Resource check: 2026-12-21` / `资料核对：2026-12-21`。`/api/en/courses`、`/api/zh/courses` 均 200 且含本卡 10 条路径；`/api/search` 对 CS242、Cambridge-Semantics、Tai-e、CS143、KECC、SJTU-Compilers、USTC-Compilers 的中英文请求均 200、无第一人称或联系方式残留。
- 外部链接核对：本卡 20 个文件内 64 个去重 URL 全部返回 HTTP 200。页面源 Markdown 对第一人称（英文/中文）、“I took the version”、微信号/公众号/加微信/`liangtangjhz` 扫描均零命中；渲染后的中文 article 仍会出现 R 卡共享注入的 `liangtangjhz` 推广（已单列，不计入正文源文件）。
- 内部文档隔离：`public/`、`course-content/`、`.next/server/`、`.next/static/` 未检出 `course-description-languages-compilers` 文件名或本文档标识；文档仅位于根目录 `internal-docs/`。
- 差异检查：`git diff --check` 通过。

## 第四轮复审事实核对

- CS143 的 PA1–PA4 讲义规定在 myth 的作业目录执行 `make submit`。PA5 讲义给出 `/afs/ir/class/cs143/bin/pa_submit PA5`。双语正文保留公开学习者的本地验证建议。
- SJTU 2026 实验要求第 11、13 页及评分点中的 `parallel-deterministic-error` 与 `variant-recursive-type` 均列为不影响评分的附加项。双语正文保留其余选做要求和总评比例。
- CS242 Fall 2019 的四份期末说明分别规定 Lean 证明压缩包、RLU 代码压缩包（仅加分项需要 `final.pdf`）、NFStar 源代码与书面 PDF、DLang 程序压缩包与单独提交的书面 PDF。第 10 周按所选方向准备交付物，自学设计说明仍单列。

## 第五轮复审事实核对

- [SJTU 2026 实验提交指南](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/handin.html)的评分点按迟交时长折算原分。三天内保留 90%，超过三天至一周保留 80%，超过一周保留 70%。示例中原分 55、迟交四天，最终为 44 分。英文据此修正，中文保留原文并纳入回归。
- [USTC 2023 Lab0](https://ustc-compiler-principles.github.io/2023/lab0/)的实验内容要求生成 `Test.ll` 并完成 Git 练习，提交内容要求在希冀上传 `answer.pdf` 与提交 `2023_warm_up_b` 的 GitLab 仓库链接。双语正文列出仓库必备的 `warm_up.txt`、`readme.md` 和 `Test.ll`。
- [USTC 2023 建木杯赛事说明](https://ustc-compiler-principles.github.io/2023/innovative-lab/)的比赛内容要求将 SysY 编译为龙芯汇编，考核标准要求汇报功能测试通过率和性能分数，并由评委给出答辩分数。双语实验清单与第 11 周采用相同赛题，自拟扩展单列。

## 第六轮复审事实核对

- [剑桥 2023/24 Semantics 大纲](https://www.cl.cam.ac.uk/teaching/2324/Semantics/)将 Paper 6 第 9、10 题列为笔试，并单列 3 小时建议辅导。[剑桥本科教学说明](https://www.undergraduate.study.cam.ac.uk/courses/how-will-i-be-taught)说明辅导不计分。双语作业段落分别说明笔试和辅导，保留材料权限说明和自拟练习。
- [上交 2026 实验算法题说明](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/algorithm.html)说明本地 grader 从 `public-tests/suite.yaml` 读取公开算法用例，并按 `compilerlab.yaml` 的 `algorithms` 条目编译源码。双语第 8 周只检查配置和必做功能点，第 10 周实现并登记两道算法题后再用完整公开套件验收。

## 第七轮复审事实核对

- [CS242 Fall 2019 A6](https://stanford-cs242.github.io/f19/assignments/assign6/) 第 1.1 节占作业 20%，要求阅读 Wadler，解释线性类型的观点并判断示例程序能否定型。Submission 要求提交 `assign6.zip` 和第 1 题书面答案。双语作业清单与第 6 周均核验书面答案和两组程序测试。
- [CS242 Fall 2019 A7](https://stanford-cs242.github.io/f19/assignments/assign7/) 第 3 节要求 `FileReader` 异步读文件，第 4 节要求 `UseCounter` 统计创建引用的次数，并手动启用 `tests/usecount_tests.rs` 的测试。双语作业清单与第 7 周都要求启用后运行 `cargo test`。
- 北大 SysY 教程的 [Lv4](https://github.com/pku-minic/online-doc/blob/master/docs/lv4-const-n-var/README.md#L19-L60) 文法支持声明、初始化与赋值，同一块内禁止重名。[Lv5](https://github.com/pku-minic/online-doc/blob/master/docs/lv5-block-n-scope/README.md#L35-L63) 才允许语句是嵌套块，并规定内层同名声明的遮蔽范围。双语项目清单与第 5、6 周按该顺序验收。

## 第八轮复审事实核对

- [北大软件分析实验手册的提交与运行接口](https://github.com/Flying2019/sa-lab-handout#提交与运行接口)要求在 `handout/` 执行 `make package`。[Makefile](https://github.com/Flying2019/sa-lab-handout/blob/main/handout/Makefile#L10) 默认输出 `../submission.tar.gz`，[package 目标](https://github.com/Flying2019/sa-lab-handout/blob/main/handout/Makefile#L26-L27)调用打包脚本。[Docker grader 参数](https://github.com/Flying2019/sa-lab-handout/blob/main/grader/grade_submission.py#L230-L237)将 `--submission` 作为输入，`--output` 指定报告目录。双语第 8 周先自测，再打包并验收根目录归档。
- [CS242 Fall 2019 A5](https://stanford-cs242.github.io/f19/assignments/assign5/) 第 1 节用课程提供的浏览器测试核对 `mystery.wat`。第 2 节占作业 45%，要求把 `if`、`for` 和 `try`/`except` 的类型规则与单步求值规则写入 `assign5/written/solution.tex`。双语作业清单与第 5 周分别核验程序和书面规则，并保留第 3 节的控制流完整性分析。

## 第九轮复审事实核对

- [CS242 Fall 2019 A6 第 1 题](https://stanford-cs242.github.io/f19/assignments/assign6/#1-linear-type-theory-60)占全作业 60%，其中[第 1.1 节的阅读和书面作答](https://stanford-cs242.github.io/f19/assignments/assign6/#11-read-the-paper-20)占全作业 20%。双语清单分别标出两级分值，保留书面答案和 `assign6.zip` 程序提交说明。
- [南大 2024 L3 类型检查手册](http://docs.compilers.cpl.icu/2024/lab3-type/lab3-type.md)第 22 行规定合法输入在标准错误打印 `No semantic errors in the program!`。英文清单验收同时检查该提示和无误报，与第 4 周一致。
- 北大 SysY 教程的 [Lv3.3](https://github.com/pku-minic/online-doc/blob/master/docs/lv3-expr/comp-n-logical-exprs.md)和 [Lv3.4](https://github.com/pku-minic/online-doc/blob/master/docs/lv3-expr/testing.md)覆盖比较与逻辑表达式，[Lv3 语义规范](https://github.com/pku-minic/online-doc/blob/master/docs/lv3-expr/README.md#语义规范)明确暂不要求短路求值。英文 Lv3 清单检查优先级与布尔转换，短路仍在 [Lv6.2](https://github.com/pku-minic/online-doc/blob/master/docs/lv6-if/short-circuit.md)对应的关卡验收。

## 第十轮复审事实核对

- 北大 SysY 教程的 [Lv6.2](https://github.com/pku-minic/online-doc/blob/master/docs/lv6-if/short-circuit.md#L43)要求实现短路求值，并说明只有包含函数调用的表达式才可能产生副作用。[Lv8.1](https://github.com/pku-minic/online-doc/blob/master/docs/lv8-func-n-global/func-def-n-call.md)引入函数调用语法。双语项目清单和第 7 周检查嵌套条件及 IR 分支能否跳过右操作数，函数调用的副作用用例放在 Lv8 和第 9 周。

## 第十一轮复审事实核对

- [南大 2024 L4 IR 手册](http://docs.compilers.cpl.icu/2024/lab4-ir/lab4-ir.md)第 148 行规定 Part 1 的输出格式，包括第三行空行和 `mainEntry`。第 150–176 行列出 Part 2 对局部与全局变量和 `const int` 的要求，并给出 `return a + g_var` 样例。双语清单和第 5 周分别验收格式和执行结果，第 6 周继续练习 L5 函数与控制流。
- [南大 2024 L6 寄存器分配手册](http://docs.compilers.cpl.icu/2024/lab6-register-allocation/lab6-register-allocation.md)第 65–67、81、199–205、347 行规定输入沿用 L4 子集。Part 1 处理 `main` 和表达式，Part 2 加入局部与全局变量，Part 3 必须实现线性扫描。双语第 7 周验收前两部分，第 8 周实现线性扫描，并用课程修改版 RARS 核对实际执行的 load/store 次数。

## 第十二轮复审事实核对

- [上交 2026 课程说明](https://ipads.se.sjtu.edu.cn/courses/compilers/print.html)第 182、229 行列出 Appel 的 *Modern Compiler Implementation in C*，第 376 行说明实验实现语言不限。[作者的配套代码页](https://www.cs.princeton.edu/~appel/modern/c/project.html)对应 C 版。双语编程语言字段区分教材示例与实验选型，回归覆盖正文、事实栏和生成的搜索索引。

## 第十三轮复审事实核对

- 2026-12-21 核对[李诚老师 2026 秋季课程主页](https://ustc-compiler-2026.github.io/homepage/)及 [Lab 4](https://ustc-compiler-2026.github.io/homepage/lab4/)。阶段一为支配分析与 Mem2Reg，阶段二要求在 `LoopDetection.cpp` 和 `LICM.cpp` 中完成循环检测与循环不变代码外提。2026 框架已提供 phi 指令的后端翻译。
- 中英文正文和导读都将原实验步骤标为 [2023 归档](https://ustc-compiler-principles.github.io/2023)自学路线，保留教材实验框架下载。官网入口指向 2026 秋季班。双语回归覆盖实验阶段、归档清单、官网入口及 `Course.sameAs`。

## 第十四轮复审事实核对

- 2026-12-21 核对 [2023 归档的教学课件](https://ustc-compiler-principles.github.io/2023/#教学课件)与[教材资源页](https://ustc-compiler-principles.github.io/textbook/)。归档源码第 1318 行起列出逐讲课件。教材页源码第 470–487 行提供教材代码、六个实验框架与慕课入口，第 485 行说明龙芯慕课课件需申请。
- 双语正文概览分别链接这两处，保留 B 站实验要点总览、校内录播和提交说明，以及 2026 官网和 Lab 4 两阶段说明。渲染回归核对课件直达链接、教材资源归属及龙芯课件的获取方式。

## 第十五轮复审事实核对

- [CS242 Fall 2019 A2 第 3 题](https://stanford-cs242.github.io/f19/assignments/assign2/#3-typed-language-extensions-40)占作业 40%。双语作业清单和第 2 周产出均要求分析给定的 `let` 和 `rec` 规则，为不安全的一套给出反例并解释所违反的性质，以及证明另一套规则满足进展性与保持性。渲染回归分别检查两处。

## 第十六轮复审事实核对

- [CS242 Fall 2019 A2 第 2.2 题](https://stanford-cs242.github.io/f19/assignments/assign2/#22-new-semantics-15)占作业 15%，要求在书面解答第 2 部分给出保持动态作用域的 `let` 操作语义。双语作业清单与第 2 周产出分别列出第 2.1 题求值证明、第 2.2 题操作语义与第 3 题类型安全分析。双语渲染回归覆盖清单和周产出。

## 第十七轮复审事实核对

- 2026-12-22 核对 [CS242 Fall 2019 A6 第 1.3 节](https://stanford-cs242.github.io/f19/assignments/assign6/#13-converting-to-linear-types-20)，该节占作业 20%，要求改造 `assign6/program/ocaml/src/slang.ml` 的类型检查器，每个绑定变量恰好使用一次，函数调用次数不受限制。[官方 `main.ml` 第 68–69 行](https://github.com/stanford-cs242/f19-assignments/blob/master/assign6/program/ocaml/src/main.ml#L68-L69)要求拒绝重复使用变量的 `p_overused_var` 和未使用变量的 `p_unused_var`。
- 遗漏源于中英文 Markdown 的 A6 清单及第 6 周安排，两处现均明确类型检查器规则及两个拒绝用例。沿 `loadCourse` → `markdownToHTML` → `MDXRenderer` 核对展示链路。扩展原有 A6 双语回归，分别检查作业清单、第 6 周练习与产出。正文修改前，两种语言的四个子检查均失败，修改后 6/6 通过（含两个父用例）。
- 本轮全量核验均退出 0，`npm run test:seo` 为 459/459（含新增的四个子检查），`npm run test:ui` 为 30/30，`npm run test:gaps` 为 124/124，`tsc --noEmit`、`npm run lint` 和 `npm run build` 通过。构建生成 445 个静态页面；双语 CS242 生产 HTML 分别核对清单、练习和产出，本卡 20 个生产课程页的正文、H1、描述与 canonical 均通过检查。
- 用 `npm run data:generate` 重新生成 148 条搜索记录与 296 条课程修订记录。相对本轮评审 HEAD `e53b239`，仅两个 CS242 修订条目的哈希及提交时间变化，296 个正文哈希全部匹配；搜索索引与目录路由逐字节一致。构建后再生成一遍，三个派生文件均逐字节稳定。复审继续覆盖 `b191994..HEAD` 的完整 26 文件及原始 10 对课程需求。

## 第十八轮复审事实核对

- [南大 2024 L0 手册](http://docs.compilers.cpl.icu/2024/lab0-test/l0.md)第 89–98 行要求按实验建分支并保留编译时生成的 Git 提交。第 105–118 行说明 `make submit` 打包并自动上传，也可在对应作业手动上传 `submit.zip`。第 124–145 行要求 `src/Main.java` 从命令行取文件路径，在标准输出复现 `cat` 的结果且不多加换行。双语渲染回归修前 0/2、修后 2/2。

- 北大双语正文在助教署名处恢复基线 `b191994` 中的 [@MaxXing GitHub](https://github.com/MaxXSoft) 链接。渲染回归在署名段检查锚文本和目标地址，并检查课程资源中的博客入口，修前 0/2、修后 2/2。

## 第十九轮复审事实核对

- [北大软件分析实验手册第 49–69 行](https://github.com/Flying2019/sa-lab-handout/blob/main/README.md#L49-L69)区分本机构建所需的 JDK 17+、Python 3.8+、Make 与仅运行 Docker grader 所需的 Python、Docker。[默认构建脚本](https://github.com/Flying2019/sa-lab-handout/blob/main/handout/run_build.sh#L5)执行 `make build`，[Makefile 第 12–30 行](https://github.com/Flying2019/sa-lab-handout/blob/main/handout/Makefile#L12-L30)用仓库自带的 Gradle Wrapper 构建 Java 项目和检查 SMT，并用 Python 打包。
- 错误来自双语课程 Markdown 的准备说明。两页均已更正本机依赖和 Docker grader 的宿主依赖，保留原有 Make 命令。沿 `loadCourse`、`markdownToHTML` 和 `MDXRenderer` 核对展示链路。两项新增渲染回归修前 0/2、修后 2/2，原有双语自测与打包回归同时通过。

## 第二十轮复审事实核对

- 南大[2024 实验页「过期提交」](http://docs.compilers.cpl.icu/2024/lab.md)明确要求截止后切到对应的 copy 分支并提交到同名作业，以 `lab2-copy` 为例。[实验总览](http://docs.compilers.cpl.icu/2024/lab-all/lab-all.md)另列延期申请，最晚截止后 72 小时，按最高提交分数的 70% 计。双语正文分别说明正常归档上传、延期计分和截止后自测。L0 复用提交流程，第 10 周按 copy 入口自测，无 OJ 账号时留存本地结果。未登录 OJ 或试交。
- 双语渲染回归覆盖三个流程、L0 和第 10 周。新增用例修前 0/2、修后 2/2，原有两项归档上传与 L0 标准输出回归同时通过。
- 2026-12-22 对照斯坦福 [CS242 Fall 2026 课表](https://web.stanford.edu/class/cs242/materials.html)及保存的官方 HTML。课表列出 18 份讲义和 1 份 Haskell 笔记，第 8 讲为 [Continuations](https://web.stanford.edu/class/cs242/materials/lectures/lecture08.pdf)。评审匿名核验 19 份均返回 HTTP 200 和 `application/pdf`。双语页面补齐公开入口，区分 Canvas 中的当季作业与录像，并保留 [2019 作业归档](https://stanford-cs242.github.io/f19/assignments/)实践路线。
- CS242 双语渲染回归覆盖讲义入口、数量、第 8 讲示例、当季课程权限和 2019 作业路线。新增用例修前 0/2、修后 2/2，原有两项 2019 期末项目回归同时通过。

## 第二十一轮复审事实核对

- 评审核对[上交 2026 实验开发指南](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/tutorial.html)第 207–215、239–242 和 272 行，确认官方本地评测所需的 `grader/` 与 `public-tests/` 随登录后获取的 `course/materials` 提供，预构建镜像运行时仍需挂载材料目录。本轮未取得教程正文，沿用该评审证据。另用已保存的[官方算法题页面](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/algorithm.html)核对前缀表达式求值和合并有序数组均提供公开输入与预期输出样例。未登录课程平台或运行受限 grader。
- 双语课程正文保留有权限者第 8 周验证配置与必做功能、第 10 周完成两道算法题后运行完整公开套件的顺序。无课程账号者第 8 周按公开功能点表自建正反例，第 10 周比对两道算法题公开样例的实际与预期输出，并将结果记为自测。沿 `loadCourse`、`markdownToHTML` 和 `MDXRenderer` 核对展示链路，双语渲染回归修前 0/2、修后 2/2。
- 串行验证通过：SEO 469/469、UI 30/30、gaps 124/124、lint、类型检查与生产构建 445/445。核对本卡 20 个生产课程页的周计划、H1、描述和 canonical，并确认上交双语页面包含两条验收路线和公开资源链接。重生成后 296 个课程正文哈希均匹配，本轮仅两个上交修订条目变化，搜索索引和目录路由逐字节一致。

## 第二十二轮复审事实核对

- 对照保存的斯坦福 [PA1 讲义](https://web.stanford.edu/class/cs143/handouts/PA1.pdf)第 3、6 节、[PA2 讲义](https://web.stanford.edu/class/cs143/handouts/PA2.pdf)第 2、6 节与 [PA4 讲义](https://web.stanford.edu/class/cs143/handouts/PA4.pdf)第 2、4 节。课程工程在 `myth` 上通过 `pa_fetch` 获取。PA1 在工程里运行 `make lexer`，并与 `myth` 上的参考 lexer 比对。PA2 的 AST 包和树打印工具随工程提供。PA4 的 `mycoolc` 默认把课程参考 lexer、parser、语义分析器和学生的 `cgen` 串起来。
- 双语课程正文和导读都说明课程工具的前提。第 1 周按公开规范手列期望 token、错误类别与行号，再对照自写扫描器。第 8 周用自写前端和生成器输出独立汇编，在本地 SPIM 对照期望结果并记录为自测。沿 `loadCourse`、`markdownToHTML`、`MDXRenderer` 核对正文，导读由 `CourseStudyGuide` 读取并展示。以评审 HEAD `d584bc2` 为修前对照，两项双语回归修前 0/2、修后 2/2。未登录 `myth`、执行 `pa_fetch` 或运行受限评测。
- 保存的斯坦福 [CS143 官方首页](https://web.stanford.edu/class/cs143/)的 Lectures 列表有 18 个讲次条目。排除 HTML 注释掉的第 18 讲 PDF 链接后，有 17 个可下载 PDF 链接；第 18 项仅显示 JIT Compilers and Fast Compilation 标题。中文概况据此区分讲次条目与可下载课件。对应的事实回归以第一项提交 `7faf4b0` 为修前对照为失败，修订后通过，另外两项已有 CS143 回归继续通过。

## 第二十三轮复审事实核对

- 留存的南大 [2024 实验总览](http://docs.compilers.cpl.icu/2024/lab-all/lab-all.md)第 27、31 行说明报告要求以单项手册为准，评分比例仅适用于含报告的实验。[L0 手册](http://docs.compilers.cpl.icu/2024/lab0-test/l0.md)第 84、140–141 行说明选做提交时需替换 PDF 报告，该实验不计入总分。L1–L8 的手册均写明无需报告。双语概况据此说明提交要求，并从 Git 与 Makefile 误区中移除报告扣分提示。经 `loadCourse` 和 `markdownToHTML` 检查两处渲染内容，双语回归修前 0/2、修后 2/2。

- 留存的南大 [2024 L7 静态检查器手册](http://docs.compilers.cpl.icu/2024/lab7-static-checker/checker.md)第 23–31 行规定无语义错误时静默，诊断使用标准错误。第 266–272 行给出缺陷样例的输出，第 20 行 type 12 一次，第 43 行 type 16 三次。双语实验步骤和第 9 周产出分别写明两类输入的可检查结果。沿课程详情页的 Markdown 渲染链路核对，新增双语用例修前 0/2、修后 2/2。

- 串行验证通过：`npm run test:seo` 735/735、`npm run test:ui` 32/32、`npm run test:gaps` 124/124、`tsc --noEmit`、`npm run lint`、`npm run build` 443/443。逐页核对本卡 20 个生产课程页的 H1、描述、canonical 与周计划，另在南大双语生产页面核对报告要求、L7 步骤与第 9 周产出。
- `npm run data:generate` 生成 148 条搜索记录与 296 条课程修订记录。296 个正文哈希均匹配，相对评审提交 `8cf225cb` 只有南大双语修订记录变化，搜索索引与目录路由逐字节一致。复审覆盖 `387bd573..HEAD` 的完整 26 个文件与原始 10 对课程需求。

## 第二十四轮复审事实核对

- 2026-12-23 对照斯坦福 [Fall 2019 期末项目页](https://stanford-cs242.github.io/f19/assignments/final/)与 [Fall 2026 课表](https://web.stanford.edu/class/cs242/materials.html)。2019 秋季期末项目为 Lean、RLU、NFStar 和 DLang 四选一。Agda 是 2026 秋季第 16 讲，仍保留在该学期的主题概况中。
- 双语课程 Markdown 的第 10 周曾把 Agda 列为期末方向，该文案经 `loadCourse`、`markdownToHTML` 和 `MDXRenderer` 展示在课程页。两页第 10 周改为四选一，按上方项目清单核对交付物并记录可复现的检查结果，保留自学结课项目的环境与设计说明。新增双语渲染回归修前 0/2、修后 2/2，原有两项期末交付回归也通过。
- 串行验证通过。SEO 737/737、UI 32/32、gaps 124/124、`tsc --noEmit`、`npm run lint` 和 `npm run build` 443/443。本卡 20 个生产课程页均通过 H1、描述、canonical 与周计划核对，并在 CS242 双语生产页面核实第 10 周和 2026 主题概况。`npm run data:generate` 生成 148 条搜索记录与 296 条课程修订记录，296 个正文哈希均匹配。相对评审提交 `d24df2a` 仅两条 CS242 修订记录变化，搜索索引与目录路由逐字节一致。复审仍覆盖 `387bd573..HEAD` 的完整 26 个文件及原始 10 对课程需求。

## 第二十五轮复审事实核对

- 2026-12-23 对照 KECC 上游提交 `1aa18bce300b40a213c540988a4c4234d73244cb`。[命令入口](https://github.com/kaist-cp/kecc-public/blob/1aa18bce300b40a213c540988a4c4234d73244cb/bin/kecc.rs#L91-L109)先把 C 解析成 AST，再由 `-p` 调用 `write`。[测试辅助函数](https://github.com/kaist-cp/kecc-public/blob/1aa18bce300b40a213c540988a4c4234d73244cb/src/tests.rs#L78-L103)将打印结果写入 `temp.c`，重新解析并用 `is_equiv` 比较两棵 AST。[test_examples_write_c](https://github.com/kaist-cp/kecc-public/blob/1aa18bce300b40a213c540988a4c4234d73244cb/tests/test_examples.rs#L89-L99)对示例集执行该检查。本轮核对上游源码，未运行其 Rust 测试。
- 错误来自 CS420 双语 Markdown 的 AST 打印步骤与第 1 周任务。两处均已明确由已有 AST 输出合法 C 源码，并用 `test_examples_write_c` 验证重新解析得到等价 AST。沿 `loadCourse`、`markdownToHTML` 和 `MDXRenderer` 核对展示链路，双语渲染回归修前 0/2、修后 2/2，在两份生产 HTML 中核实步骤、练习和产出。
- SEO 739/739、UI 32/32、gaps 124/124、`tsc --noEmit`、`npm run lint` 和 `npm run build` 443/443 均通过。本卡 20 个生产课程页的 H1、描述、canonical 和周计划均通过核对。`npm run data:generate` 生成 148 条搜索记录及 296 条修订记录，全部正文哈希匹配。相对评审提交 `638b6b6` 仅 CS420 双语修订记录变化，搜索索引和目录路由逐字节一致。复审覆盖 `387bd573..HEAD` 的完整 26 个文件及原始 10 对课程需求。

## 第二十六轮复审事实核对

- 2026-12-23 对照 KECC 上游提交 `1aa18bce300b40a213c540988a4c4234d73244cb`。[示例测试](https://github.com/kaist-cp/kecc-public/blob/1aa18bce300b40a213c540988a4c4234d73244cb/tests/test_examples.rs#L181-L219) 分别在 IR 上检查 GVN、死代码消除和组合优化。[端到端测试](https://github.com/kaist-cp/kecc-public/blob/1aa18bce300b40a213c540988a4c4234d73244cb/tests/test_examples.rs#L265-L268) 调用的 [测试辅助函数](https://github.com/kaist-cp/kecc-public/blob/1aa18bce300b40a213c540988a4c4234d73244cb/src/tests.rs#L482-L513) 还需要 `Asmgen`、RISC-V 交叉编译器和 QEMU。本轮核对上游源码，未运行其 Rust 测试。

- CS420 双语 Markdown 在第 5 步提前要求端到端测试通过，经 `loadCourse`、`markdownToHTML` 和 `MDXRenderer` 展示在课程页。第 5 步改用 `test_examples_gvn`、`test_examples_deadcode` 和 `test_examples_optimize`。第 6 步和第 9 周保留 `test_examples_end_to_end`，Csmith 批量练习仍安排在第 10 周。双语渲染回归修前 0/2、修后 2/2，已在两份生产 HTML 核对三处验收。

- 串行验证通过。SEO 741/741、UI 32/32、gaps 124/124、`tsc --noEmit`、`npm run lint` 和 `npm run build` 443/443。核对本卡 20 个生产课程页的 H1、描述、canonical 和周计划。`npm run data:generate` 生成 148 条搜索记录及 296 条修订记录，全部正文哈希匹配。相对 `0588e9c` 仅两条 CS420 修订记录变化，搜索索引和目录路由逐字节一致。复审覆盖 `387bd573..HEAD` 的完整 26 个文件及原始 10 对课程需求。
