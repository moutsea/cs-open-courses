# MIT6.824: Distributed System

## 课程简介

- 所属大学：麻省理工学院
- 先修要求：MIT 6.1910 和 6.1800 或 6.1810 中的一门（或同等基础）；建议具备较强编程经验
- 编程语言：Go
- 课程难度：🌟🌟🌟🌟🌟🌟
- 预计学时：200 小时

MIT 6.5840（原 6.824）以论文研讨和五个 Go 实验讲授分布式系统：MapReduce、KV 服务、Raft、容错 KV 与分片 KV。

### 概述

2026-12-23 核对。课程现已使用 6.5840 编号，院系网站仍保留 `6.824` 路径。本页核对的公开课次为 Spring 2026。这是一门 12 学分的 MIT 研究生课程，周二、周四 13:00–14:30 在 54-100 上课，共 22 讲，期中为 2026-03-19，期末为 2026-05-15。官方先修为 6.1910（6.004）以及 6.1800（6.033）或 6.1810 中的一门（或同等基础）。具备较强编程经验有助于完成实验。课程没有教材，每讲围绕一篇经典分布式系统论文展开，涵盖 MapReduce、GFS、Paxos、Raft、Spanner、ZooKeeper、Facebook 的 Memcached、AWS Lambda、Ray、SUNDR 与 Bitcoin 等。所有实验均使用 Go 实现。

Spring 2026 成绩构成：实验（含可选期末项目）40%、期中 20%、期末 20%、实验口头检查 15%、论文问题回答 5%。学期中有五次随机实验检查，需要解释自己的代码。总计 72 小时的迟交时间只能用于 Lab 1、2、3、4 与 5A，不能用于 Lab 5B–D 或项目节点。学生可在 2–3 人团队期末项目（提案 2026-03-20，报告与代码 2026-05-08）与 Lab 5 之间二选一。起始代码用 `git clone git://g.csail.mit.edu/6.5840-golabs-2026 6.5840` 获取，测试位于 `src/mr`、`src/kvsrv1`、`src/raft1`、`src/kvraft1` 与 `src/shardkv1`。在 `src` 下运行各实验的 Makefile 目标，先构建测试所需的可执行程序和插件。目标默认启用 `-race`。可给 `make mr` 传入 `RUN="-run Wc"` 来筛选词频测试。评分时不带竞态检测标志。提交通过 Gradescope；Piazza、口头检查、考试与答疑仅限 MIT 与选课学生。课程站点、讲义、论文、往年试题以及 2025 至 2000 年的归档站点公开。

Spring 2026 实验时间表：Lab 1 MapReduce（2026-02-13）、Lab 2 Key/Value 服务器（2026-02-20）、Lab 3 Raft 分四部分（3A 02-27、3B 03-06、3C 03-13、3D 04-03）、Lab 4 容错 Key/Value 服务（4A 04-10、4B+C 04-17）、Lab 5 分片 Key/Value 服务（5A 04-29、5B+C+D 05-08）。由于网上流传大量解答，课程要求独立实现、不要公开代码，并能在口头检查中解释提交的实现。需要区分的是，MIT 6.824/6.5840 讲分布式系统，而斯坦福 CS149 讲单机并行计算。

## 每周自学计划

### 第 1 周：导论、MapReduce、RPC 与线程

- **主题：** 分布式系统抽象、MapReduce 执行模型、RPC、Go 并发与首个实验的基础设施。
- **练习：** 阅读 MapReduce 论文与第 1–2 讲笔记，完成 Go 教程；克隆 `6.5840-golabs-2026`，在 `src/mr` 中实现 coordinator 与 worker。
- **可检查产出：** 在 `src` 下运行 `make mr`，通过 TestWc、TestIndexer、TestMapParallel、TestReduceParallel 与 job count 测试，并生成命名正确的 `mr-out-X` 文件。

### 第 2 周：GFS、Paxos 与 Key/Value 服务器

- **主题：** GFS 的复制与故障处理、Paxos 共识以及 at-most-once RPC 语义。
- **练习：** 阅读 GFS 与 Paxos 论文以及第 3–4 讲笔记；完成 Lab 1 后在 `src/kvsrv1` 中实现 Lab 2 与其锁服务。
- **可检查产出：** 在 `src` 下运行 `make kvsrv1` 和 `make lock1`，键值服务与锁测试通过；重发 `Put` 收到 `ErrVersion` 时，客户端返回 `ErrMaybe`。

### 第 3 周：Raft 领导者选举与日志复制

- **主题：** Raft 任期、选举、心跳、日志匹配、提交规则与快速回退。
- **练习：** 阅读 Raft 扩展论文至第 5 节与第 6–7 讲笔记，在 `src/raft1` 中实现 Lab 3A（领导者选举）与 3B（日志复制）。
- **可检查产出：** 在 `src` 下运行 `make RUN="-run 3A" raft1` 和 `make RUN="-run 3B" raft1`，两组测试均在时限内通过，并画出 Raft 持久状态与易失状态图。

### 第 4 周：线性一致性、Raft 持久化与快照

