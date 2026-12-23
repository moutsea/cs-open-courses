# CS61C: Great Ideas in Computer Architecture

## 课程简介

- 所属大学：UC Berkeley
- 先修要求：CS61A, CS61B
- 编程语言：C
- 课程难度：🌟🌟🌟🌟
- 预计学时：100 小时

伯克利 CS61C 通过 RISC-V 汇编、Logisim CPU、Cache、虚拟内存与并行项目，把 C 程序和真实硬件层次连接起来。

### 概述

2026-12-23 核对。<https://cs61c.org/> 当前展示 Fall 2026（Dan Garcia；线下授课与考试，bCourses 录像限伯克利账号），Summer 2026 保留为归档。Fall 2026 日程列出 Lab 0–8（Lab 8 可选）与 Project 1–3：C 语言 snek、RISC-V 汇编 CS61Classify、Logisim CS61CPU；可选 Lab 8/Project 4 为 61kaChow，沿用 Fall 2025 作业。起始仓库位于 GitHub `61c-teach` 组织，提交平台 Gradar/Gradescope 仅对选课学生开放。下方保留 Summer 2020 与 Fall 2020 的公开录像与备份资料。官方先修是 CS61A 与 CS61B，开始 C 与汇编之前应先完成 [CS61B](../data-structures-algorithms/CS61B.md)。与 [Nand2Tetris](./N2T.md) 相比，CS61C 节奏更快、更深入流水线、Cache、虚存与并发。

## 每周自学计划

### 第 1 周：C、指针与内存

- **主题：** 编译流程、C 类型、指针、数组、字符串、结构体、动态内存与调试。
- **练习：** 完成 Lab 0–2 风格练习，用 AddressSanitizer 或 Valgrind 检查小程序。正式提交者须在编辑前按下方 Project 1 说明确认录制状态。自学者可在本机完成起始任务。
- **可检查产出：** 带状态更新测试的 C 贪吃蛇游戏、valgrind/ASan 无错误记录，以及一页调试日志。

### 第 2 周：RISC-V 汇编与调用约定

- **主题：** 寄存器、load/store、分支、过程调用、栈帧与 Venus 模拟器。
- **练习：** 把小型 C 函数手写翻译成 RISC-V，在 Venus 中运行并观察寄存器/内存状态。
- **可检查产出：** 可运行的汇编函数、寄存器轨迹，以及覆盖负数与边界值的自写测试。

### 第 3 周：指令格式与翻译流程

- **主题：** RISC-V 指令格式、立即数、汇编器/链接器/加载器，以及 Project 2 分类流水线。
- **练习：** 手工编解码指令；分阶段实现并测试 RISC-V 手写数字分类项目。
- **可检查产出：** CS61Classify Part A/B 测试通过，以及各指令格式编码表。

### 第 4 周：数字逻辑与数据通路

- **主题：** 布尔代数、组合逻辑部件、状态元件与单周期数据通路。
- **练习：** 完成 Lab 5（Logisim），并为 Project 3 Part A 连接取指/译码/执行部件。
- **可检查产出：** 通过给定冒烟测试的 Logisim 电路，附数据通路图与控制信号说明。

### 第 5 周：流水线与 CPU 完成

- **主题：** 流水级、冒险、前递、停顿与 CPU 控制。
- **练习：** 为 Project 3 Part B 扩展 Logisim CPU，并运行短 RISC-V 程序。
- **可检查产出：** Project 3 测试在模拟器上通过，并写出一次 load-use 与一次分支的冒险轨迹。

### 第 6 周：Cache 与存储层次

