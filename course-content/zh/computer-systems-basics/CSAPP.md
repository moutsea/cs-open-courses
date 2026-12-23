# CMU CS15213: CSAPP

## 课程简介

- 所属大学：CMU
- 先修要求：CS61A, CS61B
- 编程语言：C
- 课程难度：🌟🌟🌟🌟🌟
- 预计学时：150 小时

CMU 15-213/CSAPP 通过九个 Lab 与 CS:APP 教材，把 C 程序与机器码、性能、存储层次、链接、并发和网络连接起来。

### 概述

2026-12-21 核对。本环境直接访问 `csapp.cs.cmu.edu` 与 `www.cs.cmu.edu/~213/` 超时，因此结合 2026-12-21 获取的 Internet Archive 快照与可检索的 CMU 页面核对：Fall 2026 列表显示 15-213/15-513 由 Phillip Gibbons 与 Seth Goldstein 讲授（14-513：Taha Khan），归档的 Spring 2026 大纲与实验页列出 Dave Andersen、Nathan Beckmann、Brian Railing 以及 L0–L8 实验序列（C Programming、Data、Bomb、Attack、Cache、Malloc checkpoint/final、Shell、Proxy 与最后一个实验），实验占总评 50%。Canvas、Ed、Autolab 与讲座录像需要 CMU 账号。CS:APP 第三版公开站点提供教材信息与 11 个开源 Lab 骨架，自学者使用旧骨架前需先核对当期要求。

## 每周自学计划

### 第 1 周：位、字节与 C 数据表示

- **主题：** 无符号/补码算术、浮点数、位运算与 C 内存模型。
- **练习：** 从下方的 Spring 2026 课表下载 L0 讲义与起始包。L0 在 `queue.c` 和 `queue.h` 中实现单链表队列。L1 Data Lab 完成整数和浮点数的位运算题。
- **可检查产出：** 用 `make` 构建 L0，用 `qtest` 核对给定轨迹。对 L1 运行边界测试和 `dlc`，并记录整数与浮点数的边界用例。

### 第 2 周：机器级程序与控制流

- **主题：** x86-64 寄存器、条件码、跳转、循环、过程调用与栈帧。
- **练习：** 用 `gcc -S -O1` 编译小 C 函数并与反汇编对照追踪；开始 L2 Bomb。
- **可检查产出：** 递归/循环的注释汇编讲解，以及带推理过程的 Bomb 阶段答案。

### 第 3 周：过程、数据与代码攻击

- **主题：** 调用约定、数组/结构体、内存安全与返回导向编程基础。
- **练习：** 用 gdb 与 objdump 完成 L3 Attack，记录栈偏移与 payload 字节。
- **可检查产出：** 通过给定目标的利用脚本与标注栈图。

### 第 4 周：处理器体系结构与性能

- **主题：** Y86-64/顺序与流水线处理器、冒险与代码优化。
- **练习：** 完成流水线练习，并优化一个小 C 内核，同时检查生成的汇编。
- **可检查产出：** 示例指令序列的周期数计算，以及记录实测加速比的优化说明。

### 第 5 周：Cache 与存储层次

- **主题：** 局部性、Cache 几何结构、冲突/容量缺失与矩阵分块。
- **练习：** 完成 L4 Cache：编写缓存模拟器并优化转置/矩阵内核。
- **可检查产出：** 给定轨迹上的模拟结果，以及优化内核的缺失率与运行时间改进。

### 第 6 周：链接与虚拟内存

- **主题：** 编译/汇编/链接、ELF 符号与重定位、动态库、分页与地址转换。
- **练习：** 用 `readelf`/`ldd` 检查目标文件；开始 L5 Malloc，实现满足对齐与合并的分配器。
- **可检查产出：** ELF/链接分析表，以及通过正确性与利用率测试的 Malloc checkpoint/final。

### 第 7 周：异常控制流、进程与信号

- **主题：** 异常、`fork`/`exec`/`wait`、信号、作业控制与 Shell。
- **练习：** 完成 L6 Shell：内建命令、管道、重定向与健壮的信号处理。
- **可检查产出：** 通过 Shell 测试套件，并写出作业控制状态转换对比。

### 第 8 周：并发、网络与代理

- **主题：** 线程、同步、竞态、Socket 与 HTTP 代理。
- **练习：** Spring 2026 L7 Proxy 的 Part I 转发 HTTP 请求和响应，Part II 使用 POSIX 线程处理并发请求。L7 不考核缓存。可选学最后一个 L8 实验。
- **可检查产出：** 验证代理能转发请求并返回源服务器的响应，多客户端同时连接时也能正确处理。

## 项目与练习