- **主题：** 线性一致性、Raft 持久化、日志压缩、InstallSnapshot 与测试器问答。
- **练习：** 阅读线性一致性论文至第 3.1 节、Raft 论文第 7 节与第 8–10 讲笔记，完成 Lab 3C 与 3D（含快照支持）。
- **可检查产出：** 在 `src` 下运行 `make raft1`，全部测试带 `-race` 通过，包括崩溃、不可靠网络与快照安装；写一段笔记解释 log index 与 raft index 的换算。

### 第 5 周：分布式事务、复制与 KV Raft

- **主题：** 两阶段提交、Spanner、链式复制、乐观并发控制与状态机复制。
- **练习：** 阅读 2PC 章节、Spanner、FaRM 与第 11–14 讲笔记，在 `src/kvraft1` 中完成 Lab 4A 的复制状态机。4B 实现无快照的容错键值服务，4C 加入快照。
- **可检查产出：** 在 `src` 下运行 `make RUN="-run 4A" rsm1` 和 `make kvraft1`，两组测试均通过，客户端命令不会被重复应用。

### 第 6 周：形式化验证、缓存与分片基础

- **主题：** IronFleet 验证、Facebook Memcached、AWS Lambda、Ray 与分片键值服务架构。
- **练习：** 阅读第 15–18 讲笔记，并在开始 Lab 5 前选择 Lab 5 或期末项目。实验路线在 `src/shardkv1` 中完成 5A，在组间迁移分片以应用新配置。项目路线先写提案与评估计划。
- **可检查产出：** 实验路线在 `src` 下运行 `make RUN="-run 5A" shardkv`，并用时间线说明分片迁移。项目路线保留项目提案、可测试的实现范围和评估标准。

### 第 7 周：分片迁移与挑战任务

- **主题：** 分片搬迁、请求去重、旧分片垃圾回收以及重配置期间的客户端行为。
- **练习：** 实验路线完成 Lab 5B 的控制器故障恢复、5C 的并发控制器处理和 5D 的自选扩展。项目路线实现系统并执行首批评估用例。
- **可检查产出：** 在 `src` 下运行 `make shardkv` 验证随附的 5A–C 测试（含不可靠网络场景），并记录迁移状态变化。5D 运行自编测试，并在 `extension.md` 中描述扩展。项目路线记录初步结果与复现步骤。

### 第 8 周：分叉一致性、拜占庭容错与期末项目

- **主题：** SUNDR 与分叉一致性、Bitcoin、拜占庭容错与项目展示。
- **练习：** 阅读第 19–21 讲笔记并复习往年试题，完成第 6 周选定的实验或项目路线。
- **可检查产出：** 一份限时完成的往年试题及订正记录。实验路线保存 5A–C 随附测试结果、5D 扩展测试结果与 `extension.md`。项目路线保存项目报告和演示材料。

## 项目与练习

### Lab 1：MapReduce

- **步骤：** 克隆 `git://g.csail.mit.edu/6.5840-golabs-2026 6.5840`；在 `src/mr` 实现 coordinator，负责任务分配、RPC 处理、超时重派与原子写出结果。
- **检查：** 在 `src` 下运行 `make mr`，构建所需程序和插件并通过 `mr_test.go` 中全部自带测试，包括并行 map/reduce 与 job count 检查；输出文件命名为 `mr-out-X`，内容为按键排序的键值行。
- **易错点：** coordinator 状态需要加锁，死掉的 worker 必须触发任务重派，worker 应先写临时文件再重命名，避免被读到半截输出；重复执行的任务不能破坏最终结果。

### Lab 2：Key/Value 服务器

- **步骤：** 在 `src/kvsrv1` 实现 `Get` 和带版本的 `Put`，再用这两个操作实现 `src/kvsrv1/lock` 中的锁服务。
- **检查：** 在 `src` 下运行 `make kvsrv1` 检查键值服务（含并发和内存测试），运行 `make lock1` 检查锁。只测可靠网络下的键值服务时，用 `make RUN="-run Reliable" kvsrv1`。
- **易错点：** 重发 `Put` 收到 `ErrVersion` 时，客户端返回 `ErrMaybe`，因为先前的写入可能已成功。首次发送就收到 `ErrVersion` 则表示写入未生效。

### Lab 3：Raft

- **步骤：** 在 `src/raft1` 中分四部分实现 Raft：3A 领导者选举与心跳；3B 日志复制与快速回退；3C 持久化与崩溃恢复；3D 快照与 `InstallSnapshot`。
- **检查：** 在 `src` 下运行 `make raft1` 执行全量测试。单独检查各部分时，用 `make RUN="-run 3A" raft1`，并按需替换其中的部分编号（3A–3D）。评分时不带 `-race` 运行，因此只在关闭竞态检测时通过并不够。各部分按各自截止日期提交。
- **易错点：** 遵守测试器的时间限制：心跳不能过密，故障后必须在限定时间内选出新领导者。共享状态要加锁，回复前先持久化 `currentTerm`、`votedFor` 与日志，只能按序应用已提交日志；日志下标与快照相对下标的换算最容易出错。

