# NJU OS: Operating System Design and Implementation

## Course Introduction

- **University**: Nanjing University
- **Prerequisites**: Computer Architecture + Solid C programming skills
- **Programming Language**: C
- **Course Difficulty**: 🌟🌟🌟🌟
- **Estimated Study Time**: 150 hours

Yanyan Jiang's Nanjing University operating systems course uses nine 2026 MiniLabs to teach concurrency, virtualization, and persistence.

### Overview

Checked on 2026-12-23. The latest publicly available edition is Spring 2026 at jyywiki.cn/OS/2026/ (Yanyan Jiang; Tuesday/Thursday lectures; final exam 50%, midterm 10%, labs 40%; final exam 2026-07-02; lab hard deadline 2026-07-31). The 2026 lab list is M1 labyrinth, M2 pstree, M3 sperf, M4 crepl, M5 mymalloc, M6 gpt.c, M7 httpd, M8 fsrecov, and M9 libkvdb; the companion framework repository is `https://git.nju.edu.cn/jyy/os2026.git`. The Online Judge and submission tokens are limited to enrolled Nanjing University students, though the framework and tests can be run locally. The 2022 archive lists M1-M5 and L0-L4 (including pstree, libco, sperf, crepl, frecov, amgame, pmm, kmt, uproc, and vfs). The 2026 lab guide specifies an Ubuntu 22.04 x86-64 container with GCC 11.4.0, binutils 2.38, GNU Make 4.3, 4 GB memory, and `SYS_PTRACE`; the course also states an AIGC policy for lab work. Course pages, video archives, references, and OSTEP links are public.

## Study Plan

### Week 1: OS overview and application/hardware views

- **Topic:** Programs as state machines, OS objects, interrupts, and the hardware/software boundary.
- **Practice:** Follow lectures 1-4 and trace a small program's system calls with `strace`; prepare the Linux programming environment.
- **Checkable output:** A state-machine diagram of a file-I/O program and an `strace` log annotated with syscall entry/return points.

### Week 2: Processes, address spaces, and early MiniLabs

- **Topic:** Processes, fork/exec, virtual address space, and process inspection.
- **Practice:** In M1 labyrinth, load and validate a map, display the player position, and save successful moves to the map file. Complete M2 pstree and test both locally on the 2026 framework.
- **Checkable output:** For M1, rerun the display command to see the new position after a successful move and verify that moving into a wall returns status `1`. For M2, use the system `pstree` as a reference when checking parent-child relationships.

### Week 3: C libraries, linking, and loading

