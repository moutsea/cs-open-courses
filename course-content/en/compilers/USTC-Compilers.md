# USTC: Principles and Techniques of Compiler

## Descriptions

- Offered by: University of Science and Technology of China (USTC)
- Prerequisites: Data Structures, Computer Systems Fundamentals, C++ programming
- Programming Languages: C++
- Difficulty: 🌟🌟🌟🌟
- Class Hour: 100 hours

The 2023 archive and six C++ lab frameworks cover Cminusf, LightIR and the Loongson backend. Fall 2026 Lab 4 adds loop detection and LICM.

### Overview

**Resource check: 2026-12-21.** Li Cheng’s Fall 2026 course site publishes lecture and lab information and is linked in Course Resources. The archived 2023 announcement page lists class meetings in weeks 1–15, seven written homework sets from the textbook, labs released from September through December 2023, and an optional Jianmu Cup innovation lab. The course site describes the class as covering compiler construction principles with modern tooling: LLVM and a Loongson backend inside the self-designed "Jianmu" teaching framework.

The public textbook-resource page lists six lab frameworks and handouts: Lab1 language parser, Lab2 automatic IR generation, Lab3 LA64 code generation, Lab4 conversion to SSA IR (Mem2Reg), Lab5 machine-independent optimization and Lab6 register allocation. Note that the 2023 course announcements explicitly released Lab0–Lab4 and the innovation lab; Lab5 and Lab6 are listed on the textbook page as framework downloads rather than as 2023 announcement entries. The textbook’s Lab4 matches the Mem2Reg/SSA work in the 2023 self-study checklist below.

The official textbook page publishes lecture downloads, the lab framework archives, an online compiler-construction MOOC link and the public Bilibili overview video. The 2023 course site publishes lecture slides and lab pages directly. Access boundaries matter: full 2023 class recordings on `v.ustc.edu.cn` require USTC unified identity authentication, and the 2023 site itself states that requirement; written assignments and lab code are submitted through the USTC 希冀 platform at `cscourse.ustc.edu.cn`, where accounts follow student IDs and late homework is not accepted. The public Bilibili video linked here is the lab-notes overview, not a complete replacement for the SSO-protected lecture captures.

### Prerequisites and Preparation

The listed prerequisites are data structures, computer systems fundamentals and C++ programming. The labs use C++ throughout: the Cminusf framework, Flex/Bison glue, LightIR C++ library and backend codegen are all C++ projects.

Prepare the following:

- **C++ and build tools:** modern C++ (classes, STL containers, references, templates basics), CMake, GNU Make and a Linux development environment. The framework uses C++ sources and CMake targets; the course recommends Linux and LLVM/Clang tooling.
- **Flex and Bison:** read the course documents on regular expressions, Flex and Bison, and complete the thought questions saved as `answer.pdf` where a lab requires them.
- **LightIR:** understand LLVM-like SSA IR, basic blocks, instructions, types and the visitor pattern. Lab2 begins with hand-written IR warmups and a visitor traversal before automatic generation.
- **Loongson/LA64 and cross-compilation:** install the Loongson cross toolchain described in Lab3's environment guide. The backend uses stack-based allocation first, so stack frames and calling conventions matter more than aggressive register allocation.
- **Dataflow analysis:** reaching definitions, liveness, dominators and SSA construction. Lab4 requires a working dominator-tree implementation before Mem2Reg.
- **Git workflow:** the lab repository is forked to the university GitLab account and synced from an `upstream` remote; each lab is submitted by repository URL on the 希冀 platform. Keep commits clean and never overwrite another student's repository.

### Assignments and Project Work

