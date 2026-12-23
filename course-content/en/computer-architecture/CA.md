# ETH: Computer Architecture

## Course Overview

- University: ETH Zurich
- Prerequisites: [DDCA](https://csdiy.wiki/%E4%BD%93%E7%B3%BB%E7%BB%93%E6%9E%84/DDCA/)
- Programming Language: C/C++, Verilog
- Difficulty Level: 🌟🌟🌟🌟
- Estimated Study Time: 70+ hours

ETH Zurich's Computer Architecture course pairs a MIPS-like pipelined processor and cycle-accurate C simulator with memory-system and PIM labs.

### Overview

Checked on 2026-12-21. The current offering is Fall 2026 (227-2210-00L), taught by Onur Mutlu with Konstantina Koliogeorgi, Konstantinos Kanellopoulos, and teaching assistants. The official description covers control/datapath design for a MIPS-like processor, pipelining and simple superscalar execution, and memory/storage systems; the laboratory reinforces theory with a register-transfer implementation in SystemVerilog and a cycle-accurate C simulator. The Fall 2026 lab page (last modified 2026-12-06) lists four labs plus a bonus lab on memory hierarchy, a real processing-in-memory architecture, memory request scheduling with Ramulator2, advanced virtual memory features, and hardware prefetching. Handouts, lab code, schedules, readings, and exams are public; Moodle submissions and Q&A forums require an ETH account. Fall 2025 and Fall 2022 archives remain online.

## Study Plan

### Week 1: ISA and performance foundations

- **Topic:** Instruction-set architecture, performance equations, Amdahl's law, and instruction mix analysis.
- **Practice:** Express a workload's CPI and speedup under several clock-rate and parallelism assumptions; compare with the Fall 2026 lecture notes.
- **Checkable output:** A worked performance model with assumptions, formulas, and a sensitivity plot for clock rate and CPI.

### Week 2: Single-cycle datapath and control

- **Topic:** Datapath components, control signals, and the execution of MIPS-like instructions.
- **Practice:** Trace add, load, store, and branch instructions through a single-cycle datapath and tabulate every control signal.
- **Checkable output:** A control-signal table and datapath diagram verified against a short hand-executed instruction sequence.

### Week 3: Pipelining and hazards

- **Topic:** Pipeline stages, structural/data/control hazards, forwarding, and stalls.
- **Practice:** Execute a small instruction stream with and without forwarding; count stall cycles and calculate speedup.
- **Checkable output:** Cycle-by-cycle pipeline table with hazard annotations and the resulting IPC calculation.

### Week 4: Superscalar and out-of-order execution

- **Topic:** Multiple-issue execution, register renaming, branch prediction, and exceptions.
- **Practice:** Compare in-order, scoreboarded, and out-of-order schedules for the same dependency graph.
- **Checkable output:** A scheduling table for each model with execution cycles, renamed registers, and the reason for each stall.

### Week 5: Caches, DRAM, and the memory hierarchy

- **Topic:** Cache organization, associativity, replacement, write policies, DRAM organization, and memory controllers.
- **Practice:** Simulate a small cache trace and compute hit rate, misses, and average memory access time; connect measurements to the memory-hierarchy lab.
- **Checkable output:** A cache simulation report with hit-rate table, AMAT calculation, and a short explanation of conflict and capacity misses.

### Week 6: Processing-in-memory and memory scheduling

- **Topic:** Near-data/PIM architectures, memory request scheduling, row-buffer locality, and Fairness/QoS tradeoffs.
- **Practice:** Read the Lab 2 handout for PIM. For Lab 3, implement FCFS, ATLAS, and BLISS in Ramulator2 and use FCFS and FRFCFS as baselines.
- **Checkable output:** Plots of instruction throughput and maximum slowdown for the four schedulers on the same workloads.

### Week 7: Virtual memory and prefetching

- **Topic:** Address translation, TLBs, page-table walks, huge pages, and hardware prefetchers.
- **Practice:** For Lab 4, implement page-size-aware L2 TLB replacement, LLC replacement that favors page-table entries, and DRAM-aware allocation that separates page-table and data pages. Use bonus Lab 5 for prefetching practice.
- **Checkable output:** Compare TLB hit rate, execution cycles, and IPC with the baseline. Break down DRAM row-buffer hit rates by page walks and ordinary data requests. For bonus Lab 5, use ChampSim to run all 14 traces. Compare GHB stride, system-aware, and your own prefetchers at full and limited bandwidth against the no-prefetch baseline at the same bandwidth. Plot per-trace IPC speedup and its geometric mean, then submit the prefetcher code and report.

### Week 8: Parallel systems and review

- **Topic:** Multicore processors, cache coherence, memory consistency, GPUs, interconnection networks, and data-intensive systems.
- **Practice:** Summarize coherence/consistency protocols on small examples and review readings; complete one past exam under time limits.
- **Checkable output:** A concept map linking coherence, consistency, and memory-system tradeoffs, plus a corrected past-exam attempt.

## Projects and Practice

### Official Fall 2026 labs

The Fall 2026 lab page links to public handouts and starter code where available. Some Lab 3 materials and traces are on Moodle, which also handles submissions and Q&A.

- **Lab 1, Memory Hierarchy (due 22.10):** Implement the L2 cache, DRAM timing, dirty-block writebacks at L1 and L2, and DRAM refresh in the supplied simulator. Use `make run` to check program output against the supplied baseline. In `report_writeback_refresh.pdf`, explain both mechanisms and report performance and cache hit and miss rates. Compare against runs with writebacks or refresh disabled. Cache configuration exploration is extra credit.
- **Lab 2, Programming a Real Processing-in-Memory Architecture (due 6.11):** Set up the UPMEM SDK and measure transfers between the host and MRAM using serial, parallel, and broadcast transfers. Plot bandwidth by transfer type, direction, size (1, 24, and 48 MB per DPU), and DPU count. Report peak bandwidth for 1 and 64 DPUs. Implement AXPY, verify results with 1–24 tasklets, and plot executed instructions per tasklet. Measure instruction counts for addition, subtraction, multiplication, and division across the six assigned data types. Implement vector reduction with a single tasklet, barrier tree, handshake tree, and mutex. Check results and compare instruction counts at 16 KB, 1 MB, and 16 MB across tasklet counts. Submit the source files organized by task and a single PDF report in one tarball, excluding compiled binaries.
- **Lab 3, Memory Request Scheduling (due 21.11):** In Ramulator2, implement FCFS in the setup exercise, then implement ATLAS and BLISS. Run the assigned workloads under these policies and the existing FRFCFS scheduler. Plot instruction throughput and maximum slowdown for ATLAS and BLISS against the FCFS and FRFCFS baselines.
- **Lab 4, Advanced Virtual Memory Features (due 04.12):** In the simulator, implement page-size-aware L2 TLB replacement that favors 2 MB pages, LLC replacement that prioritizes page-table entries, and DRAM-aware allocation that separates page-table and data pages. Compare TLB hit rate, execution cycles, and IPC with the baseline. Report DRAM row-buffer hit rates separately for page walks and ordinary data requests.
- **Bonus Lab 5, Hardware Data Prefetcher Design and Analysis (due 06.01):** Use ChampSim to run all 14 traces and plot baseline IPC at full bandwidth. Implement GHB stride, system-aware, and your own prefetchers. Evaluate all three at full and limited bandwidth against the no-prefetch baseline at the same bandwidth. Plot per-trace IPC speedup and its geometric mean for each bandwidth. Submit a single tarball with prefetcher code, configurations, and `report.pdf`. Exclude traces and build artifacts. Pitfalls: mixing bandwidth settings when computing speedup, or drawing conclusions from a single trace.

### Lecture programming practice

The lecture description also covers a SystemVerilog register-transfer MIPS-like pipeline and a cycle-accurate C simulator. If the Fall 2026 lab set focuses on memory systems, build a small pipelined datapath or C simulator as a self-designed exercise and label it as such; keep the lab handouts from one semester together.

## Course Resources

- Course Website: [Fall 2026 current offering](https://safari.ethz.ch/architecture/fall2026/doku.php?id=start), [Fall 2025 archive](https://safari.ethz.ch/architecture/fall2025/doku.php?id=start), [Fall 2022 archive](https://safari.ethz.ch/architecture/fall2022/doku.php?id=start)
- Course Videos: Official videos are available on the course website. A [2020 version is available on Bilibili](https://www.bilibili.com/video/BV1Vf4y1i7YG/?vd_source=77d47fcb2bac41ab4ad02f265b3273cf).
- Course Textbooks: No designated textbook; each lecture has an extensive bibliography for reading.
- Course Assignments: [Fall 2026 Labs](https://safari.ethz.ch/architecture/fall2026/doku.php?id=labs), [Fall 2025 Labs](https://safari.ethz.ch/architecture/fall2025/doku.php?id=labs)

## Resource Summary

Use the handouts and starter code from the same semester when working through the labs. The older recordings are useful for reviewing datapaths and pipelining. Check the selected semester’s handouts before starting an implementation.
