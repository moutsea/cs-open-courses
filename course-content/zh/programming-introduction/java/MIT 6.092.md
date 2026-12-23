# MIT 6.092: Introduction To Programming In Java

## 课程简介

- 所属大学：MIT
- 先修要求：无硬性要求（具备一定编程经验更易上手）
- 编程语言：Java
- 课程难度：🌟🌟
- 预计学时：少于 15 小时

MIT 6.092 是 January IAP 的 Java 与软件工程入门课，由 7 讲短课、实验和 7 个小型编程作业组成。

### 概述

资料核对：2026-12-21。MIT OpenCourseWare 公开了 2010 年 January IAP 版本的 6.092 Introduction to Programming in Java，讲师为 Evan Jones、Adam Marcus 与 Eugene Wu。大纲安排 4 周，每周 2 次讲座与 2 次实验，每次 1 小时。课程目录列出 7 个讲座主题：类型、变量与运算符；更多类型、方法与条件；循环与数组；对象与类；访问控制、类作用域、包与 Java API；设计、调试与接口；继承、异常与文件输入输出。课程共有 7 个编程作业，部分提供起始文件或样例数据。

大纲说明课程面向有一定编程经验的学生，但没有基础的学习者只要投入时间也能跟上；每次课由 1 小时讲授与 1 小时辅导实验组成。推荐教材为 *How to Think Like a Computer Scientist*（Think Java），可通过下方链接在线阅读。原 OCW 环境说明提到 Java 6 与 Eclipse，当前学习者可使用仍在维护的 JDK 与 IDE 或命令行工具，语言特性保持一致即可。

2026-12-21 核对访问条件：MIT OpenCourseWare 的大纲、讲义、作业、起始文件与样例文本均可无需登录公开访问；OCW 页面未列出课堂录像。外链教材页面公开。@SinanTang、@sirrice 与 @Harbour-z 的仓库属于社区整理，与 MIT 无关，保留在资源汇总中。

## 作业与项目

以下 7 项为 MIT 6.092 OCW 官方练习。原课程在 January IAP 集中授课；后文的周计划是按相同主题安排的自学顺序。

### 作业 1：GravityCalculator（官方）

- **步骤与产出：** 运行给定的 `GravityCalculator` 起始程序，把未修改输出作为注释记录，再修改程序，用重力加速度、初速度、下落时间与初始位置计算物体最终位置。
- **检查方法：** 对给定输入（重力 -9.81 m/s²、初速度 0、下落时间 10、初始位置 0）输出计算后的位置，并在注释中说明计算过程。
- **易错点：** 使用整数除法而不是浮点运算、漏掉初速度或初始位置项，以及仍保留原占位输出。

### 作业 2：FooCorporation（官方）

- **步骤与产出：** 编写计算周薪的方法：40 小时以内按基本工资，超过 40 小时的部分按 1.5 倍；基本工资不得低于每小时 8 美元；每周超过 60 小时视为错误并打印提示。
- **检查方法：** 测试 40 与 60 小时边界、低于最低工资以及若干正常员工；确认加班倍率为 1.5 而不是 2。
- **易错点：** 对所有工时都按加班计算、先算工资再检查工时，以及违反任一限制时没有打印错误。

### 作业 3：Marathon（官方）

- **步骤与产出：** 给定跑者姓名与成绩的平行数组，编写返回最快跑者下标的方法并打印姓名与成绩；可选地在不重复比较逻辑的情况下找出第二名。
- **检查方法：** 用给出的 16 名跑者运行，核对最快者姓名与成绩。排除第一名后测试第二名方法。
- **易错点：** 返回最小成绩值而不是下标、混淆姓名与成绩数组，以及为了找第二名而不必要地整体排序或复用错误下标。

### 作业 4：Library（官方）

- **步骤与产出：** 使用给定骨架实现 `Book`（书名、可借状态、借出、归还）与 `Library`（添加、列出可借书籍、借出、归还）中缺失的方法。
- **检查方法：** 编写驱动程序，依次添加书籍、借出、拒绝重复借出、归还并打印可借列表，逐项检查状态变化。
- **易错点：** 允许借出不可借的书、有重复书名时移除错误对象、只更新 Book 或 Library 一方状态，以及遗漏骨架方法。

### 作业 5：Graphics!（官方）

- **步骤与产出：** 使用给定的 `SimpleDraw`、`BouncingBox` 与 `DrawGraphics`，在窗口中添加三个图形和三个不同方向运动的 `BouncingBox`，并用 `ArrayList` 保存。
- **检查方法：** 运行程序，确认图形正常绘制，方框持续移动并在窗口边缘反弹。
- **易错点：** 忘记把方框加入绘制循环、用固定数组代替 `ArrayList`、初始位置在窗口外，以及重绘前未更新位置。

### 作业 6：Graphics strikes back!（官方）

