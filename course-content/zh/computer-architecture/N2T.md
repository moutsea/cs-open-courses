# Coursera: Nand2Tetris

## 课程简介

- 所属大学：希伯来大学
- 先修要求：Part I 无先修要求。Part II 要求具备大学计算机导论水平的编程能力。
- 编程语言：任选一个编程语言
- 课程难度：🌟🌟🌟
- 预计学时：40 小时

Nand2Tetris 用 12 个官方项目从与非门搭到 Jack 编译器与操作系统，完整走完一台计算机的硬件和软件层次。

### 概述

2026-12-21 核对。nand2tetris.org 课程页列出 12 个项目，分为 Part I 硬件（项目 1–6，从布尔逻辑到汇编器）与 Part II 软件（项目 7–12，虚拟机、高级语言、编译器与操作系统）。Coursera 提供对应的 Nand2Tetris I 与 II 两门课；免费的 Nand2Tetris Software Suite 在 `nand2tetris/tools` 提供硬件模拟器、CPU 模拟器、VM 模拟器、汇编器、编译器与 OS 工具，项目文件在 `nand2tetris/projects`，每个芯片可通过 `.hdl`、`.tst`、`.cmp` 在本地检查。Part I 无先修要求。Part II 要求具备大学计算机导论水平的编程能力。Coursera 需要账号，具体开放与收费规则以当期页面为准。下方教材链接是上游 cs-self-learning 条目保留的中文扫描版。

## 每周自学计划

### 第 1 周：布尔逻辑（项目 1）

- **主题：** 与非门、NOT/AND/OR/XOR/MUX、多位门与硬件模拟器流程。
- **练习：** 只用与非门与已实现的门完成项目 1 的 `.hdl` 芯片，并运行给定 `.tst` 脚本。
- **可检查产出：** 项目 1 全部芯片测试在硬件模拟器中通过，并记录是否因内置芯片而漏交文件。

### 第 2 周：布尔算术与存储器（项目 2–3）

- **主题：** 半加器/全加器、16 位 ALU、D 触发器、寄存器、RAM 与计数器。
- **练习：** 实现 ALU 与时序芯片，验证时钟行为，并在仿真前预测输出。
- **可检查产出：** 项目 2、3 测试通过，附寄存器随周期变化的状态表。

### 第 3 周：机器语言与汇编器（项目 4、6）

