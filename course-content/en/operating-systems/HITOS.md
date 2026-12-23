# HIT OS: Operating System

## Course Introduction

- University: Harbin Institute of Technology
- Prerequisites: C Language
- Programming Languages: C Language, Assembly
- Course Difficulty: 🌟🌟🌟🌟
- Estimated Study Hours: 100 hours+

Li Zhijun's HIT operating systems course uses Linux 0.11 source, nine online labs, and a Bochs workflow to connect theory with code.

### Overview

Checked on 2026-12-21. The China University MOOC page (icourse163, Harbin Institute of Technology, instructor Li Zhijun) is public and lists 41 lessons, 12 accompanying experiments, a 3-5 hour weekly load, and an optional paid certificate; the visible archived term is 2020. The official experiment platform is Lanqiao's course 115, *Operating System Principles and Practice*, which provides nine browser-based Linux 0.11 lab units covering environment setup, OS boot, system calls, process tracing and statistics, kernel-stack context switching, semaphore implementation and use, address mapping and sharing, terminal control, and the proc file system. A local alternative is an Ubuntu/Linux host with a Linux 0.11 toolchain and the Bochs emulator, following public build notes; the course Bilibili playlist, Douban textbook pages, and @TonyWriting's Linux 0.11 Experiment repository are preserved below. Linux 0.11 is early production code (about 20,000 lines) rather than teaching code, so some lab sections require reading the source around non-essential historical quirks.

## Study Plan

### Week 1: What an operating system is and how it boots

- **Topic:** OS interfaces, boot process, BIOS, bootsect/setup/head, and protected mode.
- **Practice:** Complete the Lanqiao "熟悉实验环境" and "操作系统的引导" experiments; modify `bootsect.s` to print a banner and inspect the boot image in Bochs.
- **Checkable output:** A bootable Linux 0.11 image printing the required message and a trace of the segment/mode transition.

### Week 2: System calls and process basics

- **Topic:** User/kernel separation, `int 0x80`, syscall table, and process creation.
- **Practice:** Complete the "系统调用" experiment. Implement `iam()` to store a name in the kernel and `whoami()` to read it back into a user buffer.
- **Checkable output:** A user program verifies that the retrieved name matches the input and both return values report the number of characters copied. Record the modified kernel files and test output.

### Week 3: CPU management and process scheduling

- **Topic:** Multiprocess images, `fork`, `schedule()`, time slices, and priority.
- **Practice:** Complete the "进程运行轨迹的跟踪与统计" experiment: log process state changes and analyze the trace.
- **Checkable output:** A trace log with state transitions and a summary of scheduling behavior under different workloads.

### Week 4: Kernel threads and context switching

- **Topic:** Thread/process distinction, kernel stacks, TSS, `switch_to`, and scheduling.
- **Practice:** Complete the "基于内核栈切换的进程切换" experiment and compare it with the original Linux 0.11 switch.
- **Checkable output:** Working kernel-stack-based switch demonstrated by two processes that alternate output without corrupting state.

### Week 5: Synchronization and deadlock

- **Topic:** Semaphores, critical sections, sleep/wakeup, race conditions, and deadlock.
- **Practice:** Complete the semaphore implementation and application experiment on Linux 0.11. Test producer-consumer interleavings.
- **Checkable output:** Stress-test log showing bounded buffer invariants hold and a written explanation of where interrupts/locks protect state.

### Week 6: Memory management

- **Topic:** Segmentation, paging, page tables, address translation, and memory sharing.
- **Practice:** Complete the "地址映射与共享" experiment and map a shared memory region between processes.
- **Checkable output:** Address-translation worksheet and a test showing shared data visible in both processes with protection intact.

### Week 7: Device drivers and terminal control

- **Topic:** I/O ports, keyboard/display, interrupt handling, and tty buffering.
- **Practice:** Modify terminal handling so F12 toggles whether the terminal replaces letters in application output.
- **Checkable output:** In the same directory, run the same `ls` command three times. Record normal output, then press F12 and verify that letters display as `*`. Press F12 again and verify that the output matches the first run.

### Week 8: File systems and proc

