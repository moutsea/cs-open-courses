# MIT 6.S081: Operating System Engineering

## Descriptions

- Offered by: MIT
- Prerequisites: Computer Architecture + Solid C Programming Skills + RISC-V Assembly
- Programming Languages: C, RISC-V
- Difficulty: 🌟🌟🌟🌟🌟
- Class Hour: 150 hours

MIT 6.1810, formerly 6.S081, teaches operating systems through xv6 on RISC-V, with public labs on system calls, page tables, locks, and file systems.

### Overview

Checked on 2026-12-21. The course has been numbered 6.1810 since Fall 2022. The current Fall 2026 offering (in-person lectures, midterm 2026-10-28, final 2026-12-16) lists nine labs: util, syscall, pgtbl, traps, cow, lock, net, fs, and mmap, plus 23 homeworks. The Fall 2025 archive remains online, and the Fall 2021 6.S081 archive preserves the earlier 10-lab sequence (including the thread lab) together with the 2021 xv6 book rev2 PDF and the Chinese lecture-translation resources below. Tools are RISC-V QEMU 7.2+, GDB 8.3+, RISC-V GCC/binutils, and make; Windows users are directed to WSL 2 or a Linux VM. The course site, lab handouts, xv6 source/book, and past quizzes are public, while Piazza, Gradescope submissions, and in-person exams require MIT access.

## Study Plan

### Week 1: OS overview, C, and xv6 setup