- **主题：** Hack 机器语言、A/C 指令、符号与两遍汇编。
- **练习：** 手写短程序汇编，再实现把 `.asm` 翻译成二进制 `.hack` 的汇编器。
- **可检查产出：** 按[项目 6](https://www.nand2tetris.org/project06)的要求，用配套 Assembler 将提供的七个 `.asm` 程序汇编生成参考 `.hack` 文件。用自写汇编器处理相同输入并逐一比对输出，覆盖有符号与无符号的程序。

### 第 4 周：计算机体系结构（项目 5）

- **主题：** CPU 数据通路、指令译码、寄存器、内存映射与屏幕/键盘 I/O。
- **练习：** 按[项目 5](https://www.nand2tetris.org/project05)的要求，用提供的脚本分别测试 `Memory.hdl` 和 `CPU.hdl`，再连接 Computer 芯片。用硬件模拟器加载 `Computer.hdl` 并运行提供的整机测试。
- **可检查产出：** Memory 和 CPU 的单元测试通过。`Add.hack`、`Max.hack` 和 `Rect.hack` 的结果分别与对应的 `.cmp` 文件一致。

### 第 5 周：虚拟机 I（项目 7）

- **主题：** 栈运算、内存段、push/pop 翻译与 VM 模拟器。
- **练习：** 实现算术与内存命令的 VM 翻译器，在给定 `.vm` 程序上测试。
- **可检查产出：** 用 VM 模拟器运行给定的 `.vm` 程序。在 CPU 模拟器中用项目的 `.tst` 脚本运行翻译出的 `.asm`，并与 `.cmp` 文件核对结果。

### 第 6 周：虚拟机 II（项目 8）

- **主题：** 程序流、函数调用、栈帧与返回处理。
- **练习：** 为标签、goto、if-goto、call、function、return 扩展翻译器，并手画一次递归调用的栈帧。
- **可检查产出：** 斐波那契与嵌套调用测试程序产生预期的栈帧和返回值。

### 第 7 周：高级语言与编译器 I（项目 9–10）

- **主题：** Jack 语法、递归下降解析、XML 词法分析与语法分析器。
- **练习：** [项目 9](https://www.nand2tetris.org/project09) 实现一个自选 Jack 应用，用官方 Jack 编译器编译，再在 VM 模拟器中运行。项目 10 编写词法和语法分析器，并用给定的 XML 参考文件核对输出。
- **可检查产出：** 项目 9 的应用在 VM 模拟器中表现符合预期。项目 10 解析器对数组、表达式与方法等情形生成的输出与 `.xml` 参考完全一致。

### 第 8 周：编译器 II 与操作系统（项目 11–12）

- **主题：** 表达式、控制流与子程序的代码生成，以及小型 OS（Math、String、Array、Memory、Screen、Keyboard、Output、Sys）。
- **练习：** 为 Jack 程序生成 VM 代码并实现 OS 类。[项目 12](https://www.nand2tetris.org/project12) 将实现的八个 OS `.jack` 文件复制到 `projects/11/Pong`，编译该目录，再在 VM 模拟器中运行 Pong。
- **可检查产出：** 各 OS 类通过单项测试，Pong 使用编译后的 OS 类正常运行。

## 项目与练习

12 个项目均有 nand2tetris.org 的公开说明。按各项目说明选择起始文件和验收方式。随附的测试程序和对比文件因项目而异。

- **Part I 硬件（项目 1–6）：** 步骤：阅读项目页与教材章节，在骨架中实现各芯片/工具，运行硬件模拟器或 CPU 模拟器测试并记录失败。检查：每个 `.tst`/`.cmp` 比较成功，时序芯片时钟行为正确。易错点：保留内置芯片名导致模拟器静默替换自己的实现、忘记时序芯片需要时钟、未检查多位位宽；汇编器要核对符号解析与常量编码。
- **Part II 软件（项目 7–12）：** 步骤：先实现 VM 算术再补分支与调用，完成项目 9 的自选 Jack 应用，随后逐个实现编译器与 OS 类。核对给定的 VM 和 OS 测试结果。最后把实现的 OS 类和 `projects/11/Pong` 一起编译，在 VM 模拟器中运行 Pong 做整体验收。易错点：栈指针更新错误、`return` 栈清理遗漏、混淆 static/local/argument 段、标签作用域不一致，以及未测试 OS 边界情况（负数、除零、内存耗尽）。

## 课程资源

- 课程网站：[Nand2Tetris I](https://www.coursera.org/learn/build-a-computer), [Nand2Tetris II](https://www.coursera.org/learn/nand2tetris2), [nand2tetris.org 项目页](https://www.nand2tetris.org/course)
- 课程视频：详见课程网站
- 课程教材：[计算机系统要素：从零开始构建现代计算机][book]
- 课程作业：12 个 Project 带你造台计算机，具体要求详见课程网站

[book]: https://github.com/PKUFlyingPig/NandToTetris/blob/master/%5B%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%B3%BB%E7%BB%9F%E8%A6%81%E7%B4%A0%EF%BC%9A%E4%BB%8E%E9%9B%B6%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E7%8E%B0%E4%BB%A3%E8%AE%A1%E7%AE%97%E6%9C%BA%5D.(%E5%B0%BC%E8%90%A8).%E5%91%A8%E7%BB%B4.%E6%89%AB%E6%8F%8F%E7%89%88.pdf

## 资源汇总

@PKUFlyingPig 在学习这门课中用到的所有资源和作业实现都汇总在 [PKUFlyingPig/NandToTetris - GitHub](https://github.com/PKUFlyingPig/NandToTetris) 中。
