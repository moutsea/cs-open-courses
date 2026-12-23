# ETH Zurich：Digital Design and Computer Architecture

## 课程简介

- 所属大学：ETH Zurich
- 先修要求：ETH 无正式先修要求。上游资料建议先学 CS50 或同等课程，并具备 C 语言基础。
- 编程语言：C，Verilog，MIPS 汇编，LC3 汇编
- 课程难度：🌟🌟🌟
- 预计学时：100 小时

苏黎世联邦理工 DDCA 从晶体管与 Verilog 出发，通过 Basys 3 开发板和 Vivado 的九个 FPGA 实验逐步搭出 MIPS 处理器。

### 概述

2026-12-23 核对。此处采用 Spring 2026 公开版本（227-0003-10V），由 Onur Mutlu 与 Mohammad Sadrosadati 讲授；讲义、阅读材料、可选作业、九个实验、额外作业、考试与技术文档都在课程 wiki 公开，实验提交与论坛位于 Moodle。官方首页注明无正式先修要求，上游资料建议具备 CS50 级别基础与 C 语言基础。九个实验两人一组在线下完成，覆盖基础电路、Verilog、有限状态机、ALU 设计与测试、汇编、完整系统集成和 MIPS 性能；硬件使用 Basys 3 FPGA 开发板与 [Vivado](https://www.amd.com/en/products/software/adaptive-socs-and-fpgas/vivado.html)。Spring 2023 与 Spring 2020 归档仍可访问。

## 每周自学计划

### 第 1 周：数制、逻辑门与 Verilog

- **主题：** 二/十六进制运算、布尔代数、组合逻辑门与基础 Verilog 模块。
- **练习：** 用 Verilog 实现基本门与二选一多路器，并用 testbench 或波形仿真验证。
- **可检查产出：** 展示真值表每一行的测试输出，以及位宽错误检查记录。

### 第 2 周：组合逻辑模块与电路绘制

- **主题：** 加法器、比较器、译码器、多路器与原理图绘制。
- **练习：** 完成实验 1 与实验 3 风格任务：绘制基础电路、映射到 FPGA，并为组合模块编写 Verilog。
- **可检查产出：** 通过给定测试向量的仿真图/Verilog 模块，附时序与面积观察。

### 第 3 周：时序逻辑与有限状态机

- **主题：** 锁存器、触发器、时钟、建立/保持时间直觉与 FSM 设计。
- **练习：** 设计一个小型 FSM 控制器，写出状态编码并在 Basys 3 或仿真器上验证转移。
- **可检查产出：** 状态转移图、编码后的 Verilog，以及覆盖复位与全部转移的测试序列。

### 第 4 周：ALU 设计与测试

- **主题：** ALU 结构、零标志和系统化测试。
- **练习：** 实验 5 实现 `add`、`sub`、`and`、`or`、`xor`、`nor` 和 `slt`，输出 32 位 `Result` 和 1 位 `Zero`。
- **实验 6：** 复用 ALU 测试台运行 `bad_ALU.v`，12 个向量初始应至少报 7 个错误。修复后复测并演示。提交实验 4 的 FSM 测试台、FSM 源码、输入文件及 `right=1` 时当前和下一状态的转换波形。
- **可检查产出：** 完成 Vivado 综合与实现，报告 LUT、已键合 IOB 用量和最长路径延迟，并保留仿真结果。

### 第 5 周：MIPS 指令集与汇编编程

- **主题：** MIPS 寄存器、指令格式、寻址方式、过程调用与调用约定。
- **练习：** 手写并追踪小型 MIPS 程序；把 C 的循环、数组等结构与其汇编对应起来。
- **可检查产出：** 带寄存器/内存轨迹的注释汇编，以及至少三个输入的预期输出。

### 第 6 周：CPU 数据通路与控制

- **主题：** 单周期 MIPS 数据通路、控制信号，以及 ALU/寄存器堆/存储器的集成。
- **练习：** 在仿真器或 FPGA 上连线小型 CPU，并执行一段最小指令序列。
- **可检查产出：** 数据通路图与仿真轨迹，展示取指、译码、执行、访存和写回各阶段数值。

### 第 7 周：流水线、Cache 与虚拟内存

- **主题：** 流水线冒险、Cache 组织、虚拟内存与性能分析。
- **练习：** 把 CPU 流水线化或分析给定流水线；在小型访存轨迹上模拟 Cache 与地址转换。
- **可检查产出：** 冒险/前递表以及 Cache/TLB 计算，解释缺失率与平均访问时间。

### 第 8 周：完整系统集成与 MIPS 性能

- **主题：** 系统集成、FPGA 约束、性能测量与设计权衡。
- **练习：** 在实验 8.1/8.2 集成 CPU。实验 9 先测连续整数求和并定位循环瓶颈，再按讲义推荐方案新增 `srl`、`multu` 和 `mflo`。
- **可检查产出：** 在 Vivado 中复测求和并确认原有指令仍正常。在结束循环处检查 `$t2` 中的和，并记录扩展前后的周期数。

## 项目与练习

### 官方 Spring 2026 实验

九个实验（实验 8 占两次课）两人一组完成，需在下一次实验课现场演示，并在 Moodle 上按硬截止日期提交报告。实验手册、报告模板与 slides 在实验页公开。

1. **实验 1（绘制基础电路）：** 步骤：阅读手册、绘制原理图、仿真并现场演示。检查：电路行为符合要求并通过课内检查。易错点：漏接地/参考端、引脚标注错误。
2. **实验 2（把电路映射到 FPGA）：** 步骤：添加约束、用 [Vivado](https://www.amd.com/en/products/software/adaptive-socs-and-fpgas/vivado.html) 综合、烧录 Basys 3 并核对输入输出。检查：硬件表现与仿真一致。易错点：引脚约束写错、时钟/复位处理错误、忘记设置顶层模块。
3. **实验 3（组合电路 Verilog）：** 步骤：编写可综合 Verilog、运行 testbench 并对照真值表。检查：全部测试向量通过且不产生 latch。易错点：`case` 分支赋值不全导致 latch、位宽不匹配。
4. **实验 4（有限状态机）：** 步骤：编码状态、实现次态/输出逻辑，并验证复位与所有转移。检查：仿真轨迹与状态图一致。易错点：复位缺失、初始状态不确定。
5. **实验 5（实现 ALU）：** 按表 1 实现 `add`、`sub`、`and`、`or`、`xor`、`nor` 和 `slt`。核对 32 位 `Result` 与 1 位 `Zero`，结果为零时置位。完成 Vivado 综合与实现，报告 LUT 和已键合 IOB 数量、Zero 输出引脚，以及最长路径的起止点、延迟、布线占比和逻辑级数。
6. **实验 6（测试 ALU）：** 复用 ALU 测试台运行 `bad_ALU.v`，确认 12 个向量初始至少报 7 个错误。在仿真器中定位故障，修复后复测并演示。报告需提交实验 4 的 FSM 测试台、FSM 源码、输入文件及 `right=1` 时当前和下一状态的转换波形。测试台应提供时钟和初始化复位。
7. **实验 7（编写汇编）：** 用 MARS 核对从 A 到 B 的连续正整数求和与灰度图像 SAD。读取 `$t2` 核对两项最终结果，并按手册检查内存中的 SAD 数组。用 MIPS 汇编实现并提交 `abs_diff_color`，说明函数如何工作。前四个参数通过 `$a0` 至 `$a3` 传递，后两个参数通过栈传递。
8. **实验 8.1/8.2（完整系统集成）：** 步骤：分两次课整合 CPU、存储与 I/O，解决接口和连线问题。检查：完整系统能运行测试程序并通过课内演示。易错点：把集成拖到最后一节课、没有保留可用检查点。
9. **实验 9（MIPS 性能）：** 先测实验 8 处理器运行连续整数求和的周期数，定位循环瓶颈。扩展处理器以支持标准 MIPS 指令。讲义推荐新增 `srl`、`multu` 和 `mflo`，运行更快的求和程序。在 Vivado 中复测周期数并确认原有指令仍正常，在结束循环处检查 `$t2` 中的和。

## 课程资源

- 课程网站：[Spring 2026 公开版本](https://safari.ethz.ch/digitaltechnik/spring2026/)、[Spring 2023 归档](https://safari.ethz.ch/digitaltechnik/spring2023/)、[Spring 2020 归档](https://safari.ethz.ch/digitaltechnik/spring2020/)
- 课程视频：[youtube](https://www.youtube.com/playlist?list=PL5Q2soXY2Zi_FRrloMa2fUYWPGiZUBQo2), [B站2020年版本搬运](https://www.bilibili.com/video/BV1MA411s7qq/?vd_source=77d47fcb2bac41ab4ad02f265b3273cf)
- 课程教材1：Patt and Patel, Introduction to Computing Systems
- 课程教材2：Harris and Harris, Digital Design and Computer Architecture (MIPS Edition)，中文译本为《数字设计和计算机体系结构(原书第2版)》
- 课程实验：9 个实验从零开始设计 MIPS CPU，详见 [Spring 2026 实验页](https://safari.ethz.ch/digitaltechnik/spring2026/doku.php?id=labs)
