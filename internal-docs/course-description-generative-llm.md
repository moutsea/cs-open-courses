# 生成模型与大语言模型课程简介重写

2026-12-21 实施。Kandev 卡 `f6c0ce17-5c7b-4174-87f2-abcd94c08ce3`（C11）。登记基线及本地 `origin/main`、起点 `HEAD` 均为 `e60fed00a93adde377ed6108c0d8c77eb2db4610`。任务说明 2026-12-21 04:29 已解除对 C10「重写计算机图形学双语课程简介」的依赖，本卡按原子卡规则独立开发、验证与交付，未等待上游，也未修改其他卡片范围；单卡单 PR，目标 `main`，合并与部署由「部署与验收」处理。

本次实现提交：

- 正文、指南与测试：`5de4f962a42b83886d88f5ac6823d9f86a5476c0`
- 派生数据：`9976e4c8013182a32a54b9c6ad9f20335c746cf8`
- 测试修正：`a9f2afade53c8326877fa744da5f400c1825a174`（路线图无课程摘要时，目录断言允许 `summary` 为空）
- 分支：`feature/f6c0ce17-5c7b-4174-8-yu1`。最终 head 见 PR 记录（本文件的结果补记提交在其后）。

## 交付范围

仅修改 `course-content/{en,zh}/` 下 `deep-generative-models`、`large-language-models`（递归）的 20 对页面、`src/data/course-guides.ts` 中新增的 `deep-generative-models/roadmap` 双语指南、`tests/seo.test.ts`、`tests/course-rendering.test.tsx`、`src/data/generated/` 派生数据和本说明。共 40 个 Markdown 文件重写；未改其他目录课程、共享 FAQ、页面模板、解析器、标题策略、更新流程或 `course-videos.json`。

| 路径 | 英文正文 | 中文正文 | 本次处理与保留要点 |
| --- | --- | --- | --- |
| `deep-generative-models/CMU10423` | 重写 | 重写 | 对齐 Fall 2026（mlcourse.org/10423，Aran Nayebi、Matt Gormley）：Slot A 纯人工，截止即开放 AI 辅助的 Slot B；逐题取高后合计乘 90%，Slot A 总分超过 50% 另加 10 个百分点。10-423 的 5 次作业合计占总评 30%，10-623 与 10-723 的 6 次作业（含 HW623）合计也占总评 30%。保留其余评分构成、三人项目和 11 月 5 日提案说明，以及 Spring 2026 归档链接 |
| `deep-generative-models/CMU15-779` | 重写 | 重写 | 直接 CMU 主机超时，改用 Internet Archive 2026-10-21 快照（子页；首页重定向至 2026-09-06），核对 Fall 2025 课表、阅读论文、50% 项目与 30% 阅读作业；保留 AUTO-GENERATED 来源注释与自动更新来源行 |
| `deep-generative-models/CS294-158` | 重写 | 重写 | 对齐 Spring 2024 归档：Pieter Abbeel 等、4 次作业、4 月 11 日期中、项目提案/里程碑/报告/视频与 60/10/30 评分；保留全部原链接并补项目页与作业仓库 |
| `deep-generative-models/MIT6.S184` | 重写 | 重写 | 对齐 2026 版（IAP 2026，页面跳转 `/2026/`）：五讲、三个实验、arXiv:2506.02070（2026 版）、Gradescope via Canvas 权限；保留原裸网站 URL 与学时 `20` |
| `deep-generative-models/MIT6.S978` | 重写 | 重写 | 对齐 Fall 2024 归档：Kaiming He、双周习题、研讨报告与 40% 期末项目（提案/展示/博客）；保留原链接 |
| `deep-generative-models/large-language-models/CMU11-667` | 重写 | 重写 | 以 Fall 2025 归档（2025.cmu-llms.org，Jaromir Savelka、Yubin Kim）作为 11-667 主页和作业主入口，按归档作业页与日程列出 #0–#4 和小型项目。主站与其作业页标明属于 Spring 2026 11-766（Fernando Diaz、Daphne Ippolito），保留 100+ hours 元数据 |
| `deep-generative-models/large-language-models/CMU11-711` | 重写 | 重写 | 本页采用 Fall 2025（cmu-l3.github.io/anlp-fall2025，Sean Welleck），保留 Fall 2024（Graham Neubig）原网站/作业链接及 100 hours；补齐 A1 Build Your Own LLaMa、A2 系统、A3 文献综述/基线复现、A4 项目与海报；原 2024 日程/作业页为空占位已注明 |
| `deep-generative-models/large-language-models/CMU11-868` | 重写 | 重写 | 对齐 Fall 2026（站点标注 CMU 11868，Lei Li）：7 次作业（5 必做 + 2 选做）、44% 作业/44% 项目/10% 测验/2% 参与、PSC 排队与无旁听；保留 Syllabus、Assignments（`llmsystemhomework`）与 120 hours，FAQ 以正文链接保留。官方 Projects 页的中期和最终报告均无页数上限，6 页和 8 页是简洁篇幅示例，双语渲染同时核对截止日期 |
| `deep-generative-models/large-language-models/CS224G` | 重写 | 重写 | 对齐 Winter 2026（John Whaley、Jan Jannink）：十周、四个双周冲刺、2-5 人团队、10/45/45 评分、3 月 19 日 Demo Day、无录像；保留原三链接 |
| `deep-generative-models/large-language-models/CS324` | 重写 | 重写 | 对齐 Winter 2021-22 归档：Percy Liang 等、20% 论文评审 + 两个 40% 项目、ANLI/GPT-3 实验、OpenWebText-WordLength 与 CodaLab；保留原站点并补项目 PDF 与基础模型报告 |
| `deep-generative-models/large-language-models/CS336` | 重写 | 重写 | 对齐 Spring 2026：Tatsunori Hashimoto、Percy Liang、5 次作业（A1-A5）、5 单元、Gradescope 与荣誉准则、GPU 自学价格与 Modal 赞助。A3 的公开 IsoFLOPs 数据练习与校内训练 API 分开说明。无公开官方期末项目已注明；保留原链接 |
| `deep-generative-models/large-language-models/Full-Stack-Deep-Learning` | 重写 | 重写 | 区分 Spring 2023 LLM Bootcamp、FSDL 2022 同步班及免费自学材料，补同步班项目日期、评分与结业证书 |
| `deep-generative-models/large-language-models/HuggingFace-LLM-Course` | 重写 | 重写 | 对齐 LLM Course 0–12 章。第 1–11 章有测验，第 12 章安排实作，第 1、11 章考试需登录。第 2 周用同一情感分类检查点及分类头，按 pipeline 的 softmax 与标签映射比对标签和分数。保留原资源链接、免费开源、暂无证书及 Colab/Hub 账号说明 |
| `deep-generative-models/roadmap` | 重写 | 重写 | 按学习目标和选课顺序独立重写双语开头，先从动手训练建立生成模型基础，再按语言模型方向选课。原推荐分组和链接保留，双语渲染复核开头与署名；保留原作者归属（Yinmin Zhong，cs-self-learning 提交 `2b4ba63b`）并补核对日期；保留全部原内链，新增顶级 `large-language-models` 目录 6 门课与 CMU 15-779 的内链，外部推荐补 Stanford CS236；新增 `course-guides.ts` 同名指南以提供 SEO 标题与描述 |
| `large-language-models/Berkeley-LLM-Agents` | 重写 | 重写 | 对齐 Fall 2024（Dawn Song、Xinyun Chen、Alex Pan、Sehoon Kim）：1-4 学分制、阅读总结、文章/实验/项目替代关系、评分表、项目时间线（至 12 月 17 日）与 Edstem/Gradescope；Week 1 的自纠错练习保留初答和修订稿，并检查修订是否纠错或引入错误；逐字保留既有测试要求的双语核心句 |
| `large-language-models/CMU11-664` | 重写 | 重写 | 对齐 Fall 2025（Graham Neubig、Amanda Bertsch，限 45 人）：三个共享任务为数学推理、多项选择问答与开放式生成；三次个人作业各自通过 Canvas zip（`code/`、`report.pdf`）提交；HW2 含 Best-of-n/MBR（30 分）、Self-Refine（30 分）、MCP 与 Agent API（30 分，含 ReAct 深度研究 Agent）和共享任务（10 分）。HW3 是硬件基准、KV cache、批处理伪代码与投机解码，禁用 vLLM/SGLang 等现成服务；期末 API 服务、COLM 报告与海报是独立交付阶段；15/20/20/20/25 评分与 3 个免费迟交日；保留原六条资源链接 |
| `large-language-models/CMU11-777` | 重写 | 重写 | 对齐 Fall 2024（Daniel Fried、Yonatan Bisk）：70/20/10 评分、R1-R4 与展示节点、6 个团队迟交日、Canvas 视频、有限 AWS 额度与种子任务；保留原四链接 |
| `large-language-models/ETH-LLM` | 重写 | 重写 | 对齐 Spring 2025（Ryan Cotterell、Mrinmaya Sachan、Florian Tramèr）：测度论到安全隐私、50% 期末 + 50% 三次个人作业、4 月 30 日/5 月 30 日截止、Moodle/Zoom 与课程笔记三部分。按官方 Assignment Deadlines 区分特殊情况申请延期与超过适用截止时间不计分，并在双语渲染中复核；保留原四链接 |
| `large-language-models/PKU-LLM-Alignment` | 重写 | 重写 | 对齐 2025 春季（Yaodong Yang、Yixin Zhu）：15 讲日程、HW1 30 分（BPE/GPT-2 复现/LoRA，LoRA 环境自选，不限定 GPU 型号）、HW2 20/40/40（华为云 Ascend 服务器、显存与批大小提示）、HW3 NVIDIA DOCA/BlueField-3 与 26 套共享环境；保留原六链接 |
| `large-language-models/Tsinghua-LLM-From-Scratch` | 重写 | 重写 | 对齐 Fall 2025（Kaifeng Lyu）：CUDA/Triton/注意力和 Qwen/数据闭环讲座、四次作业各 15%（Qwen3 推理、Triton、100M 预训练、0.6B 10B token + SFT）与 40% 小组项目；2026 页面仅列出 9 月 16 日导论已注明；保留原三链接 |