### 官方 15-213 实验与公开 CS:APP 骨架

[CMU 15-213 Spring 2026 课表](https://www.cs.cmu.edu/afs/cs/academic/class/15213-s26/www/schedule.html)的 1 月 13 日条目可公开下载 `L0-writeup` 和 `L0-tar-file`。Autolab 提交需要 CMU 账号。Spring 2026 课程列出 L0–L8，含拆分的 Malloc 检查点与最后一个实验。下方的 CS:APP 3e 实验站点另有一套 11 个公开实验骨架。选定版本后配套使用该版本的说明和测试。

- **L0 C Programming Lab：** 在 `queue.c` 和 `queue.h` 中实现单链表队列。用 `make` 构建，运行 `./qtest -f traces/trace-01-ops.cmd` 及其他给定轨迹，检查正确性、健壮性和性能。
- **L1 Data Lab：** 用给定 Makefile 构建，实现位运算，运行边界测试，检查 `dlc` 和 driver 输出。检查：driver 全部通过且无未定义行为。易错点：使用禁用运算符、移位量等于字长、带符号溢出。
- **Bomb Lab：** 步骤：用 gdb 运行、反汇编每个阶段、推断期望输入并验证。检查：全部阶段拆除且能解释每段逻辑。易错点：靠猜而不追踪比较指令、漏掉隐藏阶段。
- **Attack Lab：** 步骤：检查漏洞函数、计算缓冲区/栈偏移、构造 payload 并在本地测试。检查：目标阶段达到指定控制流。易错点：字节序错误、栈对齐不对、ASLR 变化后仍用旧地址。
- **Cache Lab：** 步骤：实现对应轨迹格式的缓存模拟器，与参考对比，再优化矩阵内核。检查：模拟器通过轨迹测试，内核满足缺失阈值。易错点：地址字段解析错误、写操作未更新 LRU、忽略块大小。
- **Malloc Lab：** 步骤：选择分配器设计，实现头部/空闲链表/合并，再运行正确性与吞吐测试。检查：checkpoint 与 final 通过，满足对齐且无重叠。易错点：碎片化、负载对齐错误、边界标记计算错误。
- **Shell Lab：** 步骤：解析作业、处理 `fork`/`exec`/`wait`、实现内建命令与作业控制，并用 driver 测试。检查：全部 trace 测试通过且无竞态或僵尸进程。易错点：信号处理器不安全、`waitpid` 标志错误、终端进程组处理不当。
- **Spring 2026 L7 Proxy：** Part I 将 HTTP 请求转发到源服务器并回传响应，Part II 用 POSIX 线程同时服务多个客户端。用给定测试验证单客户端和多客户端并发时的请求与响应转发。L7 不考核缓存。
- **CS:APP 3e Proxy Lab：** 此版本按教材讲义完成。Part III 为 Web 对象加入内存缓存。检查重复请求已缓存的对象时，代理可以直接返回内容，无需再次访问源服务器。
- **最后一个实验（L8）：** 归档学期在 Proxy 后还列有一个实验；使用归档材料时应按当期日程完成其给定测试。

### 补充阅读

如果第 7 章链接较难，可配合《程序员的自我修养：链接、装载与库》阅读链接、ELF 文件与动态库部分，并用 `readelf`/`nm` 验证书中的例子。

[Arthals](https://arthals.ink/about) 在北京大学计算机系统导论（ICS）课程中整理了实验笔记。可按主题查阅，并对照所选学期的实验要求。

- [Data Lab](https://arthals.ink/blog/data-lab)
- [Bomb Lab](https://arthals.ink/blog/bomb-lab)
- [Arch Lab](https://arthals.ink/blog/arch-lab)
- [Cache Lab](https://arthals.ink/blog/cache-lab)
- [Tsh Lab](https://arthals.ink/blog/tsh-lab)
- [Malloc Lab](https://arthals.ink/blog/malloc-lab)
- [Proxy Lab](https://arthals.ink/blog/proxy-lab)

## 课程资源

- 课程网站：<http://csapp.cs.cmu.edu/>，[15-213 课程页](https://www.cs.cmu.edu/~213/)
- 课程视频：[B 站课程录像](https://www.bilibili.com/video/BV1iW411d7hd)
- 课程视频：<https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22>
- 中文讲解：[九曲阑干](https://space.bilibili.com/354767108/) 的 [CSAPP 中文讲解](https://www.bilibili.com/video/BV1cD4y1D7uR)
- 课程教材：Computer Systems: A Programmer's Perspective, 3/E
- 课程作业：11 个 Project，[代码框架全部开源](http://csapp.cs.cmu.edu/3e/labs.html)
