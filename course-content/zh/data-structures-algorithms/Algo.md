# Coursera: Algorithms I & II

## 课程简介

- 所属大学：Princeton
- 先修要求：CS61A 或同等编程基础
- 编程语言：Java
- 课程难度：🌟🌟🌟
- 预计学时：60 小时

### 概述

普林斯顿 Algorithms I & II 在 Coursera 分两部分讲授 Java 算法与数据结构，含 10 个编程作业和免费教材网站。

## 先修要求与准备

两门课假定学习者具备编程入门基础，并熟悉 Java 或其他面向对象语言。Part II 直接承接 Part I，建议先完成 Part I 或复习其内容，再进入图算法与字符串算法。开始前配置 Java 工具链与教材网站提供的课程库，并用 `javac`、`java` 跑通一个小程序。

- 复习 Java 的数组、泛型与接口。
- 阅读教材网站上的加权 quick-union 与二分查找代码示例。
- 练习用 `System.nanoTime()` 写一个简单的计时函数。
- 确认本地 Java 版本与课程自动评测环境兼容。

## 课程资料与访问限制

选用版本为 Robert Sedgewick（普林斯顿）在 Coursera 上的 Algorithms, Part I 与 Algorithms, Part II，2026-12-22 核对。Coursera 页面标注 Part I 约 5 周、每周 10 小时，Part II 约 6 周、每周 10 小时；两门课均显示可免费注册，并向符合条件的学员提供助学金。课程视频、作业提交与 Coursera 证书受平台当前选课与访问条款约束，需要 Coursera 账号。教材为 Sedgewick 与 Kevin Wayne 合著的 Algorithms 第 4 版；普林斯顿教材网站公开课文摘要、Java 代码、练习与作业说明。所附 CUvids 页面是第三方录像镜像，可能不可用。

