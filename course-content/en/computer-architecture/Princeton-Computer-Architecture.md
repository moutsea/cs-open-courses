# Princeton: Computer Architecture

## Descriptions

- Offered by: Princeton
- Prerequisites: Digital logic, data structures, and basic assembly language
- Programming Languages: Assembly
- Difficulty: 🌟🌟🌟🌟
- Class Hour: 50 hours

Princeton's Coursera architecture course traces microprocessors from ISA and microcode through pipelining, caches, and superscalar design.

### Overview

Checked on 2026-12-21. David Wentzlaff's Princeton computer architecture course on Coursera remains available; the course page states that all features are available for free and no certificate is offered. The modules cover instruction-set architecture and microcode, pipelining and hazards, caches and memory protection, superscalar and out-of-order execution, VLIW, branch prediction, and multicore fundamentals. Lecture videos, readings, quizzes, and problem sets live inside Coursera modules after account registration; there is no separate public project repository, so the hands-on exercises below are self-designed practice.

## Study Plan

### Week 1: ISA and microcode

- **Topic:** Instruction-set architecture, microarchitecture, microcode, and the ISA/implementation boundary.
- **Practice:** Compare RISC and CISC instruction sets on a small loop; write out a microcode sequence for a few instructions.
- **Checkable output:** A table mapping instructions to micro-operations with cycle counts and a short note on ISA design tradeoffs.

### Week 2: Pipelining and hazards

- **Topic:** Pipeline stages, structural/data/control hazards, forwarding, and branch penalties.
- **Practice:** Simulate a five-stage pipeline trace with and without forwarding; compute CPI and speedup.
- **Checkable output:** Cycle-by-cycle trace table with hazard annotations and the resulting CPI calculation.

### Week 3: Caches and memory hierarchy

- **Topic:** Cache organization, replacement/write policies, memory hierarchy, and average access time.
- **Practice:** Simulate a small set-associative cache on a short trace and compute miss rates and AMAT.
- **Checkable output:** Hit/miss summary with AMAT derivation and an explanation of capacity, conflict, and compulsory misses.

### Week 4: Advanced caches and branch prediction

- **Topic:** Victim caches, prefetching, multi-level caches, static/dynamic branch predictors, and misprediction cost.
- **Practice:** Compare a 1-bit and 2-bit branch predictor on a branch trace; estimate the effect of a larger cache.
- **Checkable output:** Prediction accuracy table and a cost calculation for a chosen misprediction penalty.

### Week 5: Superscalar and out-of-order execution

- **Topic:** Multiple issue, scoreboarding, Tomasulo's algorithm, register renaming, and memory disambiguation.
- **Practice:** Schedule a small dependency graph by hand using in-order and out-of-order models.
- **Checkable output:** Scheduling timelines for both models with the reason for each stall and the cycle-count difference.

### Week 6: VLIW and compiler scheduling

- **Topic:** Very long instruction word architectures, slot utilization, static scheduling, and compiler dependence analysis.
- **Practice:** Pack a short instruction sequence into VLIW bundles and identify unavoidable NOPs.
- **Checkable output:** Bundle listing with slot utilization and an explanation of which dependencies limited packing.

### Week 7: Memory protection and multicore

- **Topic:** Virtual memory protection, multithreading, multicore architecture, and parallel performance limits.
- **Practice:** Work through address-translation examples; estimate speedup under Amdahl's law for several thread counts.
- **Checkable output:** Page-table walk example and an Amdahl speedup plot with assumptions stated.

### Week 8: Performance analysis and review

- **Topic:** Processor performance equations, design tradeoffs, and synthesis across the course.
- **Practice:** Build a performance model combining CPI, clock rate, cache misses, and branch penalties; review module quizzes.
- **Checkable output:** A sensitivity analysis showing which bottleneck dominates and a corrected quiz/error log.

## Projects and Practice

### Official course materials

The official quizzes and problem sets are hosted inside Coursera and become available after registration; there is no public standalone lab repository and no official autograder accessible without the platform. Use them as checkpoints for the weekly topics.

### Self-designed practice (not official assignments)

The following exercises substitute for unpublished labs and are labeled as self-designed practice:

- **Pipeline simulator:** Steps: define a small instruction set, model five stages, add forwarding and branch flushing, and run a test program. Check: cycle counts match hand-traced cases for data and control hazards. Pitfalls: forgetting register-file write timing and ignoring load-use latency.
- **Cache simulator:** Steps: parse a synthetic trace, implement direct-mapped and 2-way set-associative caches, and compute miss rates. Check: results agree with a hand calculation on a tiny trace and the LRU policy is verified on crafted sequences. Pitfalls: mixing byte and block addresses and omitting write-back versus write-through distinction.
- **Branch predictor study:** Steps: implement 1-bit and 2-bit predictors on a branch trace and report accuracy. Check: a reproducible table of predictor accuracy and misprediction penalty impact. Pitfalls: incorrectly updating history on speculative execution and using too little warm-up data.
- **Out-of-order scheduler:** Steps: build a dependency graph, simulate Tomasulo-style issue/execute/write-back, and compare with in-order. Check: register tags and ROB/issue queue state are traceable for a small test. Pitfalls: ignoring memory dependencies and mis-modeling CDB arbitration.

## Topics

- Instruction-set architecture, microarchitecture, and microcode
- Pipelining, structural hazards, data hazards, and control hazards
- Caches, virtual memory, and the memory hierarchy
- Superscalar and out-of-order execution and branch prediction
- Multicore processors and parallel architecture fundamentals
- Processor performance analysis and design tradeoffs

## Course Resources

- Course Website: <https://www.coursera.org/learn/comparch>
- Videos, readings, quizzes, and problem sets: available within the Coursera modules after registration

## Access

The course requires a Coursera account; the course page states that all features are available for free and no certificate is offered. Most materials are hosted inside Coursera rather than in a separate public assignment repository.