- **Topic:** libc, dynamic linking, ELF loading, and runtime relocation.
- **Practice:** Use [M3 sperf](https://jyywiki.cn/OS/2026/labs/M3.md) to launch a single-threaded command with `sperf COMMAND [ARG]...` and profile its system calls. In [M4 crepl](https://jyywiki.cn/OS/2026/labs/M4.md), compile single-line function definitions and load them into the same process. Use `readelf` and `nm` to inspect ELF sections and symbols.
- **Checkable output:** Capture M3 stdout through a pipe. Check that each report lists the top five system calls by share of syscall time, ends with 80 NUL bytes, and is flushed. Check for about 10 reports per second during continuous system calls. In M4, check that later functions and expressions can call earlier functions. Print each expression result immediately and flush stdout. Feed invalid input and verify that the REPL reports an error and continues without crashing. Explain the loaded program's mappings in a short ELF/linking walkthrough.

### Week 4: Concurrency and mutual exclusion

- **Topic:** Multithreaded programming, atomic instructions, locks, and allocator concurrency.
- **Practice:** Complete M5 mymalloc with a thread-safe allocator; stress-test with concurrent allocation workloads.
- **Checkable output:** Passing M5 correctness tests, allocation/free sanity checks, and stress-test results without corruption.

### Week 5: Synchronization

- **Topic:** Condition variables, semaphores, locks, and blocked-wakeup reasoning.
- **Practice:** Follow the [M6 gpt.c handout](https://jyywiki.cn/OS/2026/labs/M6.md). Manually download `gpt2_124M.bin` into the lab directory and parallelize the supplied serial GPT-2 inference code. Reproduce the synchronization exercises from lectures 15–16.
- **Checkable output:** For the same inputs, compare the serial and parallel output tokens one by one. Exclude model loading from timing and measure multiple inference rounds at different processor counts to verify near-linear speedup over the serial version. Include a short proof sketch of the synchronization invariant.

### Week 6: Concurrency bugs, parallelism, and async I/O

- **Topic:** Races, deadlocks, parallel data structures, event loops, and HTTP serving.
- **Practice:** Follow the [M7 httpd handout](https://jyywiki.cn/OS/2026/labs/M7.md) and have `GET /cgi-bin/…` execute the requested CGI program. Process incoming requests in parallel, with at most four requests at a time.
- **Checkable output:** Verify the CGI response body and status codes, including 404 for an invalid path or missing script and 500 for execution failure. Overlap five requests, sending a slow request first and letting a faster one finish ahead of it. Check the concurrency limit and verify that logs appear on stdout in arrival order and flush each entry. Include a note on blocking vs event-driven design.

### Week 7: Persistence, devices, and file-system API

- **Topic:** Device drivers, disks, file-system APIs, and the FAT32 on-disk layout.
- **Practice:** Complete [M8 fsrecov](https://jyywiki.cn/OS/2026/labs/M8.md) by recovering BMP files from a quick-formatted FAT32 image.
- **Checkable output:** One output line per recovered file, with SHA-1 followed by the filename. Both the SHA-1 and filename match the expected values.

### Week 8: File-system implementation, security, and review

- **Topic:** File-system implementation, databases, isolation/containers, and course synthesis.
- **Practice:** Complete M9 libkvdb and review the 2022 archive labs/slides for additional practice.
- **Checkable output:** Passing M9 tests, a final review sheet mapping every lab to its OS concept, and cleanup of build artifacts.

## Projects and Practice

### Official Spring 2026 labs

All nine labs use the same Git workbench. If you edit the Makefile, keep Git tracking enabled for submission checks. Git history does not count toward the grade. Grading uses the code that `make` saves in `.shadow`. Self-learners cannot submit to the NJU Online Judge, but local test kits are available. Follow the course AIGC policy: AI may help with non-OS parts, while system-call interfaces and debugging observations must be done and understood independently.

- **M1 labyrinth:** Load and validate the rectangular map, including its size and whether all walkable cells are connected. Use `labyrinth -m map.txt -p 0` to print a fresh map before player 0 is placed. The first `labyrinth -m map.txt -p 0 --move right` call places player 0 in the first empty cell and does not move it right; it returns status `0` and saves the updated map. Rerun the display command to verify the saved position. On a later call, moving into a wall or another player must return status `1` and leave the map unchanged. Check disconnected maps as well. Pitfalls: accepting oversized maps or keeping player positions only in memory between invocations.
- **M2 pstree:** Read process information, build the tree, and choose any tree layout. Compare parent-child relationships for known test processes with the system `pstree`, allowing slight differences in the process list. Verify that `-p` shows each PID, `-n` sorts direct children by ascending PID, and `-V` prints version information.
- **M3 sperf:** Implement `sperf COMMAND [ARG]...`. Resolve the command through `PATH` unless it is an absolute path, pass the supplied arguments, and profile the launched program's system calls. Each report lists the top five system calls by share of syscall time, with each lowercase name listed once as `name (XX%)`. End each report with 80 NUL bytes and flush stdout. Pipe stdout to a local checker and verify that reports arrive while the target runs, at about 10 reports per second during continuous system calls. Exit when the target exits.
- **M4 crepl:** Read one line at a time from stdin. Compile each function definition with GCC and load it into the same process. Keep definitions available so later functions and expressions can call earlier functions. Evaluate integer expressions in the REPL process, print each expression result immediately, and flush stdout. For a two-line check, enter `int twice(int x) { return x * 2; }` on the first line and `twice(21)` on the second. With stdout piped, check that the result `42` arrives before sending EOF. Then enter `1 +` and check that crepl reports an error without crashing and can still evaluate `twice(21)`.
- **M5 mymalloc:** Steps: implement a thread-safe allocator with alignment, reuse, and safe metadata. Check: correctness/stress tests pass and memory is not corrupted. Pitfalls: free-list races, alignment errors, and coalescing bugs.
- **M6 gpt.c:** Manually download `gpt2_124M.bin` into the lab directory and parallelize the supplied serial GPT-2 inference code. For identical inputs, compare the output tokens from both versions one by one. The sequences must match exactly and contain 10 tokens including the input. Exclude model loading and time the same workload over multiple inference rounds. Verify near-linear speedup over the serial version, approaching k-fold on k processors.
- **M7 httpd:** For `GET /cgi-bin/…`, execute the CGI program with `REQUEST_METHOD` and `QUERY_STRING` set and return its output as the HTTP response. Verify the CGI response body and status codes, including a status from the program such as 403. Return 404 for an invalid path or missing script and 500 for execution failure. Overlap five requests and confirm that the server executes at most four requests at a time. Send a slow request first and let a faster one finish ahead of it. Use `log_request` to write each path and its actual status to stdout in arrival order, and call `fflush` to flush each entry.
- **M8 fsrecov:** Recover complete BMP files from a quick-formatted FAT32 disk image. Compute each recovered file’s SHA-1 with `sha1sum` and write to standard output one line per file, with the checksum first and the filename second. Verify that both the SHA-1 and filename match the reference output. Check file boundaries and filenames when a line differs.
- **M9 libkvdb:** Steps: implement the key-value persistence layer required by the lab, handling records and recovery. Check: supplied read/write/recovery tests pass. Pitfalls: torn writes, stale indexes, and resource leaks.

## Course Resources

- Course Website: [Spring 2026 (latest public edition)](https://jyywiki.cn/OS/2026/), [2022 archive](https://jyywiki.cn/OS/2022/index.html)
- Course Videos: [2026 recordings](https://space.bilibili.com/202224425/lists/7587348), [2022 playlist](https://space.bilibili.com/202224425/channel/collectiondetail?sid=192498)
- Course Textbook: [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/)
- Course Assignments: [2026 lab guide and assignment list](https://jyywiki.cn/OS/2026/labs/Labs.md)

## Resource Summary

As per Professor Jiang's request, the author's assignment implementations are not open-sourced.
