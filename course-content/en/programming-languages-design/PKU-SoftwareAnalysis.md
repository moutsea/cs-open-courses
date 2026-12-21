# PKU Software Analysis

## Descriptions

- Offered by: Peking University
- Prerequisite: Familiarity with common mathematical notation; data structures and programming background recommended
- Programming Languages: Java, Python
- Difficulty: 🌟🌟🌟🌟
- Learning Hours: 60 hours

PKU Software Analysis covers abstract interpretation, SAT/SMT and program synthesis; 2026 labs use Tai-e and JavaSMT, with a self-chosen project.

### Overview

**Resource check: 2026-12-21.** The public course site currently shows the Fall 2026 offering of Software Analysis, taught by Yingfei Xiong with teaching assistants Xu Haotian and Kong Qihao. Classes run for 16 weeks on Tuesday periods 5–6 and alternate Thursdays periods 3–4 in Room 3-105. The official prerequisite line asks for familiarity with common mathematical notation; prior data-structures and programming experience remains useful for the labs.

Fall 2026 grades are divided into weekly homework (20 points), course projects (40 points, planned as 20 points for the assigned project and 20 for a self-chosen project), and a final examination (40 points, planned as half-open-book). The lecture topics extend from abstract interpretation and dataflow analysis through interprocedural analysis, pointer analysis, Datalog, SAT, SMT, symbolic execution, symbolic abstraction, relational abstract domains, program synthesis and fault localization, with guest lectures on quantitative and Bayesian program analysis.

Two project tracks are documented on the public materials page. The assigned 20-point project asks for a Java program-analysis tool: Lab-1 covers symbol analysis and pointer analysis in A1–A5, and Lab-2 covers symbolic execution in B1, with optional B2 on array symbolic execution. The public handout repository provides the template, JavaSMT/Z3 setup, public test cases, a Docker grader for local self-testing and instructions for packaging the submission. Grading runs the build and test scripts inside a container. The second 20-point project is self-chosen: learners publish a public GitHub repository with source code and a human-readable report and submit it through the course questionnaire. The report deadline listed for 2026 is December 22 at 13:00, with an optional presentation.

Public boundaries are explicit. Lecture slides, assignment statements and the lab handout repository are public; weekly written assignments are submitted on the PKU teaching network, and project submission questionnaires and presentation sign-ups are restricted to enrolled students. The 2026 course page does not publish lecture recordings; a 2020 lecture archive remains online, and the 2020 course page is also archived.

Compared with the [NJU Software Analysis course](./NJU-SoftwareAnalysis.en.md), the Peking University course spends more time on abstract interpretation, constraint solving and program synthesis, and its labs combine sign analysis, pointer analysis and symbolic execution rather than a single eight-assignment dataflow sequence.

### Prerequisites and Preparation

The 2026 course page lists only familiarity with common mathematical notation, but the labs assume enough programming maturity to implement analyzers over an intermediate representation.

Prepare the following:

- **Mathematics:** sets, relations, partial orders, lattices, fixed points, induction and basic logic. The first homework already asks for reasoning about approximations and abstract domains.
- **Java and build tools:** A local build requires JDK 17+, Python 3.8+, and Make. Make invokes the bundled Gradle Wrapper (`./gradlew`) for the Java build. The lab template uses Tai-e's parser and IR, JavaSMT, and Z3, so be prepared to read a large Java codebase.
- **Dataflow and pointer analysis:** definitions, uses, dominators, call graphs, allocation sites, field sensitivity and context sensitivity. The first five labs move quickly through these topics.
- **SMT basics:** propositional and integer formulas, a solver API, and model extraction. The symbol-execution lab calls Z3 through JavaSMT and needs models converted back into concrete inputs.
- **Docker grader:** Running only the Docker grader requires just Python and Docker on the host. The grader builds and tests the project in the course container. Run it before submitting to catch differences from the teaching team's environment.

### Assignments and Project Work

The Fall 2026 lab handout lists seven graded tasks totaling 110 points, later capped at 100 and mapped to the 20-point assigned project. Later tasks reuse the analysis infrastructure built earlier, so keep one clean repository and tag each completed stage.

1. **A1 — Intraprocedural sign analysis (10 points):** at `Benchmark.testSign(id, x)`, analyze `x` immediately before the call and output one abstract sign per query, for example `1: +0`. The possible signs are `+`, `-`, `0`, `+0`, `-0` and `+-0`. The reference answer file uses `id: L .. U` for grading only. The result must include the concrete lower bound and stay within the analysis upper bound. Check: hand-checked branch merges and the public `SixSigns` example.
2. **A2 — Interprocedural sign analysis (10 points):** extend A1 to static function calls, merge argument values into parameters and return values back to callers, and implement conditional narrowing for comparisons. Check: multi-caller examples and unreachable branches caused by empty intersections.
3. **A3 — Intraprocedural pointer analysis (10 points):** implement Andersen-style inclusion constraints with flow-insensitive, field-sensitive rules and array smashing. Check: allocation-site and field points-to sets for the public suite.
4. **A4 — Context-sensitive pointer analysis (10 points):** add CHA dispatch and method-cloning context sensitivity on top of A3. Check: call targets and cloned method contexts agree with hand analysis.
5. **A5 — Combining sign and pointer analyses (20+5 points):** iterate A2 and A4 until stable, refine class-field values through pointer information, and add array expansion that tracks the first element separately from later elements. Check: precision improves over the standalone analyses and constructor default-zero handling matches the specification.
6. **B1 — Symbolic execution (40 points):** for each `Benchmark.reach(id)`, build path constraints, check satisfiability with Z3, and output a concrete input in `[-10000, 10000]` or `unreachable`. Handle loops by bounded unrolling (K ≥ 64) and recursive calls up to depth 4. Check: returned inputs actually execute to the target and finish normally.
7. **B2 — Array symbolic execution (optional, 5 points):** extend B1 to one-dimensional integer arrays, including length, element access, aliasing, array parameters and return values, and runtime exceptions for negative lengths or out-of-bounds indices. Check: each witness uses a symbolic heap that respects aliasing and normal return.