### Lab 4：容错 Key/Value 服务

- **步骤：** 在 `src/kvraft1/rsm` 中实现 4A，让复制状态机向 Raft 提交命令并按序处理已应用消息；4B 实现无快照的容错键值服务，4C 加入快照。
- **检查：** 在 `src` 下运行 `make RUN="-run 4A" rsm1` 和 `make kvraft1`。检查领导者变更、网络分区及 4C 的快照处理。
- **易错点：** 只应用已提交条目，follower 在应用前不能回复；安装快照时不能破坏 Raft 节点状态，也不能与服务自身的锁发生死锁。

### Lab 5：分片 Key/Value 服务

- **步骤：** 在 `src/shardkv1` 中分四部分实现：5A 在组间迁移分片，5B 实现控制器故障恢复，5C 处理并发控制器，5D 完成自选扩展。服务复用 Lab 2 的键值服务器与 Lab 4 的 RSM/Raft 实现。
- **检查：** 在 `src` 下先运行 `make RUN="-run 5A" shardkv`，再运行 `make shardkv` 验证随附的 5A–C 测试。两条命令的测试超时均为 15 分钟。用 `make RUN="-run TestInitQuery5A" shardkv` 可单独运行该测试。`TestStaticOneShardGroup5A` 在固定配置和可靠网络下测试单个分片组的读写操作。5D 为所选扩展编写并运行自编测试，并在 `extension.md` 中描述扩展。
- **易错点：** 分片迁移必须带正确配置号，并由新属主确认后才能删除旧分片；重配置期间出现重复分片时不能返回不一致数据；at-most-once 语义要跨分片交接保持，分片管理器与 KV 服务之间的加锁顺序要避免死锁。

### 可选期末项目与自拟学习

- **步骤：** 2–3 人团队可提出与课程主题相关的分布式系统项目，在 2026-03-20 前提交提案，完成实现后在 2026-05-08 前提交报告与代码，并在课上展示。
- **检查：** 提案需获教师批准，最终交付可运行系统、书面结果与展示/演示。
- **易错点：** 项目是选修并替代 Lab 5，并非更轻松的路线，同样有提案、实现、评估与展示节点。未选课的自学者可在 `src` 下运行各实验的 Makefile 目标，在本地验证公开实验；口头检查、Gradescope、Piazza 与考试仅限课程成员。

## 课程资源

- 课程网站：[MIT 6.5840 Spring 2026](https://pdos.csail.mit.edu/6.824/)、[2025 归档](http://nil.csail.mit.edu/6.5840/2025/)、[2024 归档](http://nil.csail.mit.edu/6.5840/2024/)、[2023 归档](http://nil.csail.mit.edu/6.5840/2023/)、[2022 归档](http://nil.csail.mit.edu/6.824/2022/)、[2021 归档](http://nil.csail.mit.edu/6.824/2021/)、[2020 归档](http://nil.csail.mit.edu/6.824/2020/)
- 课程信息：[General information 与评分说明](https://pdos.csail.mit.edu/6.824/general.html)
- 课程资料：[Spring 2026 日程](https://pdos.csail.mit.edu/6.824/schedule.html)列出讲义、阅读材料和实验。
- 课程视频：可参考较早课程的[中文翻译视频](https://mit-public-courses-cn-translatio.gitbook.io/mit6-824/)。
- 课程教材：无，以经典论文为主（MapReduce、GFS、Paxos、Raft、ZooKeeper、Spanner、SUNDR 等）
- 课程作业：[Spring 2026 日程与五个实验](https://pdos.csail.mit.edu/6.824/schedule.html)，各实验页面为 [Lab 1 MapReduce](https://pdos.csail.mit.edu/6.824/labs/lab-mr.html)、[Lab 2 KV 服务器](https://pdos.csail.mit.edu/6.824/labs/lab-kvsrv1.html)、[Lab 3 Raft](https://pdos.csail.mit.edu/6.824/labs/lab-raft1.html)、[Lab 4 KV Raft](https://pdos.csail.mit.edu/6.824/labs/lab-kvraft1.html) 与 [Lab 5 分片 KV](https://pdos.csail.mit.edu/6.824/labs/lab-shard1.html)
- 归档资料：2021 站点保留较早的 Lab 1–4 序列，也是下方社区笔记的基础；不要把 2021 实验说明与 Spring 2026 仓库混用。

## 资源汇总

@PKUFlyingPig 在学习这门课中用到的所有资源和作业实现都汇总在 [PKUFlyingPig/MIT6.824 - GitHub](https://github.com/PKUFlyingPig/MIT6.824) 中。

@[OneSizeFitsQuorum](https://github.com/OneSizeFitsQuorum) 的 [Lab 文档](https://github.com/OneSizeFitsQuorum/MIT6.824-2021) 介绍了实现 2021 年 lab 1–4 与 challenge 1–2 时需要考虑的许多细节；卡住时可以对照参考，但 Spring 2026 实验结构已经变化，需与当前讲义核对。
