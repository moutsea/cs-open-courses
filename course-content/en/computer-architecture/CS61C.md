# CS61C: Great Ideas in Computer Architecture

## Descriptions

- Offered by: UC Berkeley
- Prerequisites: CS61A, CS61B
- Programming Languages: C
- Difficulty: 🌟🌟🌟🌟
- Class Hour: 100 hours

Berkeley CS61C connects C programs to RISC-V hardware through assembly, Logisim CPU design, caches, virtual memory, and parallelism projects.

### Overview

Checked on 2026-12-23. <https://cs61c.org/> now serves the Fall 2026 offering (Dan Garcia; in-person lectures and exams; bCourses recordings require Berkeley access), while Summer 2026 remains available as an archive. The Fall 2026 calendar lists Labs 0-8 (Lab 8 is optional) and Projects 1-3: snek in C, CS61Classify in RISC-V assembly, and CS61CPU in Logisim; optional Lab 8/Project 4 is 61kaChow, following the Fall 2025 assignment. Starter repositories are on GitHub under `61c-teach`, with submissions through Gradar/Gradescope restricted to enrolled students. The public Summer 2020 and Fall 2020 recordings and backup materials remain linked below. The official prerequisites are CS61A and CS61B; complete [CS61B](../data-structures-algorithms/CS61B.md) before the C and assembly work. For comparison, [Nand2Tetris](https://github.com/PKUFlyingPig/cs-self-learning/blob/master/docs/%E4%BD%93%E7%B3%BB%E7%BB%93%E6%9E%84/N2T.md) covers a smaller computer from first principles, while CS61C moves faster and deeper into pipelining, caches, virtual memory, and concurrency.

## Study Plan

### Week 1: C, pointers, and memory

- **Topic:** Compilation, C types, pointers, arrays, strings, structs, dynamic memory, and debugging.
- **Practice:** Complete Lab 0-2 style exercises and run AddressSanitizer or Valgrind on a small program. For graded submission, follow the Project 1 setup below and confirm recording before editing. For self-study, work through the starter tasks locally.
- **Checkable output:** A C snake game with tests for game-state updates, valgrind/ASan clean run, and a one-page debugging log.

### Week 2: RISC-V assembly and calling convention

- **Topic:** Registers, load/store, branches, procedures, stack frames, and the Venus simulator.
- **Practice:** Hand-translate small C functions to RISC-V, run them in Venus, and inspect register/memory state.
- **Checkable output:** Working assembly functions with register traces and custom tests covering negative and boundary values.

### Week 3: Instruction formats and translation

- **Topic:** RISC-V instruction formats, immediates, assembler/linker/loader, and Project 2 classification pipeline.
- **Practice:** Encode/decode instructions by hand; build and test the RISC-V digit-classification project in stages.
- **Checkable output:** Passing Part A/B tests for CS61Classify and a table showing how each instruction format is encoded.

### Week 4: Digital logic and datapath

- **Topic:** Boolean algebra, combinational blocks, state elements, and single-cycle datapath.
- **Practice:** Complete Lab 5 (Logisim) and wire fetch/decode/execute components for Project 3 Part A.
- **Checkable output:** Logisim circuit passing the provided smoke tests, with a datapath diagram and control-signal notes.

### Week 5: Pipelining and CPU completion

- **Topic:** Pipeline stages, hazards, forwarding, stalls, and CPU control.
- **Practice:** Extend the Logisim CPU for Project 3 Part B and test short RISC-V programs.
- **Checkable output:** Project 3 tests passing on the simulator, plus a written hazard trace for one load-use and one branch case.

### Week 6: Caches and the memory hierarchy