For the self-chosen project, pick a focused analysis or verification tool, define its input language and properties, and make the repository reproducible. A complete deliverable has a public repository, a report, a build script, tests, and an explanation of soundness, precision and limitations. This self-chosen project is an official 2026 option, but its specific topic is selected by the learner rather than prescribed by the course.

### Weekly Self-Study Plan

The following eight-week plan follows the Fall 2026 lecture sequence and pairs topics with the public assignments and labs. It is a self-designed reading order, not the official semester timetable.

#### Week 1: Introduction, parsing and control-flow graphs

- **Topic:** Course overview, program representation, CFG construction and the first homework questions.
- **Practice:** Read the introduction and language-basics slides, build the lab template, and run `make a1` on the public A1 data.
- **Checkable output:** A working build, one IR dump for a small example, and answers to the first two homework sets.

#### Week 2: Dataflow analysis and abstract interpretation

- **Topic:** Dataflow examples, frameworks, widening and narrowing, and abstract interpretation.
- **Practice:** Complete the busy-expression and reverse-abstract-semantics homework exercises, then finish A1 sign analysis.
- **Checkable output:** Handwritten transfer rules for all required operations and a passing A1 run.

#### Week 3: Interprocedural analysis and pointer analysis

- **Topic:** Interprocedural dataflow, call graphs, pointer analysis and sparse/SSA analysis.
- **Practice:** Implement A2 interprocedural sign analysis, then start A3's inclusion constraints; work the Datalog homework.
- **Checkable output:** A2 public tests pass and A3 point-to sets for allocation, field and array examples match hand calculations.

#### Week 4: Context-sensitive pointer analysis and combination

- **Topic:** Context sensitivity, CHA dispatch, aliasing and combining analyses.
- **Practice:** Complete A3 and A4, then implement A5's iteration between sign and pointer analyses.
- **Checkable output:** A4 call graphs and A5 combined results, with a table comparing precision before and after combination.

#### Week 5: SMT and symbolic execution foundations

- **Topic:** Propositional SAT, SMT, symbolic execution, path constraints and loop/call bounds.
- **Practice:** Read the JavaSMT guide, run `make smt-check`, and implement the basic symbolic state for B1.
- **Checkable output:** A satisfiable and an unsatisfiable path constraint solved through the JavaSMT API.

#### Week 6: Symbolic execution for functions and recursion

- **Topic:** Handling static calls, recursion and path exploration in B1.
- **Practice:** Extend B1 to calls with depth limit 4 and loop unrolling of at least 64, then test witness inputs by executing the sample programs.
- **Checkable output:** B1 public suite passes; each reachable target has a verified input and each unreachable target is explained.

#### Week 7: Arrays, symbolic abstraction and relational domains

- **Topic:** Array theory, symbolic heap, symbolic abstraction and relational abstract domains.
- **Practice:** Implement B2 array support if time allows, and work the relational-abstraction homework.
- **Checkable output:** A passing B2 optional suite or a documented partial implementation, plus one worked relational-domain example.

#### Week 8: Program synthesis, fault localization and self-chosen project

- **Topic:** Enumerative and advanced program synthesis, fault localization and repair; project reports.
- **Practice:** Finish the remaining homework sets. Use the Docker grader to self-test the assigned project, then run `make package` in `handout/`. Complete the self-chosen tool, report and public repository.
- **Checkable output:** `submission.tar.gz` in the repository root, the public self-chosen repository with its report, and a final review sheet connecting each lab to its lecture.

### Common Pitfalls

- **Confusing the lab writeup with a full API manual.** The handouts describe only the required interfaces; understanding Tai-e IR classes and method-call semantics is part of the exercise.
- **Hard-coding public test answers.** The grader contains additional cases and evaluates general correctness; implement the actual dataflow and pointer rules.
- **Treating array elements as independent variables.** A3 uses array smashing and A5 distinguishes the first element from the rest; an implementation that ignores aliasing will fail precision checks.
- **Forgetting loop and recursion limits in B1.** Path exploration needs a bounded unrolling policy and a call-stack copy per branch; otherwise states leak across branches or the search never terminates.
- **Generating a witness that crashes before returning.** B1/B2 require an input that reaches the target and returns normally; validate every witness by running the program.
- **Assuming all submissions are public.** Weekly homework goes through the PKU teaching network, project questionnaires and presentation sign-ups are restricted, and only the public slides, assignment sheets and GitHub handout repository are open.

## Resources

- Course Website: [Fall 2026 course site](https://xiongyingfei.github.io/SA_new/2026/), [2020 archive](https://xiongyingfei.github.io/SA/2020/main.htm), [all offerings](https://xiongyingfei.github.io/)
- Lectures and Assignments: [Fall 2026 lectures](https://xiongyingfei.github.io/SA_new/2026/lectures.html), [Fall 2026 assignments](https://xiongyingfei.github.io/SA_new/2026/assignments.html)
- Course Projects: [Fall 2026 materials and project requirements](https://xiongyingfei.github.io/SA_new/2026/materials.html), [public lab handout repository](https://github.com/Flying2019/sa-lab-handout)
- Course Video: [2020 lecture archive](https://liveclass.org.cn/cloudCourse/#/courseDetail/8mI06L2eRqk8GcsW)
- Course Textbook: None

Resource check: 2026-12-21.