- **步骤与产出：** 实现一个非矩形 `Sprite`。让 `Bouncer` 与 `StraightMover` 实现 `Mover`，并让 `DrawGraphics` 使用一个 `ArrayList<Mover>`。每种移动类型各带一个矩形和一个自定义形状。
- **检查方法：** 运行动画，确认两个 Bouncer 碰到窗口边缘会反弹，两个 StraightMover 沿直线移出窗口。
- **易错点：** 返回错误的图形尺寸导致边界判断不准，以及用具体类判断破坏多态。

### 作业 7：Magic squares（官方）

- **步骤与产出：** 逐行读取 `Mercury.txt` 和 `Luna.txt`，并处理 `IOException`。对每个文件，解析以制表符分隔的整数，检查各行的和是否相等。检查列和对角线是否也等于同一个和是选做内容。
- **检查方法：** 报告两个给定文件各自的行和是否一致，并确认有一行求和不同的文件无法通过检查。
- **易错点：** 假定固定空白或只有一位数字、忽略异常处理，以及未关闭文件资源。

## 自学周计划

原课程集中安排在 4 周内；以下 7 周计划按每周一个作业的自学节奏编排，讲座主题对应 OCW 讲义。

### 第 1 周：类型、变量、运算符与 GravityCalculator
- **主题：** Java 编译、基本类型、变量、运算符与第一个作业。
- **练习：** 阅读第 1 讲，运行未修改的 `GravityCalculator`，再实现下落位置计算。
- **可检查产出：** 编译通过的 `GravityCalculator`，输出正确位置并在注释中保留原始输出。

### 第 2 周：方法、条件与 FooCorporation
- **主题：** 方法、条件、布尔逻辑与输入校验。
- **练习：** 阅读第 2 讲，编写带最低工资与最高工时检查的工资计算程序。
- **可检查产出：** 至少四组测试员工的输出，分别覆盖正常、加班、低于最低工资与超过 60 小时错误。

### 第 3 周：循环、数组与 Marathon
- **主题：** 循环、数组、下标与返回下标的方法。
- **练习：** 阅读第 3 讲，实现最快与可选的第二快方法，并用给定跑者数据测试。
- **可检查产出：** 打印最快跑者姓名与成绩，并附证明第二快结果的测试。

### 第 4 周：对象、类与 Library
- **主题：** 类、对象、封装与状态变化。
- **练习：** 阅读第 4 讲，基于骨架实现 `Book` 与 `Library`。
- **可检查产出：** 驱动程序演示添加、列出、借出、重复借出失败、归还与更新后的可借列表。

### 第 5 周：访问控制、包与 Graphics!
- **主题：** 包、可见性、Java API、`ArrayList` 与简单图形。
- **练习：** 阅读第 5 讲，完成三个图形、三个不同方向移动方框的程序。
- **可检查产出：** 可运行的动画，包含三个图形与三个在各方向弹跳的方框。

### 第 6 周：设计、调试、接口与 Graphics strikes back!
- **主题：** 接口、多态、对象设计、断言与 Eclipse 警告调试。
- **练习：** 阅读第 6 讲，完成作业 6 的 `Sprite` 与 `Mover` 重构。
- **可检查产出：** 动画用一个 `ArrayList<Mover>` 管理所有移动对象。两个 Bouncer 碰边反弹，两个 StraightMover 直行移出窗口。

### 第 7 周：继承、异常、文件输入输出与 Magic squares
- **主题：** 继承、异常处理、文件输入输出与二维数据。
- **练习：** 阅读第 7 讲，完成幻方读取程序；随后可衔接下方链接的 MIT 6.005/6.031 进阶内容。
- **可检查产出：** 能读取两个给定文件、报告每个文件中各行的和是否相等，并妥善处理输入输出错误。

## 课程资源

- 课程网站：[MIT 6.092 2010 年 January IAP 大纲](https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/pages/syllabus/)
- 课程视频：无（OCW 页面未列出课堂录像）
- 课程教材：[How to Think Like a Computer Scientist - 如何像计算机科学家一样思考](https://greenteapress.com/wp/think-java/)
- 课程讲义：[MIT 6.092 讲义](https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/pages/lecture-notes/)
- 课程作业：[MIT 6.092 作业](https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/pages/assignments/)
- 进阶课程：[MIT 6.005/6.031](../../软件工程/6031.md)

## 资源汇总

@SinanTang 整理的作业实现见 [SinanTang/MIT6092-Introduction-to-Programming-in-Java_problem-sets - GitHub](https://github.com/SinanTang/MIT6092-Introduction-to-Programming-in-Java_problem-sets)。

@sirrice 整理的作业实现见 [sirrice/6092 - GitHub](https://github.com/sirrice/6092)。

@Harbour-z 整理的作业实现见 [Harbour-z/MIT6.092 - Github](https://github.com/Harbour-z/Course_learning/tree/main/MIT6.092)。