- **Topic:** Locality, cache organization, miss classification, AMAT, and virtual memory/TLB.
- **Practice:** Work through [Discussion 10 (Caches)](https://cs61c.org/fa26/discussions/disc10/) and [Discussion 13 (Virtual Memory)](https://cs61c.org/fa26/discussions/disc13/). Hand-simulate a short memory-access trace.
- **Checkable output:** Cache simulation table with hit/miss counts, AMAT calculation, and address-translation walkthrough.

### Week 7: Parallelism and data-level speedup

- **Topic:** Multithreading, OpenMP, SIMD, Amdahl's law, and bottleneck analysis.
- **Practice:** Parallelize a matrix workload and compare scalar, OpenMP, and SIMD implementations; optionally attempt 61kaChow.
- **Checkable output:** Timing table with speedup and correctness checks across thread counts, plus a note on memory bandwidth limits.

### Week 8: Integration and review

- **Topic:** Warehouse-scale computing, full-system tradeoffs, past-exam practice, and project polish.
- **Practice:** Review one past exam under time limits, rerun all project tests, and fix the weakest topic.
- **Checkable output:** Corrected exam attempt and a checklist showing all labs/projects pass with cleaned repositories.

## Projects and Practice

### Official Fall 2026 projects and labs

- **Project 1, snek (due 2026-09-20):** [Official Project 1 instructions](https://cs61c.org/fa26/projects/proj1/). **Local self-study:** Use the public starter repository locally and run the supplied and custom tests without submitting. **Graded submission:** Set up a CS61C instructional account and Hive access using [Lab 0](https://cs61c.org/fa26/labs/lab00/#exercise-3-instructional-accounts-and-servers-hive-machines), including the campus VPN. Connect to Hive with VS Code Remote-SSH, open the starter repository there, and install Provenance Recorder in the remote session. Before your first edit, confirm the status bar shows `Provenance: recording` and keep recording in every work session. Implement the `game_t`/`snake_t` functions in `snake.c` and `game.c` and add cases to `custom_tests.c`. Pass the supplied and custom edge-case tests. Submit to Gradescope with both the `.provenance/` log directory and `.provenance-manifest`. A missing log costs 100 points. Check for memory leaks, out-of-bounds movement, and changes outside the allowed files.
- **Project 2, CS61Classify (Part A due 2026-09-25; Part B due 2026-10-08):** Steps: download the Venus tool with `bash test.sh download_tools`, mount the local project in Venus, implement the Part A RISC-V routines, then complete Part B and test with the supplied scripts. Check: both parts pass the provided tests and handle files/heap correctly. Pitfalls: violating the RISC-V calling convention, clobbering callee-saved registers, misusing heap pointers, and overlooking signed/unsigned comparisons.
- **Project 3, CS61CPU (Part A due 2026-10-21; Part B due 2026-11-20):** Steps: pull the starter repo, run `bash test.sh download_tools`, open Logisim Evolution with `java -jar tools/logisim-evolution.jar`, build the CPU incrementally, and test each instruction group. Check: the provided part tests pass and the CPU executes real RISC-V instructions. Pitfalls: clock/wiring errors in Logisim, missing sign extension, wrong control signals for stores/branches, and debugging only in the GUI without saving a working checkpoint.
- **Optional Lab 8 / Project 4, 61kaChow:** Follows the Fall 2025 assignment and is optional in Fall 2026; read Ed and the current lab page before attempting it. Check: current-page tests pass; do not mix Fall 2025 and Fall 2026 specs.
- **Labs 0-8:** Lab 0 setup; Lab 1 C; Lab 2 C debugging; Lab 3 RISC-V/Venus; Lab 4 calling convention; Lab 5 Logisim; Lab 6 CPU/pipelining; Lab 7 parallelism; Lab 8 optional project. Complete each lab's exercises before its corresponding project; use the course common-errors page when tests fail.

## Course Resources

- Course Website: [Fall 2026 current offering](https://cs61c.org/), [Summer 2026 archive](https://cs61c.org/su26/)
- Course Website (Backup): [Fall 2024 Wayback Machine](https://web.archive.org/web/20241219154359/https://cs61c.org/fa24/), [Fall 2020 Wayback Machine](https://web.archive.org/web/20220120134001/https://inst.eecs.berkeley.edu/~cs61c/fa20/), [Fall 2020 backup](https://www.learncs.site/docs/curriculum-resource/cs61c/syllabus)
- Recordings: [Su20-Bilibili](https://www.bilibili.com/video/BV1fC4y147iZ/?share_source=copy_web&vd_source=7c3823b46a52fbbef42b79e01d55c300), [Su20-Youtube](https://youtube.com/playlist?list=PLDoI-XvXO0aqgoMQvogzmf7CKiSMSUS3M&si=62aaH5a_PMGrAT2Y), [Fa20-Bilibili](https://www.bilibili.com/video/BV17b42177VG/?share_source=copy_web&vd_source=7c3823b46a52fbbef42b79e01d55c300), [Fa20-Youtube](https://youtube.com/playlist?list=PL0j-r-omG7i0-mnsxN5T4UcVS1Di0isqf&si=CG1EjQiPcw7r7Vs4)
- Assignments: [Summer 2026 calendar, labs, and projects](https://cs61c.org/su26/), [Fall 2026 calendar](https://cs61c.org/fa26/), [Fall 2020 backup](https://github.com/InsideEmpire/CS61C-Assignment#)

## Personal Resources

The resources and assignments prepared by @PKUFlyingPig are maintained in [PKUFlyingPig/CS61C-summer20 - GitHub](https://github.com/PKUFlyingPig/CS61C-summer20).

The resources and assignments prepared by @InsideEmpire are maintained in [@InsideEmpire/CS61C-fall20 - GitHub](https://github.com/InsideEmpire/CS61C-PathwayToSuccess).

The resources and assignments prepared by @RisingUppercut are maintained in [@RisingUppercut/CS61C-fall24 - GitHub](https://github.com/RisingUppercut/CS61C_2024_Fall).
