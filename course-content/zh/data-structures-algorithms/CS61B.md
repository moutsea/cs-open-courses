# CS61B: Data Structures and Algorithms

## 课程简介

- 所属大学：UC Berkeley
- 先修要求：CS61A、CS88 或 E7（或同等基础）
- 编程语言：Java
- 课程难度：🌟🌟🌟
- 预计学时：60 小时

### 概述

伯克利 CS61B Spring 2026 用 Java 讲授数据结构、测试与软件设计；CS61BL Summer 2026 是加倍进度的实验强化版本。

## 先修要求与准备

Spring 2026 课程政策假定完成 CS 61A、CS 88 或 E7，或具备同等背景，并以 CS 61A 为主要参照。课程假定 Java 零基础，但前几周语法进度很快。开始前应熟悉递归、引用、抽象数据类型与基础测试，并安装 JDK、Git 与 IntelliJ。

- 用 Java 泛型实现链表与数组列表。
- 为单元素、空结构与重复元素编写 JUnit 测试。
- 练习阅读栈追踪并用调试器单步执行。
- 复习 CS 61A 或同等课程的渐近复杂度分析。

## 课程资料与访问限制

**Spring 2026（CS 61B）。** 本页以 Josh Hug 与 Kay Ousterhout 讲授的完整学期版本为主，课程时间为周一、周三、周五 13:00–14:00，地点 Wheeler 150（2026-12-22 核对）。公开网站提供日历、政策、讲义、课堂代码、标题为 “Spring 2026 - Live Lecture Recordings” 的 YouTube 播放列表、Spring 2026 在线教材以及作业说明。成绩与延期记录使用 Beacon（不使用 bCourses）；编程作业通过 Gradescope 提交（Homework 4: CBTF Practice 为例外）；Ed 为问答论坛。旁听者不能访问 Beacon，也没有学生仓库；政策要求在 Homework 1 跳过 Beacon 步骤并直接克隆骨架仓库。Ed、Gradescope 提交、Beacon 记录与线下考试均限选课参与者。

**Summer 2026（CS61BL）。** CS61BL 是独立的 8 周暑期课程，进度为正常学期的两倍，由 Peyrin Kao 与 Sherdil Niyaz 讲授，周一、周三 9:00–10:00 在 Li Ka Shing 245 上课。公开网站列出 21 个实验页面（Lab 01–12 与 Lab 14–22，无 Lab 13）、每周作业、4 个项目与考试政策。课程录像发布在 bCourses Media Gallery，需要 CalNet；Beacon、Gradescope 与 Ed 同样需要课程或校园凭据。CS 61BL 工作量说明建议暑假不要同时修其他课程。

**归档与 Gradescope 核对。** Spring 2018 归档公告使用 Gradescope 邀请码 MNXYKX 开放自动评测，并列出 8 个作业页面（HW0–HW7，其中 HW0 可选）、13 个实验页面（Lab 1–6、Lab 9–15 及环境配置页）以及 proj0、1A/1B/1gold、2、3。Spring 2026 政策页面仍提到代码 MB7ZPY，那是 Spring 2021 的公开自动评测入口，不是当前学期的提交路径。旧简介所称 14 个实验、10 次作业、3 个项目与 Spring 2018 归档和 Spring 2026 实际页面都不一致，使用时应以所选学期为准。