## 逐页来源、版本与访问核对

除 CMU 15-779 使用 Internet Archive 快照外，其余页面均在 2026-12-21 实际访问官方页面核对；每页正文均显示核对日期 `2026-12-21`。所有课程页的概述段均不超过 150 字符并以句末标点结束，SEO 描述不超过 158 字符且无省略号。

| 路径 | 一手来源与核对版本 | 受限入口 / 算力说明 |
| --- | --- | --- |
| `CMU10423` | `https://www.mlcourse.org/10423`、`/syllabus`、`/schedule`、`/project`（Fall 2026；Aran Nayebi、Matt Gormley） | 站点/讲义/日程公开；Ed、PhiGrade、Zoom/Panopto、随堂测验/考试仅选课；原 `cs.cmu.edu/~mgormley/courses/10423/` 作为 Spring 2026 归档保留，本环境直连超时 |
| `CMU15-779` | `https://web.archive.org/web/20260906020721/https://www.cs.cmu.edu/~zhihaoj2/15-779/` 与 schedule/logistics/materials 的 2026-10-21 快照（页面仍为 Fall 2025 日期，Zhihao Jia） | 幻灯片/阅读/日程公开；Piazza、Canvas、Gradescope 限选课；不提供正式旁听；PSC/集群非课程承诺 |
| `CS294-158` | `https://sites.google.com/view/berkeley-cs294-158-sp24/home`、`/home/final-project`、`https://github.com/rll/deepul`（Spring 2024 归档，Pieter Abbeel 等） | 站点、Google Drive 幻灯片/PDF、YouTube 与作业仓库公开；EdStem、Google Doc 提案、期中与成绩限选课 |
| `MIT6.S184` | `https://diffusion.csail.mit.edu/`（跳转 `/2026/index.html`）、2026 lecture notes、`https://github.com/eje24/iap-diffusion-labs/tree/2026`、arXiv:2506.02070（2026 版） | 主页、讲义、笔记、Lab 与 Colab 公开；Gradescope via Canvas 限 MIT 学生；IAP 2026 |
| `MIT6.S978` | `https://mit-6s978.github.io/`、`/schedule.html`（Fall 2024，Kaiming He） | 站点、日程、阅读与幻灯片公开；Piazza/Canvas 与课堂展示限 MIT 学生；无更新公开版本 |
| `CMU11-667` | `https://2025.cmu-llms.org/`（Fall 2025，Jaromir Savelka、Yubin Kim）及 `https://cmu-llms.org/`（Spring 2026 11-766，Fernando Diaz、Daphne Ippolito） | 站点/幻灯片/阅读/作业公开；Piazza/Canvas 限 CMU；课堂与考试线下，录像不保证 |
| `CMU11-711` | `https://cmu-l3.github.io/anlp-fall2025/`、`/assignments/assignment1`（Fall 2025，Sean Welleck）；保留 `https://www.phontron.com/class/anlp-fall2024/` 及 assignments（Fall 2024，Graham Neubig；2024 日程/作业页为空占位）。`https://cmu-l3.github.io/anlp-spring2026/` 标注 Spring 2026、LTI 11-711 并公开日程，用于核对版本范围 | Fall 2025 站点、幻灯片与代码公开，页面称课堂录制并发布；Canvas 测验/提交与 Piazza 需 CMU 账号；2024 Canvas 录像需 CMU 登录 |
| `CMU11-868` | `https://llmsystem.github.io/llmsystem2026fall/`、`/docs/Syllabus`、`/docs/Logistics`、`/docs/Projects`、`/docs/FAQ`、`https://llmsystem.github.io/llmsystemhomework/`（Fall 2026，Lei Li；站点标 11868） | 幻灯片/作业仓库/项目页公开；Ed、PSC 账号、Gradescope 限选课；PSC 排队可超 24 小时；无教材，PMPP 4th 通过 CMU 图书馆登录；不提供正式旁听 |
| `CS224G` | `https://web.stanford.edu/class/cs224g/`、`/schedule.html`、`/outcomes.html`（Winter 2026，John Whaley、Jan Jannink）。官方日程 Demo Day 的 Pitch Session 写明 “5-minute project demonstrations per team with recorded demos”。第 10 周自学方案可选演示视频或现场构建。 | 站点、日程、项目/成果与 Demo Day 录像公开；Slack/Canvas 限选课；无录像/Zoom，出勤强制 |
| `CS324` | `https://ai-deeplang.github.io/large-language-models/`、`projects/CS324_P1.pdf`、`P2.pdf`（Winter 2021-22 归档，Percy Liang、Tatsunori Hashimoto、Christopher Ré） | 站点与 PDF 公开；Canvas/Zoom/录像、Ed、Gradescope 限 Stanford；Project 1 有 GPT-3 token 配额，Project 2 有 CodaLab GPU 预算 |
| `CS336` | `https://cs336.stanford.edu/`（Spring 2026，Tatsunori Hashimoto、Percy Liang） | 站点/讲义/YouTube/GitHub 公开；Gradescope、Slack、答疑限选课。A3 可用公开数据练习 IsoFLOPs 拟合。校内训练 API 需 Stanford 八位学号与校网（必要时 VPN）。无官方期末项目。GPU 自学选项与 Modal 赞助价格见页面（2026-03-28 价格） |
| `Full-Stack-Deep-Learning` | `https://fullstackdeeplearning.com/llm-bootcamp/`（Spring 2023 两日 Bootcamp）、`https://fullstackdeeplearning.com/course/2022/`（9 月 5 日提案，10 月 10 日展示与截止）、`https://fullstackdeeplearning.com/course/2022/announcement/#how-do-the-projects-work`（五人组队、四周、按完成度评分） | 录像与资料公开，自学无评分和证书。原同步班报名说明列有结业证书 |
| `HuggingFace-LLM-Course` | `https://huggingface.co/learn/llm-course/en/chapter1/1`、`/chapter0/1`、`/chapter2/2`（基础模型的隐藏状态与分类模型的 logits）及 `https://github.com/huggingface/course/blob/main/chapters/en/_toctree.yml`（第 1–11 章测验）、`/chapter12/7`（Coming soon）、`/chapter1/11` 与 `/chapter11/7`（考试） | 阅读与 Notebook 公开。两处考试页提示登录 Hugging Face。Colab 需 Google 账号，Hub 推送需 Hugging Face 账号。目前无证书（页面说明筹备中） |
| `roadmap` | `https://github.com/PKUFlyingPig/cs-self-learning/blob/master/docs/%E6%B7%B1%E5%BA%A6%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B/roadmap.md`、提交 `2b4ba63b099265e21f17f5382e3d04a0afffc871`（Yinmin Zhong，2025-06-07），及本卡 19 门课程官方页 | 无受限入口；每条课程推荐链接指向本站对应指南（两处 `large-language-models` 路径分别核对） |
| `Berkeley-LLM-Agents` | `https://rdi.berkeley.edu/llm-agents/f24`、`https://llmagents-learning.org/f24`（Fall 2024，Dawn Song、Xinyun Chen）。匿名打开 9 月 9 日的 Original Recording，经 bCourses 跳转到 `auth.berkeley.edu/cas/login`，HTTP 200 响应为 CalNet 登录页。当天的 Edited Video 与 MOOC 入口均可匿名打开。MOOC Coursework 的 Lab 1 instructions/code 和 quiz archive 作为公开自学材料可访问。 | 站点、幻灯片、Edited Video 与 MOOC 入口公开。Original Recording 需要伯克利账号登录。MOOC 实验材料和测验归档可匿名自学；正式课程作业提交、教职员反馈、CalCentral 选课、Edstem、Gradescope 与评分限选课。 |
| `CMU11-664` | `https://www.phontron.com/class/lminference-fall2025/`、`/course_details`、`/schedule`、`/assignments`、`https://github.com/neubig/lminference-fall2025-code`（Fall 2025，Graham Neubig、Amanda Bertsch） | 站点、日程、作业与代码公开；Canvas 提交与测验、Piazza 限 CMU 账号；限 45 人 |
| `CMU11-777` | `https://cmu-mmml.github.io/fall2024/`、`https://github.com/cmu-mmml/11-777-template`、`https://cmu-mmml.github.io/fall2022/projects/`（Fall 2024，Daniel Fried、Yonatan Bisk） | 站点、模板与往届项目公开；Canvas 视频/讨论与 Piazza 限 CMU；每名学生有限 AWS 额度 |
| `ETH-LLM` | `https://rycolab.io/classes/llm-s25/`、`https://arxiv.org/abs/2311.04329`、ETH 课程目录（Spring 2025，Ryan Cotterell、Mrinmaya Sachan、Florian Tramèr） | 站点、多数幻灯片、习题与三段课程笔记公开；Moodle、Zoom 密码、录像、作业提交与考试限 ETH/选课账号 |
| `PKU-LLM-Alignment` | `https://pku-llm.ai/course/25spring/`、`/handouts_replays/`、`/homework1/`、`/homework2/`、`/homework3/`、`https://github.com/PKU-Alignment/align-anything`（2025 春季，Yaodong Yang、Yixin Zhu） | 站点、Dropbox 讲义、Vimeo 回放、作业与代码仓库公开。HW1 第 3 节允许 Colab、本机或常用计算平台。该节网页写 T5，但“下载代码”链接对应的 `Lora.ipynb` 将 `metadata.colab.gpuType` 设为 `T4`。双语正文保留环境选项并说明作业不限定 GPU 型号。华为云 Ascend 服务器与 26 套 DOCA DPU 环境仅限选课；页面许可 CC BY NC ND 4.0 |
| `Tsinghua-LLM-From-Scratch` | `https://kaifeng.ac/llms-from-scratch/2025/`、`/2026/`、`https://github.com/vfleaking/llms-from-scratch-fall-2025-assignment`（Fall 2025，Kaifeng Lyu；2026 页面仅导论行） | 站点、日程、幻灯片、作业仓库公开（Apache 2.0，注明改编自 Stanford CS336 Spring 2025）；未发现公开录像链接；作业需自备 GPU，无算力赞助说明 |