- **主题：** 局部性、Cache 组织、缺失分类、AMAT 以及虚拟内存/TLB。
- **练习：** 完成 [Discussion 10（Cache）](https://cs61c.org/fa26/discussions/disc10/) 和 [Discussion 13（虚拟内存）](https://cs61c.org/fa26/discussions/disc13/) 的练习，再手工模拟一段简短的访存轨迹。
- **可检查产出：** 包含命中/缺失计数、AMAT 计算与地址转换过程的报告。

### 第 7 周：并行与数据级加速

- **主题：** 多线程、OpenMP、SIMD、Amdahl 定律与瓶颈分析。
- **练习：** 并行化矩阵运算，比较标量、OpenMP 与 SIMD 实现；可选尝试 61kaChow。
- **可检查产出：** 不同线程数下的正确性检查与加速比计时表，并说明内存带宽限制。

### 第 8 周：系统集成与复习

- **主题：** 仓库级计算、全系统权衡、往年考试练习与项目收尾。
- **练习：** 限时完成一套往年考试，重跑全部项目测试并补强最弱主题。
- **可检查产出：** 订正后的考试答卷，以及全部 lab/project 测试通过且仓库清理完毕的清单。

## 项目与练习

### 官方 Fall 2026 项目与实验

- **Project 1（snek，截止 2026-09-20）：** [官方 Project 1 说明](https://cs61c.org/fa26/projects/proj1/)。**本地自学**可在本机使用公开起始仓库，运行给定测试和自写测试，无需提交。**正式提交**须按 [Lab 0](https://cs61c.org/fa26/labs/lab00/#exercise-3-instructional-accounts-and-servers-hive-machines) 配置 CS61C 教学账号、校园 VPN 和 Hive 访问。用 VS Code Remote-SSH 连接 Hive，在 Hive 上打开起始仓库并在远端安装 Provenance Recorder。首次编辑前确认状态栏显示 `Provenance: recording`，每次做项目都保持录制。在 `snake.c` 与 `game.c` 实现 `game_t`/`snake_t` 相关函数，在 `custom_tests.c` 补充用例。通过给定测试与自写边界测试。提交 Gradescope 时同时包含 `.provenance/` 日志目录与 `.provenance-manifest`。缺少日志扣 100 分。检查内存泄漏、移动越界以及是否修改了允许范围外的文件。
- **Project 2（CS61Classify，Part A 截止 2026-09-25，Part B 截止 2026-10-08）：** 步骤：用 `bash test.sh download_tools` 下载 Venus，在 Venus 中挂载本地工程，先完成 Part A RISC-V 例程，再完成 Part B 并用给定脚本测试。检查：两部分测试通过，文件与堆操作正确。易错点：违反 RISC-V 调用约定、破坏 callee-saved 寄存器、堆指针使用错误、混淆有符号/无符号比较。
- **Project 3（CS61CPU，Part A 截止 2026-10-21，Part B 截止 2026-11-20）：** 步骤：拉取起始仓库，运行 `bash test.sh download_tools`，用 `java -jar tools/logisim-evolution.jar` 打开 Logisim Evolution，逐步搭建 CPU 并按指令组测试。检查：对应部分测试通过，CPU 能运行真实 RISC-V 指令。易错点：Logisim 时钟/连线错误、符号扩展缺失、store/branch 控制信号错误、只在线调试而未保存可用检查点。
- **可选 Lab 8 / Project 4（61kaChow）：** Fall 2026 为可选内容，沿用 Fall 2025 作业；动手前先看 Ed 与当期实验页。检查：以当期测试为准，不要混用 Fall 2025 与 Fall 2026 说明。
- **Lab 0–8：** Lab 0 环境配置；Lab 1 C；Lab 2 C 调试；Lab 3 RISC-V/Venus；Lab 4 调用约定；Lab 5 Logisim；Lab 6 CPU/流水线；Lab 7 并行；Lab 8 可选项目。先完成每个 lab 再进入对应项目，测试失败时查阅课程常见错误页。

## 课程资源

- 课程网站：[Fall 2026 当前学期](https://cs61c.org/)、[Summer 2026 归档](https://cs61c.org/su26/)
- 课程网站（页面备份）：[Fall 2024 Wayback Machine](https://web.archive.org/web/20241219154359/https://cs61c.org/fa24/)、[Fall 2020 Wayback Machine](https://web.archive.org/web/20220120134001/https://inst.eecs.berkeley.edu/~cs61c/fa20/)、[Fall 2020 备份](https://www.learncs.site/docs/curriculum-resource/cs61c/syllabus)
- 课程视频：[Su20-Bilibili](https://www.bilibili.com/video/BV1fC4y147iZ/?share_source=copy_web&vd_source=7c3823b46a52fbbef42b79e01d55c300), [Su20-Youtube](https://youtube.com/playlist?list=PLDoI-XvXO0aqgoMQvogzmf7CKiSMSUS3M&si=62aaH5a_PMGrAT2Y), [Fa20-Bilibili](https://www.bilibili.com/video/BV17b42177VG/?share_source=copy_web&vd_source=7c3823b46a52fbbef42b79e01d55c300), [Fa20-Youtube](https://youtube.com/playlist?list=PL0j-r-omG7i0-mnsxN5T4UcVS1Di0isqf&si=CG1EjQiPcw7r7Vs4)
- 课程作业：[Summer 2026 课程日历、Labs 与 Projects](https://cs61c.org/su26/)、[Fall 2026 课程日历](https://cs61c.org/fa26/)、[Fall 2020 备份](https://github.com/InsideEmpire/CS61C-Assignment#)

## 资源汇总

@PKUFlyingPig 在学习这门课中用到的所有资源和作业实现都汇总在 [PKUFlyingPig/CS61C-summer20 - GitHub](https://github.com/PKUFlyingPig/CS61C-summer20) 中。

@InsideEmpire 在学习这门课中用到的所有资源和作业实现都汇总在 [@InsideEmpire/CS61C-fall20 - GitHub](https://github.com/InsideEmpire/CS61C-PathwayToSuccess) 中。

@RisingUppercut 在学习这门课中用到的所有资源和作业实现都汇总在 [@RisingUppercut/CS61C-fall24 - GitHub](https://github.com/RisingUppercut/CS61C_2024_Fall) 中。
