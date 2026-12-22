# CS61A: Structure and Interpretation of Computer Programs

## 课程简介

- 所属大学：UC Berkeley
- 先修要求：Math 1A 可同时修读；无正式编程先修要求
- 编程语言：Python, Gleam, SQL, JavaScript（TypeScript 可选）
- 课程难度：🌟🌟🌟
- 预计学时：50 小时

伯克利 CS61A 以抽象、递归、数据结构、对象、Gleam 解释器与 SQL 为主线，是编程入门系列的核心课程。

### 概述

资料核对：2026-12-21。本页依据 UC Berkeley 2026 年秋季 CS 61A，讲师为 John DeNero 与 Kay Ousterhout。课程网站列出 40 讲、12 个 Lab、10 次 Homework 和 4 个项目：Hog、Computer Aided Typing Software（Cats）、Ants Vs. SomeBees 与 Animator。总分 300 分，包括三次期中（20、20、45 分）、期末 75 分、Quiz 10 分（8 次取最好 5 次）、Homework 10 分、项目 100 分、Lab 10 分、Discussion 10 分。2026 年秋季新增两周软件应用单元，使用 AI 辅助编程；函数式编程与解释器单元不再使用 Scheme，改为 Gleam。课程语言为 Python、Gleam、SQL 与 JavaScript，Animator 项目可选 TypeScript。

