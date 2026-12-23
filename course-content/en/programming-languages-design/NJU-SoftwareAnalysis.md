# NJU Software Analysis

## Descriptions

- Offered by: Nanjing University
- Prerequisite: Data Structures and Algorithms, familiar with at least one programming language
- Programming Languages: Java
- Difficulty: 🌟🌟🌟
- Learning Hours: 60 hours

NJU Software Analysis teaches dataflow, pointer and taint analysis in Java on Tai-e, with eight assignments and public videos plus a self-study plan.

### Overview

**Resource check: 2026-12-21.** Static Program Analysis is a Nanjing University course created by Tian Tan and Yue Li in Spring 2020. The public site currently lists sixteen lectures and eight linked programming assignments, with PDF slides and Bilibili recordings for the lectures. Assignments use the teaching version of Tai-e, a Java static-analysis framework designed for the course. The site makes clear that the teaching and research editions of Tai-e are distinct; the assignments are built on the teaching edition, which is easier to read but less capable than the research framework.

The course spans classical dataflow analysis, interprocedural analysis, pointer analysis with context sensitivity, static analysis for security, Datalog, CFL-reachability and IFDS, and soundness versus soundiness. A compiler course is not a prerequisite, although prior exposure helps when implementing analyses over intermediate representations. The course lists the Dragon Book (2nd edition), Møller and Schwartzbach's *Static Program Analysis*, and Nielson, Nielson and Hankin's *Principles of Program Analysis* as references; it does not require a single textbook.

Public access has three boundaries. Lecture slides and the eight assignment documents are public, and the lecture videos are public on Bilibili. The online judge accepts submissions after registration with an educational email address; the official guide says registration is temporarily limited to educational emails and warns that evaluation jobs may queue. Teachers can request the full teaching package, including slide sources, assignment solutions and complete test cases, by email; those materials are not public. Everything cited here was checked on 2026-12-21.

### Prerequisites and Preparation

The official prerequisites are data structures and algorithms plus familiarity with at least one programming language; Java is preferred because the assignments and Tai-e are written in Java. The layout of the course expects learners to read unfamiliar framework classes and their comments rather than rely only on assignment handouts.

Set up the environment as follows:

- **Java and Gradle:** Install JDK 17 and a recent Gradle or IntelliJ IDEA. Each assignment lives as a separate Gradle project under the `Tai-e-Assignments` repository, with `gradlew` and a `plan.yml`.
- **Framework reading:** Every assignment requires understanding Tai-e interfaces for control-flow graphs, dataflow analysis, IR statements, pointer flow graphs and program analysis. Read the relevant interfaces before starting the coding tasks.
- **Source versus bytecode:** The teaching edition uses Soot to build Tai-e IR. Its Java-source frontend supports only part of Java 7; compile newer language features into `.class` files when analyzing self-made examples.
- **Test practice:** The assignment overview explains how to analyze self-written Java classes with `pascal.taie.Assignment` and parameters such as `-cp` and `-m`. Write small programs whose expected analysis results can be computed by hand.

### Assignments and Project Work

All eight assignments are publicly documented. They build progressively, and later work assumes implementations from earlier assignments. Completing an assignment means its required source files compile and pass the public tests and any judge cases; the harder criterion is passing all test cases without special-casing inputs.

1. **Live variable analysis and iterative solver:** Implement backward liveness analysis and a generic iterative solver. Check: transfer functions handle defs and uses correctly and the solver reaches a fixed point.
2. **Constant propagation and worklist solver:** Implement integer constant propagation, including Java `boolean`, `byte`, `char` and `short` values represented as `int`, with a worklist solver. Check: branch conditions, arithmetic, shifts and bitwise operations produce the right lattice values.
3. **Dead code detection:** Combine liveness and constant propagation to find control-flow-unreachable code, unreachable branches and dead assignments. Check: each reported site has a reason traceable to one of the two analyses.
4. **Class hierarchy analysis and interprocedural constant propagation:** Build a CHA call graph for `invokestatic`, `invokespecial`, `invokeinterface` and `invokevirtual`, then implement interprocedural constant propagation and an interprocedural worklist solver. Check: call graph edges and propagated constants agree with hand analysis on small examples.
5. **Context-insensitive pointer analysis:** Implement allocation-site pointer analysis with an on-the-fly call graph, extending the rules to static fields, array indices and static method calls. Check: points-to sets respect field and array store/load rules.
6. **Context-sensitive pointer analysis:** Implement a context-sensitive analysis framework and the call-site, object and type sensitivity selectors for k-limiting values k=1 and k=2. Check: each selector builds valid contexts and affects call-graph precision as expected.
7. **Alias-aware interprocedural constant propagation:** Use the pointer analysis from earlier work to refine field and array handling in interprocedural constant propagation. This assignment is more open-ended: the document states what to achieve and leaves design choices open. Check: compare precision against Assignment 4 on alias-heavy programs.
8. **Taint analysis:** Build context-sensitive taint analysis on top of Assignment 6, with configurable sources and sinks and taint-transfer rules for security-relevant methods. Check: tainted data flows through fields, arrays and calls are reported without inventing flows from untainted inputs.

A self-designed extension is a good capstone: add one analysis pass to Tai-e that is not part of the eight assignments, document its lattice and transfer rules, and measure precision or runtime against a simpler version. For example, extend constant propagation with one additional expression form and write hand-checked test cases; treat this as a self-designed exercise, not an official assignment.