- **课程页面：** [Algorithms, Part I](https://www.coursera.org/learn/algorithms-part1)、[Algorithms, Part II](https://www.coursera.org/learn/algorithms-part2)
- **平台：** [Coursera](https://www.coursera.org)
- **教材与网站：** [Algorithms, 4th Edition](https://algs4.cs.princeton.edu/home/)
- **源代码：** [Algorithms, 4th Edition code](https://algs4.cs.princeton.edu/code/)
- **课程视频：** [CUvids: Algorithms, 4th Edition](https://cuvids.io/app/course/2/)
- **访问限制：** 课程介绍页与教材网站公开；视频、自动评测与证书取决于 Coursera 选课状态；CUvids 为第三方镜像。

## 作业、考试与评分

Coursera 页面列出：Part I 含每周练习、每周编程作业、每周面试题与期末考试；Part II 含每周编程作业与面试题。两部分各有 5 个编程作业：

- **Part I：** Percolation、Deques and Randomized Queues、Collinear Points、8 Puzzle、Kd-Trees。
- **Part II：** WordNet、Seam Carving、Baseball Elimination、Boggle、Burrows–Wheeler。

作业由自动评测系统检查正确性与性能，教材网站提供题目说明、输入数据与测试客户端。自动评测通过只是最低要求，仍需自行检查最坏输入、运行时间和内存占用。

## 项目与练习

10 个 Coursera 编程作业即官方项目。下面概述公开题目的步骤与检查方法；只有符合 Coursera 选课条款时才在平台提交。

**官方编程作业（Coursera）。**

- **Percolation（Part I）。** 用加权 quick-union 表示 n×n 网格，并设置虚拟顶点。**步骤：** 实现 `open`、`isOpen`、`isFull` 与 `percolates`，另建一套结构统计连通到顶部的开放格，避免回流。**完成判据：** 通过自动评测，并在 n=1、全阻塞与重复开放等本地用例上通过；给出 95% 置信区间的渗流阈值估计。**易错点：** 用同一套并查集同时判断渗流与满格、虚拟顶点连接方向写反、忽略阈值模拟要求。
- **Kd-Trees（Part I）。** 从点集构造二维树并支持范围查询与最近邻查询。**步骤：** 实现插入、矩形包含与相交判断、范围查找、最近邻剪枝。**完成判据：** 在 50 个点的随机集合上与暴力结果一致，并通过提供的可视化与计时测试。**易错点：** 查询子树顺序错误、未先判断矩形相交就剪枝、重复点插入顺序处理不当。
- **WordNet（Part II）。** 将同义词集与上位词关系建成有向图，支持最近公共祖先与语义相关度。**步骤：** 解析 WordNet 文件，建立邻接表，从每个同义词集做 BFS，计算距离与祖先查询。**完成判据：** 通过自带测试，并手算核对若干同义词集对。**易错点：** 混淆名词与动词文件、距离算到错误的根、把不可达同义词集当作距离为零。
- **自拟巩固练习（非官方作业）。** 完成 Part I 的 5 个作业后，写一份简短报告，比较加权 quick-union、归并排序与哈希表插入在规模翻倍的随机输入上的耗时。**完成判据：** 实测斜率与理论阶一致，提交原始 CSV 与绘图脚本。**易错点：** 计时规模太少、忽略 JVM 预热、只用一种输入形态比较。

## 每周自学计划

以下 10 周安排依照公开的 Part I 与 Part II 教学顺序，每周对应一个编程作业，属于自拟计划，不是 Coursera 官方时间表。

### 第 1 周：并查集与算法分析

- **主题：** 动态连通性、quick-find、quick-union、带路径压缩的加权 quick-union 与增长阶分析（Part I 第 1 周）。
- **练习：** 实现各版并查集，在随机连通操作序列上测试，并推导加权 quick-union 加路径压缩的摊还代价。
- **可检查产出：** 1,000 次随机合并与查询在四种实现下的操作次数表，以及一份复杂度分析。

### 第 2 周：栈、队列与初级排序

- **主题：** 栈、队列、泛型集合、选择排序、插入排序与希尔排序（Part I 第 1–2 周）。
- **练习：** 用可扩容数组实现泛型栈与队列；在有序、逆序和随机数据上比较初级排序。
- **可检查产出：** 扩容与迭代器行为测试；各排序算法的比较次数与交换次数对照表。

### 第 3 周：分治排序

- **主题：** 归并排序、快速排序、快速选择、优先队列与堆排序（Part I 第 3 周）。
- **练习：** 实现带小规模插入排序切换的归并与快速排序；实现二叉堆，在每次操作后检查堆不变量。
- **可检查产出：** 重复元素与已排序数组测试；实测耗时符合 O(n log n) 增长。

### 第 4 周：符号表与平衡树

- **主题：** 二叉搜索树、红黑树与 2-3 树（Part I 第 4 周）。
- **练习：** 实现 BST，在随机插入顺序下检查树高与查找代价；实现红黑树或使用课程代码测试有序键插入。
- **可检查产出：** 随机与有序插入的树高、查找比较次数对照表，以及对红黑树不变量的书面说明。

### 第 5 周：哈希表、几何搜索与 Part I 复习

- **主题：** 拉链法、线性探测、二叉搜索树几何应用、范围查询与 kd 树（Part I 第 5 周）；复习 Part I 期末考试。
- **练习：** 实现线性探测，统计负载因子 0.5 与 0.9 时的探测次数；完成 Kd-Trees 作业并限时完成一套 Part I 练习卷。
- **可检查产出：** 探测次数表、与暴力结果一致的 Kd-Trees 本地检查结果、练习卷评分小结。

### 第 6 周：无向图与最小生成树

- **主题：** 无向图 API、DFS、BFS、连通分量与最小生成树（Part II 第 1–2 周）。
- **练习：** 实现 BFS/DFS 与 Kruskal/Prim，在随机小图上用暴力 MST 核对割性质。
- **可检查产出：** 两种 MST 算法与暴力解在 100 张随机图上完全一致，并记录 MST 权重。

### 第 7 周：有向图与最短路径

- **主题：** DAG、拓扑排序、最短路径、Dijkstra 与负环检测（Part II 第 2–3 周）。
- **练习：** 实现拓扑排序与索引优先队列版 Dijkstra；用 Bellman–Ford 测试含负环的图。
- **可检查产出：** 随机加权图与暴力解对拍结果，以及不同规模图上的运行时间报告。

### 第 8 周：字符串排序与子串查找

- **主题：** 基数排序、trie、三叉查找树、KMP、Boyer–Moore、Rabin–Karp 与正则表达式匹配（Part II 第 4–5 周）。
- **练习：** 实现 LSD/MSD 基数排序与 KMP，在重复文本和随机文本上测试子串查找。
- **可检查产出：** 生成输入上的匹配位置与次数验证，以及朴素查找与 KMP 的耗时对比。

### 第 9 周：数据压缩与综合主题

- **主题：** 游程编码、Huffman 编码、LZW 压缩与 Burrows–Wheeler 变换（Part II 第 5 周与 Part I 复习）。
- **练习：** 实现 Huffman 编解码并验证解码还原原文；实现循环后缀排序完成 BWT。
- **可检查产出：** 二进制与文本文件的往返测试、压缩比，以及原文与编码后大小对照表。

### 第 10 周：Part II 作业与总复习

- **主题：** WordNet、Seam Carving、Baseball Elimination、Boggle 与 Burrows–Wheeler 复习（Part II 作业）。
- **练习：** 完成剩余 Part II 作业，用本地测试核对每个任务；复习薄弱测验知识点。
- **可检查产出：** 10 个作业的完成清单与本地测试结果，注明未提交或未通过项及原因。

## 课程资源

- 课程网站：[Algorithm I](https://www.coursera.org/learn/algorithms-part1), [Algorithm II](https://www.coursera.org/learn/algorithms-part2)
- 课程视频：详见课程网站，另有 [CUvids: Algorithms, 4th Edition](https://cuvids.io/app/course/2/)
- 课程教材：[Algorithms, 4th Edition](https://algs4.cs.princeton.edu/home/)
- 课程作业：共 10 个 Project，具体要求详见课程网站
- 源代码：[algs4.cs.princeton.edu/code](https://algs4.cs.princeton.edu/code/)
- 资料核对：2026-12-22；已核对 Coursera 课程页、教材网站与代码页。

## 资源汇总

@PKUFlyingPig 在学习这门课中用到的所有资源和作业实现都汇总在 [PKUFlyingPig/Princeton-Algorithm - GitHub](https://github.com/PKUFlyingPig/Princeton-Algorithm) 中。