- **Spring 2026：** [课程网站](https://sp26.datastructur.es/)、[政策](https://sp26.datastructur.es/policies/)、[作业](https://sp26.datastructur.es/homeworks/)、[项目](https://sp26.datastructur.es/projects/)、[教材](https://cs61b-2.gitbook.io/cs61b-textbook-spring-2026/)、[Spring 2026 视频](https://www.youtube.com/playlist?list=PL8FaHk7qbOD44fDmItR1wrkor8XdfUXC6)
- **CS61BL Summer 2026：** [cs61bl.org](https://cs61bl.org/)、[政策](https://cs61bl.org/policies/)、[实验](https://cs61bl.org/labs/)
- **归档：** [Spring 2018](https://sp18.datastructur.es/)、[Spring 2024](https://sp24.datastructur.es/)、[Fall 2023](https://fa23.datastructur.es/)
- **评分平台：** [Gradescope](https://www.gradescope.com/)
- **访问限制：** 公开页面与课堂录像覆盖大部分概念；成绩、作业提交、考试与 bCourses 录像需要选课或 CalNet 权限。骨架代码、项目说明与测试必须来自同一学期。

## 作业、考试与评分

**Spring 2026。** 课程日历列出 10 次作业（HW1 Setup、HW2 Java Intro、HW3 IntLists、HW4 CBTF Practice、HW5 Asymptotic Analysis、HW6 BSTMaps、HW7 Midterm Review、HW8 HashMaps、HW9 LLRB Set、HW10 Final Review）。政策写明至少 10 次必做作业，每次 20 分、上限 140 分；除 Homework 4 外向 Gradescope 提交，分为编程题与理论题。每周调查每次 6 分、上限 60 分（十次计入）；Track D 的讨论出勤最多 75 分，Track ND 为 0 分但设计项目按 875/800 加权。Mini-project 0–3 页面各 90 分、上限 300 分；设计项目 4、5 各 400 分、上限 800 分（Track ND 为 875 分）。Midterm 1 为 225 分 CBTF 机考，Midterm 2 为 550 分，期末为 850 分，总分 3000。成绩按固定分数档评定而不按曲线调整，另有 clobbering 政策。

**CS61BL Summer 2026。** 总分 300，不按曲线调整：实验 40 分（13%）、Exam Prep 与 recitation 15 分（5%）、作业 15 分（5%，每周一次共 8 次，每次 2.5 分、上限 15 分）、Project 0 15 分（5%）、Project 1 24 分（8%）、Project 2 39 分（13%）、Project 3 39 分（13%）、期中 54 分（18%）、期末 59 分（20%）。Project 3 必须两人合作完成；所有考试均为线下进行。

## 项目与练习

**Spring 2026 官方设计项目。**

- **Project 4（4A–4D）：TimeSeries、NGramMap 与 Wordnet。** **步骤：** 实现高效的时间序列映射与 n-gram 历史映射（4A）；设计单词图 API（4B）；完成 k = 0 的受限版本（4C）；补齐 k ≠ 0 的通用版本（4D）。**完成判据：** 通过小规模与大规模公开测试，核对时间与内存表现，并记录图表示的设计取舍。**易错点：** 忽略查询与范围操作的渐近代价、混淆节点对象与字符串键、未测试长链与缺失词。
- **Project 5（5A–5C）：Build Your Own World（BYOW）。** **步骤：** 两人组队完成合作与设计检查点（5A）；按随机种子生成确定性的世界（5B）；加入键盘、鼠标交互与存档（5C）；参加同步 checkoff。**完成判据：** 同一随机种子可重复生成相同世界，交互验收通过，checkoff 时能演示全部必需功能。**易错点：** 随机生成不可复现、输入循环或存档恢复被破坏、未先约定接口就分头实现。

**CS61BL 官方项目。** CS61BL 包含 Project 0–3，其中 Project 3 是两人合作的从零开始综合项目，需要同步 checkoff。请使用 CS61BL 当期项目说明，不要套用 Spring 2026 CS 61B 的项目页面。

**自拟练习（非官方作业）：从零实现核心数据结构。** 用 Java 实现 `LinkedListDeque`、`ArrayDeque`、BST 映射、可扩容哈希表、最小堆与并查集。**检查方法：** JUnit 测试全部通过；1,000 次随机操作后结构不变量仍成立；实测性能表符合预期渐近阶。**易错点：** 方法间共享可变引用、忘记哨兵节点、把哈希冲突当作不会发生。

## 每周自学计划

以下 8 周顺序参照 Spring 2026 讲课次序，属于自拟学习计划，不是官方校历。CS61BL 以两倍进度在 8 周内覆盖相同核心内容，每周有 4 次两小时实验。

### 第 1 周：Java、类、列表与引用

- **主题：** 课程配置、Java 语法、类、引用、列表、数组与映射（Spring 2026 第 1–2 周，教材第 1–3 章）。
- **练习：** 实现 `IntList` 与 `SLList`；为空、单节点与多节点编写 JUnit 测试；结合教材图解检查引用关系。
- **可检查产出：** 通过测试的 `IntList`/`SLList`，以及一段说明“修改对象字段”和“重新赋值引用”差异的文字。

### 第 2 周：测试、包与双端队列

- **主题：** 测试、包管理、递归、`DLList`、数组扩容与 `ArrayDeque`（第 2–3 周，第 4–7 章）。
- **练习：** 用循环哨兵实现 `LinkedListDeque61B` 与 `ArrayDeque61B`，与 `java.util.ArrayDeque` 对拍扩容与双端操作。
- **可检查产出：** 1,000 步随机操作与标准库完全一致，空队列与单元素边界测试通过。

### 第 3 周：继承与渐近分析

- **主题：** 接口继承与实现继承、迭代器、比较器、渐近分析 I–III（第 4–6 周，第 8–13 章）。
- **练习：** 实现可迭代集合与比较器；完成渐近分析习题，并用两种实现做实测对比。
- **可检查产出：** 迭代器与比较器测试，以及线性、二次、对数算法斜率的实测对照表。

### 第 4 周：并查集与搜索树

- **主题：** 并查集、BST、B 树与红黑树（第 6–8 周，第 14–17 章）。
- **练习：** 实现带路径压缩的并查集、BST 映射与左倾红黑树检查程序，验证树高与平衡性质。
- **可检查产出：** 随机操作不变量测试，以及有序/随机插入下的树高对照。

### 第 5 周：堆、图与遍历

- **主题：** 堆、优先队列、树遍历、图、BFS、DFS 与最短路（第 8–9 周，第 18–21 章）。
- **练习：** 实现二叉最小堆与 Dijkstra，在随机小图上与暴力最短路对拍。
- **可检查产出：** 堆不变量测试、最短路对拍结果与不同规模图的耗时记录。

### 第 6 周：最小生成树、DAG 与哈希

- **主题：** 最小生成树、有向无环图、哈希与 trie（第 9–11 周，第 22–26 章）。
- **练习：** 用并查集实现 Kruskal，实现拓扑排序与链式哈希表，测试高冲突输入和前缀查找。
- **可检查产出：** 与暴力解一致的 MST 权重、通过验证的拓扑序，以及负载因子 0.5 与 0.9 时的性能表。

### 第 7 周：软件工程与排序

- **主题：** 软件工程实践、基础排序、快速排序与比较排序下界（第 11–14 周，第 27–32 章）。
- **练习：** 用接口与测试重构一个小项目；实现插入排序、归并排序与快速排序；在重复键和有序键上统计比较次数。
- **可检查产出：** 代码审查清单、覆盖边界的测试套件，以及符合 O(n log n) 与 O(n²) 的实测数据。

### 第 8 周：基数排序、压缩与复习

- **主题：** 基数排序、计算的社会影响、压缩与期末复习（第 14–15 周，第 33–37 章）。
- **练习：** 实现 LSD 基数排序与 Huffman 压缩；限时完成练习卷并回顾错题。
- **可检查产出：** 压缩往返测试、基数排序耗时表，以及含三项待复习主题的评分记录。

## 课程资源

- 课程网站：[Summer 2026 CS61BL](https://cs61bl.org/)、[Spring 2026 CS61B](https://sp26.datastructur.es/)、[Spring 2024](https://sp24.datastructur.es/)、[Fall 2023](https://fa23.datastructur.es/)、[Spring 2018](https://sp18.datastructur.es/)
- 课程政策：[CS61B Spring 2026](https://sp26.datastructur.es/policies/)、[CS61BL Summer 2026](https://cs61bl.org/policies/)
- 课程视频：[Spring 2026 官方课程视频](https://www.youtube.com/playlist?list=PL8FaHk7qbOD44fDmItR1wrkor8XdfUXC6)
- 课程教材：[Spring 2026 在线教材](https://cs61b-2.gitbook.io/cs61b-textbook-spring-2026/)
- 课程作业：[Spring 2026 Homeworks](https://sp26.datastructur.es/homeworks/) 与 [Projects](https://sp26.datastructur.es/projects/)，不同学期的安排会有所调整。
- 资料核对：2026-12-22；已核对 Spring 2026、CS61BL Summer 2026 与 Spring 2018 归档页面。

## 资源汇总

@InsideEmpire 在学习这门课中用到的所有资源和作业实现都汇总在 [InsideEmpire/CS61B-PathwayToSuccess - GitHub](https://github.com/InsideEmpire/CS61B-PathwayToSuccess) 中。