### Weekly Self-Study Plan

The ten-week schedule below groups the sixteen public lectures and eight assignments. It is a self-designed plan, not the Nanjing University semester calendar.

#### Week 1: Introduction and intermediate representation

- **Topic:** Course overview, what static analysis proves, and Tai-e's intermediate representation.
- **Practice:** Read Lecture 1–2 slides, build the teaching edition of Tai-e, and run an analysis on a tiny Java class.
- **Checkable output:** A working Gradle project and one commented IR dump for a self-made program.

#### Week 2: Dataflow analysis applications

- **Topic:** Reaching definitions, live variables, available expressions and their applications (Lectures 3–4).
- **Practice:** Implement Assignment 1: liveness and the generic iterative solver; check the transfer function on branching and loops.
- **Checkable output:** Public tests pass for the solver and liveness, plus two hand-computed CFG examples.

#### Week 3: Dataflow foundations and constant propagation

- **Topic:** Lattice theory, monotonicity, fixed points, worklist algorithms (Lectures 5–6).
- **Practice:** Implement Assignments 2 and 3: constant propagation, the worklist solver and dead-code detection.
- **Checkable output:** Tests for constant propagation and dead code pass; a short note lists the lattice values and transfer cases covered.

#### Week 4: Interprocedural analysis

- **Topic:** Call graphs, class hierarchy analysis, interprocedural dataflow (Lecture 7).
- **Practice:** Implement Assignment 4: CHA call graph construction, interprocedural constant propagation and its worklist solver.
- **Checkable output:** Call-graph edges for interface and virtual calls match hand analysis, and precision improves over the intraprocedural version.

#### Week 5: Pointer analysis

- **Topic:** Allocation-site pointer analysis, pointer flow graphs, field and array access (Lectures 8–10).
- **Practice:** Implement Assignment 5: context-insensitive pointer analysis with on-the-fly call graph construction.
- **Checkable output:** Points-to sets for local, field, static-field and array pointers pass public tests.

#### Week 6: Context sensitivity

- **Topic:** Call-site, object and type sensitivity; k-limiting and precision trade-offs (Lectures 11–12).
- **Practice:** Implement Assignment 6's analysis framework and all six selectors for k=1 and k=2.
- **Checkable output:** Each selector runs and produces a more precise call graph than the context-insensitive baseline on at least one test.

#### Week 7: Alias-aware constant propagation

- **Topic:** Combining pointer information with constant propagation for fields and arrays.
- **Practice:** Complete Assignment 7, comparing results with Assignment 4 and recording where alias information changes the answer.
- **Checkable output:** A precision comparison table and passing assignment tests.

#### Week 8: Static analysis for security

- **Topic:** Information flow, taint analysis, sources/sinks and precision requirements (Lecture 13).
- **Practice:** Implement Assignment 8's taint analysis on top of the context-sensitive pointer analysis.
- **Checkable output:** Configured taint sources and sinks produce expected reports, with tests for both tainted and clean paths.

#### Week 9: Datalog, CFL-reachability and IFDS

- **Topic:** Declarative program analysis, context-free language reachability, IFDS (Lectures 14–15).
- **Practice:** Encode a small dataflow problem in Datalog or trace an IFDS tabulation by hand, then compare it with the imperative Assignment 1 solver.
- **Checkable output:** A worked Datalog/IFDS example with intermediate facts or summaries.

#### Week 10: Soundness review and capstone

- **Topic:** Soundness, soundiness and what static analyzers intentionally miss (Lecture 16).
- **Practice:** Review all eight assignments, prepare an explanation of one precision/soundness trade-off, and finish a self-designed Tai-e extension or written analysis.
- **Checkable output:** A review sheet mapping each assignment to its lecture, plus a reproducible capstone with tests.

### Common Pitfalls

- **Treating the handouts as API documentation.** The documents intentionally describe only the APIs needed for that assignment; reading Tai-e source and comments is part of the work.
- **Passing samples with shortcuts.** Hard-coding outputs or ignoring edge cases may pass shallow tests but fails the judge. Implement the general lattice and transfer rules.
- **Mixing context models.** Assignment 6 asks for six separate selectors; keep k-limiting definitions and context construction consistent across call-site, object and type sensitivity.
- **Assuming every Java feature works in the frontend.** Soot's source frontend is limited; compile to bytecode for newer syntax and remember that IR readability drops.
- **Forgetting judge constraints.** OJ registration currently needs an educational email, evaluation may queue, and the full solutions/test package is available only to teachers by request.
- **Confusing pointer precision with soundness.** A more precise analysis still needs to account for all reachable objects and calls; test both missing flows and spurious flows.

## Resources

- Course Website: [Static Program Analysis lectures and schedule](https://tai-e.pascal-lab.net/lectures.html)
- Assignments: [Assignment overview](https://tai-e.pascal-lab.net/intro/overview.html) and [Tai-e assignments repository](https://github.com/pascal-lab/Tai-e-assignments)
- Setup guide: [Tai-e teaching edition setup](https://tai-e.pascal-lab.net/intro/setup.html) and [OJ guide](https://tai-e.pascal-lab.net/intro/online-judge.html)
- Online Judge: [oj.pascal-lab.net](https://oj.pascal-lab.net/problem) (educational-email registration; jobs may queue)
- Course Video: [Bilibili lecture recordings](https://www.bilibili.com/video/BV1b7411K7P4/)
- Course Textbook: None

Resource check: 2026-12-21.
