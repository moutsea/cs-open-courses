interface GuideText {
  title: string
  description: string
  prerequisites: string
  steps: string[]
  pitfalls: string
  version: string
}

export interface CourseGuide {
  updatedAt: string
  source: string
  related: string[]
  en: GuideText
  zh?: GuideText
}

export const courseGuides: Record<string, CourseGuide> = {
  'data-structures-algorithms/CS61B': {
    updatedAt: '2026-10-14',
    source: 'https://sp26.datastructur.es/',
    related: ['programming-introduction/python/CS61A', 'computer-architecture/CS61C'],
    en: {
      title: 'CS61B: Java, Data Structures & Self-Study Guide',
      description: 'Study Berkeley CS61B with Java preparation, data structures, project guidance, official resources, and a suggested path from CS61A to CS61C.',
      prerequisites: 'Be comfortable with functions, recursion, and basic programming. CS61A is a useful preparation; learn Java syntax alongside the opening exercises.',
      steps: ['Set up Java, Git, and the course testing tools; finish the introductory exercises.', 'Implement lists, trees, and hash tables, then explain their invariants and running costs.', 'Work through the projects in your chosen semester and add tests for edge cases before moving on.'],
      pitfalls: 'Passing a sample test is not enough. Check empty collections, resizing, aliasing, and the difference between an interface and its implementation.',
      version: 'The linked Spring 2026 site is a fixed reference. Keep the skeleton code, project specifications, and tests from the same semester; grading access varies by offering.'
    },
    zh: {
      title: 'CS61B 中文版自学指南（数据结构与 Java 项目）',
      description: '伯克利 CS61B 自学指南：从 Java 准备到链表、树、哈希表与课程项目，整理官方资料、先修要求和衔接 CS61A、CS61C 的学习路线。',
      prerequisites: '建议先掌握函数、递归和基本编程，CS61A 可作为前置课程。Java 语法可以配合开课阶段的练习补齐。',
      steps: ['配置 Java、Git 与课程测试工具，完成入门练习。', '亲手实现链表、树和哈希表，解释它们的不变量与操作复杂度。', '按所选学期推进项目，为边界条件编写测试，再进入下一阶段。'],
      pitfalls: '不要只验证样例。重点检查空集合、扩容、引用共享，以及接口与实现的区别。',
      version: '此处以 Spring 2026 官方站点为固定参考。项目要求、骨架代码和测试应使用同一学期；不同版本的评分服务开放范围可能不同。'
    }
  },
  'programming-introduction/python/CS61A': {
    updatedAt: '2026-10-14',
    source: 'https://cs61a.org/',
    related: ['programming-introduction/c/CS50', 'data-structures-algorithms/CS61B'],
    en: {
      title: 'CS61A: Python, Scheme & Programming Abstractions',
      description: 'Learn Berkeley CS61A with a self-study plan for Python, recursion, data abstraction, Scheme, and SQL, plus official exercises and follow-on courses.',
      prerequisites: 'No prior course is required, but steady practice matters. If programming and debugging are both new, start with CS50 or a short Python introduction.',
      steps: ['Practice Python expressions, functions, and environment diagrams.', 'Use small examples to understand recursion, higher-order functions, and data abstraction.', 'Complete the chosen offering’s projects and connect the ideas across Python, Scheme, and SQL.'],
      pitfalls: 'Trace evaluation by hand before running code. Keep the return value of a function separate from what it prints, and identify the base case in recursive programs.',
      version: 'The official homepage follows the current offering. Choose one semester and keep its homework, projects, and supporting materials together.'
    },
    zh: {
      title: 'CS61A 中文自学指南（Python、递归与程序抽象）',
      description: '伯克利 CS61A 学习路线：Python、递归、数据抽象、Scheme 与 SQL，附官方练习入口、常见难点及 CS50、CS61B 衔接建议。',
      prerequisites: '课程不要求前置课程，但需要持续练习。若编程和调试都完全陌生，可以先学习 CS50 或基础 Python。',
      steps: ['练习 Python 表达式、函数和环境图。', '用小例子理解递归、高阶函数与数据抽象。', '完成所选学期的项目，比较 Python、Scheme 与 SQL 表达问题的方式。'],
      pitfalls: '运行代码前先手动推演。分清返回值与打印结果，为递归写出明确的终止条件。',
      version: '官方首页随学期更新。建议选定一个学期，使用配套的作业、项目和教材章节，避免混用要求。'
    }
  },
  'operating-systems/MIT6.S081': {
    updatedAt: '2026-10-14',
    source: 'https://pdos.csail.mit.edu/6.1810/',
    related: ['computer-architecture/CS61C', 'computer-systems-basics/CSAPP'],
    en: {
      title: 'MIT 6.S081 / 6.1810: xv6 Operating Systems Guide',
      description: 'Prepare for MIT 6.S081 / 6.1810 with C and RISC-V foundations, an xv6 lab study plan, debugging advice, and links to the official course materials.',
      prerequisites: 'Practice C pointers, memory layout, and basic RISC-V assembly. Computer architecture knowledge helps you follow the boundary between hardware and the kernel.',
      steps: ['Build and boot xv6, then trace a system call from user space into the kernel.', 'Read the relevant xv6 chapter before each lab and draw the affected data structures.', 'Test one change at a time; explain how memory, locking, and process state interact before extending the kernel.'],
      pitfalls: 'A bug may appear far from its cause. Track ownership and lock ordering, and distinguish virtual addresses from physical addresses when debugging.',
      version: 'The course is now numbered 6.1810. Historical 6.S081 materials remain useful, but lab branches, instructions, and the xv6 book must match the chosen offering.'
    },
    zh: {
      title: 'MIT 6.S081 / 6.1810 操作系统与 xv6 实验指南',
      description: 'MIT 6.S081 / 6.1810 自学路线：C 与 RISC-V 先修准备、xv6 源码阅读、操作系统实验和调试方法，附官方课程及后续学习资源。',
      prerequisites: '先熟悉 C 指针、内存布局与基础 RISC-V 汇编。具备计算机组成知识，更容易理解硬件与内核的边界。',
      steps: ['编译并启动 xv6，追踪一次从用户态进入内核的系统调用。', '每次实验前阅读对应的 xv6 章节，画出涉及的数据结构。', '每次只验证一项改动，理清内存、锁与进程状态如何配合，再扩展内核。'],
      pitfalls: '错误出现的位置可能不是根因。调试时记录资源归属和加锁顺序，并区分虚拟地址与物理地址。',
      version: '课程现使用 6.1810 编号。历史 6.S081 材料仍可用于学习，但实验分支、题目说明和 xv6 教材应与所选学期一致。'
    }
  },
  'programming-introduction/c/CS50': {
    updatedAt: '2026-10-14',
    source: 'https://cs50.harvard.edu/x/',
    related: ['programming-introduction/python/CS61A', 'data-structures-algorithms/CS61B'],
    en: {
      title: 'Harvard CS50x: Computer Science Self-Study Guide',
      description: 'Start Harvard CS50x with a practical plan for C, algorithms, Python, SQL, and the final project, including preparation advice and official resources.',
      prerequisites: 'No programming background is needed. Allow time for problem sets as well as lectures, and practice reading compiler errors from the beginning.',
      steps: ['Follow the introductory programming material and solve small problems independently.', 'Work through C, memory, and algorithms before moving to Python and SQL.', 'Use the final project to combine what you learned; write down the problem, scope, and tests before building.'],
      pitfalls: 'Watching a solution can hide gaps in understanding. Reduce difficult problem sets to smaller cases and use a debugger to explain each step.',
      version: 'Use the year shown on the official CS50x site for problem-set instructions and submission policies. Archived years may use different assignments.'
    },
    zh: {
      title: '哈佛 CS50x 自学指南：编程入门与项目路线',
      description: '零基础学习哈佛 CS50x：整理 C、算法、Python、SQL 与最终项目的学习顺序，提供官方资源、作业练习建议和后续课程路线。',
      prerequisites: '不要求编程背景。除了观看讲座，也要为习题留出时间，从一开始就练习阅读编译器报错。',
      steps: ['跟随入门内容学习编程，并独立完成小问题。', '先练习 C、内存与算法，再推进 Python 和 SQL。', '通过最终项目串联所学，动手前写清问题、范围和验证方法。'],
      pitfalls: '看懂答案不代表能够独立解决问题。把困难习题拆成小案例，用调试器解释程序的每一步。',
      version: '以 CS50x 官方网站标明的年份为准，使用对应的习题要求与提交说明；归档年份的作业可能不同。'
    }
  },
  'computer-architecture/CS61C': {
    updatedAt: '2026-10-23',
    source: 'https://cs61c.org/',
    related: ['data-structures-algorithms/CS61B', 'computer-systems-basics/CSAPP', 'operating-systems/MIT6.S081', 'parallel-distributed-systems/CS149'],
    en: {
      title: 'CS61C Study Guide: Prerequisites, Projects & Textbook',
      description: 'Berkeley CS61C is the third course of the CS61 series and the one that finally explains how a C program becomes RISC-V assembly running on real silicon. The material covers assembly programming, datapath design, pipelining, caches, virtual memory, and concurrency, which is why the course is rated four stars of difficulty and estimated at roughly one hundred hours. Four projects attack different layers of the machine: a C warm-up game, a fully connected neural network hand-written in RISC-V assembly for MNIST digits, a two-stage pipelined CPU built in Logisim, and a small NumPy replacement optimised with OpenMP and SIMD. The Summer 2026 site hosts the current labs and calendar, while the Summer 2020 and Fall 2020 recordings on YouTube and Bilibili match the older project set. It suits students who already finished CS61A and CS61B, and pairs naturally with CSAPP when you want the operating-system side of the same story.',
      prerequisites: 'CS61A and CS61B are the stated prerequisites: you should already write recursive programs comfortably and know how to use a debugger before the C and assembly work begins.',
      steps: ['Rebuild your C and pointer fundamentals first, then use one early lab to get comfortable with the course build, gdb, and its test scripts.', 'When the Summer 2020 or Fall 2020 recordings reach RISC-V, hand-write the small assembly exercises and treat the MNIST neural network project as the real checkpoint.', 'Study pipelining, caches, and virtual memory alongside the Logisim project, drawing the datapath and control signals before wiring anything.', 'Finish with the OpenMP and SIMD project, measuring speedup against the naive version instead of only making the tests pass.'],
      pitfalls: 'A single mis-wired connection in Logisim can break the entire pipeline, so debug the datapath with waveforms and single stepping before you search for a finished project online.',
      version: 'Summer 2026 is the current offering. The project list here follows the public Fall 2020 edition, and current semesters may reorder or replace the projects.'
    },
    zh: {
      title: 'CS61C 计算机组成中文资料：先修、难度与教材',
      description: '伯克利 CS61C 中文课程资料：C 语言如何变成 RISC-V 汇编并在 CPU 上执行，覆盖汇编、流水线、Cache 与虚存。四个 Project 从生命游戏做到汇编神经网络和 Logisim CPU，附先修、难度与官方视频对照。',
      prerequisites: '官方先修要求是 CS61A 与 CS61B：开始写 C 和汇编之前，你应当能熟练写递归程序，并会用调试器定位问题。',
      steps: ['先补齐 C 语言与指针基础，用一个早期 Lab 熟悉课程构建方式、gdb 与测试脚本。', '跟着 Su20 或 Fa20 视频进入 RISC-V 部分时手写小编程题，把 MNIST 汇编神经网络当作真正的检验点。', '流水线、Cache、虚存三部分与 Logisim 项目同步推进，先画清数据通路和控制信号再动手连线。', '最后做 OpenMP 与 SIMD 项目，用加速比对比朴素实现，而不是只让测试通过。'],
      pitfalls: 'Logisim 里一处连线错误就能让整条流水线跑不通，先用波形和单步把数据通路调清楚，再去网上找别人做完的版本。',
      version: 'Summer 2026 是当前学期。此处的 Project 顺序以 Fall 2020 公开版本为例，最新学期可能调整或替换题目。'
    }
  },
  'parallel-distributed-systems/MIT6.824': {
    updatedAt: '2026-12-21',
    source: 'https://pdos.csail.mit.edu/6.824/',
    related: ['parallel-distributed-systems/CS149', 'operating-systems/MIT6.S081', 'system-security/MIT6.858', 'operating-systems/CS162'],
    en: {
      title: 'MIT 6.824 Distributed Systems Study Guide & Labs',
      description: 'MIT 6.5840 (6.824) studies distributed systems through papers and five Go labs: MapReduce, a KV server, Raft, fault-tolerant KV, and sharded KV.',
      prerequisites: 'Computer architecture and parallel programming are useful, and MIT expects 6.1910 plus 6.1800 or 6.1810; labs use Go with goroutines, locks, and RPC.',
      steps: ['Read the MapReduce paper and clone the Spring 2026 repository. From src, run make mr to build the executables and plugins and test Lab 1.', 'Implement the Lab 2 key/value service and lock and check them with make kvsrv1 and make lock1. Build Raft (3A–3D) and run make raft1 to test it under partitions and crashes.', 'Check Lab 4 with make rsm1 and make kvraft1. Choose between the lab and the final project before starting Lab 5. On the lab track, use make shardkv for the supplied 5A–C tests. For 5D, write and run your own tests and describe the extension in extension.md.', 'Use community lab notes only after local tests fail, and do not publish code or skip the race detector.'],
      pitfalls: 'Solutions are widely available online, and grading runs without -race, so verify timing, persistence, and locking under repeated -race runs and explain your own code at check-offs.',
      version: 'The public offering covered here is Spring 2026 under number 6.5840, with five labs. The 2021 archive and OneSizeFitsQuorum notes cover an older four-lab sequence.'
    },
    zh: {
      title: 'MIT 6.824 分布式系统中文学习指南与 Lab',
      description: 'MIT 6.5840（原 6.824）以论文研讨和五个 Go 实验讲授分布式系统：MapReduce、KV 服务、Raft、容错 KV 与分片 KV。',
      prerequisites: '需要计算机体系结构与并行编程基础，MIT 要求 6.1910 及 6.1800 或 6.1810；实验使用 Go 的 goroutine、锁与 RPC。',
      steps: ['阅读 MapReduce 论文并克隆 Spring 2026 仓库。在 src 下运行 make mr，构建程序和插件并测试 Lab 1。', '实现 Lab 2 的 KV 服务与锁，用 make kvsrv1 和 make lock1 验证。分四部分完成 Raft（3A–3D），再用 make raft1 测试分区与崩溃场景。', '用 make rsm1 和 make kvraft1 验证 Lab 4。在开始 Lab 5 前选择实验或期末项目。实验路线用 make shardkv 验证随附的 5A–C 测试，5D 运行自编测试并在 extension.md 中描述扩展。', '只在本地测试失败后参考社区笔记，不要公开代码，也不要跳过 -race 测试。'],
      pitfalls: '网上解答很多，而且评分时不带 -race 运行，因此需要反复用 -race 验证时序、持久化与加锁，并能在口头检查中解释自己的实现。',
      version: '本指南核对的公开课次为 Spring 2026（编号 6.5840），包含五个实验。2021 归档与 OneSizeFitsQuorum 笔记对应较早的四实验版本。'
    }
  },
  'computer-networks/CS144': {
    updatedAt: '2026-12-21',
    source: 'https://cs144.github.io/',
    related: ['computer-systems-basics/CSAPP', 'operating-systems/MIT6.S081', 'parallel-distributed-systems/MIT6.824', 'database-systems/15445'],
    en: {
      title: 'Stanford CS144 Study Guide: Build a TCP/IP Stack in C++',
      description: 'Stanford CS144 builds a TCP/IP stack in modern C++, with eight checkpoints from a byte stream and TCP to a router and capstone internet.',
      prerequisites: 'Computer systems fundamentals and CS106L-level C++ are expected: smart pointers, move semantics, and buffer handling should be familiar before starting the labs.',
      steps: ['Finish Checkpoint 0: telnet/netcat, webget, and the in-memory ByteStream, passing check0 and its speed benchmark.', 'Merge check1 to check3 starter branches and implement the reassembler, TCPReceiver, and TCPSender, verifying each with cmake --build build --target checkN.', 'Measure endpoints you own or are authorized to probe for Checkpoint 4 and save a local report. Then implement NetworkInterface and Router for Checkpoints 5 and 6.', 'For Checkpoint 7, run the local two-host topology with fun_router and tcp_eth_udp. Save the routing table, test results, and a demonstration of a small networking program.'],
      pitfalls: 'Checkpoints build on one another, starters change each term, and code style is graded; read the framework code and run format/tidy instead of treating Checkpoints 5–7 as glue.',
      version: 'Fall 2026 is current with the cs144/imp starter and Ubuntu 26.04/g++ 15.2.0; the Winter 2024 site is archived on the Wayback Machine.'
    },
    zh: {
      title: '斯坦福 CS144 中文课程资料：C++ 手写 TCP/IP',
      description: '斯坦福 CS144 用现代 C++ 分八个 Checkpoint 实现可靠字节流、TCP、网络接口、路由器与端到端互联网。',
      prerequisites: '需要计算机系统基础与 CS106L 水平的 C++：开始实验前应熟悉智能指针、移动语义与缓冲区处理。',
      steps: ['完成 Checkpoint 0：telnet/netcat、webget 与内存版 ByteStream，通过 check0 与速度基准。', '依次合并 check1 至 check3 起始分支，实现重组器、TCPReceiver 与 TCPSender，并用 cmake --build build --target checkN 验证。', '为 Checkpoint 4 测量自有或获准探测的端点并保存本地报告，再实现 NetworkInterface 与 Router（Checkpoint 5、6）。', '用 fun_router 与 tcp_eth_udp 跑通 Checkpoint 7 的本地双主机拓扑，保存路由表、测试结果及小型网络程序的演示。'],
      pitfalls: '各 Checkpoint 前后依赖，起始代码每学期变化且代码风格计分；应研读框架代码并运行 format/tidy，不要把 Checkpoint 5–7 当成抄胶水。',
      version: '当前为 Fall 2026，起始仓库 cs144/imp，环境为 Ubuntu 26.04 与 g++ 15.2.0；Winter 2024 站点已存档于 Wayback Machine。'
    }
  },
  'database-systems/15445': {
    updatedAt: '2026-12-22',
    source: 'https://15445.courses.cs.cmu.edu/fall2026/',
    related: ['database-systems/CS186', 'computer-systems-basics/CSAPP', 'database-systems/15799', 'operating-systems/CS162'],
    en: {
      title: 'CMU 15-445 Database Systems Study Guide & Bustub Labs',
      description: 'CMU 15-445/645 builds BusTub in C++, covering buffer pool management, B+ trees, query execution, and optimistic MVCC concurrency control.',
      prerequisites: 'C++, data structures and algorithms, and systems background equivalent to CMU 15-213 are expected; BusTub projects are cumulative and do not teach C++.',
      steps: ['Set up a private BusTub mirror, configure and build Debug, complete the Fall 2026 C++ primer in Project 0, and run only its GTest target with cmake --build build --target robin_hood_hash_set_test --parallel followed by ./build/test/robin_hood_hash_set_test; make check-tests also runs later Project 3 SQLLogicTests.', 'Implement Project 1 ARC replacer, disk scheduler, and buffer pool manager, then Project 2 B+ tree pages, operations, iterator, and concurrency.', 'Implement Project 3 query executors, optimizer rules, external merge sort, limit, and window functions; inspect plans with bustub-shell.', 'Finish Project 4 optimistic MVCC, watermark, primary-key index maintenance, and SERIALIZABLE isolation, then review homeworks and concurrency lectures.'],
      pitfalls: 'Projects are cumulative and change each semester; use the Fall 2026 assignment page for the current specifications and dates, keep project code private, and prepare for the two required DRC checks worth 10% of the grade.',
      version: 'Fall 2026 is the latest published offering. Projects are 40% of the grade, including 30% for project submissions and 10% for two Debugging & Reasoning Checks; homework is 15%, the midterm 20%, and the final 25%. Official Fall 2026 pages were checked on 2026-12-22; direct site access timed out from this network.'
    },
    zh: {
      title: 'CMU 15-445 数据库中文课程资料：Bustub 实验',
      description: 'CMU 15-445/645 在 BusTub 中用 C++ 实现缓冲池、B+ 树、查询执行与乐观 MVCC 并发控制，附实验顺序与先修要求。',
      prerequisites: '需要 C++、数据结构与算法，以及相当于 CMU 15-213 的系统基础；BusTub 项目前后依赖，课程不会从头教 C++。',
      steps: ['建立私有 BusTub 镜像，配置并构建 Debug 版本，按 Fall 2026 Project 0 的 C++ 入门说明完成评估；运行 cmake --build build --target robin_hood_hash_set_test --parallel 构建 P0 测试，再运行 ./build/test/robin_hood_hash_set_test；make check-tests 还会运行后续 Project 3 SQLLogicTest。', '实现 Project 1 的 ARC 替换策略、磁盘调度器与缓冲池管理器，再完成 Project 2 的 B+ 树页面、操作、迭代器与并发控制。', '实现 Project 3 的查询执行器、优化器规则、外部归并排序、Limit 与窗口函数，并用 bustub-shell 查看计划。', '完成 Project 4 的乐观 MVCC、watermark、主键索引维护与可串行化隔离，再复习作业与并发控制讲义。'],
      pitfalls: '项目前后依赖且每学期调整；按 Fall 2026 作业页核对当前规格和日期，项目代码应保持私有；两次必做的 Debugging & Reasoning Check 合计占总评 10%。',
      version: 'Fall 2026 是最新发布的课程版本。Project 占总评 40%，其中提交占 30%、两次 Debugging & Reasoning Check 合计占 10%；作业占 15%、期中占 20%、期末占 25%。2026-12-22 核对官方 Fall 2026 页面时，本网络直连官网超时。'
    }
  },
  'computer-systems-basics/CSAPP': {
    updatedAt: '2026-10-23',
    source: 'http://csapp.cs.cmu.edu/',
    related: ['computer-architecture/CS61C', 'operating-systems/MIT6.S081', 'computer-networks/CS144', 'database-systems/15445'],
    en: {
      title: 'CSAPP Study Guide: Prerequisites, 11 Labs & Textbook',
      description: 'CSAPP, also known as CMU 15-213, is the systems course that most other systems courses quietly assume you have taken. It is rated five stars and estimated at one hundred fifty hours, and it is broad by design: assembly, machine-level representation, processor architecture, caching, linking and loading, exceptions and signals, virtual memory, dynamic allocation, concurrency, and network programming. The textbook is Computer Systems: A Programmer Perspective, third edition, written by the CMU dean, and it rewards slow reading rather than skimming. Eleven open-source labs turn each chapter into code: Data Lab, Bomb Lab, Attack Lab, Arch Lab, Cache Lab, Shell Lab, Malloc Lab, and Proxy Lab among others. Prerequisites are CS61A and CS61B, and the recordings are available for learners who want a lecture track alongside the book.',
      prerequisites: 'CS61A and CS61B are listed as preparation: you should be able to write C with pointers, read assembly output, and debug memory errors with a tool like gdb or valgrind.',
      steps: ['Read the machine-level chapters with the book open next to a disassembler, then complete Data Lab and Bomb Lab to check your reading of registers and stack frames.', 'Do Cache Lab and the architecture lab in the same block, since miss rates and pipeline timing explain each other.', 'Work through linking and virtual memory, then attempt Malloc Lab and Shell Lab where the abstractions become real code.', 'Finish with Proxy Lab and one chapter of concurrency, writing a short note on what each lab taught you about the machine model.'],
      pitfalls: 'The labs are famous and the answers are everywhere, so searching when stuck is easy; without hand-tracing the assembly and the cache simulations yourself, the course becomes a reading exercise with no lasting effect.',
      version: 'The third edition of the textbook and the third-edition lab page are the stable reference; course pages and slide sets are revised over time.'
    },
    zh: {
      title: 'CSAPP 中文学习指南：先修、11 个 Lab 与教材',
      description: 'CSAPP 中文学习指南：CMU 15-213 的系统大课，覆盖汇编、缓存、链接、虚存、内存分配与并发，五星难度约 150 小时。第三版教材配 11 个开源 Lab，附先修、实验顺序与章节对照。',
      prerequisites: '先修要求是 CS61A 与 CS61B：你需要能用 C 和指针写程序、看得懂反汇编输出，并会用 gdb 或 valgrind 定位内存错误。',
      steps: ['读机器级表示几章时把反汇编器放在旁边，用 Data Lab 与 Bomb Lab 检验你对寄存器与栈帧的解读。', '把 Cache Lab 与体系结构实验放在同一阶段完成，缓存命中率与流水线时序可以互相解释。', '学完链接与虚拟内存后做 Malloc Lab 与 Shell Lab，这两章只有写出来才算真的理解抽象。', '最后做 Proxy Lab 并补一章并发，为每个实验写一小段关于机器模型的笔记。'],
      pitfalls: '这门课 Labs 的答案网上唾手可得，卡住就搜最省事；不亲手推演汇编和缓存模拟，整门课就退化成一次没有后效的阅读体验。',
      version: '以第三版教材与第三版实验页面为稳定参考；课程主页与讲义会随时间修订。'
    }
  },
  'deep-learning/CS231': {
    updatedAt: '2026-12-21',
    source: 'https://cs231n.stanford.edu/',
    related: ['deep-learning/CS224n', 'deep-learning/CS230', 'machine-learning/CS229', 'deep-learning/EECS498-007'],
    en: {
      title: 'CS231n Study Guide: Computer Vision Assignments & Notes',
      description: 'Stanford CS231n covers computer vision deep learning with three assignments, a midterm, and a final project on CNNs, attention, detection, and generation.',
      prerequisites: 'The official Spring 2026 prerequisites are Python, college calculus, linear algebra, and basic probability and statistics; machine learning background is helpful but not required.',
      steps: ['Work through the Spring 2026 schedule in order, implementing kNN, linear classifiers, backpropagation, and a small CNN before using pretrained models.', 'Complete the three public assignments with local tests and record validation metrics plus one inspected failure case per assignment.', 'Use the public project instructions to define a vision problem, establish a baseline, add ablations, and prepare milestones, report, and poster.', 'Keep one offering together: Spring 2026 handouts, slides, and project dates differ from older archives.'],
      pitfalls: 'Copying a framework call for convolution or backpropagation skips the core skill; official grading, the midterm, and the poster session require Stanford enrollment.',
      version: 'Verified 2026-12-21 against the Stanford Spring 2026 CS231n site. Schedule, assignments, and project pages are public; current videos, Ed, Canvas, and Gradescope require enrollment, and older YouTube recordings pair with older assignment sets.'
    },
    zh: {
      title: 'CS231n 计算机视觉中文课程资料：作业与难度',
      description: '斯坦福 CS231n 计算机视觉深度学习指南：3 次作业、期中考试与期末项目，覆盖卷积网络、注意力、检测、分割与生成模型。',
      prerequisites: '2026 年春季学期官方先修要求为 Python、大学微积分、线性代数与基础概率统计；机器学习基础有帮助但非必需。',
      steps: ['按 Spring 2026 日程顺序学习，先实现 kNN、线性分类器、反向传播与小型 CNN，再使用预训练模型。', '用本地测试完成 3 次公开作业，每次记录验证指标并亲手检查一个失败案例。', '按公开项目说明确定视觉问题、建立基线、补充消融，并准备里程碑、报告与海报。', '同一轮学习使用同一学期材料；2026 年春季学期的讲义、课件与项目日期和旧归档不同。'],
      pitfalls: '用框架调用代替卷积或反向传播会跳过核心能力；官方评分、期中考试与海报展示需要斯坦福选课权限。',
      version: '2026-12-21 对照斯坦福 Spring 2026 CS231n 官网核对。日程、作业与项目页公开；当期视频、Ed、Canvas 与 Gradescope 需选课权限，旧版 YouTube 录像对应旧作业版本。'
    }
  },
  'deep-learning/CS224n': {
    updatedAt: '2026-12-21',
    source: 'https://web.stanford.edu/class/cs224n/',
    related: ['deep-learning/CS231', 'deep-learning/CS224w', 'machine-learning/CS229', 'deep-learning/CS230'],
    en: {
      title: 'CS224n NLP Study Guide: Assignments, GPT-2 Project & Notes',
      description: 'Stanford CS224n teaches NLP with deep learning through four assignments and a GPT-2 or custom final project, with public handouts and 2024 videos.',
      prerequisites: 'Winter 2026 requires Python proficiency, calculus, linear algebra, probability and statistics. ML experience helps. Assignments use NumPy and PyTorch.',
      steps: ['Follow the Winter 2026 schedule: implement word vectors and neural network foundations in Assignments 1–2 and verify gradients numerically.', 'Build self-attention and Transformer components in Assignment 3, then run the LLM benchmarking and evaluation tasks in Assignment 4.', 'For the final project, choose the default GPT-2 build with three downstream tasks or a custom language project; complete the proposal, milestone, report, and poster.', 'Keep one offering\'s handouts and starter code together because old assignments are not accepted.'],
      pitfalls: 'Assignments change every year, so old solutions and old project descriptions are misleading. Public 2024 videos and handouts can support self-study, but Gradescope grading, current Canvas videos, and Ed require Stanford enrollment; copying another group\'s code violates the course policy.',
      version: 'Verified 2026-12-21 against the Stanford Winter 2026 CS224n site. Public 2024 lecture videos and current handouts are open; current lectures, Canvas, Ed, and Gradescope require Stanford access, and project teams receive compute credits from listed sponsors.'
    },
    zh: {
      title: 'CS224n 自然语言处理中文资料：作业与 GPT-2 项目',
      description: '斯坦福 CS224n 深度学习自然语言处理指南：4 次作业加 GPT-2 或自选期末项目，公开讲义与 2024 视频可自学，附先修与项目步骤。',
      prerequisites: '2026 年冬季学期要求熟练使用 Python，具备微积分、线性代数、概率论与统计基础。机器学习经验有帮助。作业使用 NumPy 与 PyTorch。',
      steps: ['按 2026 年冬季学期日程，在作业 1–2 中实现词向量与神经网络基础，并用数值方法检查梯度。', '在作业 3 中实现自注意力与 Transformer 组件，在作业 4 中完成大语言模型基准测试与评估任务。', '期末项目可选择实现 GPT-2 并完成三个下游任务的默认题目，或自选语言项目；按提案、里程碑、报告与海报推进。', '同一学期的讲义与起始代码配套使用，旧年份作业不计分。'],
      pitfalls: '作业每年变化，旧解答与旧项目说明会误导学习。公开的 2024 年视频与讲义可以支持自学，但 Gradescope 评分、当期 Canvas 视频与 Ed 需要斯坦福选课权限；查看其他小组代码违反课程规定。',
      version: '2026-12-21 对照斯坦福 Winter 2026 CS224n 官网核对。2024 年公开讲座视频与当期讲义可访问；当期课堂、Canvas、Ed 与 Gradescope 需要斯坦福权限，项目团队可获得页面所列赞助商的算力额度。'
    }
  },
  'data-structures-algorithms/CS170': {
    updatedAt: '2026-10-23',
    source: 'https://cs170.org/',
    related: ['data-structures-algorithms/CS61B', 'data-structures-algorithms/6.006', 'data-structures-algorithms/6.046', 'advanced-mathematics/CS70'],
    en: {
      title: 'CS170 Study Guide: Efficient Algorithms, Notes & Homework',
      description: 'Berkeley CS170 is the algorithm design course that replaces coding drills with proofs and complexity arguments, which is why it is rated only three stars of implementation difficulty but still demands real mathematical maturity. Roughly sixty hours covers divide and conquer, graph algorithms, shortest paths, minimum spanning trees, greedy methods, dynamic programming, union find, linear programming, network flow, NP-completeness, randomised algorithms, and hashing. There is no separate textbook in the usual sense: the course notes are the text, and they are written well enough to serve as a reference you keep returning to. Assessment is thirteen written homework sets, and LaTeX is the expected tool, so the course doubles as a gentle introduction to mathematical typesetting. Prerequisites are CS61B and CS70, since proofs and discrete probability are assumed throughout.',
      prerequisites: 'CS61B and CS70 are the stated prerequisites: you need comfort with induction and discrete probability, plus the ability to read and write a correctness proof, not just run code.',
      steps: ['Read the divide and conquer notes and solve the corresponding homework by hand before checking any solution sketch.', 'Work the graph chapter and its homeworks together, writing runtimes in terms of both vertices and edges every time.', 'Do the dynamic programming and greedy sets in one pass, and for each problem write down why the greedy choice is safe or why it fails.', 'Finish with NP-completeness and randomised algorithms, typesetting at least three solutions in LaTeX to build the habit.'],
      pitfalls: 'Recognising a familiar problem pattern is not a proof; writing an answer that names dynamic programming without establishing the recurrence and the optimal substructure earns very little.',
      version: 'Consult the current cs170.org offering for the semester-specific notes and homework set; archives differ in problem selection.'
    },
    zh: {
      title: 'CS170 算法中文课程资料：讲义、作业与难度',
      description: '伯克利 CS170 中文课程资料：用证明与复杂度分析讲分治、图算法、动规、网络流与 NP 完全性，三星难度约 60 小时。无教材、讲义即教材，13 次 LaTeX 书面作业，附先修与推进方式。',
      prerequisites: '先修要求是 CS61B 与 CS70：你需要熟悉归纳法与离散概率，能读懂也写得出正确性证明，而不只是把代码跑通。',
      steps: ['读分治讲义后先手写作业，再看任何题解。', '图论一章与作业同步推进，每次写复杂度都要同时写出点数和边数。', '把动态规划与贪心两组作业连着做，逐题写清贪心选择为什么安全、或者为什么失败。', '最后处理 NP 完全性与随机算法，至少用 LaTeX 排三份解答以形成习惯。'],
      pitfalls: '认出熟悉的题型不等于证明：只写一句「用动态规划」却不建立递推关系与最优子结构，几乎拿不到分。',
      version: '以 cs170.org 当前学期的讲义与作业为准；不同学期的题目选择会有差异。'
    }
  },
  'database-systems/CS186': {
    updatedAt: '2026-12-22',
    source: 'https://cs186berkeley.net/',
    related: ['database-systems/15445', 'database-systems/CS346', 'computer-architecture/CS61C', 'computer-systems-basics/CSAPP'],
    en: {
      title: 'UCB CS186 Database Study Guide: Java Projects & SQL',
      description: 'Berkeley CS186 builds RookieDB in Java across six projects, from SQL and B+ trees to query optimization, locking, recovery, and NoSQL.',
      prerequisites: 'CS61A and CS61B are enforced and CS61C content is expected; working Java at CS61B level is required for the Java projects, with no required textbook.',
      steps: ['Use the public Fall 2026 skeleton as a reference and keep your working copy private. Run Project 0 setup checks locally, then compare Project 1 SQL results with the expected output and SQLite in a local test report; the Fall 2026 Vitamin was an enrolled-student Gradescope activity.', 'Implement Project 3 join algorithms and query optimization, run the public tests locally, compare before-and-after plans and costs while checking query results, and save the test and plan report. Fall 2026 project deadlines are historical.', 'Build Project 4 lock manager queuing and multigranularity locking, run the local tests, and record lock requests, waits, grants, upgrades, and releases before continuing to Project 5 ARIES-style recovery.', 'Finish Project 6 NoSQL and write an implementation note that explains your own code.'],
      pitfalls: 'Public tests are not comprehensive and hidden tests counted in Fall 2026; walkthrough scores could cap project grades and slip minutes applied to enrolled students. The Fall 2026 weights and deadlines are historical.',
      version: 'The latest reviewed offering is Fall 2026, which has ended. It had six graded projects plus Project 0; current lectures were on bCourses, while public recordings are from older offerings.'
    },
    zh: {
      title: 'UCB CS186 数据库中文资料：Java 项目与 SQL',
      description: '伯克利 CS186 用 Java 在 RookieDB 上完成六个项目，覆盖 SQL、B+ 树、查询优化、并发锁、恢复与 NoSQL。',
      prerequisites: 'CS61A 与 CS61B 强制执行，并预期具备 CS61C 内容；Java 项目要求 CS61B 水平的 Java 能力，课程没有必修教材。',
      steps: ['以公开的 Fall 2026 骨架为参考，在自己的私有工作副本中学习。先在本地通过 Project 0 环境检查，再把 Project 1 SQL 结果与预期输出和 SQLite 对照，保存本地测试记录；Fall 2026 的 Vitamin 是在校生的 Gradescope 课程活动。', '按调试指南实现 Project 3 连接算法与查询优化，在本地运行公开测试，对比优化前后的查询计划与代价并核对查询结果，保存测试和计划记录。Fall 2026 项目截止日期已是历史安排。', '实现 Project 4 锁管理器排队与多粒度锁，运行本地测试，并记录锁请求、等待、授予、升级和释放轨迹，再完成 Project 5 的 ARIES 风格恢复。', '完成 Project 6 NoSQL，并写一份说明来讲解自己实现的代码。'],
      pitfalls: '公开测试并不全面，Fall 2026 的隐藏测试也计分；代码问答会限制在校生项目等级，顺延分钟用于当期提交。Fall 2026 的权重与截止日期都是历史安排。',
      version: '最近核对的版本是已结束的 Fall 2026，共六个计分项目加 Project 0；当期课堂录像在 bCourses，公开录像为往期课程。'
    }
  },
  'computer-graphics/GAMES101': {
    updatedAt: '2026-10-23',
    source: 'http://games-cn.org/intro-graphics/',
    related: ['computer-graphics/GAMES202', 'computer-graphics/GAMES103', 'computer-graphics/15462', 'computer-graphics/CS148'],
    en: {
      title: 'GAMES101 Study Guide: Modern Graphics, 8 Projects & Book',
      description: 'GAMES101 is the Chinese graphics course that most learners in the country start with, taught at UCSB and organised around the four pillars of modern computer graphics: rasterisation, geometric representation, light transport, and animation and simulation. Difficulty is three stars and the estimate is eighty hours, which makes it far gentler than its reputation suggests, provided you arrive with linear algebra, calculus, and C++. Each of the eight projects adds a small but complete piece of a renderer: you implement rasterisation and shading of a simple model, then ray tracing for better quality, with optional extensions that trade speed for fidelity. The textbook is Fundamentals of Computer Graphics, used as a reference rather than read cover to cover. The course exists to make clear that graphics is not OpenGL and not ray tracing, but a method for generating a whole virtual world.',
      prerequisites: 'Linear algebra, advanced mathematics, and C++ are the stated prerequisites: you need matrix and vector manipulation plus enough calculus to read the rendering equation, and C++ to finish the projects.',
      steps: ['Watch the transformation and rasterisation lectures, then complete the first two projects until a model renders correctly with correct depth.', 'Study shading and textures, and finish the shading project by comparing the output of each model you implement.', 'Move to geometry and light transport, implementing ray tracing and checking noise and convergence behaviour quantitatively.', 'Attempt the optional extensions on at least two projects, measuring render time against image quality.'],
      pitfalls: 'The project skeletons invite you to fill in formulas without understanding the matrices, so keep a written derivation of each transform, otherwise ray tracing later feels like adjusting random parameters.',
      version: 'Use the official games-cn course page and the UCSB course page for the current project set; the Bilibili recordings match the original release.'
    },
    zh: {
      title: 'GAMES101 图形学中文资料：8 个 Project 与教材',
      description: 'GAMES101 中文课程资料：按光栅化、几何、光传播、动画四大板块讲现代图形学，三星难度约 80 小时。八个 Project 从光栅化做到光线追踪，教材 Fundamentals of Computer Graphics，附先修与顺序。',
      prerequisites: '先修要求是线性代数、高等数学与 C++：需要熟练做矩阵与向量运算，能读懂渲染方程里的积分，并用 C++ 完成作业。',
      steps: ['看完变换与光栅化两讲，完成前两个 Project，直到模型能正确渲染且深度关系正确。', '学习着色与纹理后完成着色 Project，逐个对比自己实现的每种模型输出。', '进入几何与光传播部分，实现光线追踪并定量观察噪声与收敛情况。', '至少在两个 Project 上尝试可选拓展，把渲染耗时与画面质量一起记录下来。'],
      pitfalls: '骨架代码很容易让人直接抄公式而不理解矩阵，务必把每个变换的推导写下来，否则后面做光线追踪就像在盲调参数。',
      version: '以 games-cn 官方页面与 UCSB 课程页面的当前 Project 集合为准；B 站视频对应最初发布版本。'
    }
  },
  'data-structures-algorithms/6.006': {
    updatedAt: '2026-10-23',
    source: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/',
    related: ['data-structures-algorithms/CS170', 'data-structures-algorithms/6.046', 'data-structures-algorithms/CS61B', 'programming-introduction/python/CS61A'],
    en: {
      title: 'MIT 6.006 Algorithms Study Guide: CLRS & Problem Sets',
      description: 'MIT 6.006 is the algorithms course from MIT EECS, published in full through OpenCourseWare, and it is five stars of difficulty with a hundred hours or more of expected work. The markdown is blunt about the focus: compared with a C++ data structures course such as CS106B, 6.006 spends far more time explaining the algorithms themselves, while still covering classical data structures such as AVL trees. That makes it the natural next step after you have finished an introductory programming course, and it is also famously hard, so plan for the difficulty rather than being surprised by it. The textbook is Introduction to Algorithms, the CLRS volume, Python is the implementation language, and the Fall 2011 lectures, problem sets, and solutions are all online for self-checking.',
      prerequisites: 'The stated prerequisite is an introductory programming course such as CS50, CS61A, CS106A, or an equivalent: you need basic Python and enough comfort with proofs to follow the analysis.',
      steps: ['Start from the Fall 2011 OpenCourseWare schedule and map each lecture to its problem set before watching anything.', 'Watch a lecture, then attempt its problem set immediately, and only compare against the published solutions afterwards.', 'When a classical structure such as an AVL tree appears, implement it in Python from scratch and check its invariants with your own tests.', 'Read the matching CLRS chapters for the proofs the lectures compress, and keep a one-page summary of the cost of each operation.'],
      pitfalls: 'The problem sets look short but are proof-based, so memorising CLRS chapter conclusions without attempting the recurrences yourself leaves you unable to adapt an algorithm to a new constraint.',
      version: 'The published version is the Fall 2011 offering on OpenCourseWare; newer MIT offerings exist but this is the complete public recording.'
    },
    zh: {
      title: 'MIT 6.006 算法中文学习指南：CLRS 与习题',
      description: 'MIT 6.006 中文学习指南：OCW 完整公开的算法课，重心在算法讲解而非 C++ 数据结构，兼收 AVL 树等经典结构，五星难度约 100 小时。教材 CLRS，语言 Python，附先修与 Fall 2011 视频、习题用法。',
      prerequisites: '先修要求是计算机导论类课程，如 CS50、CS61A、CS106A 或同等水平：你需要会基础 Python，并能跟住课上的证明与分析。',
      steps: ['先从 OCW Fall 2011 的课程表入手，把每一讲与对应习题集对应起来再开始看视频。', '看完一讲就立刻做该讲习题，做完再对照官方公开的解答。', '遇到 AVL 树这类经典数据结构时用 Python 从零实现，并写自测检查不变量。', '对视频里压缩掉的证明，去读 CLRS 对应章节，并为每种操作整理一页复杂度小结。'],
      pitfalls: '习题看着短但都是证明题，只背下 CLRS 的章末结论而不自己推递推式，遇到新约束就完全无法改造算法。',
      version: '公开版本为 OpenCourseWare 上的 Fall 2011 学期；MIT 后续学期另有开课，但这是目前最完整的公开录制。'
    }
  },
  'machine-learning/CS189': {
    updatedAt: '2026-12-17',
    source: 'https://eecs189.org/fa26/',
    related: ['machine-learning/CS229', 'deep-learning/CS231', 'data-structures-algorithms/CS170', 'advanced-mathematics/CS70'],
    en: {
      title: 'CS189 Berkeley Machine Learning Study Guide',
      description: 'This CS189 Berkeley study guide covers prerequisites, the Bishop textbook, homework format, Fall 2026 resources, and a weekly self-study plan.',
      prerequisites: 'The official prerequisites are MATH 53 (multivariable calculus), MATH 54 or equivalent (linear algebra), and COMPSCI 70 or equivalent (probability and discrete mathematics), plus comfort with Python; CS188 is useful context but is not the stated requirement.',
      steps: [
        'Rebuild vector calculus, linear algebra, and probability first, then test each prerequisite with short derivations and a NumPy exercise before starting Week 1.',
        'Follow the Fall 2026 lecture sequence with the official slides and notebook code, implementing each core algorithm from scratch before calling a library.',
        'Use the Bishop textbook for depth and the public Spring 2026 recordings for explanations, keeping a short note on the dataset, derivation, and error for every topic.',
        'Finish each week with its checkable output, and reserve the final week for a reproducible project report comparing a classical baseline with a neural model.'
      ],
      pitfalls: 'Watching lectures without deriving and coding the algorithms is the main failure mode; official hidden autograder tests are unavailable to self-learners, so write your own numerical checks and unit tests for every implementation.',
      version: 'Verified 2026-12-17 against the UC Berkeley Fall 2026 CS 189/289A site. Homework deadlines, grading weights, autograder access, and the CalNet-restricted textbook PDF can change each semester; check the official syllabus before relying on them.'
    }
  },
  'machine-learning/CS229': {
    updatedAt: '2026-12-21',
    source: 'https://cs229.stanford.edu/',
    related: ['deep-learning/CS231', 'deep-learning/CS230', 'machine-learning/CS189', 'machine-learning/ML'],
    en: {
      title: 'CS229 Machine Learning Study Guide: Notes, Math & Difficulty',
      description: 'Stanford CS229 is a graduate machine-learning course with public lecture notes and recordings but restricted problem sets; self-study needs strong math.',
      prerequisites: 'The official prerequisites are Python/NumPy programming at CS106A/B level, probability at CS109/MATH151 level, and multivariable calculus plus linear algebra at MATH51/CS205L level; derivations move quickly.',
      steps: ['Read the public main notes for supervised learning and derive each update rule before coding it.', 'Implement linear and logistic regression, GDA, a small kernel model, and a NumPy MLP, checking every gradient numerically.', 'Study generalization, regularization, EM, PCA and ICA, then read the diffusion, foundation-model, and LLM chapters with written assumption summaries.', 'Finish with reinforcement learning and a reproducible self-study project; current problem sets are restricted, so verify every derivation and experiment independently.'],
      pitfalls: 'Problem sets and current course documents are restricted to Stanford affiliates; watching recordings without deriving and coding leaves the mathematics fragile. Keep one offering’s notes and videos together and do not present self-designed exercises as official assignments.',
      version: 'Checked 2026-12-21. The Summer 2026 site lists Jehangir Amjad and Anand Avati; the Spring 2026 archive lists Tengyu Ma and Chris Ré. The public main notes (Tengyu Ma and Andrew Ng, updated 2026-08-23) and Spring 2022 YouTube recordings are open; Canvas, Ed, and Google Docs links require Stanford login.'
    },
    zh: {
      title: 'CS229 机器学习中文资料：讲义、数学要求与难度',
      description: '斯坦福 CS229 研究生机器学习课程：公开讲义与视频可自学，当前作业与课程文档仅对斯坦福成员开放，自学期需扎实数学基础。',
      prerequisites: '官方先修要求相当于 CS106A/B 的 Python/NumPy 编程、CS109/MATH151 的概率论，以及 MATH51/CS205L 的多元微积分和线性代数；课程推导节奏较快。',
      steps: ['先读公开主讲义中的监督学习部分，把每个更新公式在纸上推完再写代码。', '用 NumPy 实现线性/逻辑回归、高斯判别分析、一个小型核模型与 MLP，并为每个梯度做数值检查。', '继续学习泛化、正则化、EM、PCA 与 ICA，再阅读扩散模型、基础模型和大语言模型章节，写下每章的假设清单。', '最后学习强化学习并完成可复现的自拟项目；当前作业不公开，推导与实验需要自行核对。'],
      pitfalls: '作业与当前课程文档仅对斯坦福成员开放，只看视频而不推导、不写代码，数学内容很难真正掌握。请把同一学期的讲义与视频配套使用，也不要把自拟练习当成官方作业。',
      version: '2026-12-21 核对：2026 年夏季页面列出 Jehangir Amjad 与 Anand Avati，2026 年春季归档页列出马腾宇与 Chris Ré。公开主讲义（Tengyu Ma、Andrew Ng，2026-08-23 更新）与 2022 年春季 YouTube 视频可访问；Canvas、Ed 与 Google Docs 链接需要斯坦福登录。'
    }
  },
  'advanced-machine-learning/roadmap': {
    updatedAt: '2026-12-21',
    source: 'https://franxyao.github.io/',
    related: ['advanced-machine-learning/CMU10-708', 'advanced-machine-learning/CS229M', 'advanced-machine-learning/STA4273', 'advanced-machine-learning/STAT8201'],
    en: {
      title: 'Advanced Machine Learning Roadmap: Bayesian Reading Path',
      description: 'A research-oriented reading roadmap for probabilistic machine learning, arranged by Yao Fu around Bayesian textbooks, inference, and graphical models.',
      prerequisites: 'The path assumes prior coursework in machine learning, NLP, computer vision, or reinforcement learning, plus comfort with probability and linear algebra; it is aimed at readers preparing for research-level reading.',
      steps: ['Keep a reading log that records each chapter, definition, and open question.', 'Use contrastive reading: place two treatments of the same topic side by side and compare assumptions, notation, and conclusions.', 'Cross-check textbook derivations against papers and the CMU 10-708 graphical-models materials.', 'Move to advanced topics only after exact inference, MCMC, and variational inference feel familiar.'],
      pitfalls: 'Reading only summaries or skipping the probability prerequisites makes later variational and MCMC chapters opaque; the roadmap is one Bayesian-oriented order, not the only valid path.',
      version: 'Checked 2026-12-21. The reading order and attribution follow Yao Fu’s roadmap as carried in cs-self-learning; book references were kept in their original sequence.'
    },
    zh: {
      title: '机器学习进阶路线图：贝叶斯与概率方法阅读顺序',
      description: '面向科研阅读的机器学习进阶路线：按 Yao Fu 的推荐顺序整理贝叶斯教材、推断与图模型书籍，保留作者署名与对比阅读方法。',
      prerequisites: '读者应已学习机器学习、NLP、计算机视觉或强化学习基础，并具备概率论与线性代数基础；本路线面向准备进入研究级阅读的学习者。',
      steps: ['建立阅读日志，记录每章的定义、推导与未解决问题。', '采用对比阅读：把两本书对同一主题的论述并排比较假设、记号与结论。', '把教材推导与论文及 CMU 10-708 概率图模型材料相互核对。', '在精确推断、MCMC 与变分推断熟练后，再进入更进阶的主题。'],
      pitfalls: '只看摘要或跳过概率基础会让后续变分推断与 MCMC 章节难以理解；这条路线只是贝叶斯方向的一种推荐顺序，不是唯一有效路径。',
      version: '2026-12-21 核对：阅读次序与作者归属沿用 cs-self-learning 收录的 Yao Fu 路线图，书目顺序保持原样。'
    }
  },
  'operating-systems/CS162': {
    updatedAt: '2026-10-23',
    source: 'https://cs162.org/',
    related: ['operating-systems/MIT6.S081', 'operating-systems/NJUOS', 'computer-systems-basics/CSAPP', 'computer-architecture/CS61C'],
    en: {
      title: 'CS162 Operating Systems Study Guide: Pintos Projects & Book',
      description: 'Berkeley CS162 is the six-star operating systems course, and the estimate of two hundred hours is described as a floor rather than a target. Two things make it distinctive. The first is the textbook, Operating Systems: Principles and Practice in its second edition, which fills in the theoretical background that xv6-based courses leave thin. The second is Pintos, a teaching operating system of roughly ten thousand lines that several top US universities use, in which you add a thread scheduler, system calls, virtual memory, and a file system. Unlike the small focused labs of MIT 6.S081, Pintos emphasises design: each project leaves a large part of the interface up to you and together they come to around two thousand lines. Prerequisites are CS61A, CS61B, and CS61C, and the language mix is C with x86 assembly.',
      prerequisites: 'CS61A, CS61B, and CS61C are the stated prerequisites, and you need fluent C plus enough x86 assembly reading skill to follow context switches and trap frames.',
      steps: ['Read the threads and scheduling chapters of the textbook while studying the Pintos thread code and its alarm clock exercise.', 'Add system calls next, and write down the user and kernel memory layout before touching the handlers.', 'Tackle virtual memory with a page table design note first, since the frame and swap decisions are hard to change later.', 'Finish the file system project and keep a debugging log of every race or triple fault you hit along the way.'],
      pitfalls: 'Pintos projects are open-ended and clock in at around two thousand lines, so starting to code without a written design for the interfaces guarantees rewrites after the first project.',
      version: 'The cs162.org site follows the current offering; the textbook reference is the second edition of Operating Systems: Principles and Practice.'
    },
    zh: {
      title: 'CS162 操作系统中文学习指南：Pintos 与教材',
      description: '伯克利 CS162 中文学习指南：六星操统课，在约一万行的 Pintos 上加调度、系统调用、虚存与文件系统，200 小时以上。教材 Operating Systems: Principles and Practice，附先修与进度安排。',
      prerequisites: '先修要求是 CS61A、CS61B 与 CS61C：你需要扎实的 C 语言功底，并能读懂 x86 汇编，才能跟住上下文切换与陷入内核的过程。',
      steps: ['读教材的线程与调度章节，同时研读 Pintos 的线程代码与 alarm clock 练习。', '接着补系统调用，动手前先把用户态与内核态的内存布局写清楚。', '做虚拟内存前先写一份页表设计说明，页框分配与换出策略后期很难改。', '完成文件系统项目，并把途中遇到的每个竞态与三重故障都记进调试日志。'],
      pitfalls: 'Pintos 的接口是开放的、四个项目合计两千行，不先写好设计文档就开始敲代码，做到第二个项目几乎一定要推倒重来。',
      version: 'cs162.org 随当前学期更新；教材参考 Operating Systems: Principles and Practice 第二版。'
    }
  },
  'compilers/CS143': {
    updatedAt: '2026-10-23',
    source: 'http://web.stanford.edu/class/cs143/',
    related: ['computer-architecture/CS61C', 'compilers/NJU-Compilers', 'compilers/CS420', 'operating-systems/MIT6.S081'],
    en: {
      title: 'Stanford CS143 Compilers Study Guide: COOL, MIPS & Labs',
      description: 'Stanford CS143 teaches compilers by making you write one, and the target is deliberately concrete: you implement a compiler for COOL, the Classroom Object-Oriented Language designed for this course, translating it to MIPS assembly that executes on the SPIM emulator. Difficulty is five stars and the estimate is one hundred fifty hours. The theory follows the organisation of the Dragon Book, covering lexical analysis, parsing, semantic analysis, runtime environments, register allocation, optimisation, and code generation, and the practical side mirrors it in four stages, three for the front end and one for the back end. The programming work grows gradually, and the optimiser is left open so that stronger students can go much further. Prerequisites include computer architecture, since you need to reason about registers and calling conventions. The language is Java or C++, depending on the assignment scaffolding.',
      prerequisites: 'Computer architecture is the stated prerequisite: you should understand registers, the stack, and calling conventions, because the back end emits MIPS by hand rather than through a library.',
      steps: ['Read the lexical analysis chapters and finish the lexer for COOL, testing it against the provided reference token output.', 'Build the parser and verify the abstract syntax tree with the supplied tree printer before starting semantic analysis.', 'Implement the type checker including inheritance and the class hierarchy, then do code generation for a small subset first.', 'Leave optimisation until the pipeline works end to end, then choose one optimisation and measure its effect on the test suite.'],
      pitfalls: 'Passing the parser tests can hide a wrong abstract syntax tree, so rely on the tree printer output rather than on the fact that no error was reported; later phases fail far from the real cause.',
      version: 'The Stanford course page tracks the current offering; the linked recordings correspond to an earlier run, so check that the assignment numbering matches.'
    },
    zh: {
      title: '斯坦福 CS143 编译原理中文资料：COOL 与 Lab',
      description: '斯坦福 CS143 中文资料：为 COOL 语言写编译器并生成 MIPS 汇编在 SPIM 上运行，五星难度约 150 小时。理论按龙书展开，5 个书面作业加 5 个编程作业，附先修与四阶段顺序。',
      prerequisites: '先修要求是计算机体系结构：你需要理解寄存器、栈与调用约定，因为后端要手写生成 MIPS，而不是调库。',
      steps: ['读词法分析章节并完成 COOL 词法分析器，用官方参考 token 输出逐条比对。', '实现语法分析，先用课程给的语法树打印工具确认抽象语法树，再进入语义分析。', '做含继承与类层次检查的类型检查，然后先为一个小子集生成代码。', '等整条流程跑通后再做优化，选择一项优化并用测试集量化它的效果。'],
      pitfalls: '语法分析测试通过可能掩盖了错误的抽象语法树，务必看树打印结果而不是只看「没报错」，否则后续阶段出错的位置离根因很远。',
      version: '以斯坦福课程页当前学期为准；配套视频录制于较早一轮，使用前请核对作业编号是否一致。'
    }
  },
  'system-security/MIT6.858': {
    updatedAt: '2026-10-23',
    source: 'https://css.csail.mit.edu/6.858/',
    related: ['operating-systems/MIT6.S081', 'parallel-distributed-systems/MIT6.824', 'system-security/CS161', 'computer-systems-basics/CSAPP'],
    en: {
      title: 'MIT 6.858 System Security Study Guide: Zoobar Labs & SecFS',
      description: 'MIT 6.858, now numbered 6.5660, teaches computer systems security by attacking and then repairing a real web application called zoobar. Difficulty is five stars with an estimated one hundred fifty hours, and there is no textbook: lectures are built on recent research papers about threat models, operating system security, capabilities, information flow control, language security, network protocols, hardware security, and web application security. The labs are unusually concrete. The first uses buffer overflow attacks to break the application, the second adds privilege separation, the third builds a symbolic execution tool that finds bugs in Python code, and the fourth hardens the application against browser attacks. A group final project asks you to implement SecFS, a remote file system that keeps confidentiality and integrity against a completely untrusted server. Prerequisites are computer architecture and basic systems knowledge, in C and Python.',
      prerequisites: 'Computer architecture plus basic computer systems knowledge is the stated prerequisite: you should be able to read C for the attacks and write Python for the analysis tooling.',
      steps: ['Read the threat model lectures first, then complete the buffer overflow lab and write down the exact stack layout you exploited.', 'Do the privilege separation lab by splitting the application into components and documenting the trust boundary between them.', 'Build the symbolic execution tool for the third lab, testing it on deliberately buggy Python before running it against zoobar.', 'For the final project, read the SUNDR paper and define the SecFS security properties before implementing anything.'],
      pitfalls: 'Security work rewards the attacker mindset, so reading the labs as ordinary programming assignments misses the point; if you cannot state the attack your fix blocks, the fix is probably incomplete.',
      version: 'The course moved to the 6.5660 number in 2023, and Spring 2023 is the latest public archive, with a 2022 archive also available.'
    },
    zh: {
      title: 'MIT 6.858 系统安全中文资料：Zoobar 实验与难度',
      description: 'MIT 6.858（6.5660）中文资料：先攻击再加固 zoobar 应用，四个 Lab 做溢出攻击、特权分离、符号执行与浏览器攻击，五星难度约 150 小时。无教材、以论文为主，附先修与 SecFS 项目说明。',
      prerequisites: '先修要求是计算机体系结构与计算机系统基础：攻防部分要读得懂 C，分析工具部分要写得出 Python。',
      steps: ['先读威胁模型相关讲义，再完成缓冲区溢出实验，并把利用的栈布局完整写下来。', '做特权分离实验时把应用拆成多个组件，明确记录它们之间的信任边界。', '第三个 Lab 实现符号执行工具，先在有 bug 的小型 Python 程序上验证，再对 zoobar 运行。', '期末项目先读 SUNDR 论文，把 SecFS 的机密性与完整性目标定义清楚再动手。'],
      pitfalls: '安全课考的是攻击者视角，把 Lab 当普通编程作业做就失去了意义：如果你说不清自己修掉的补丁挡住了哪种攻击，这个修复多半不完整。',
      version: '课程 2023 年改用 6.5660 编号，Spring 2023 是最新公开归档，另有 2022 归档可查。'
    }
  },
  'parallel-distributed-systems/CS149': {
    updatedAt: '2026-12-21',
    source: 'https://gfxcourses.stanford.edu/cs149/fall25',
    related: ['computer-architecture/CS61C', 'computer-systems-basics/CSAPP', 'parallel-distributed-systems/MIT6.824', 'operating-systems/CS162'],
    en: {
      title: 'CS149 / 15-418 Parallel Computing Study Guide & Assignments',
      description: 'Stanford CS149 and CMU 15-418 teach parallel hardware and software through profiling, task scheduling, CUDA, Trainium2, and H100 kernel projects.',
      prerequisites: 'CS111 is strongly recommended; expect C/C++ debugging, caches, and threads before starting, while CUDA and ISPC are introduced during the course.',
      steps: ['On a compatible local machine with ISPC, check correctness and compare scalar, SIMD, and threaded timings in Programs 1–4 in Week 1. In Week 2, compare Program 5 (SAXPY) timings with and without ISPC tasks. Add Program 6 (K-Means) if you have permission to link data.dat from Stanford AFS or copy it from myth with your SUNet ID. Save the CPU model, checks, and timings in a local report. Without the dataset, report Programs 1–5 and mark Program 6 as skipped. Official grading uses Stanford myth.', 'Use a local thread pool to implement bulk launch and task graphs in Assignment 2. Keep runtasks results and timings. Course grading uses AWS c7g.4xlarge. For Assignment 3, use a compatible NVIDIA GPU and CUDA toolkit for the checkers, or verify small SAXPY and scan examples against a CPU reference.', 'Run Assignment 4 tests only with course-authorized Trainium2 access; otherwise compare a small tiled calculation with a CPU reference and record timings.', 'Assignment 5 requires H100 queue access and an eligible SUNet ID, except for teams approved to use Trainium2 with leftover Assignment 4 credits. Without either access route, finish a clearly labeled local kernel exercise with reference results and a performance record.'],
      pitfalls: 'Assignments 4 and 5 require course-restricted hardware. Check race-free correctness before measuring speedup. Local CPU or GPU measurements are independent practice. The Fall 2025 Assignment 5 grade used the work log and allowed no late days.',
      version: 'Fall 2025 is the latest published offering with five assignments; Fall 2021 and CMU 15-418 Spring 2018 archives remain available for recordings and earlier assignments.'
    },
    zh: {
      title: 'CS149 / 15-418 并行计算中文资料与作业路线',
      description: '斯坦福 CS149 与 CMU 15-418 讲授并行硬件与软件权衡，作业覆盖性能剖析、任务调度、CUDA、Trainium2 与 H100 内核。',
      prerequisites: '强烈建议先修 CS111；开始前应熟悉 C/C++ 调试、缓存与线程，CUDA 与 ISPC 会在课程中介绍。',
      steps: ['第一周在兼容本机使用 ISPC 完成 Program 1–4，验证正确性并对比标量、SIMD 和多线程的耗时。第二周对比 Program 5（SAXPY）有无启用 ISPC 任务的耗时。有权限从 Stanford AFS 链接 data.dat，或用 SUNet ID 从 myth 复制数据时，再做 Program 6（K-Means）。本地报告记录 CPU 型号、正确性和耗时。无数据时报告只覆盖 Program 1–5，并注明 Program 6 已跳过。校内评分使用 Stanford myth。', '在本机用线程池实现 Assignment 2 的批量任务启动与任务图，保留 runtasks 测试结果与耗时。校内评分使用 AWS c7g.4xlarge。Assignment 3 有兼容的 NVIDIA GPU 和 CUDA 工具链时可运行检查器，也可用 CPU 参考结果核对小规模 SAXPY 与 scan 练习。', '只有获得课程授权的 Trainium2 权限才能运行 Assignment 4 测试；没有权限时可用 CPU 参考结果核对小张量分块计算并记录耗时。', 'Assignment 5 需要符合条件的 SUNet ID 和 H100 队列权限；获准且有 Assignment 4 剩余额度的团队可以使用 Trainium2。两种访问途径都不具备时，完成明确标为自拟的本地内核练习并保存参考结果与性能记录。'],
      pitfalls: 'Assignment 4 与 Assignment 5 需要课程限制的硬件。先验证无竞态的正确性，再测量加速效果。本地 CPU 或 GPU 测量属于独立练习。Fall 2025 的 Assignment 5 按工作日志评分且不接受迟交。',
      version: '最新公开学期为 Fall 2025，共五次作业；Fall 2021 与 CMU 15-418 Spring 2018 归档保留讲座与较早的作业。'
    }
  },
  'operating-systems/NJUOS': {
    updatedAt: '2026-10-23',
    source: 'https://jyywiki.cn/OS/2026/',
    related: ['operating-systems/MIT6.S081', 'operating-systems/CS162', 'computer-systems-basics/CSAPP', 'parallel-distributed-systems/CS149'],
    en: {
      title: 'NJU OS Study Guide: MiniLabs, OSTEP & Chinese Lectures',
      description: 'NJU OS, the Operating System Design and Implementation course at Nanjing University, is the first Chinese course on this site and it takes a genuinely different angle from the American offerings. Difficulty is four stars and the estimate is one hundred fifty hours. The lectures start from the idea that a program is a state machine, which turns concurrency into a model you can reason about, and then treat the operating system as a set of objects, namely processes and threads, address spaces, files, and devices, together with the system calls that manipulate them. The persistence section builds storage from a single bit upwards and abstracts device drivers before designing a file system. The textbook is Operating Systems: Three Easy Pieces. Assessment is five MiniLabs plus four OSLabs, and the MiniLabs run locally, so the closed grading server does not block self-study. The language is C.',
      prerequisites: 'Computer architecture plus solid C programming is the stated prerequisite: you need pointer arithmetic, manual memory management, and the willingness to read a hardware manual.',
      steps: ['Watch the concurrency lectures first, then do the second MiniLab on coroutines to see context switching in under a hundred lines.', 'Study the object model lectures on processes and address spaces, and finish the corresponding MiniLab with your own tests.', 'Read the persistence lectures and complete the file system MiniLab, consulting the FAT specification rather than a tutorial.', 'Attempt at least one OSLab, and record the invariants each one depends on as a short checklist.'],
      pitfalls: 'The labs are deliberately small and easy to test locally, so it is tempting to rush them; the coroutine and file system labs only pay off if you can explain every register the context switch saves.',
      version: 'The Spring 2026 offering is the current version, with a 2022 archive available; lab lists change between years.'
    },
    zh: {
      title: '南大 NJU OS 中文课程资料：MiniLab 与 OSTEP',
      description: '南大 NJU OS 中文课程资料：以「程序就是状态机」讲并发，再把操作系统看作对象与系统调用，四星难度约 150 小时。教材 OSTEP，5 个 MiniLab 加 4 个 OSLab，附先修与实验顺序。',
      prerequisites: '先修要求是计算机体系结构加扎实的 C 语言功底：需要熟练的指针运算、手动内存管理，以及愿意去读硬件手册的耐心。',
      steps: ['先看并发部分，再做第二个协程 MiniLab，在不到百行代码里看清上下文切换。', '学进程与地址空间的对象模型，用自己写的测试完成对应 MiniLab。', '读可持久化部分并完成文件系统 MiniLab，直接查 FAT 规范而不是看教程。', '至少做满一个 OSLab，并把每个实验依赖的不变量整理成一份清单。'],
      pitfalls: '实验刻意做得很小、本地就能测，容易一路快进；协程与文件系统两个 Lab 只有在你讲得清上下文切换保存了哪些寄存器时才算学到。',
      version: 'Spring 2026 为当前版本，另有 2022 归档；实验列表逐年调整。'
    }
  },
  'advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks': {
    updatedAt: '2026-10-23',
    source: 'http://www.inference.org.uk/mackay/itila/',
    related: ['machine-learning/CS229', 'deep-learning/CS224n', 'data-structures-algorithms/6.006', 'machine-learning-systems/MLC'],
    en: {
      title: 'Cambridge Information Theory & Neural Networks Study Guide',
      description: 'This is the Cambridge information theory course taught by Sir David MacKay, and it is the rare case where the recordings, the textbook, and the exercises all come from the same author. Difficulty is three stars and the estimate is only thirty to fifty hours, which makes it one of the best value theory courses here. The prerequisites are calculus, linear algebra, and probability and statistics; any language is acceptable, with Python preferred. The textbook, Information Theory, Inference, and Learning Algorithms, is downloadable free from the course site, and every lecture ends by pointing at the exercises to attempt from it. Work through entropy and coding first, then inference and neural networks.',
      prerequisites: 'The stated prerequisites are calculus, linear algebra, and probability and statistics; any language is acceptable for the exercises, with Python preferred.',
      steps: ['Read the chapters on entropy and source coding while watching the matching lectures, and do the textbook exercises the lecturer sets at the end of each video.', 'Work the channel capacity and coding chapters next, proving the bounds on paper before writing any code.', 'Move to the inference chapters and implement one message passing algorithm by hand on a small graph first.', 'Finish with the neural network and clustering chapters, noting which ideas later became standard deep learning practice.'],
      pitfalls: 'The lectures are gentle but the textbook is not: watching every video without working the exercises leaves you able to recite entropy but unable to compute a channel capacity.',
      version: 'Use the version currently published on the official inference.org.uk site; the recordings released there match that textbook.'
    },
    zh: {
      title: '剑桥 信息论与模式识别：课程资料',
      description: '剑桥信息论与模式识别中文资料：从熵与编码讲到聚类、神经网络与推理，三星难度 30–50 小时。经典教材在官网可免费下载，附先修与看视频做课后题的路线。',
      prerequisites: '官方先修要求是微积分、线性代数与概率统计；编程语言不限，课程建议用 Python。',
      steps: ['看熵与信源编码部分视频时同步读对应章节，并做完每讲结尾指定的教材习题。', '接着读信道容量与编码章节，先把不等式证明写在纸上，再写代码验证。', '进入推理章节，选一个消息传递算法在小图上手工推一遍，再用代码复现。', '最后看神经网络与聚类部分，记录其中哪些想法后来成了深度学习的标准做法。'],
      pitfalls: '视频讲得温和但教材很难：只看视频不做课后题，最后能背出熵的定义，却算不出一个信道容量。',
      version: '以 inference.org.uk 官方页面当前版本为准，视频与教材配套发布。'
    }
  },
  'programming-introduction/c/Duke-Coursera-Intro-C': {
    updatedAt: '2026-10-23',
    source: 'https://www.coursera.org/specializations/c-programming',
    related: ['programming-introduction/c/CS50', 'data-structures-algorithms/CS61B', 'computer-systems-basics/CSAPP', 'operating-systems/MIT6.S081'],
    en: {
      title: 'Duke C Programming Specialization Study Guide',
      description: 'The Duke C specialisation is the course to take when you can write C but do not really understand what the machine does with your variables. It is rated four stars and estimated at about one hundred ten hours, with no formal prerequisites, and it spends real time on frames, stack memory, and heap memory before attacking pointers, the part most beginners never properly learn. The debugging training is the other reason to take it: you work hands on with GDB and Valgrind instead of being told to add print statements, and the assignments include basic Git practice. The instructor suggests Emacs for the homework, so it doubles as an editor introduction.',
      prerequisites: 'The stated prerequisite is none, so this is a genuine entry point, though you will move faster if you have written code in some language before.',
      steps: ['Work the memory model material first: draw the frame, stack, and heap layout for every example until you can do it without looking.', 'Do the pointer and string assignments before any linked structure work, and run every program under Valgrind to read the errors it reports.', 'Learn the debugger properly with the GDB exercises: set breakpoints, inspect frames, and step through a program you did not write.', 'Use Emacs for at least one full assignment as the instructor suggests, and commit the work to Git as the course asks.'],
      pitfalls: 'The course is labelled introductory, so it is tempting to skim the memory chapters, which are precisely the material that later makes pointers and heap bugs legible.',
      version: 'Use the current version of the Coursera specialisation; the course may require payment according to the course page.'
    },
    zh: {
      title: '杜克 C 程序设计专项：指针与 GDB 训练',
      description: '杜克 C 程序设计专项中文资料：把 frame、栈与堆内存、指针讲透，配 GDB 与 Valgrind 调试训练和少量 Git 练习，四星难度约 110 小时。课程在 Coursera、可能收费，作业建议用 Emacs，附先修与推进建议。',
      prerequisites: '官方写的是无先修要求，因此可以作为 C 语言起点；但若写过任何语言，推进会明显更快。',
      steps: ['先啃内存模型部分，为每个例子画出 frame、栈与堆的布局，直到不看笔记也能画对。', '指针与字符串作业放在链表类作业之前做，每个程序都用 Valgrind 跑一遍，看清它报什么错。', '用 GDB 练习把调试器学会：打断点、看栈帧、单步执行一段不是你写的代码。', '至少有一个完整作业按老师建议用 Emacs 完成，并按课程要求用 Git 提交。'],
      pitfalls: '课名带「入门」容易让人略过内存那几章，而后面读不懂指针和堆错误，缺的正是这部分。',
      version: '以 Coursera 专项课程当前版本为准；课程可能需要付费，具体以平台页面为准。'
    }
  },
  'computer-architecture/DDCA': {
    updatedAt: '2026-10-23',
    source: 'https://safari.ethz.ch/digitaltechnik/spring2026/',
    related: ['computer-architecture/CS61C', 'computer-systems-basics/CSAPP', 'operating-systems/MIT6.S081', 'parallel-distributed-systems/CS149'],
    en: {
      title: 'ETH Digital Design & Computer Architecture Guide',
      description: 'The ETH digital design course is taught from the perspective of someone building a processor, and it starts lower than most architecture courses do: transistors and logic gates first, then combinational and sequential circuits, and only then microarchitecture, caches, and virtual memory. Difficulty is three stars with an estimate of one hundred hours, and the stated preparation is CS50 or an equivalent course, ideally with some C. There are nine labs using a Basys 3 FPGA board and AMD Vivado software, and by the end you deploy a complete CPU. The language work spans Verilog, MIPS and LC3 assembly, and C. Both textbooks are named on the site.',
      prerequisites: 'CS50 or an equivalent course, ideally with basic C, is the stated preparation; the labs also assume you are willing to learn Verilog from scratch.',
      steps: ['Start with the combinational and sequential logic labs and keep the Basys 3 board or the Vivado simulator in the loop from the very first circuit.', 'Read the corresponding Harris and Harris chapter before each lab, since the design style in the book is what the labs expect.', 'Work the MIPS single cycle, multicycle, and pipelined CPU labs in that order and record the critical path for each design.', 'Finish with the cache and virtual memory labs, then compare your measured numbers against the claims in the textbook.'],
      pitfalls: 'Skipping the Verilog and timing basics to reach the full CPU lab faster backfires: a processor that fails on hardware is almost always a timing or reset problem, not a decode bug.',
      version: 'Spring 2026 is the current offering, with Spring 2023 and Spring 2020 archives still online.'
    },
    zh: {
      title: 'ETH 数字设计与体系结构：DDCA 教材与实验',
      description: 'ETH 数字设计与体系结构中文资料：从晶体管、逻辑门讲到微架构、缓存与虚存，三星难度约 100 小时。9 个 Lab 用 Basys 3 与 Vivado 搭出完整 MIPS CPU，教材 Harris 与 Patt，附先修与实验顺序。',
      prerequisites: '先修要求是 CS50 或同阶课程，最好有 C 语言基础；实验还需要你愿意从零学 Verilog。',
      steps: ['从组合电路与时序电路实验开始，第一个电路起就让 Basys 3 开发板或 Vivado 仿真器参与验证。', '每个实验前先读 Harris 教材的对应章节，实验要求的设计风格就来自这本书。', '按单周期、多周期、流水线的顺序做 MIPS CPU 实验，每个版本都记录关键路径。', '最后做缓存与虚拟内存实验，把实测数据与教材给出的结论对照一遍。'],
      pitfalls: '为了快点做到完整 CPU 实验而跳过 Verilog 与时序基础，结果板子上跑不通时往往不是译码写错，而是时序或复位问题。',
      version: '官网当前学期为 Spring 2026，另有 Spring 2023 与 Spring 2020 归档可查。'
    }
  },
  'computer-networks/topdown': {
    updatedAt: '2026-12-21',
    source: 'https://gaia.cs.umass.edu/kurose_ross/index.php',
    related: ['computer-networks/CS144', 'computer-networks/topdown_ustc', 'operating-systems/MIT6.S081', 'computer-systems-basics/CSAPP'],
    en: {
      title: 'Computer Networking Top-Down: Kurose & Ross Guide',
      description: 'Kurose and Ross offer free lectures, quizzes, Wireshark labs, and public coding exercises for Computer Networking: A Top-Down Approach.',
      prerequisites: 'Basic computer systems knowledge is expected; no programming language is required because the companion site focuses on reading, online questions, and packet analysis.',
      steps: ['Read each chapter and watch the matching online lectures with the knowledge checks open.', 'Complete the 9.0 Wireshark labs from Getting Started through HTTP, DNS, TCP, UDP, IP, NAT, DHCP, Ethernet/ARP, 802.11 WiFi, 5G, and TLS.', 'Predict header fields before opening each trace, then write a short packet-journey report.', 'Try a public coding exercise, or follow Stanford CS144 for a complete TCP/IP stack.'],
      pitfalls: 'The online lectures are still based on the 8th edition while the textbook is in its 9th edition, HTTP/3 and VPNs can hide traffic, and instructor solutions are not public.',
      version: 'The textbook is the 9th edition (Pearson, 2025); Wireshark labs are version 9.0, while lecture videos are being updated from the 8th edition.'
    },
    zh: {
      title: 'UMass 自顶向下计算机网络：教材与 Wireshark',
      description: 'Kurose 与 Ross《自顶向下方法》配套站提供免费网课、章节测试、Wireshark 抓包实验和公开编程练习。',
      prerequisites: '需要一定计算机系统基础；课程不要求编程语言，配套站以阅读、在线练习与抓包分析为主。',
      steps: ['阅读各章并对照知识点自测观看在线讲座。', '依次完成 9.0 版 Wireshark 实验：Getting Started、HTTP、DNS、TCP、UDP、IP、NAT、DHCP、Ethernet/ARP、802.11 WiFi、5G 与 TLS。', '打开抓包前先预测首部字段，完成后写一份简短的数据包旅程报告。', '从公开编程练习中选择一项，或通过斯坦福 CS144 实现完整 TCP/IP 协议栈。'],
      pitfalls: '在线讲座仍基于第 8 版而教材已是第 9 版，HTTP/3 与 VPN 可能隐藏流量，官方答案不公开。',
      version: '教材为第 9 版（Pearson，2025）；Wireshark 实验为 9.0 版，讲座视频正在从第 8 版更新。'
    }
  },
  'computer-networks/topdown_ustc': {
    updatedAt: '2026-12-21',
    source: 'http://staff.ustc.edu.cn/~qzheng/teaching.html',
    related: ['computer-networks/topdown', 'computer-networks/CS144', 'operating-systems/MIT6.S081', 'computer-systems-basics/CSAPP'],
    en: {
      title: 'USTC Computer Networking: Top-Down Approach Course',
      description: 'USTC top-down networking by Quan Zheng and Jian Yang uses Kurose and Ross 7th edition, with 69 recorded lectures and slides on Bilibili.',
      prerequisites: 'An operating systems course helps but is explicitly not required; no programming language is needed because the course is lecture and textbook based.',
      steps: ['Read the textbook section before each Bilibili lecture and annotate the slide archive rather than copying new notes.', 'Write protocol behavior from memory after each chapter, especially the TCP state machine and routing algorithms.', 'Complete the self-designed capture, routing, and congestion-control exercises.', 'Use the comment section only for general principles, since homework solutions are not provided.'],
      pitfalls: 'Starting videos without reading the textbook makes the pace hard to follow, the public site has no official assignments or answer key, and the recordings date from autumn 2020.',
      version: 'The textbook is the 7th edition (2016); the Bilibili series has 69 videos from autumn 2020, with 2020 and 2025 slide links in its description.'
    },
    zh: {
      title: '中科大 计算机网络自顶向下：中文视频',
      description: '中科大郑烇、杨坚的计算机网络课采用《自顶向下方法》第 7 版，B 站 69 讲录播与全套课件公开。',
      prerequisites: '操作系统为推荐但非必需的先修；课程不涉及编程语言，以听课与教材学习为主。',
      steps: ['每讲之前先读教材对应小节，对照课件压缩包在讲义上批注，不要另抄笔记。', '每章结束后凭记忆写出协议行为，尤其是 TCP 状态机与路由算法。', '完成自拟的抓包、路由计算与拥塞控制练习。', '评论区只回答一般原理问题，不提供习题解答。'],
      pitfalls: '不先读教材直接看视频会跟不上节奏；公开页面没有官方作业与答案，录像录制于 2020 年秋季。',
      version: '教材为第 7 版（2016）；B 站共 69 讲，录制于 2020 年秋季，视频简介另附 2020 与 2025 两版课件链接。'
    }
  },
  'programming-languages-design/Cambridge-Semantics': {
    updatedAt: '2026-10-23',
    source: 'https://www.cl.cam.ac.uk/teaching/2324/Semantics/',
    related: ['compilers/CS143', 'compilers/USTC-Compilers', 'data-structures-algorithms/CS170', 'system-security/MIT6.858'],
    en: {
      title: 'Cambridge Semantics of Programming Languages Guide',
      description: 'Cambridge teaches programming language semantics the structural way, and this is one of the few courses in programming language theory with recordings available to the public. Difficulty is three stars and the estimate is twenty to thirty hours, with about twelve hours of lecture, so it is short but dense. The prerequisite is elementary discrete mathematics including logic and proof method, plus some basic functional programming, because the exercises are in OCaml. The course starts from the operational semantics of a small imperative language defined by BNF, builds formal type systems and rule based proofs by structural induction, then moves to subtyping, functions, and concurrency. Only past exam questions are public.',
      prerequisites: 'Elementary discrete mathematics, including logic and proof method, plus some basic functional programming is the stated preparation, and the work is done in OCaml.',
      steps: ['Watch the opening lectures on the operational semantics of the BNF defined imperative language, and write the derivation rules out yourself.', 'Do the structural induction exercises until a proof by rule induction feels routine, since everything later depends on it.', 'Study the typing rules and the progress and preservation arguments next, reading the matching chapter of Types and Programming Languages.', 'Finish with subtyping, function handling, and concurrency semantics, then attempt the public past paper questions under time pressure.'],
      pitfalls: 'This is only about twelve hours of lecture, so it is easy to watch in a week and assume you understood it; without writing the proofs yourself the induction never becomes mechanical.',
      version: 'Taught in the 2023/24 academic year according to the latest course page; tutorial sheets and solutions are visible to Cambridge students only.'
    },
    zh: {
      title: '剑桥 程序语言语义学：OCaml 与类型系统',
      description: '剑桥程序语言语义学中文资料：用 BNF、结构归纳与类型系统严谨地讲操作语义与指称语义，三星难度 20–30 小时。教材为 TAPL 与 Winskel，习题只公开历年考题、答案不公开，附先修与阅读顺序。',
      prerequisites: '先修要求是基础离散数学（含逻辑与证明方法）加上一点函数式编程基础；课程作业用 OCaml 完成。',
      steps: ['先看 BNF 定义的简单命令式语言的操作语义几讲，把推导规则自己抄写一遍。', '把结构归纳相关习题做到熟练，后面所有证明都建立在这一步上。', '接着学类型规则与 progress、preservation 论证，同步读 Types and Programming Languages 的对应章节。', '最后处理子类型、函数与并发语义，再限时做公开的历年考题。'],
      pitfalls: '正课只有约 12 小时，很容易一周刷完就以为懂了；不亲手写证明，结构归纳永远停留在「看得懂」的层面。',
      version: '官网 Latest 页面为 2023/24 学年；习题（supervision）与答案仅校内可见。'
    }
  },
  'system-security/Bitcoin-Cryptocurrency': {
    updatedAt: '2026-10-23',
    source: 'https://www.coursera.org/learn/cryptocurrency',
    related: ['system-security/MIT6.858', 'parallel-distributed-systems/MIT6.824', 'computer-networks/CS144', 'database-systems/CS186'],
    en: {
      title: 'Princeton Bitcoin & Cryptocurrency Technologies Guide',
      description: 'The Princeton Bitcoin course explains cryptocurrency as a technical system rather than an investment, which is why it still holds up. Difficulty is three stars and the estimate is a modest twenty hours, and the prerequisites are basic data structures, probability, and computer networking; no blockchain background is assumed. It begins with hash functions, hash pointers, and digital signatures, then studies distributed consensus and proof of work, how transactions and scripts actually work, mining and mining pools, and finally anonymity, regulation, and alternative currencies. The accompanying textbook is free to read online as a PDF, and the Coursera version organises videos, quizzes, and assignments into self paced modules.',
      prerequisites: 'Basic data structures, probability, and computer networking are the stated prerequisites, and no blockchain background is required or assumed.',
      steps: ['Work the cryptographic primitives module first and implement a hash pointer chain so the tamper evidence argument stops being abstract.', 'Study distributed consensus and proof of work, then write down what exactly breaks if the majority of hash power turns adversarial.', 'Walk through the transaction and script module, decoding a real transaction field by field from the textbook diagrams.', 'Finish with mining, anonymity, and regulation, reading the free textbook PDF chapters that the Coursera modules follow.'],
      pitfalls: 'Treating the course as an introduction to trading misses the point and the exam style questions: the value here is the security model, not price prediction.',
      version: 'Use the current Coursera offering; the textbook PDF is freely downloadable while certificates and some features may require payment.'
    },
    zh: {
      title: '普林斯顿 比特币与加密货币技术：教材免费',
      description: '普林斯顿比特币与加密货币技术中文资料：从哈希、数字签名、共识讲到交易脚本、挖矿与匿名性，三星难度约 20 小时。教材 PDF 可免费下载，Coursera 按模块组织视频与测验，附先修与学习路线。',
      prerequisites: '先修要求是基础数据结构、概率与计算机网络知识；不需要区块链基础。',
      steps: ['先学密码学原语模块，自己实现一条哈希指针链，让防篡改这件事不再停留在说法上。', '学分布式共识与工作量证明时，逐条写下算力多数作恶时究竟哪里会崩。', '读交易与脚本模块时，照教材图示把一个真实交易逐字段拆解一遍。', '最后看挖矿、匿名性与监管，并同步读免费教材 PDF 里对应章节。'],
      pitfalls: '把它当成炒币入门会错过全部考试型内容：这门课的价值在于安全模型，而不是价格预测。',
      version: '以 Coursera 当前开放情况为准：教材 PDF 可直接下载，证书与部分功能可能收费。'
    }
  },
  'compilers/USTC-Compilers': {
    updatedAt: '2026-10-23',
    source: 'https://ustc-compiler-principles.github.io/2023',
    related: ['compilers/CS143', 'programming-languages-design/Cambridge-Semantics', 'computer-architecture/CS61C', 'operating-systems/MIT6.S081'],
    en: {
      title: 'USTC Compiler Principles: LightIR & Six Labs',
      description: 'The USTC compiler course is the most complete free compiler construction sequence in this collection, because it does not stop at the frontend. Theory covers lexical and syntax analysis, syntax directed translation, intermediate code, runtime management, and both machine independent and machine specific optimisation. The labs then build a real compiler for Cminusf in C++, using LightIR, a subset of LLVM, as the intermediate representation, which is far closer to industry practice than a toy three address code. Across six labs you write the Flex and Bison frontend, generate LightIR, emit Loongson assembly, optimise the IR, and finish with register allocation. Difficulty is four stars at around one hundred hours.',
      prerequisites: 'Data structures, a computer systems foundation, and C++ are the stated prerequisites, and the Cminusf framework itself is written in C++.',
      steps: ['Do Lab 1 with Flex and Bison for the frontend, and diff your token and parse output against the automated test scripts before continuing.', 'Move to Lab 2 and generate LightIR, reading the LLVM subset documentation the course provides rather than guessing at the IR syntax.', 'Do Lab 3, the Loongson assembly backend, and check it against the reference outputs over the full script suite.', 'Finish Labs 4 to 6 in order: intermediate code optimisation, machine independent optimisation, then register allocation, measuring every change.'],
      pitfalls: 'Chasing the automated test score without reading the tutorial makes the later optimisation labs unmanageable, because a semantically wrong IR passes shallow tests and fails the deep ones.',
      version: 'The 2023 course site and its textbook pages are the current public release; slides and lab frameworks are open source.'
    },
    zh: {
      title: '中科大 编译原理：LightIR 与 6 个实验',
      description: '中科大编译原理中文资料：理论覆盖词法到机器相关优化，实验用 C++ 的 Cminusf 框架分 6 个 Lab 做出带 LLVM 子集 LightIR 与龙芯后端的编译器，四星难度约 100 小时，附先修与实验顺序。',
      prerequisites: '先修要求是数据结构、计算机系统基础与 C++ 编程基础；实验框架 Cminusf 本身也用 C++ 编写。',
      steps: ['Lab 1 用 Flex 与 Bison 实现前端，词法与语法输出先与自动化测试脚本逐条对齐再往下做。', 'Lab 2 生成 LightIR 前先读课程给的 LLVM 子集文档，不要靠猜 IR 语法。', 'Lab 3 实现龙芯汇编后端，用课程提供的参考输出把整套脚本跑通。', 'Lab 4 到 Lab 6 依次做中间代码优化、机器无关优化与寄存器分配，每步都量化前后差异。'],
      pitfalls: '只盯着自动化测试分数而不读实验教程，后面的优化实验会完全做不动：语义错的 IR 能骗过浅层测试，却过不了完整用例。',
      version: '以 2023 版课程网站与教材页面为准，课件与实验框架均开源。'
    }
  },
  'machine-learning-systems/MLC': {
    updatedAt: '2026-12-21',
    source: 'https://mlc.ai/summer22',
    related: ['deep-learning/CS231', 'deep-learning/CS224n', 'machine-learning/CS229', 'parallel-distributed-systems/CS149'],
    en: {
      title: 'Machine Learning Compilation: TVM Notebook Course',
      description: 'Chen Tianqi\'s 2022 Machine Learning Compilation course uses Apache TVM notebooks to teach TensorIR, end-to-end models, GPU acceleration, and graph passes.',
      prerequisites: 'The stated prerequisites are Python and NumPy plus background in a deep-learning framework such as PyTorch, TensorFlow, or JAX; C/CUDA systems experience is helpful but not required.',
      steps: ['Run the TensorIR exercise from Episode 3 and check the transformed tensor function against the provided tests.', 'Complete Assignment 1 by migrating a PyTorch Fashion-MNIST model to Relax with BlockBuilder and emit_te, then schedule conv2d and compare outputs.', 'Work through the GPU acceleration episodes on a CUDA machine or cloud notebook, or document layout choices when hardware is unavailable.', 'Finish with graph optimization, operator fusion, and a small measured compilation capstone; label it as self-study because the course has no verified official final project.'],
      pitfalls: 'Reading notebooks without running and measuring them misses the point; TVM APIs change, so pin the environment. The 2022 course has no verified official final project, and recordings are published in Chinese and English on Bilibili and YouTube.',
      version: 'Verified 2026-12-21 against the Summer 2022 course sites and public mlc-ai/notebooks repository. The ten episodes are open in Chinese and English; official grading is not part of this self-study course.'
    },
    zh: {
      title: 'MLC 机器学习编译：陈天奇 TVM 课程',
      description: '陈天奇 2022 暑期机器学习编译课程：用 Apache TVM Notebook 讲解 TensorIR、端到端模型、GPU 加速与计算图优化，中英文资源开源。',
      prerequisites: '课程先修要求为 Python 与 NumPy，并了解 PyTorch、TensorFlow 或 JAX 等深度学习框架；具备 C/CUDA 系统编程经验更佳但非必需。',
      steps: ['完成第 3 讲的 TensorIR 练习，并用提供的测试检查变换后的张量函数。', '完成作业 1：用 BlockBuilder 与 emit_te 把 PyTorch Fashion-MNIST 模型迁移为 Relax 模块，对 conv2d 应用调度并核对输出。', '在有 CUDA 机器或云 Notebook 时完成 GPU 加速两讲；没有硬件时记录线程绑定与共享内存布局的选择。', '最后学习计算图优化与算子融合，并完成一个小型可测量的编译综合项目；课程没有核实到官方期末项目，需标注为自学。'],
      pitfalls: '只读 Notebook 而不运行、不测量，就失去课程意义；TVM API 会变化，需要固定环境。2022 年课程没有核实到官方期末项目，录像以中英文在 Bilibili 与 YouTube 发布。',
      version: '2026-12-21 对照 2022 年暑期课程页面与公开 mlc-ai/notebooks 仓库核对。10 讲中英文材料均开源；该自学课程不包含官方评分。'
    }
  },
  'web-development/mitweb': {
    updatedAt: '2026-10-23',
    source: 'https://weblab.is/',
    related: ['programming-introduction/c/CS50', 'database-systems/CS186', 'computer-networks/CS144', 'programming-introduction/python/CS61A'],
    en: {
      title: 'MIT Web Development Crash Course: IAP Guide',
      description: 'MIT runs a four week Independent Activities Period every January, and this web development crash course is one of the things that comes out of it: a month in which you design, build, style, and wire up a website from nothing. Difficulty is three stars and the time commitment genuinely varies by learner, since the course is built for people who want a working full stack toolkit rather than a systematic theory of the web. The stack is JavaScript with HTML and CSS plus a NoSQL database, so the prerequisite is simply fluency in at least one programming language. Everything lives on the course site, including the schedule that maps assignments to weeks.',
      prerequisites: 'Fluency in at least one programming language is the stated prerequisite; there is no web experience requirement because the course starts from an empty page.',
      steps: ['Pick a small site idea in week one and build it as you go, instead of waiting until all the lectures are finished.', 'Get HTML and CSS working first with static pages, then add JavaScript behaviour once the layout survives a resize.', 'Add the NoSQL database layer in the later weeks and wire it to a form so the site actually stores something.', 'Deploy what you built and keep the schedule page open, since assignments are listed there rather than in a separate syllabus.'],
      pitfalls: 'Tutorial hell is the real risk: following along without rebuilding the site from an empty folder means you finish with a working demo that you cannot reproduce.',
      version: 'Taught during the four week January IAP period; use the current material on the course site.'
    },
    zh: {
      title: 'MIT Web 开发速成课：全栈建站四周',
      description: 'MIT Web 开发速成课中文资料：在 1 月 IAP 的四周里从零做完一个网站的设计、搭建、美化与交互，覆盖 JavaScript、HTML/CSS 与 NoSQL，三星难度、学时因人而异。官网提供资料与 Schedule，附推进路线。',
      prerequisites: '先修要求是掌握至少一门编程语言；不要求 Web 经验，课程从空白页面开始。',
      steps: ['第一周就定一个很小的站点想法，边学边写，不要等所有课看完再动手。', '先把 HTML/CSS 静态页面做到缩放不塌，再加 JavaScript 交互。', '后几周接上 NoSQL 数据库，并把它接到表单上，让站点真的能存数据。', '把做出来的站点部署上线，并始终对照课程 Schedule，作业是按周列在那里的。'],
      pitfalls: '最大的坑是跟着视频抄：不从空文件夹自己重做一遍，最后只会得到一个自己复现不出来的 demo。',
      version: '课程在每年 1 月的四周 IAP 期间开设，以官网当前资料为准。'
    }
  }
}
