# MIT 6.S081: Operating System Engineering

## 课程简介

- 所属大学：麻省理工学院
- 先修要求：体系结构 + 扎实的 C 语言功底 + RISC-V 汇编语言
- 编程语言：C, RISC-V
- 课程难度：🌟🌟🌟🌟🌟
- 预计学时：150 小时

MIT 6.1810（原 6.S081）通过 RISC-V 版 xv6 讲授操作系统，公开实验覆盖系统调用、页表、锁与文件系统。

### 概述

2026-12-21 核对。课程自 2022 秋季起由 6.S081 改号为 6.1810。当前 Fall 2026（线下授课，期中 2026-10-28，期末 2026-12-16）列出 9 个实验：util、syscall、pgtbl、traps、cow、lock、net、fs、mmap，另有 23 次作业。Fall 2025 归档仍在线；Fall 2021 的 6.S081 归档保留较早的 11 个实验序列（含 thread 实验）、2021 版 xv6 book rev2 PDF 与下方中文视频翻译资料。工具需要 RISC-V QEMU 7.2+、GDB 8.3+、RISC-V GCC/binutils 与 make；Windows 用户按课程建议使用 WSL 2 或 Linux 虚拟机。课程站点、实验讲义、xv6 源码/教材与往年测验公开；Piazza、MIT handin 与线下考试仅限 MIT 成员。

## 每周自学计划

### 第 1 周：操作系统概览、C 与 xv6 环境

- **主题：** 系统调用、进程、内核/用户隔离、RISC-V 调用约定与 xv6 构建。
- **练习：** 完成工具检查，克隆 `mit-pdos/xv6-riscv`，在 QEMU 启动 xv6 并完成 Lab util。
- **可检查产出：** `make qemu` 启动日志、Lab util 通过 `make grade`，以及一页文件描述符/进程流程说明。

### 第 2 周：系统调用与陷入

- **主题：** trapframe、`ecall`、内核入口、系统调用分发与返回用户态。
- **练习：** 完成 Lab syscall，追踪一次系统调用从用户 stub 经 `usys.S` 到内核处理函数的路径。
- **可检查产出：** Lab syscall 测试通过，以及寄存器/trapframe 交接追踪图。

### 第 3 周：页表与地址空间

- **主题：** Sv39 页表、内核直接映射、用户页表与 `copyout`/`copyin`。
- **练习：** 完成 Lab pgtbl：检查页表项并实现实验要求的页表功能。
- **可检查产出：** Lab pgtbl 测试通过，以及一个用户虚拟地址的页表遍历与物理地址计算。

### 第 4 周：陷阱与中断

- **主题：** trampoline、usertrap/kerneltrap、时钟中断与上下文保存。
- **练习：** 完成 Lab traps：保存/恢复状态并处理内核/用户陷阱路径，测试边界情况。
- **可检查产出：** Lab traps 测试通过，并列出保存寄存器与 trapframe 布局检查清单。

### 第 5 周：缺页与写时复制

- **主题：** 惰性分配、缺页处理、引用计数与 COW fork。
- **练习：** 完成 Lab cow：维护物理页引用计数，写时复制并正确释放页。
- **可检查产出：** Lab cow 重复运行测试通过，以及一次 fork/写/退出的引用计数轨迹。

### 第 6 周：锁与多处理器扩展性

- **主题：** 自旋锁、sleep/wakeup、丢失唤醒、per-CPU 数据与锁竞争。
- **练习：** 完成 Lab lock：用分桶锁替代粗粒度锁，测试正确性与竞争表现。
- **可检查产出：** Lab lock 测试通过，以及 `kalloctest`/`bcachetest` 的计时证据说明行为正确且竞争改善。

### 第 7 周：网络与设备驱动

- **主题：** PCI、MMIO、virtio-net、收发环与中断处理。
- **练习：** 完成 Lab net：初始化网卡，实现 `e1000_transmit` 与接收逻辑，并用 `nettest` 测试。
- **可检查产出：** Lab net 测试通过，以及展示生产/消费索引的环形缓冲区图。

### 第 8 周：文件系统、mmap 与复习

- **主题：** inode、日志、缓冲 Cache、目录链接与内存映射文件。
- **练习：** 完成 Lab fs 与 Lab mmap，并限时复习往年测验。
- **可检查产出：** Lab fs/mmap 通过 `make grade`，订正后的往年测验，以及崩溃一致性规则总结。

## 项目与练习

### 官方 Fall 2026 实验

实验讲义与测试框架公开；提交（MIT handin）与 Piazza 仅限 MIT。每个实验使用 `make grade` 或实验专用测试命令；通过测试是必要条件，但能解释不变量与失败场景才算完成。