[Fall 2026 Lab 4](https://ustc-compiler-2026.github.io/homepage/lab4/) has two stages. Stage 1 covers dominator analysis and Mem2Reg. Stage 2 covers loop detection and loop-invariant code motion (LICM). The 2026 framework already handles phi instructions in the backend.

This self-study checklist follows the 2023 archive and the textbook resources. Labs 1–6 build a Cminusf compiler pipeline. Consult the corresponding lab materials for local tests and staged requirements.

1. **Lab0 — Environment and platform:** configure Linux and LLVM/Clang. Generate `Test.ll` and complete the Git exercises. Output: `answer.pdf` and the GitLab repository `2023_warm_up_b` containing `warm_up.txt`, `readme.md` and `Test.ll`. Check: upload `answer.pdf` and submit the repository URL on 希冀.
2. **Lab1 — Lexer and parser:** write a Cminusf lexer with Flex and parser with Bison, handle comments and error recovery, and answer the reading questions in `answer.pdf`. Output: parser source, answer PDF and repository URL submitted on 希冀. Check: the provided parser tests accept valid Cminusf and report syntax errors with expected behavior.
3. **Lab2 — Intermediate code generation:** start with the LightIR and visitor-pattern warmups, then implement `cminusf_builder.hpp/.cpp` to translate the AST to LightIR. Output: generated IR for test programs. Submit `answer.pdf` and the lab repository URL on 希冀 for Stage 1. Submit the repository URL on 希冀 for Stages 2 and 3. Check: pass the staged warmup tests, `lv0_1`, `lv0_2`, `lv1` and finally the full autogen suite.
4. **Lab3 — Backend code generation:** configure the Loongson cross environment, complete the assembly warmup, then implement `CodeGen.cpp` using stack allocation to translate LightIR to Loongson assembly. Output: generated `.s` files. Check: assemble/link and run test programs to compare observable results; staged checkpoints must pass before the final deadline.
5. **Lab4 — Mem2Reg and SSA:** complete `Dominators.cpp` to compute the dominator tree and `Mem2Reg.cpp` to promote memory variables to SSA values, then convert phi instructions to copy statements so the existing backend can process them. Output: optimized IR and passing pass tests. On 希冀, submit the lab repository URL and a report covering the implementation, correctness checks and performance validation. Check: local tests verify semantic equivalence and show measurable IR/performance improvement.
6. **Lab5 — Machine-independent optimization:** implement the optimization pass framework listed on the textbook resource page (common subexpression/constant propagation/dead code or equivalent). Output: optimization pass and tests. Check: optimized programs produce identical results and fewer instructions.
7. **Lab6 — Register allocation:** implement register allocation on the backend framework. Output: allocator and generated code. Check: correctness tests pass and the generated backend uses registers rather than spilling every value.
8. **Jianmu Cup innovation lab (optional):** use the course framework to compile SysY to Loongson assembly. Output: a working SysY compiler with a Loongson backend. The competition evaluates the functional test pass rate, performance score and defense.

A self-study capstone could combine Lab5 and Lab6 into a measured optimization pipeline, or add one new Cminusf feature (for example a new control-flow construct) with tests across frontend, IR and backend. Clearly label such work as self-designed rather than official lab credit.

### Weekly Self-Study Plan

This twelve-week self-study plan follows the archived 2023 lecture topics and the six lab frameworks from the textbook.

#### Week 1: Introduction, compiler structure and lexical analysis

- **Topic:** Course overview, compiler phases, regular expressions and finite automata.
- **Practice:** Read the introduction and lexical-analysis slides, install Flex/Bison and write a small tokenizer for a toy grammar.
- **Checkable output:** A working Flex scanner that prints tokens and errors on sample input.

#### Week 2: Parsing theory and Lab1

- **Topic:** Context-free grammars, top-down LL(1) and bottom-up LR parsing; Flex/Bison integration.
- **Practice:** Read the Lab1 documents, answer the thought questions, and implement the Cminusf lexer and parser.
- **Checkable output:** Parser passes Lab1 local cases and `answer.pdf` is ready for the platform submission.

#### Week 3: Syntax-directed translation and IR

- **Topic:** Syntax-directed definitions and translation schemes, attributes and intermediate representations.
- **Practice:** Complete Lab2 warmups on LightIR and the visitor pattern, then translate simple expressions to IR.
- **Checkable output:** Warmup tests pass and a simple Cminusf function produces valid LightIR.

#### Week 4: IR generation for control flow

- **Topic:** Intermediate-code translation for statements, control flow, boolean expressions and backpatching.
- **Practice:** Finish `cminusf_builder` for functions, conditionals, loops and calls; run the staged Lab2 tests.
- **Checkable output:** All Lab2 autogen tests pass, including the full `lv1` suite.

#### Week 5: Runtime organization and Loongson assembly

- **Topic:** Stack allocation, activation records, calling conventions and Loongson assembly basics.
- **Practice:** Install the cross toolchain, complete the Lab3 assembly warmup and read the backend framework.
- **Checkable output:** Warmup assembly runs with the expected result.

#### Week 6: Backend code generation

- **Topic:** Instruction selection, stack-based code generation and translation of IR memory operations.
- **Practice:** Implement `CodeGen.cpp` stage by stage for arithmetic, loads/stores, branches and calls.
- **Checkable output:** Lab3 functional tests pass and generated assembly executes correctly.

#### Week 7: Dataflow, dominators and Mem2Reg

- **Topic:** Dataflow analysis, dominator trees, dominance frontiers and SSA construction.
- **Practice:** Implement `Dominators.cpp`, then `Mem2Reg.cpp`; verify phi-node placement on small CFGs.
- **Checkable output:** Dominator and Mem2Reg local tests pass; hand-check one loop and one diamond CFG.

#### Week 8: Phi elimination and machine-independent optimization

- **Topic:** Converting phi nodes to copy statements, constant propagation, common subexpression elimination and dead-code removal.
- **Practice:** Complete Lab4 phi handling, then start Lab5's optimization framework and measure effects.
- **Checkable output:** Lab4 tests pass and an optimization report shows correct results with fewer IR instructions.

#### Week 9: Register allocation

- **Topic:** Liveness analysis, interference graphs, graph coloring or linear scan allocation and spilling.
- **Practice:** Implement Lab6's allocator on the framework and compare generated code before and after allocation.
- **Checkable output:** Correctness tests pass and register usage improves over the stack-only baseline.

#### Week 10: Advanced topics and written review

- **Topic:** Static type checking, loops in CFGs, non-local variable access, target-specific optimization and guest lectures.
- **Practice:** Review the seven textbook problem sets and trace one program through frontend, IR, optimization and backend.
- **Checkable output:** Written solutions and a complete pipeline diagram annotated with the student's own code.

#### Week 11: Innovation lab or capstone extension

- **Jianmu Cup:** Use the course framework to compile SysY to Loongson assembly. Run the competition tests, report the functional test pass rate and performance score, and prepare for the defense.
- **Self-designed extension:** Write a short design note, implement and test the extension, and report the measured results.

#### Week 12: Integration and platform submission

- **Topic:** End-to-end verification, Git repository cleanup and 希冀 platform submission.
- **Practice:** Run all lab tests from a clean clone, inspect the `upstream` merge state and submit the final repository URL.
- **Checkable output:** Clean repository, passing local suites and a submission checklist for each lab.

### Common Pitfalls

- **Mixing Lab4 requirements across editions.** The 2023 self-study checklist focuses on Mem2Reg/SSA conversion in Lab4. Fall 2026 Lab4 also requires loop detection and LICM in its second stage.
- **Skipping the staged checkpoints.** Labs 2 and 3 use multi-stage deadlines and partial tests; passing the final suite is much harder if warmups and lower-level tests were skipped.
- **Ignoring frontend semantics.** Cminusf's type rules, scoping and error handling are documented in the course pages. A parser that accepts invalid programs will produce malformed IR later.
- **Building a backend before understanding the calling convention.** Stack frames, argument passing and return values must match the framework's runtime tests; debug small functions before full programs.
- **Getting Mem2Reg wrong on loops.** Dominator computation and phi placement errors show up as wrong values after optimization. Verify with small diamond/loop CFGs and compare before/after execution.
- **Relying on blocked resources.** Full 2023 lecture captures require USTC SSO, coursework and labs go through the 希冀 platform with no late homework, and the public Bilibili link is only a lab overview.

## Course Resources

- Course Website: [USTC Principles and Techniques of Compiler, Fall 2026](https://ustc-compiler-2026.github.io/homepage/)
- Course Website: [USTC Principles and Techniques of Compiler, 2023 archive](https://ustc-compiler-principles.github.io/2023)
- Recordings: [Compiler lab overview on Bilibili](https://www.bilibili.com/video/BV1D7421N7c4); full 2023 class recordings require USTC unified authentication
- Textbook: 陈意云、张昱《编译原理》（第 3 版，高等教育出版社，2014）；李诚、徐伟《现代编译器设计与实现》（实验讲义版，2023）；Aho et al., *Compilers: Principles, Techniques, and Tools*
- Assignments: [Textbook resources and Lab 1–6 framework downloads](https://ustc-compiler-principles.github.io/textbook)
- Course Platform: [USTC 希冀 platform](http://cscourse.ustc.edu.cn/) (account required for assignments and lab submissions)

Resource check: 2026-12-21.