- **Topic:** System calls, processes, kernel/user separation, RISC-V calling convention, and xv6 build.
- **Practice:** Follow the [Fall 2026 util handout](https://pdos.csail.mit.edu/6.1810/2026/labs/util.html). Run `git clone git://g.csail.mit.edu/xv6-labs-2026`, `cd xv6-labs-2026`, and `git checkout util`. Boot xv6 and finish Lab util.
- **Checkable output:** A boot log from `make qemu` and Lab util passing `make grade` in the host shell with a one-page explanation of file descriptor/process flow.

### Week 2: System calls and traps

- **Topic:** Trapframes, `ecall`, kernel entry, syscall dispatch, and return to user space.
- **Practice:** Run `git checkout syscall` and `make clean`, then complete the Fall 2026 sandbox exercises. Follow one system call from its user stub through `usys.S` into the kernel handler.
- **Checkable output:** Lab syscall passing tests plus a trace diagram of register/trapframe handoff.

### Week 3: Page tables and address spaces

- **Topic:** Sv39 page tables, kernel direct map, user page tables, and `copyout`/`copyin`.
- **Practice:** Complete Lab pgtbl: inspect page-table entries and implement the required page-table features.
- **Checkable output:** Lab pgtbl tests passing and a page-table walk for a user virtual address with physical address calculation.

### Week 4: Traps and interrupts

- **Topic:** Trampoline, usertrap/kerneltrap, timer interrupts, and context saving.
- **Practice:** Complete Lab traps: save/restore state and handle kernel/user trap paths; test edge cases.
- **Checkable output:** Lab traps tests passing with a written checklist of saved registers and trapframe layout.

### Week 5: Page faults and copy-on-write

- **Topic:** Lazy allocation, fault handling, reference counts, and COW fork.
- **Practice:** Complete Lab cow: track physical page references, copy on write, and free pages correctly.
- **Checkable output:** Lab cow tests passing under repeated runs and a reference-count trace for one fork/write/exit cycle.

### Week 6: Locking and multiprocessor scalability

- **Topic:** Spinlocks, sleep/wakeup, lost wakeups, per-CPU data, and contention.
- **Practice:** Complete Lab lock: give the allocator per-CPU free lists and implement a writer-priority read-write spinlock in the kernel.
- **Checkable output:** Pass `kalloctest`, `rwlktest`, and `usertests -q`. Compare the allocator lock contention counts from `kalloctest` before and after the change.

### Week 7: Networking and device drivers

- **Topic:** PCI, MMIO, DMA descriptor rings, and interrupts on the QEMU-emulated Tulip (DEC 21143) NIC.
- **Practice:** Run `git checkout net` and `make clean`, then complete the Tulip driver and UDP receive path.
- **Checkable output:** Lab net tests passing and a ring-buffer diagram showing producer/consumer indices.

### Week 8: File systems, mmap, and review

- **Topic:** Inodes, logging, buffer cache, directory links, and memory-mapped files.
- **Practice:** Complete Labs fs and mmap; review past quizzes under time limits.
- **Checkable output:** Labs fs/mmap passing `make grade`, plus corrected past-quiz answers and a summary of crash-consistency rules.

## Projects and Practice

### Official Fall 2026 labs

Lab handouts and test frameworks are public. To submit, run `make zipball` and upload `lab.zip` to the matching Gradescope assignment with an MIT account. Piazza is restricted to MIT. For each lab, check out the branch named in the handout from `xv6-labs-2026`. Run `make grade` or the lab-specific test command, then explain the invariants and failure cases.

- **Lab util:** Steps: implement `sleep`, `sixfive`, `memdump`, and `find`, including `find -exec`. Check: all lab tests pass without zombies or descriptor leaks. Pitfalls: not closing unused pipe ends and failing to wait for children.
- **Lab syscall:** Steps: implement `interpose` for the `sandbox` program, including pathname exceptions for masked `open` and `exec` calls. Check: the sandbox tests in `make grade` pass. Pitfalls: losing the mask or allowed pathname across `fork`, or allowing a different pathname.
- **Lab pgtbl:** Steps: inspect page tables, print page-table entries, and implement the required page-table mappings/checks. Check: lab tests pass and entries show expected permissions. Pitfalls: wrong PTE flags and forgetting the kernel's direct map.
- **Lab traps:** Steps: inspect trapframe assembly, save/restore all required registers, and handle kernel/user traps. Check: tests pass for user/kernel trap paths and alarm handling. Pitfalls: clobbering registers across traps and returning to the wrong privilege mode.
- **Lab cow:** Steps: add reference counts for physical pages, modify fork to share pages read-only, copy on write fault, and free correctly. Check: cow tests pass and memory does not run out. Pitfalls: double-freeing pages and mishandling write faults on pages with refcount 1.
- **Lab lock:** Give the allocator per-CPU free lists and borrow pages from another CPU when the local list is empty. Implement a writer-priority read-write spinlock that blocks new readers while a writer is waiting. Check for lower contention with `kalloctest`, test the spinlock with `rwlktest`, and pass `usertests -q`.
- **Lab net:** Steps: initialize the Tulip NIC in `kernel/tulip.c`, implement transmit and receive with DMA descriptor rings and interrupts, and complete UDP receive. Check: run the host `nettest.py` and xv6 `nettest` as specified in the handout, then run `make grade`. Pitfalls: reusing a buffer before the NIC releases its descriptor, or mishandling ring wrap-around.
- **Lab fs:** Add doubly-indirect block addressing for large files and implement symbolic links. Check that `bigfile` writes 65803 blocks, then run `symlinktest` and `usertests -q`. Check that truncation frees both levels of indirect blocks and that opening a link detects cycles.
- **Lab mmap:** Steps: add VMA tracking, page-fault mapping, file-backed pages, and `munmap` cleanup. Check: mmap tests pass including protection bits and file writeback. Pitfalls: page-table/TLB cleanup, reference leaks, and incorrect offsets.

### Historical 6.S081 2021 archive

The Fall 2021 6.S081 archive includes an additional Lab thread (user-level threads), and its labs pair with the 2021 xv6 book rev2 PDF. Use one archive's labs and book together rather than mixing Fall 2026 and 2021 instructions.

## Course Resources

- Course Website: [MIT 6.1810 Fall 2026](https://pdos.csail.mit.edu/6.1810/), [Fall 2026 schedule](https://pdos.csail.mit.edu/6.1810/2026/schedule.html), [Fall 2026 tools](https://pdos.csail.mit.edu/6.1810/2026/tools.html)
- Course Website Archives: [MIT 6.1810 Fall 2025 archive](https://pdos.csail.mit.edu/6.1810/2025/), [Fall 2025 schedule](https://pdos.csail.mit.edu/6.1810/2025/schedule.html), [MIT 6.S081 2021 archive](https://pdos.csail.mit.edu/6.828/2021/schedule.html)
- Lecture Videos: <https://www.youtube.com/watch?v=L6YqHxYHa7A>, videos for each lecture can be found on the course website.
- Translated documentation (Chinese) of Lecture videos: <https://mit-public-courses-cn-translatio.gitbook.io/mit6-s081/>
- Text Book: [xv6 book (2021 edition)](https://pdos.csail.mit.edu/6.828/2021/xv6/book-riscv-rev2.pdf); current Fall 2026 xv6 book: <https://mit-pdos.github.io/xv6-riscv-book/>; xv6 source: <https://github.com/mit-pdos/xv6-riscv>
- Assignments: see the [Fall 2026 schedule](https://pdos.csail.mit.edu/6.1810/2026/schedule.html) or the [Fall 2025 lab archive](https://pdos.csail.mit.edu/6.1810/2025/schedule.html); the historical 2021 6.S081 labs remain available in the 2021 archive.

## xv6 Resources

- [Detailed Explanation of xv6](https://space.bilibili.com/1040264970/)
- [xv6 Documentation (Chinese)](https://th0ar.gitbooks.io/xv6-chinese/content/index.html)
- [line-by-line walk-through of key xv6 source codes](https://www.youtube.com/playlist?list=PLbtzT1TYeoMhTPzyTZboW_j7TPAnjv9XB)
- [Text Book Translation xv6-riscv-book-zh-cn](https://blog.betteryuan.top/archives/xv6-riscv-book-zh-cn)
- [Text Book Translation SRC xv6-riscv-book-zh-cn](https://github.com/HelloYJohn/xv6-riscv-book-zh-cn)

## Complementary Resources

The resources used and assignments implemented by @PKUFlyingPig are in [PKUFlyingPig/MIT6.S081-2020fall - GitHub][github_pkuflyingpig].

Use @[KuangjuX][KuangjuX]’s [xv6-riscv lab solutions][solution_kuangjux] after working through the historical labs to check your implementation. Read [the Rust port of xv6][xv6-rust] alongside the C version to compare how the two languages organize the same kernel. Follow the Fall 2026 handouts for that offering’s labs.

[github_pkuflyingpig]: https://github.com/PKUFlyingPig/MIT6.S081-2020fall
[KuangjuX]: https://github.com/KuangjuX
[solution_kuangjux]: https://github.com/KuangjuX/xv6-riscv-solution
[xv6-rust]: https://github.com/Ko-oK-OS/xv6-rust

### Some Blogs for References

- [doraemonzzz](http://doraemonzzz.com/tags/6-S081/)
- [Xiao Fan (樊潇)](https://fanxiao.tech/posts/2021-03-02-mit-6s081-notes/)
- [Miigon's blog](https://blog.miigon.net/categories/mit6-s081/)
- [Zhou Fang](https://walkerzf.github.io/categories/6-S081/index.html)
- [Yichun's Blog](https://www.yichuny.page/tags/Operating%20System)
- [解析Ta](https://blog.csdn.net/u013577996/article/details/108679997)
- [PKUFlyingPig](https://github.com/PKUFlyingPig/MIT6.S081-2020fall)
- [星遥见](https://www.cnblogs.com/weijunji/tag/XV6/)
- [tzyt 的博客](https://ttzytt.com/tags/xv6/)