伯克利 CS61 系列以 CS61A 为起点，后续是讲数据结构与算法的 [CS61B](../../data-structures-algorithms/CS61B.md) 和讲计算机体系结构的 CS61C。Math 1A 是核心先修/同期课程，可以同时修读；课程没有正式编程先修，但大纲指出没有编程经验的学生通常需要更多时间，并建议有 [CS10](https://cs10.org/sp22/) 或 AP Computer Science A 基础。想先适应入门节奏的学习者也可对比伯克利 CS10 或哈佛 [CS50](https://csdiy.wiki/编程入门/C/CS50/)。

2026-12-21 核对访问条件：2026 年秋季课程网站、大纲、日历、资源页、项目说明、历年考试与复习指南、讲座视频链接和在线教材 *Composing Programs* 均公开。Lab 0 和 Lab 1 的题面和起始包，以及 [Discussion 0 题面](https://cs61a.org/fa26/discussions/disc00/)均公开。选课学生通过 Gradescope 提交 Lab 作业以获得课程计分，并按所选班型满足考勤或参与要求。下方还保留 Spring 2026、Fall 2024、Spring 2022 与 Fall 2020 备份，以及 Spring 2024、Fall 2022 的 B 站录像。选课者通过 Gradescope 提交项目 checkpoint 和完整项目。Ed、PrairieLearn/PrairieTest、Preceptor/Provenance、checkoff 面试、Quiz 与考试需要伯克利选课或课程平台权限；课程日历中的 Askademia 链接属于外部站点，可能需要账号。

## 项目与考核

下列 4 个项目为 2026 年秋季 CS61A 官方作业。允许结对的项目中，每位学生都要理解解答，并按各项目的要求提交。课程使用 Provenance 记录过程，并通过 Preceptor 或助教进行简短 checkoff 面试确认理解。

### 项目 1：The Game of Hog（官方）

- **步骤与产出：** 第一阶段（Problem 0–5）实现骰子游戏规则，第二阶段（Problem 6–11）用控制语句与高阶函数实现策略函数。Checkpoint 于 2026-09-10 截止，完整项目于 2026-09-17 截止，满分 25 分。
- **检查方法：** 自学者每做完一题运行提供的本地测试，以所有必做用例通过为完成标准。选课者提交 checkpoint 和完整项目，完成 checkoff 面试，并提交 Provenance 记录。
- **结对合作：** 使用不同电脑时，两人须各自输入所有解答，并提交自己输入的完整项目。两人也可以在同一台电脑上轮流输入，共同完成项目，再各自从该电脑提交同一个 Provenance ZIP。详见 [Hog 官方提交说明](https://cs61a.org/fa26/projects/hog/)。
- **易错点：** 误读 Sow Sad、Boar Brawl 等特殊规则，或跳过 checkpoint。

### 项目 2：Computer Aided Typing Software（官方）

- **步骤与产出：** 在 `cats.py` 中完成打字测试与自动纠错逻辑，分 Phase 1–4 实现打字准确度、自动纠错、多人模式及可选效率扩展。Checkpoint 于 2026-09-28 截止，完整项目于 2026-10-02 截止，满分 20 分。
- **检查方法：** 运行提供的测试与本地 GUI，对照说明检查自动纠错结果，确认只修改 `cats.py`。
- **易错点：** 避免每次按键都重复计算高代价的单词匹配分数，留意大小写和精确匹配。只修改 `cats.py`。检查点和正式提交各向 Gradescope 的对应作业上传 Provenance 生成的一个 ZIP。

### 项目 3：Ants Vs. SomeBees（官方）

- **步骤与产出：** 在 `ants.py` 中实现塔防游戏：Phase 1 基础玩法、Phase 2 更多蚂蚁、Phase 3 水域与强化。Checkpoint 1 于 2026-10-16 截止，Checkpoint 2 于 2026-10-21 截止，完整项目于 2026-10-23 截止，满分 25 分。
- **检查方法：** 自学者运行本地测试与 GUI，按游戏规则核对每种蚂蚁的行动，并确认只修改 `ants.py`。选课者将两次 checkpoint 和完整项目上传到 Gradescope。
- **易错点：** 子类忘记调用父类构造器、生命值或食物更新顺序错误、伤害或阻挡行为返回值不对，以及添加新蚂蚁时破坏已有蚂蚁。

### 项目 4：Animator（Gleam 或 TypeScript 版本）（官方）

- **步骤与产出：** 从 Animator 的 Gleam 版或 TypeScript 版中任选其一。Phase 1（Problem 1–8）在 `src/` 实现绘图语言解释器；Phase 2（Problem 9–11）实现动画界面；Phase 3（Problem 12–14）完成扩展、部署应用并录制演示。Checkpoint 1 于 2026-11-19 截止，Checkpoint 2 于 2026-11-24 截止，完整项目于 2026-12-02 截止，满分 30 分。
- **检查方法：** 自学者运行随项目提供的 Phase 1 解释器测试。Phase 2 评分测试未随项目提供，随附检查只确认必需的界面元素存在。按题目说明在浏览器中逐项验证界面行为，并确认扩展可运行。选课者将两次 checkpoint 和完整项目上传到 Gradescope。遵守项目页面的合作、Provenance、AI 使用与编码代理规则。
- **易错点：** 中途混用两个语言版本、忽略解释器的求值限制与错误处理、扩展范围过大，以及未遵守软件应用项目当前的 AI 助手规则。

另有一个可选的 Hog Strategy Contest，2026-10-12 截止，属于附加竞赛，不计入 4 个必做项目。

## 自学周计划

以下 12 周是自学节奏。[课程日历](https://cs61a.org/fa26/)中的 2026 年秋季官方日期另行标明，涵盖发布、检查点和截止日期。Quiz、checkoff 与考试需要选课；自学者可使用公开的历年试卷、复习指南和项目本地测试。

### 第 1 周：欢迎、函数与控制
- **主题：** 课程概览、Python 函数、控制语句与环境图（第 1–4 讲）；Lab 0、Lab 1；发布 Homework 1。
- **练习：** 安装 Python，使用公开的 [Lab 0 题面](https://cs61a.org/fa26/labs/lab00/)（[起始包](https://cs61a.org/fa26/labs/lab00/lab00.zip)）和 [Lab 1 题面](https://cs61a.org/fa26/labs/lab01/)（[起始包](https://cs61a.org/fa26/labs/lab01/lab01.zip)）。运行 Lab 和 Homework 1 的本地测试，再开始 Hog 规则部分。
- **可检查产出：** Lab 0、Lab 1 测试通过，Homework 1 函数题可运行。

### 第 2 周：高阶函数、Hog checkpoint 与期中复习
- **主题：** 高阶函数、环境模型、抽象与函数示例（第 4–7 讲），以及 Homework 2 与 Hog checkpoint。
- **练习：** 完成 Homework 2 和 Hog Phase 1（Problem 0–5）。选课者在 9 月 10 日前提交 checkpoint。在 9 月 14 日期中 1 前，用期中复习指南和练习卷复习第 1–6 讲。
- **可检查产出：** Homework 2 与 Hog Phase 1 本地测试通过，期中前完成一份练习卷。

### 第 3 周：期中 1、递归与 Hog
- **主题：** 9 月 14 日期中 1，9 月 16 日首次讲递归，9 月 18 日讲树递归并发布 Homework 3。
- **练习：** 完成 Hog Phase 2（Problem 6–11）并开始 Homework 3。选课者在 9 月 17 日前提交完整 Hog 项目，并完成课程 checkoff。
- **可检查产出：** Hog 必做题的本地测试全部通过。做 Homework 3 递归题时运行本地测试。

### 第 4 周：序列、容器、对象与 Cats
- **主题：** 序列、容器与对象（第 11–13 讲），以及列表练习 Lab 3。9 月 21 日发布 Cats。
- **练习：** 完成 Homework 3，开始 Cats Phase 1 打字逻辑。
- **可检查产出：** Homework 3 本地测试通过，Cats Phase 1 打字测试在本地通过。

### 第 5 周：递归数据与 Cats
- **主题：** 递归数据、链表实验 Lab 4 与 Cats 项目。Homework 4（Recursive Data）于 10 月 2 日发布。
- **练习：** 在 `cats.py` 中完成 Cats Phase 1–4。选课者在 9 月 28 日前提交 checkpoint，在 10 月 2 日前提交完整项目。Homework 4 发布后开始做。
- **可检查产出：** Cats 测试与 GUI 检查通过、只改动 `cats.py`。Homework 4 发布后，通过递归数据题的本地测试。

### 第 6 周：可变状态、类与期中 2
- **主题：** 可变状态、类、属性与继承（第 18–21 讲），以及树结构实验 Lab 5。Homework 5（List Mutation）于 10 月 9 日发布。期中 2 在 10 月 5 日当周举行。
- **练习：** 等 Homework 5 发布后完成作业，完成机考期中 2 的练习题，并在 10 月 12 日发布 Ants 后开始 Phase 1。
- **可检查产出：** Homework 5 列表修改测试通过、Ants 基础玩法测试通过，以及一次计时期中 2 练习结果。

### 第 7 周：类、迭代器与 Ants
- **主题：** 类、迭代器、生成器与效率（第 20–24 讲），以及 Lab 6 和 Lab 7。Homework 6（Classes）于 10 月 16 日发布。
- **练习：** 完成 Homework 6 和 Ants 的三个阶段。选课者通过 Gradescope 于 10 月 16 日前提交 Phase 1、10 月 21 日前提交 Phase 1–2、10 月 23 日前提交完整项目。
- **可检查产出：** Homework 6 的类测试通过，Ants 必做题的本地测试与 GUI 检查通过。

### 第 8 周：解释器与 Web 应用
- **主题：** 解释器、Web 应用、浏览器与应用（第 30–33 讲）；先学习函数式编程和代数数据类型（第 27–29 讲），做 Homework 7（Gleam，10 月 30 日发布）与 Lab 8，再进入 Lab 9、Homework 8 与 Animator。
- **练习：** 通过 Homework 7 本地测试后，完成 Homework 8 解释器练习，选择 Gleam 或 TypeScript 版 Animator，并开始 Phase 1 解释器题目。
- **可检查产出：** Homework 8 测试通过，Animator 解释器 Problem 1–4 通过本地测试。

### 第 9 周：SQL 基础与 Animator Checkpoint 1
- **主题：** SQL、表、聚合与数据库（第 34–37 讲）；Lab 10；Homework 9；Animator Checkpoint 1。
- **练习：** 完成 Homework 9 的 SQL 查询和 Animator 解释器 Problem 1–8。选课者于 11 月 19 日前将 Checkpoint 1 上传到 Gradescope。
- **可检查产出：** SQL 作业查询通过，Animator Problem 1–8 的本地解释器测试通过。

### 第 10 周：SQL 聚合、搜索与 Animator 界面
- **主题：** SQL 聚合、数据库、搜索与伦理（第 36–40 讲）；Lab 11；Homework 10；Animator Checkpoint 2。
- **练习：** 完成 Animator 界面 Problem 9–11，并练习 SQL 聚合题。选课者于 11 月 24 日前将 Checkpoint 2 上传到 Gradescope。
- **可检查产出：** SQL 聚合测试和 Animator 的本地界面元素检查通过。在浏览器里核对动画、两个滑块，以及保存的绘图在刷新后仍能恢复。

### 第 11 周：Animator 扩展与部署
- **主题：** 应用扩展、部署与演示（项目 4 Phase 3）。
- **练习：** 实现 Animator Problem 12–14，部署应用并录制演示。选课者于 12 月 2 日前将完整项目上传到 Gradescope。
- **可检查产出：** 随项目提供的本地测试通过，扩展与原有界面功能在浏览器中均能运行，并备有部署链接与演示录像。

### 第 12 周：复习与期末准备
- **主题：** 课程综合、历年期末题与复习指南。
- **练习：** 完成 2026 年秋季期末复习指南与练习期末卷，回看递归、面向对象、Gleam、解释器与 SQL 的薄弱点，并完成 Homework 10。
- **可检查产出：** 一份计时练习期末成绩、订正后的错题说明，以及完成的 Homework 10。

## 课程资源

- 课程网站：[Fall 2026 当前学期](https://cs61a.org/)、[Spring 2026 备份](https://lr2933.github.io/cs61a-spring-2026)、[Fall 2024 备份](https://insideempire.github.io/CS61A-Website-Archive/)、[Spring 2022 备份](https://cs61a.vercel.app/)、[Fall 2020 备份](https://web.archive.org/web/20201219202644/https://cs61a.org/)
- 大纲与变更说明：[Fall 2026 大纲](https://cs61a.org/fa26/syllabus/)、[What's New in CS 61A](https://cs61a.org/fa26/articles/whats-new/)
- 课程视频：[Fall 2026 官方课程日历与视频](https://cs61a.org/)、[Spring 2024 Bilibili](https://www.bilibili.com/video/BV1sy411z7nA/)、[Fall 2022 Bilibili](https://www.bilibili.com/video/BV1GK411Q7qp/)
- 课程教材：[Composing Programs](https://www.composingprograms.com/)
- 课程教材电子书：[CC-bit/UCB-CS61A-Textbook](https://github.com/CC-bit/UCB-CS61A-Textbook/)
- 课程教材中文翻译：[Composing Programs 中文](https://composingprograms.netlify.app/)
- 课程作业：[Fall 2026 Labs、Homeworks 与 Projects](https://cs61a.org/)、[Fall 2024 备份](https://github.com/InsideEmpire/CS61A-Assignments)
- 复习资料：[Fall 2026 Resources](https://cs61a.org/fa26/resources/)

## 资源汇总

@PKUFlyingPig 整理的课程笔记与作业实现见 [PKUFlyingPig/CS61A - GitHub](https://github.com/PKUFlyingPig/CS61A)。

@InsideEmpire 整理的作业实现见 [InsideEmpire/CS61A - GitHub](https://github.com/InsideEmpire/CS61A-PathwayToSuccess/)。

<!-- AUTO-COURSE-UPDATES:START -->
## 最新课程动态

- **2026-07-21** — 新增 2026 年春季课程网站备份和 YouTube 课程录像合集。
  - 来源: [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/commit/81d874ee0fb37b2289839847026ba7651f3725d5)
  - [2026 年春季课程网站备份](https://lr2933.github.io/cs61a-spring-2026)
  - [YouTube 课程录像合集](https://www.youtube.com/watch?v=gNv81_4X0uU&list=PLHODd-fpPyMC5Mho6PIjIGsGgBW_syyHi)
  <!-- feed-entry:39e98e5220e7573d -->
<!-- AUTO-COURSE-UPDATES:END -->