## 内容与事实核对要点

- **去除亲历与翻译腔：** 删除 roadmap 的「笔者博士期间/科研之余/很多课程实验未完成」及作者第一人称叙述，改为客观路线说明并保留原作者署名；去除课程页的亲历式介绍、套话与主观推荐。本轮检查 C11 范围内的英文自学结尾，独立组织十篇受影响页面的双语建议。Hugging Face 的英文自拟项目以留出评测为起点，中文以可复现的模型卡片为目标。CMU 11-777 的英文先限定独立项目的规模，中文先安排团队迟交日和交付次序。两处双语回归检查保留的事实与各自编排，课程正文回归检查十篇共用的英文收尾不再出现。公开正文、摘要、SEO、目录、搜索与 API 扫描中英文第一人称、旧自述、微信号与引流均为零命中。
- **每周计划与可检查产出：** 19 门课程均包含 6–10 周自学计划（MIT 6.S184 6 周、CS224G 10 周，其余 8 周），每周包含主题、练习与可检查产出；路线图保持推荐清单体裁，不套用周计划。
- **作业阶段：** 按 [CMU 11-664 HW2 官方 PDF](https://github.com/neubig/lminference-fall2025-code/blob/main/homework2/writeup/11_763_HW_2.pdf) 第 3、7、9、11 页核对四个计分项。双语回归逐项检查分值，并验证 HW3 硬件基准、KV cache、批处理伪代码、投机解码和期末 API 服务仍按阶段区分；HW3 不再写成实现在线推理服务器，禁用现成推理服务的限制保留。共享任务定义及三次作业的 Canvas zip 打包说明单独核对。
- **CS336 A3 访问与交付：** 按 Spring 2026 大纲和 [A3 官方 PDF](https://github.com/stanford-cs336/assignment3-scaling/blob/main/cs336_assignment3_scaling.pdf) 核对。第 2–3 页的 IsoFLOPs 练习使用仓库公开的 `data/isoflops_curves.json`。第 4 页的训练 API 需八位学号及校网，第 7 页说明提交预测配置及验证损失。大纲源码中的初始化与权重/激活动态为注释项，已从当前要求移除。双语回归检查实际渲染中两部分的区分。
- **修订评测：** Berkeley LLM Agents 第 1 周保留初答和修订稿，并要求检查修订纠正错误或引入错误。
- **项目边界与自拟练习：** CMU 10-423/623/723、CMU 15-779、CS294-158、MIT 6.S978、CMU 11-711、CMU 11-868、CS224G、CS324、Berkeley LLM Agents、CMU 11-664、CMU 11-777、PKU 的官方或历史项目均拆解步骤、检查方法、易错点与访问限制；FSDL 2022 同步班项目按官方日程和公告说明，2023 Bootcamp 的 askFSDL 演示和 2022 年实验用于自学，自学结课项目仍为自拟。MIT 6.S184、CS336、Hugging Face LLM Course、ETH LLM、Tsinghua 无公开官方项目或项目受限的部分明确标注自拟结课/自学改编，不冒充官方作业。
- **两处 `large-language-models` 路径：** 嵌套目录 `deep-generative-models/large-language-models`（CS336、CS224G、Hugging Face、Full Stack、CS324、CMU 11-868、CMU 11-667、CMU 11-711）与顶级目录 `large-language-models`（Berkeley LLM Agents、CMU 11-664、CMU 11-777、ETH LLM、PKU、Tsinghua）分别核对；路线图使用 `./large-language-models/...` 与 `../large-language-models/...` 两种相对链接。CMU 15-779 单列在 `deep-generative-models`，沿用 `./CMU15-779.md`。双语渲染测试核对该条目的标题分组与链接，`course-links.test.ts` 验证全部内链可解析。
- **版本与访问限制：** 每页以 `Scope, Version, and Access` / `范围、版本与访问` 明确课程学期、讲师、来源、受限期权限；CMU 15-779 注明直连超时与 Wayback 快照；CMU 11-667 注明 11-667 与 11-766 的承接关系；CMU 11-711 注明 Fall 2025 与 Fall 2024 归档及空占位；CMU 11-868 注明站点编号 11868；CS294-158、MIT 6.S978、CS324、CS224G、ETH、PKU、Berkeley 均明确历史学期或当前学期；公开课程网站均保留原资源链接（CMU 10-423 仅把当前站更新为 mlcourse.org 并保留原 Spring 2026 归档三条 URL）。
- **保留既有事实断言：** 保持 MIT 6.S184 裸 URL `https://diffusion.csail.mit.edu/` 与学时 `20`；CMU 11-667 `100+ hours`、CMU 11-711 `100 hours`、CMU 11-868 `120 hours`；CMU 11-711 的 FAQ 仍只含原网站和作业链接；CMU 11-868 的 Syllabus 仍为 `other`、作业链接仍为 `https://llmsystem.github.io/llmsystemhomework/`；Berkeley LLM Agents 的双语共享要求、1 学分文章与超过 1 学分实验+项目替代句子保持原样并通过既有渲染测试；CMU 15-779 的自动更新来源注释与来源行保留。
- **路线图署名与指南：** `internal` 页面与 `src/data/course-guides.ts` 保留原作者 Yinmin Zhong 及 cs-self-learning 提交 `2b4ba63b`（2025-06-07）；新增 `deep-generative-models/roadmap` 指南，描述不超过 158 字符且无省略号；`related` 四门关联课程在双语目录均可解析。
- **范围与来源登记：** 其他目录课程、R 卡（`src/lib/markdownProcessor.ts` 在中文「课程资源」后注入 `liangtangjhz` 推广）、F 卡（共享 FAQ/页脚/学习按钮中的第一人称与公共文案）不在本卡修改范围，已单列；本卡 40 个 Markdown 源文件内上述字符串均零命中。

## 测试与派生数据

在 `tests/seo.test.ts` 新增两项回归：

- `generative models and LLM rewrites keep original titles, complete metadata, visible content and derived indexes`：对 20 路径 × 2 语言核对原 H1、2026-12-21 核对日期、完整摘要（≤150、句末标点、无省略号）、SEO 描述（≤158、句末标点、无省略号）、第一人称/旧自述/联系方式零命中、Course 与 WebPage JSON-LD 及 canonical/OG/Twitter/语言互链、FAQPage 数量、每页 6 周以上周计划与三类标签数量一致、渲染可见正文清洁、搜索索引摘要与页面一致，以及两个分类目录条目（`deep-generative-models` 14 条、`large-language-models` 6 条）。
- `generative models and LLM pages document verified versions, projects, compute and access limits`：逐路径核对版本、讲师、作业/项目、算力与访问限制关键词，并核对路线图署名、核对日期、两处 `large-language-models` 内链与指南描述长度。

既有 `tests/course-facts.test.tsx`、`tests/course-rendering.test.tsx`、`tests/course-links.test.ts` 等断言保持通过，未删除或放宽；仅测试修正 `a9f2afade53c` 允许路线图（无课程 meta 段）在目录中没有 `summary`，仍要求 `description` 存在且清洁。

派生数据命令与输出（在正文提交 `5de4f962a42b` 后执行）：

```text
$ npm run data:generate
> cs-courses@0.1.0 data:generate
> tsx scripts/generate-course-search-index.ts && tsx scripts/generate-course-seo-data.ts
Generated 148 course search entries
Generated SEO routes and 296 course revisions
```

首次生成的核对结果如下。返工后的结果见下方两轮复审记录。

- `src/data/generated/catalog-routes.json` 无 diff。
- `src/data/generated/course-search-index.json` 仅本卡 20 个路径条目变化（描述与双语摘要同步为新手写概述；路线图摘要保持空，描述为正文摘录）。
- `src/data/generated/course-revisions.json` 中本卡 40 个文件（20 路径 × 2 语言）更新为正文提交 `5de4f962a42` 的哈希与 `2026-12-21T05:10:55.000Z`；生成脚本同时使 28 个 `essential-tools` 条目的 `lastModified` 由 `2026-12-20T21:22:40.000Z` 变为 `2026-12-21T01:13:00.000Z`（哈希未变）。原因是基线合并提交 `e60fed0` 的提交时间晚于原内容提交，`git log` 现解析到该合并提交；按「不手改生成文件、不手填日期」保留脚本确定性输出并随派生数据提交。
- 构建时再次执行 `data:generate`，生成结果与 `9976e4c8013182a32a54b9c6ad9f20335c746cf8` 一致，构建后 `git status` 干净。

## 初次提交验证结果（2026-12-21）

所有检查在最后代码/派生数据提交 `a9f2afade53c` 之后串行执行；构建前负载约 3.64、可用内存约 21GiB，无并行重活或后台 AI。

- `npm run test:seo`：退出码 0；`# tests 202`、`# pass 202`、`# fail 0`，`duration_ms 24031.10545`。
- `npm run test:ui`：退出码 0；`# tests 30`、`# pass 30`、`# fail 0`。
- `npm run test:gaps`：退出码 0；`# tests 124`、`# pass 124`、`# fail 0`。
- `npx tsc --noEmit`（`node_modules/.bin/tsc --noEmit`）：退出码 0。
- `npm run lint`：退出码 0。
- `NEXT_TELEMETRY_DISABLED=1 npm run build`：退出码 0；`.next/BUILD_ID` 已生成（`3sNfgtZAq1wSTDi3xwMSI`）；`.next/server/app` 生成 437 个静态 HTML 文件；构建后 `git status` 干净。
- 静态 HTML 核对（`.next/server/app/{en,zh}/course/...html`，20 路径 × 2 语言 = 40 页，`CHECKED=40 FAILURES=0`）：每页唯一 H1 与课程标题一致；`<title>` 以 SEO 标题开头并保留站名后缀；meta description、OG/Twitter description、canonical 和 en/zh/x-default 互链与 `generateMetadata` 一致；JSON-LD `WebPage.name/description/url`、`Course.name/description/url` 一致，FAQPage 数量与页面 FAQ 一致；article 可见正文含 `2026-12-21`，中英文第一人称与旧自述零命中。
- 本地 `next start -p 3123` 实际 HTTP 请求：40 个目标详情页、4 个分类页（`/courses/{deep-generative-models,large-language-models}` 及 `/zh/...`）与 `/api/en/courses`、`/api/zh/courses` 共 46 个请求均返回 200；课程 API 两种语言各 148 条，20 个目标路径均存在且有完整新摘要（路线图无课程摘要为空）。搜索 API 抽查 `CS336`、`生成式人工智能`、`LLM Agents`、`ETH Zurich`、`ETH`、`苏黎世`、`CMU 11-664`、`11-664`、`Tsinghua`、`清华` 均返回 200 并命中目标课程；字面查询 `ETH-LLM` 因既有分词规则返回空结果，与正文内容无关。
- 内部文档隔离：本文仅位于仓库根 `internal-docs/`；`public/`、`course-content/`、`src/data/generated/`、`.next/server/`、`.next/static/` 均未检出文件名或正文特征串，构建路由目录无 `/api/docs`（仅有 `[locale]`、`analytics`、`course-ai`、`cron`、`search`、`track`）。
- 公开构建 HTML 残留归属：中文页仍包含基线 `src/lib/markdownProcessor.ts` 在「课程资源」后注入的 `添加微信liangtangjhz免费领取互联网大厂面试资料`（R 卡，未合入）；全站公共组件仍有 F 卡的 `My learning/我的学习`、`我们的其他产品` 等共享文案；其他目录课程与 C01–C12 其余正文尚未处理，最终合入卡再做全站复扫。本卡 40 个 Markdown 源文件、摘要、SEO 描述、目录卡片、搜索索引与课程 API 上述来源均零命中。

## 2026-12-22 上轮复审返工与验证

- `94255dc` 区分 Berkeley 公开的 MOOC Coursework（Lab 1 材料与测验归档）和仅对选课学生开放的正式提交、反馈与评分。原始录像登录要求、公开剪辑录像与 MOOC 链接保持原样。双语渲染子测试在旧正文下均失败，修订后通过。
- `b523a4d` 分别组织 FSDL 和 CS336 的双语项目步骤、检查与易错点。FSDL 英文先讲接口兼容性，中文先讲重试与失败反馈。CS336 英文先明确自拟项目的范围与荣誉准则，中文先讲算力开销与数值排错。原有课程事实和验收要求保留。四个渲染子测试在旧正文下均失败，修订后通过。完整课程渲染测试通过 85 项。
- `bf5d0c0` 将 `origin/main` 的 `b191994` 同步到 PR #13 的功能分支，保留 main 已合入的课程、指南、索引与测试。此前的 CMU 11-664 作业阶段修复 `b4c0a82` 和 Berkeley 自纠错修复 `c6d7919` 继续保留。
- Berkeley LLM Agents 与 CMU 11-664 的旧 revision 数据只有正文哈希，四个双语 sitemap 条目因此缺少 `lastModified`。先提交最终 Markdown，再运行 `npm run data:generate` 取得 Git 历史中的日期。相对同步后的 `origin/main`，本轮只更新 Berkeley、CMU 11-664、FSDL 和 CS336 各自的双语 revision，共八条。搜索索引与目录路由未因本轮正文变更产生差异。
- 新增的 sitemap 回归在旧数据下报缺少 Berkeley 英文日期，重新生成后通过，并验证四条双语记录的日期均传入 sitemap。构建产物 `.next/server/app/sitemap.xml.body` 中也核对了四个 URL 的 `lastmod`。构建后再运行生成器，三个派生文件均保持一致。
- 最终串行验证通过 `npm run test:seo`（442 项）、`npm run test:ui`（30 项）、`npm run test:gaps`（124 项）、`node_modules/.bin/tsc --noEmit`、`npm run lint` 与 `NEXT_TELEMETRY_DISABLED=1 npm run build`（445 个静态页面）。

## 2026-12-22 本轮复审返工与最终验证

PR #13 的复审基线为 `b191994d4dc9`，输入版本为 `497c6d7ebb16`。本轮在该版本上修订三项，保留此前的课程与主分支变更。

- `c6d4f01` 补全 CMU 11-664 双语 HW2 的四个计分项，保留 HW3、期末 API 和禁用现成推理服务的区分。两种语言的新断言在旧正文上都报缺少 Best-of-n/MBR，修订后通过。
- `6bf1a6a` 在双语 CS336 分开说明公开 IsoFLOPs 数据练习和需要 Stanford 八位学号及校网的训练 API，并移除当前大纲已注释的要求。两种语言的渲染回归在旧正文上均失败，修订后通过。核对的是公开数据与官方访问说明，未使用校内账号调用训练 API。
- `2bf6a2c` 分别编排 Hugging Face 和 CMU 11-777 的双语自拟建议，并调整本卡 10 对页面中使用重复收尾的段落。四个双语渲染子测试及英文重复收尾断言在旧正文上失败，修订后通过。
- 正文全部提交后执行 `npm run data:generate`。相对输入版本，仅 `course-revisions.json` 中本轮更改的 22 条双语记录有差异。逐条比较了 Markdown 哈希、Git 提交日期和构建 sitemap 的 `lastmod`。搜索索引与目录路由无差异，重复生成与构建内生成均未造成额外差异。
- 串行验证通过 776 项，包括 `test:seo` 450 项、`test:ui` 30 项、`test:gaps` 124 项、`test:analytics` 119 项和 `test:admin` 53 项。`node_modules/.bin/tsc --noEmit` 与 `npm run lint` 均通过。`NEXT_TELEMETRY_DISABLED=1 npm run build` 生成 445 个静态页面，复查 C11 全部 40 个目标 HTML 的唯一 H1 与核对日期。构建仍报告既有的 Next.js `middleware` 弃用警告。

## 2026-12-22 双语自学段落复审返工

本轮输入为 `7d8f123673e3`。完整复审基线为 `b191994d4dc933eaf912c0849b5ca2e8432825d9`，覆盖 46 个文件与 20 对双语页。

- `1534be4` 从 Markdown 源文修复 MIT 6.S978 与 CS224G 的自拟建议和周练习。MIT 英文由论文报告切入，中文先做消融并整理自学博客。第 8 周保留 20 分钟论文报告、一次消融、幻灯片、问答笔记和带复现细节的公开博客草稿。CS224G 英文从测试约束切入，中文从审查 diff 切入。第 6 周保留小功能、失败记录、diff 审查、测试结果、仓库说明和 Agent 防护。课程事实与周主题保持原样。
- `d38cb73` 复查同类段落，重新组织 18 处中文结课练习和 5 处中文项目易错点，保留对应英文与要求。核对 MIT 6.S184 的 CTMC 转移率实现、Berkeley 的红队测试执行，以及 CS224G 第 10 周可选演示视频或现场构建。
- 课程页经 `CoursePage → loadCourse → markdownToHTML → MDXRenderer` 展示原段落。新增渲染回归覆盖建议、练习及交付要求，放回返工输入执行时，35 个直接断言子测试均失败。修订后两个测试组共 59 项通过，计入父测试与课程分组。
- 首次全量 SEO 检查发现 Hugging Face 中文第 8 周改写后漏写「GRPO 练习」的明确表述。`bad456d` 在源文恢复该表述，保留项目卡片优先的组织方式。既有中文渲染断言修前失败，修后随全量 SEO 检查通过。
- 正文提交后执行 `npm run data:generate`，生成 148 条搜索条目与 296 条修订记录。相对返工输入，只有 21 条修订记录发生变化，逐条对应 21 个改过的 Markdown 文件。已比对各条正文 SHA-256、Git 提交时间与构建版站点地图的 `lastmod`。搜索索引与目录路由无差异，构建内再次生成的三个文件均与构建前一致。
- 串行验证通过 835 项，含 `test:seo` 509 项、`test:ui` 30 项、`test:gaps` 124 项、`test:analytics` 119 项、`test:admin` 53 项。类型检查、lint、生产构建与 `git diff --check` 通过。40 个目标静态页面逐页核对唯一 H1、核对日期、canonical、双语链接及描述。构建仍有既有的 Next.js `middleware` 弃用警告。

## 2026-12-22 自学周计划与回滚复审返工

返工输入为 `74e13270f067e7ef8eca499cf08c267a0ae2fe51`。完整复审范围仍从 `b191994d4dc933eaf912c0849b5ca2e8432825d9` 起算，覆盖 46 个文件与 20 对双语页。

- `56ca42d` 通查包含自拟周计划的 19 对课程页，重写 132 周的中文练习和交付说明，保留英文、课程事实、周目标及检查要求。FSDL 第 2 周从统一一批测试切入，第 3 周先建立应用基线。CS336 先讲小批次正确性检查和 PyTorch 对照。CMU 11-667 从语料查重和 LoRA 任务适配切入。已独立编排的结课周保留原样。路线图没有周计划。
- 课程页从 Markdown 读取周计划，再由 Markdown 转换与渲染组件展示。FSDL、CS336、CMU 11-667 第 2、3 周的新增渲染回归在旧正文上有 6 个中文子测试失败，6 个英文子测试通过。修订后 12 个子测试及其父测试全部通过。生产 HTML 中复核了这 12 个双语周段落的练习与产出。
- 逐页核对 40 个目标静态页面的唯一 H1、核对日期、canonical、双语备用链接和描述。19 条变更的修订记录与 Markdown 的 SHA-256、Git 提交日期及站点地图的 `lastmod` 一致。构建重新生成数据后无额外差异，搜索索引与目录路由在本轮保持原样。
- 串行验证通过 848 项，包括 `test:seo` 522 项、`test:ui` 30 项、`test:gaps` 124 项、`test:analytics` 119 项和 `test:admin` 53 项。类型检查、lint、`git diff --check` 与生产构建均通过，生成 445 个静态页面。构建仍报告既有的 Next.js `middleware` 弃用警告。
- 在隔离副本恢复基线正文和指南，保留原测试差异时，Berkeley MOOC 的中英文子测试均报访问段落缺少 MOOC 链接。反向应用本卡在两份测试文件中的完整差异后，两处模拟的独立改动均保留。重新生成的数据恢复了 40 条正文哈希，保留非目标修订记录，搜索索引和目录路由与基线一致。回滚后的 SEO 测试 388 项全部通过。

## 2026-12-22 简介、访问与项目建议复审返工

返工输入为 `5ce201b4d9c73875eed1781bd35f1d3c1b0a6f1b`。保留英语原文、正式课程事实和教学顺序，并沿用上轮通过的双语周计划。本轮在中文 Markdown 中重新安排自由表述的段落。详情页经 `CoursePage → loadCourse → markdownToHTML → MDXRenderer` 显示该语言的内容，概述也供 SEO 和搜索索引使用。

| 双语页 | 中文导读、访问与项目核验 |
| --- | --- |
| CMU 10-423/623/723 | 先说明公开阅读与校内考核边界，再交代秋季版与春季归档。用海报查找已完成的对照，保留三人项目和 Slot A 规则。 |
| CMU 15-779 | 先区分公开材料与非正式旁听，再说明归档依据。用系统图定位已实现组件，报告和录像仍按课程标准检查。 |
| Berkeley CS294-158 | 从代码和录像入手，分开公开自学与校内里程碑。先检查最终视频能说明的实验，再检验报告和局限。 |
| MIT 6.S184 | 从公开实验说明自学能做什么，保留课程版次、实验要求和独立练习的边界。 |
| MIT 6.S978 | 从公开阅读说明如何跟研讨课，保留课堂参与、提交限制和上一轮已核验的项目建议。 |
| CMU 11-667 | 先判断可获得的材料和算力。报告先列可由结果表和代码复核的结论，再分开实测、推测与课堂展示局限。 |
| CMU 11-711 | 从 2025 年秋季站点找作业，按用途说明 2024 年秋季的公开视频。保留课程评分与已独立组织的复现建议。 |
| CMU 11-868 | 从公开课件和算力准备切入，分清注册学生的资源。用数值对照和性能记录复查系统项目。 |
| Stanford CS224G | 从自学冲刺和公开 Demo Day 材料入手，交代课堂出勤与无录播要求。保留四轮冲刺和五分钟录制要求。 |
| Stanford CS324 | 从公开项目和能否提交入手，单列当年 GPT-3 token 配额及 CodaLab GPU 预算。按结果曲线组织项目 2 的核验。 |
| Stanford CS336 | 先说明可下载内容、训练 API 和校内支持的限制。基准报告仍需要命令、版本、随机种子和明确单位。 |
| Full Stack Deep Learning | 先交代免费免账号材料，按 LLM 应用和通用机器学习部署区分 2023、2022 两期。分别说明自学与原同步班证书资格，保留示例版本提醒和联系邮箱。 |
| Hugging Face | 按阅读、运行、考试与发布说明所需账号。保留两项考试链接和证书状态，并从模型卡片与留出集组织自拟项目。 |
| Berkeley LLM Agents | 从 MOOC Coursework 和剪辑录像入手，保留 bCourses 登录限制、Lab 1 文件、测验与校内评分边界。按可复跑任务轨迹检查项目。 |
| CMU 11-664/763 | 从公开阅读、作业与课程算力边界入手，保留三项作业及既有推理评测要求。 |
| CMU 11-777 | 用报告模板和往届项目帮助选题，说明有限 AWS 额度及校内讨论与提交。用错误样例检查基线分析。 |
| ETH Zurich LLM | 先说明公开笔记和 Moodle 的用途，再交代课表。保留理论推导、可复现实验、原创声明与截止规则。 |
| PKU LLM Alignment | 按能用的硬件选择练习，分清公开代码与校内设备。按交付物核对 BPE、偏好评测和 DPU 运行证据。 |
| Tsinghua IIIS LLM from Scratch | 先从公开仓库估算 GPU 时间，再说明为何跟随完整秋季课表。保留 Qwen3、Triton、预训练与 SFT 的检查要求。 |
| 生成模型路线图 | 开篇和原作者署名保留。推荐短介按读者选课目的重新组织，保留原分组、链接与顺序。 |

补充（2026-12-23 完成与验证）：

- `83a2ad7` 重写 20 对页面中的中文概述、访问说明与项目建议，并更新相关渲染回归。
- `253b1c1` 合并最新 `origin/main`（`387bd57`），无冲突；保留后续卡片的课程、指南与主站标题结构变更。
- `e319586` 继续重组其余 16 个中文课程页的“步骤与产出”和“检查方法”条目，避免项目建议继续逐句对应英文；`3bdb43f` 同步既有渲染断言。
- `580daa2` 在 Hugging Face 中文访问说明保留“目前没有官方证书，认证项目仍在筹备中”事实，并将新增 SEO 断言改为匹配主站 `{ absolute: seo.title }` 标题结构；`11c9786` 刷新对应修订哈希。
- `ec26e41`/`11c9786` 由 `npm run data:generate` 生成派生数据；构建后 `git status --short` 为空。
- `tests/course-rendering.test.tsx` 新增 `Chinese course pages reorganize project advice around different reader questions`（16 个子测试）核对重组后的中文项目建议；整个渲染测试文件 192 项通过。
- 最终串行验证：`npm run test:seo` 805 项、`npm run test:ui` 32 项、`npm run test:gaps` 124 项、`npm run test:analytics` 119 项、`npm run test:admin` 53 项全部通过（共 1133 项）；`node_modules/.bin/tsc --noEmit` 与 `npm run lint` 退出码 0；`NEXT_TELEMETRY_DISABLED=1 npm run build` 退出码 0。
- 生产构建 `.next/server/app/zh/course/deep-generative-models/large-language-models/{Full-Stack-Deep-Learning,CS324,CMU11-667,HuggingFace-LLM-Course}.html` 中已核对重组后的中文访问说明、项目建议与证书表述。

## 2026-12-23 Berkeley LLM Agents 项目交付复审返工

- `896c275` 对照 Berkeley 秋季 2024 课程的 Enrollment and Grading 评分表，修正双语「步骤与产出」。2 学分项目需提交提案、完成两次里程碑、做最终展示并提交报告，报告可采用 LLM 相关方向的调研综述。3–4 学分项目另需提交与 LLM 交互的实现。2 学分的展示占总成绩 15%。
- 双语课程页的新增渲染回归在旧正文上均失败，修订后均通过。生产 HTML 中复核了两种语言的交付要求。
- `5d465c4` 在正文提交后执行 `npm run data:generate`，更新两条课程修订记录。核对了正文 SHA-256、Git 提交时间与构建站点地图的 `lastmod`。构建再次生成数据后工作区无差异。
- 串行验证通过 1,135 项测试，以及类型检查、lint、生产构建和 `git diff --check`。构建生成 443 个静态页面，并复核本卡 40 个页面的唯一 H1、核对日期、canonical 和双语备用链接。
- 本轮复审以 `387bd573a1b4ad7b41f5a7f2728f2590a3c8904d` 为基线，覆盖 C11 的完整差异。

## 回滚

1. 以整卡复审基线 `387bd573a1b4ad7b41f5a7f2728f2590a3c8904d` 和本卡合入时的提交为上下界提取 C11 差异。撤销 40 个目标 Markdown、`src/data/course-guides.ts` 中 `deep-generative-models/roadmap` 条目和本文。保留其他卡片及后续独立修改。
2. 用同一对提交对 `tests/seo.test.ts` 和 `tests/course-rendering.test.tsx` 执行 `git diff`，提取本卡的完整测试差异。核对补丁中只含本卡新增或调整的测试、辅助函数和调用。用 `git apply --reverse --check` 检查能否应用，再在当前分支反向应用。遇到冲突时按改动归属逐段处理，保留 CS148 等其他卡片及后续的独立改动。
3. 提交回滚后的正文，执行 `npm run data:generate`。核对 `course-revisions.json` 的正文哈希与恢复后的 Markdown 一致，修订时间以 Git 历史为准。核对 `course-search-index.json` 的目标条目恢复原内容，确认 `catalog-routes.json` 和其他卡片的数据仍正确。执行 `npm run test:seo`，确认恢复的正文与保留的回归断言一致。