- **Topic:** Block devices, inode/directory structures, buffer cache, and proc pseudo-files.
- **Practice:** In the "proc 文件系统的实现" experiment, implement `/proc/psinfo` in Linux 0.11.
- **Checkable output:** Run `cat /proc/psinfo` from user space and verify the PID and state of every current process. Keep a self-designed review of the nine experiments.

## Projects and Practice

### Official experiment platform (Lanqiao course 115)

The nine experiments are guided Linux 0.11 tasks on the Lanqiao platform (browser-accessible Linux environment). Some platform features or SSH access may require a Lanqiao account or paid membership; local reproduction on Ubuntu with Bochs is possible using public build notes, but should be labeled as a local adaptation of the official tasks.

- **Experiment 1, Environment setup:** Inspect the Linux 0.11 workspace, build the unmodified system, and verify that the supplied environment boots it. Check the toolchain and emulator configuration if the baseline fails.
- **Experiment 2, OS boot:** Steps: edit `bootsect.s`, assemble/link, and boot in Bochs. Check: the expected boot banner appears and the system reaches the target state. Pitfalls: as86 syntax, trailing newline requirements, wrong image offsets, and Bochs config errors.
- **Experiment 3, System calls:** Register both syscall numbers and rebuild the kernel. Implement `iam()` to store a name in the kernel and `whoami()` to read it back into a user buffer. In a user program, verify that the retrieved name matches the input and both return values report the number of characters copied. Also check that a name longer than 23 characters or a buffer that is too small produces a return value of `-1` and sets `errno` to `EINVAL`. Keep the user and kernel headers in sync and respect the user buffer bounds.
- **Experiment 4, Process trace and statistics:** Steps: instrument process state transitions, run a multi-process workload, and analyze the log. Check: trace captures runnable/blocked/running states and statistics match observed behavior. Pitfalls: logging inside interrupt-sensitive code without protecting output.
- **Experiment 5, Kernel-stack process switch:** Steps: rewrite switch logic using kernel stacks, update TSS/stack setup, and test two alternating processes. Check: output alternates and gdb/serial trace shows correct stack contents. Pitfalls: wrong stack layout, clobbered registers, and incorrect user return frame.
- **Experiment 6, Semaphore implementation and application:** Implement semaphores and use them to synchronize a bounded producer-consumer buffer. Check for correct blocking and wakeups when the buffer is full or empty. Watch for lost wakeups and concurrent updates to the semaphore count.
- **Experiment 7, Address mapping and sharing:** Steps: inspect page tables, add a shared mapping, and verify read/write visibility and protection. Check: both processes observe shared writes and invalid addresses fault. Pitfalls: wrong page-table flags, not flushing/updating mappings, and confusion between linear and physical addresses.
- **Experiment 8, Terminal control:** Trace keyboard interrupts and tty queues, then make F12 switch letter replacement on and off. In the same directory, run the same `ls` command three times. Record normal output, press F12 and verify that letters display as `*`, then press F12 again and verify that the output matches the first run. Pitfalls: race conditions between interrupt and read paths and mishandling control characters.
- **Experiment 9, proc file system:** Implement `/proc/psinfo` and route reads to the proc handler. Run `cat /proc/psinfo` from user space and verify the PID and state of every current process against the kernel's process table. Check buffer bounds and advance the offset on partial reads.
### Self-designed practice

- **Self-designed synthesis and review:** Re-run the earlier experiments from a clean workspace and record build/run procedures. Check: each experiment's expected output is reproducible. Pitfalls: mixing per-experiment patches; keep a clean baseline and document each patch.

## Course Resources

- Course Website: <https://www.icourse163.org/course/HIT-1002531008>
- Course Videos: <https://www.bilibili.com/video/BV19r4y1b7Aw/?p=1>
- Course Textbook 1: [Complete Annotation of Linux Kernel](https://book.douban.com/subject/1231236//)
- Course Textbook 2: [Operating System Principles, Implementation, and Practice](https://book.douban.com/subject/30391722/)
- Course Assignments: <https://www.lanqiao.cn/courses/115>

## Complementary Resources

@TonyWriting compiled notes and implementations for eight assignments in the separate collection [TonyWriting/Linux0.11](https://github.com/TonyWriting/Linux0.11).
