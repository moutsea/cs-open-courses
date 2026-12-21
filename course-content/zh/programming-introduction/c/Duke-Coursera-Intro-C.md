# Introductory C Programming Specialization

## 课程简介

- 所属大学：Duke
- 先修要求：无
- 编程语言：C
- 课程难度：🌟🌟🌟🌟
- 预计学时：110 小时

杜克大学 Introductory C Programming 专项由四门课组成，覆盖 C 基础、编译调试、指针、动态内存与文件读写。

### 概述

资料核对：2026-12-21。该专项由 Duke University 在 Coursera 开设，页面列为四门系列课，讲师为 Andrew D. Hilton、Anne Bracy 与 Genevieve M. Lipp。四门课分别是 Programming Fundamentals（19 小时）、Writing, Running, and Fixing Code in C（20 小时）、Pointers, Arrays, and Recursion（21 小时）和 Interacting with the System and Managing Memory（24 小时）。Coursera 页面标注为 Beginner、无需先修经验，预计每周 10 小时、约 5 个月完成。课程用 Seven Steps 方法训练算法设计，讲解 C 程序编译、测试与调试，使用 GDB 与 Valgrind，包含 Git 与 Emacs 环境练习，并覆盖指针、数组、递归、动态内存、字符串、多维数组、命令行输入与文件读写。

专项的 Applied Learning Project 贯穿多门课程：先实现排序算法，再分阶段完成计算扑克牌型获胜概率的蒙特卡洛模拟项目，后续课程会把指针、动态内存和文件处理逐步加入。2026-12-21 核对访问条件：专项页与课程简介可公开查看；注册和观看课程需要 Coursera 账号，页面显示可免费注册（Enroll for free），Coursera Plus 为付费选项。Verified Certificate、需评分的作业与证书按 Coursera 付费或助学金政策执行，免费旁听范围可能因单门课而异。课程不要求单独购买教材，阅读材料与编程作业都在 Coursera 内提供。

## 课程项目与作业

### Applied Learning Project：排序与扑克概率模拟（官方）

- **步骤与产出：** 先按课程的算法设计步骤实现排序程序，再在后续课程中搭建牌与牌型评估结构，最终扩展为可运行蒙特卡洛模拟、估算扑克牌型获胜概率的完整程序。
- **检查方法：** 用有序、逆序和大量重复元素测试排序器；用已知牌型验证评估器；在小规模情形将模拟结果与精确概率比较；用内存检查工具检查动态分配的数据结构。
- **易错点：** 排序比较或边界在重复元素上出错、牌面表示混淆点数与花色、随机数种子造成偏差、牌堆结构出现泄漏或无效访问，以及模拟计数溢出。

### 自拟进阶练习（非官方）

完成 Coursera 项目后，可自行补充实验：在多种样本量下运行蒙特卡洛模拟，绘制误差随样本数变化的曲线，并用精确组合计数核对牌型评估器。该分析属于自行设计的练习，不是 Coursera 官方评分作业。

## 自学周计划

以下 8 周把四门 Coursera 课程按每门两周安排，顺序遵循页面公布的主题；Coursera 支持自定进度，具体模块名称可能调整。

### 第 1 周：问题求解与 C 基础

- **主题：** Seven Steps 问题求解流程、算法、变量、表达式、条件与循环。
- **练习：** 学习 Programming Fundamentals 模块，编写算术与分支小程序，写代码前先在纸上推演算法。
- **可检查产出：** 一组能干净编译的 C 小程序，每题的至少三个测试输入都与手算结果一致。

### 第 2 周：函数、数据类型与编程规划

- **主题：** 函数与任务分解、数组、整数和浮点表示，以及编码前的程序设计。
- **练习：** 完成 Programming Fundamentals 剩余模块，用函数与输入校验实现一个经过规划的程序。
- **可检查产出：** 一个可运行的多函数 C 程序，以及覆盖正常与非法输入的测试记录。

### 第 3 周：编写、编译与测试 C 代码

- **主题：** 编译流程、预处理器、make、代码风格、系统化测试与调试策略。
- **练习：** 学习 Writing, Running, and Fixing Code in C：开启警告编译，按课程方式运行 Makefile/Valgrind，并在修复前编写测试。
- **可检查产出：** 编译无警告的项目、记录失败与通过用例的测试表，以及记录修复内容的 Git 提交。

### 第 4 周：GDB 与 Valgrind 调试

- **主题：** 断点、单步执行、查看栈帧、断言、Valgrind Memcheck 与诊断阅读。
- **练习：** 复现课程给出的错误程序，用 GDB 查看状态，再用 Valgrind 定位越界读取、未初始化值和泄漏。
- **可检查产出：** 包含 GDB 命令与栈帧值的调试记录，以及修复后 Valgrind 无报错的运行结果。

### 第 5 周：指针、数组与字符串

- **主题：** 地址运算、指针参数、数组退化、C 字符串与多维数组。
- **练习：** 学习 Pointers, Arrays, and Recursion，按课程要求手写数组与字符串操作，不依赖库函数捷径。
- **可检查产出：** 通过单元测试的数组与字符串函数，覆盖空输入与恰好填满缓冲区等边界。

### 第 6 周：递归

- **主题：** 递归函数、终止条件、调用栈与递归算法。
- **练习：** 完成递归练习，用 GDB 或纸笔追踪调用过程，并对比迭代与递归实现。
- **可检查产出：** 通过课程测试的递归程序，以及用栈帧图解释某个递归终止条件与递推关系的说明。

### 第 7 周：动态内存与系统交互

- **主题：** `malloc`、`free`、`realloc`、`getline`、命令行输入、文件读写与内存所有权。
- **练习：** 学习 Interacting with the System and Managing Memory，在 Valgrind 监控下分配和释放数据结构。
- **可检查产出：** 使用动态缓冲读写文件的程序，Valgrind 确认没有泄漏或非法访问。

### 第 8 周：课程项目整合

- **主题：** 蒙特卡洛扑克项目中的牌面表示、牌型评估、模拟循环与模块整合。
- **练习：** 组装排序与牌型评估模块，运行蒙特卡洛模拟，并用小规模枚举交叉验证。
- **可检查产出：** 带固定随机种子的可运行模拟、与简单牌型精确概率的对比表，以及说明内存所有权的设计说明。

## 课程资源

- 课程网站：[Introductory C Programming Specialization](https://www.coursera.org/specializations/c-programming)
- 课程视频：讲座位于上述 Coursera 四门课程内，没有单独的公开录像合集链接
- 课程教材：无指定教材，阅读材料与作业在 Coursera 内提供
- 课程作业：[Programming Fundamentals](https://www.coursera.org/learn/programming-fundamentals)、[Writing, Running, and Fixing Code in C](https://www.coursera.org/learn/writing-running-fixing-code)、[Pointers, Arrays, and Recursion](https://www.coursera.org/learn/pointers-arrays-recursion)、[Interacting with the System and Managing Memory](https://www.coursera.org/learn/interacting-system-managing-memory)

## 资源汇总

@haidongji 整理的部分作业实现见 [Duke Coursera Intro C](https://code.haidongji.com/Duke_Coursera_Intro_C/)。