- **Lab util：** 步骤：用 fork/exec/pipe 实现 `sleep`、`pingpong`、`primes`、`find`、`xargs` 等 Unix 工具。检查：全部实验测试通过且无僵尸进程或描述符泄漏。易错点：未关闭管道端点、未等待子进程。
- **Lab syscall：** 步骤：添加 `trace` 与 `sysinfo` 系统调用，更新用户 stub/头文件，并安全复制到用户内存。检查：有效/无效指针与掩码系统调用跟踪测试通过。易错点：信任用户指针、忘记初始化/复制 `freemem`/`nproc` 字段。
- **Lab pgtbl：** 步骤：检查页表、打印页表项并实现要求的映射/检查。检查：实验测试通过，页表项权限符合预期。易错点：PTE 标志位错误、忘记内核直接映射。
- **Lab traps：** 步骤：检查 trapframe 汇编，保存/恢复全部必要寄存器，处理内核/用户陷阱。检查：用户/内核陷阱路径与 alarm 测试通过。易错点：跨陷阱破坏寄存器、返回错误特权级。
- **Lab cow：** 步骤：为物理页添加引用计数，修改 fork 只读共享，缺页时复制并正确释放。检查：cow 测试通过且不会耗尽内存。易错点：重复释放页、引用计数为 1 时写入处理错误。
- **Lab lock：** 步骤：分析竞争，把分配器/缓冲 Cache 锁拆成分桶锁并验证正确性。检查：锁测试通过，竞争测试显示计数/耗时改善。易错点：锁顺序导致死锁、错误路径忘记释放桶锁。
- **Lab net：** 步骤：初始化 PCI/virtio-net，建立收发队列，处理中断并校验数据包。检查：`nettest` 通过且重复运行不丢包/重复包。易错点：环索引回绕、缺少内存屏障、忘记通知设备。
- **Lab fs：** 步骤：在 xv6 inode/块层实现大文件/extent 与符号链接，并处理日志与崩溃一致性。检查：`fs` 测试通过，覆盖创建/写入/链接/删除场景。易错点：块泄漏、位图计数损坏、缺少事务边界。
- **Lab mmap：** 步骤：添加 VMA 跟踪、缺页映射、文件支持页与 `munmap` 清理。检查：mmap 测试通过，覆盖保护位与文件写回。易错点：页表/TLB 未清理、引用泄漏、偏移计算错误。

### 历史 6.S081 2021 归档

Fall 2021 的 6.S081 归档多出 Lab thread（用户级线程），其实验与 2021 版 xv6 book rev2 PDF 配套。请使用同一归档的实验与教材，不要混用 Fall 2026 与 2021 的说明。

## 课程资源

- 课程网站：[MIT 6.1810 Fall 2026](https://pdos.csail.mit.edu/6.1810/)、[Fall 2026 日程](https://pdos.csail.mit.edu/6.1810/2026/schedule.html)、[Fall 2026 工具](https://pdos.csail.mit.edu/6.1810/2026/tools.html)
- 课程归档：[MIT 6.1810 Fall 2025 归档](https://pdos.csail.mit.edu/6.1810/2025/)、[Fall 2025 日程](https://pdos.csail.mit.edu/6.1810/2025/schedule.html)、[MIT 6.S081 2021 归档](https://pdos.csail.mit.edu/6.828/2021/schedule.html)
- 课程视频：<https://www.youtube.com/watch?v=L6YqHxYHa7A>，每节课的链接详见课程网站
- 课程视频翻译文档：<https://mit-public-courses-cn-translatio.gitbook.io/mit6-s081/>
- 课程教材：[xv6 book（2021 版）](https://pdos.csail.mit.edu/6.828/2021/xv6/book-riscv-rev2.pdf)；Fall 2026 当前教材：<https://mit-pdos.github.io/xv6-riscv-book/>；xv6 源码：<https://github.com/mit-pdos/xv6-riscv>
- 课程作业：[Fall 2026 课程安排](https://pdos.csail.mit.edu/6.1810/2026/schedule.html)或 [Fall 2025 实验归档](https://pdos.csail.mit.edu/6.1810/2025/schedule.html)，历史 6.S081 实验仍可通过 2021 归档访问。

## xv6 补充资源

- [xv6 操作系统的深入讲解](https://space.bilibili.com/1040264970/)
- [xv6 中文文档](https://th0ar.gitbooks.io/xv6-chinese/content/index.html)
- [xv6 关键源码逐行解读 + 整体架构分析](https://www.youtube.com/playlist?list=PLbtzT1TYeoMhTPzyTZboW_j7TPAnjv9XB)
- [课程教材翻译 xv6-riscv-book-zh-cn](https://blog.betteryuan.top/archives/xv6-riscv-book-zh-cn)
- [课程教材翻译源码 xv6-riscv-book-zh-cn](https://github.com/HelloYJohn/xv6-riscv-book-zh-cn)

## 资源汇总

@PKUFlyingPig 在学习这门课中用到的所有资源和作业实现都汇总在 [PKUFlyingPig/MIT6.S081-2020fall - GitHub][github_pkuflyingpig] 中。

@[KuangjuX] 编写了 MIT 6.S081 的 lab 的[题解][solution_kuangjux]，里面有详细的解法和补充知识。另外，@[KuangjuX] 还使用 Rust 语言重新实现了 xv6-riscv 操作系统：[xv6-rust]，里面对于 xv6-riscv 有更为详细的思考和讨论，感兴趣的同学可以看一下。

[github_pkuflyingpig]: https://github.com/PKUFlyingPig/MIT6.S081-2020fall
[KuangjuX]: https://github.com/KuangjuX
[solution_kuangjux]: https://github.com/KuangjuX/xv6-riscv-solution
[xv6-rust]: https://github.com/Ko-oK-OS/xv6-rust

### 一些可以参考的博客

- [doraemonzzz](http://doraemonzzz.com/tags/6-S081/)
- [Xiao Fan (樊潇)](https://fanxiao.tech/posts/2021-03-02-mit-6s081-notes/)
- [Miigon's blog](https://blog.miigon.net/categories/mit6-s081/)
- [Zhou Fang](https://walkerzf.github.io/categories/6-S081/index.html)
- [Yichun's Blog](https://www.yichuny.page/tags/Operating%20System)
- [解析Ta](https://blog.csdn.net/u013577996/article/details/108679997)
- [PKUFlyingPig](https://github.com/PKUFlyingPig/MIT6.S081-2020fall)
- [星遥见](https://www.cnblogs.com/weijunji/tag/XV6/)
- [tzyt 的博客](https://ttzytt.com/tags/xv6/)
