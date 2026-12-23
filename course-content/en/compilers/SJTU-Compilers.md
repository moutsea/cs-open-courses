# SJTU Compiler Principles

## Course Introduction

- Offered by: Shanghai Jiao Tong University
- Prerequisites: Basic Computer Systems, Data Structures and Algorithms, Programming Fundamentals
- Programming Language: C (textbook examples), with no restriction on the 2026 lab implementation language
- Course Difficulty: 🌟🌟🌟🌟
- Class Hour: 150 hours

SJTU Compilers (2026) covers analysis and optimization and replaces the old fixed lab with a self-designed language and compiler project.

### Overview

**Resource check: 2026-12-21.** The public site now presents the 2026 edition, titled SE3355 Compilers (2026). Mingyu Wu lectures, with teaching assistants Bojun Ren and Yuhang Hao. The 2026 schedule runs across sixteen weeks and twenty-eight lecture slots, covering compilers overview, lexical analysis, parsing, ASTs and name resolution, type systems, intermediate representations, global optimization, instruction selection, register allocation, functional programming languages, AI compilers and garbage collection. A midterm is listed for November 17 and a final exam for December 29. The textbook remains Andrew W. Appel's *Modern Compiler Implementation in C* (1998, the Tiger Book); the site provides Chinese and English PDFs with an explicit warning not to redistribute them.

The 2026 lab was substantially redesigned and is worth 60% of the course grade. Rather than completing a fixed sequence of Tiger-language assignments, students now design their own source language and build a compiler for it. The implementation language and target toolchain are unrestricted, but the compiler must satisfy the requirements PDF's language-design constraints (Turing-complete computation, genuine compilation to an executable or bytecode, static type checking with restricted implicit conversion, and the stated S-expression restriction), the required base semantics, and the platform's script interface. The public requirements PDF was last revised on October 16, 2026.

By contrast, older descriptions of this course describe six fixed Tiger compiler labs and link a third-party Gitee repository. Those materials are superseded for 2026 and are not part of the current assessment. The Tiger Book is still the assigned textbook, and the course site publishes slides, the requirements PDF, feature points, algorithm-test descriptions, local grader documentation, and prior exams (2016–2025 with solutions). Course registration, the GitLab CompilerLab instance, its `course/materials` repository, private submission repositories and the offline defense require Shanghai Jiao Tong University course accounts. No public lecture recordings are linked from the 2026 pages checked here.

### Prerequisites and Preparation

The listed prerequisites are basic computer systems, data structures and algorithms, and programming fundamentals. The 2026 lab allows any implementation language and any source-language design, so the real prerequisite for the project is the ability to design a small typed language and implement a complete compiler pipeline.

Prepare the following:

- **Compiler foundations:** lexing, parsing, AST design, symbol tables, type checking, an intermediate representation, instruction selection and register allocation. The lecture slides provide the theory; the lab requirements describe the minimum implementation.
- **Target environment:** the grading image is Ubuntu 24.04 on `linux/amd64` and includes common toolchains. C/C++, Rust or another language with a reproducible build inside that image works. The grader executes `setup.sh`, `build.sh`, `compile.sh` and `run.sh` as separate Bash processes under root without sudo prompts.
- **Docker:** the official local grader needs `grader/` and `public-tests/` from `course/materials`, which requires a course login. Enrolled students can get the prebuilt image through SJTU Netdisk and still need to mount the materials directory. Without a course account, follow the self-tests in Weeks 8 and 10.
- **Language specification:** write an EBNF grammar and define evaluation order, scoping, shadowing, negative division/modulo, string operations, array bounds, runtime errors and custom-type construction/access rules before coding.
- **Scripting and Git:** a private GitLab repository named `compilerlab-2026`, a script-driven build, Python output checking, and Git commit history that demonstrates individual work. The pipeline expects a `submit` branch.

### Assignments and Project Work

The lab is a single project with three layers: required language features, optional advanced tasks, and two algorithm tests written in the designed language.

1. **Compiler design and implementation (30% of the final grade):** design a typed, Turing-complete source language with a documented grammar and implement a compiler that produces a runnable artifact. Output: `docs/grammar.ebnf`, a design document, and the compiler built by `build.sh`. Check that invalid programs are rejected with diagnostics and that a clean build works in a container. With course access, use the official grader to check all required features. Without a course account, use the positive and negative cases in Week 8.
2. **Language feature completeness (15% of the final grade):** cover the required base semantics listed in the requirements: 64-bit signed integers, five arithmetic operators, six comparisons, defined negative division/modulo, ASCII strings with escapes, booleans and logic with short-circuit behavior, undefined-name rejection, at least three levels of lexical scope, shadowing rules, function scopes, conditionals, compile-time-unknown loops, user-defined functions and recursion, arrays with documented out-of-bounds behavior, custom types with static construction/access checks, stdin character input, stdout string output, string concatenation, equality and substring. Output: feature tests declared in `compilerlab.yaml`. Check: each feature has at least one test that compiles, runs and matches expected output or expected rejection.
3. **Optional task selection (10% of the final grade):** choose one of three directions. **Deterministic parallelism** requires an ordered parallel map, adjustable parallel degree, and static safety rules. **Middle-end optimization** requires constant propagation, branch pruning, unreachable-block deletion and dead-code elimination, plus a report with before/after IR or CFGs, correctness comparisons and instruction/basic-block statistics; existing LLVM optimization output cannot substitute for the learner's own pass. **Variant custom types** requires constructors, pattern matching, static safety (wrong constructor, field mismatch, wrong type argument, missing branch, inconsistent branch types). Ungraded extensions include choosing and reporting an error deterministically when multiple errors occur in parallel and supporting recursive variant types. Output: tests in `compilerlab.yaml` and, for optimization, the required report.
4. **Algorithm tests:** write solutions in the designed language for prefix-expression evaluation and merging two sorted arrays. The latter has 10 public and 90 hidden test cases; inputs use ACM-style stdin/stdout, values fit signed 64-bit integers, and division truncates toward zero. Output: source files listed under `algorithms` in `compilerlab.yaml`. Check: the local suite passes and hidden cases cover empty arrays, duplicates, negatives, single-element arrays and boundary values.
5. **Submission and delivery:** the repository root must contain `.gitlab-ci.yml` (not modifiable), `compilerlab.yaml`, `setup.sh`, `build.sh`, `compile.sh`, `run.sh`, `README.md` and `docs/`. Compile scripts receive source and artifact paths; `compile.sh` must return 0 on success, 1 on a valid rejection with stderr diagnostics, and any other nonzero code for compiler or toolchain failure. The course deadline is January 3, 2027 at 23:59. Late submissions retain 90% of the original lab score within three days, 80% after three days and up to one week, and 70% after one week. For example, a score of 55 becomes 44 if submitted four days late. The final defense is scheduled during finals week. Check: local grader passes, then pushing to the `submit` branch produces a passing GitLab pipeline.

Language design and other open-ended work account for 3% of the final grade, and software development management accounts for 2%. The five components total 60% of the final grade.

The self-designed source language is intentional, not a missing specification. The official requirement list defines which semantics must exist; the concrete syntax, typing rules, runtime representation and test programs are chosen by the student. Any extra feature beyond the required list should be documented separately as self-designed.

### Weekly Self-Study Plan

This ten-week plan is a self-designed preparation route based on the 2026 schedule and lab requirements. It is not the official semester timetable.

#### Week 1: Compiler overview and language design

- **Topic:** What compilers do, the 2026 lab structure, language-style constraints and required features.
- **Practice:** Read the requirements PDF and draft a one-page language specification covering grammar, types, scoping and runtime behavior.
- **Checkable output:** A grammar draft, a feature checklist mapped to tests, and a decision on the compiler implementation language.

#### Week 2: Lexing, parsing and AST

- **Topic:** Regular expressions, scanner generators, CFG, LL/LR parsing and AST design.
- **Practice:** Implement the lexer and parser for the designed language and print the AST for several programs.
- **Checkable output:** Parser accepts valid syntax and reports syntax errors with line numbers on malformed input.

#### Week 3: Name resolution and type checking

- **Topic:** Scopes, symbol tables, function signatures, custom types and static type rules.
- **Practice:** Implement resolution and checking for undefined names, shadowing, functions and custom-type construction/access.
- **Checkable output:** A suite of negative tests is rejected with the intended static diagnostic type; valid programs pass.

#### Week 4: Intermediate representation and lowering

- **Topic:** AST to IR lowering, variables, expressions, control flow and function calls.
- **Practice:** Choose a simple IR or direct tree-walking code generator, document its invariants, and lower arithmetic and assignments.
- **Checkable output:** Generated code computes integer expressions and variables correctly on hand-written inputs.

#### Week 5: Strings, input/output and runtime interfaces

- **Topic:** ASCII strings, escapes, substring/concatenation/equality, stdin character reading and stdout writing.
- **Practice:** Implement the runtime interface and string operations, then test escaping and empty-string edge cases.
- **Checkable output:** Feature tests for all string and input/output requirements pass locally.

#### Week 6: Control flow, functions and recursion

- **Topic:** Conditionals, loops, short-circuit logic, calling conventions and recursive calls.
- **Practice:** Implement control flow and function calls, testing nested loops, recursion and argument order.
- **Checkable output:** Short-circuit sides are not evaluated when skipped; recursion and loops terminate with correct output.

#### Week 7: Arrays, custom types and error behavior

- **Topic:** Array storage and bounds behavior, custom-type construction and access checks, runtime errors.
- **Practice:** Add arrays and custom types, define out-of-bounds and negative-division semantics, and implement runtime diagnostics.
- **Checkable output:** Valid operations work; invalid construction/access is rejected at compile time; runtime errors match the language specification.

#### Week 8: Packaging, grader and pipeline integration

- **Topic:** `compilerlab.yaml`, `setup.sh`/`build.sh`/`compile.sh`/`run.sh`, container execution and GitLab CI.
- **Practice:** Complete the repository layout. With course access, use the grader in the course Docker image to check the configuration and required language features. Without a course account, write positive and negative cases from the public feature list and check the run output for valid programs and diagnostics for invalid programs.
- **Checkable output:** With course access, `compilerlab.yaml` validates and the required feature tests pass. Without a course account, save your test cases with their expected and actual results.

#### Week 9: Optimization or optional advanced task

- **Topic:** Constant propagation, branch pruning, unreachable blocks, dead-code elimination, or deterministic parallelism/variant types.
- **Practice:** Implement one optional task and collect before/after IR or CFG evidence; write the optimization or design report.
- **Checkable output:** Optional-task tests pass and correctness is compared with the unoptimized compiler.

#### Week 10: Algorithm tests, robustness and defense preparation

- **Topic:** Prefix-expression evaluation, merging sorted arrays and hidden-test edge cases.
- **Practice:** Implement both algorithms in the designed language and register the source files under `algorithms` in `compilerlab.yaml`. Test edge cases (empty arrays, duplicates, int64 limits) and prepare a short architecture explanation. With course access, run the full public suite with the local grader in the course Docker image. Without a course account, run the public samples for both algorithms and compare actual and expected outputs.
- **Checkable output:** With course access, the full public suite passes, including the feature tests and both algorithm tasks. Without a course account, record the feature case and algorithm sample results as self-tests. Keep a clear commit history, finish the report and rehearse the defense.

### Common Pitfalls

- **Transpiling without a real toolchain.** Emitting another high-level language's source is not enough unless the submitted toolchain compiles and runs the final artifact; the requirements PDF states this explicitly.
- **Leaving semantics ambiguous.** Negative division/modulo and out-of-bounds arrays may be defined by the language, but the chosen rule must be documented and matched by the compiler and tests.
- **Misusing compiler exit codes.** Exit 1 means the compiler correctly rejected an invalid input; exit 2 or another value means a compiler/toolchain failure. Put rejection diagnostics on stderr, not stdout.
- **Ignoring the container and hidden tests.** The grader runs on Ubuntu 24.04 amd64 in Docker and the merge-array task hides 90 cases. Test in the provided image before pushing to `submit`.
- **Modifying the pipeline or grader.** `.gitlab-ci.yml` must be submitted unchanged, the repository must be private, and the submission must be pushed to the `submit` branch.
- **Following outdated Tiger-lab pages.** The 2026 lab is self-designed and language-agnostic; old third-party Tiger compiler repositories do not satisfy the current requirements. Official course accounts are still required for GitLab materials and defense.

## Course Resources

- Course Website: [SE3355 Compilers (2026)](https://ipads.se.sjtu.edu.cn/courses/compilers/)
- Course Schedule: [Schedule and lecture slides](https://ipads.se.sjtu.edu.cn/courses/compilers/Schedule.html)
- Recordings: None listed publicly on the 2026 course pages
- Textbook: [Modern Compiler Implementation in C (Tiger Book), Chinese edition](https://ipads.se.sjtu.edu.cn/courses/compilers/textbook/TigerBook-Chinese.pdf), [English edition](https://ipads.se.sjtu.edu.cn/courses/compilers/textbook/TigerBook-English.pdf); do not redistribute the PDFs
- Assignments: [2026 lab requirements (PDF)](https://ipads.se.sjtu.edu.cn/courses/compilers/assets/2026%E7%BC%96%E8%AF%91%E5%8E%9F%E7%90%86%E8%AF%BE%E7%A8%8B%E5%AE%9E%E9%AA%8C%E8%A6%81%E6%B1%82.pdf), [feature points and submission guide](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/points.html), [lab tutorial](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/tutorial.html), [algorithm tests](https://ipads.se.sjtu.edu.cn/courses/compilers/labs/algorithm.html); CompilerLab GitLab materials require course registration
- Prior exams: [2016–2025 midterms and finals with solutions](https://ipads.se.sjtu.edu.cn/courses/compilers/Prior_Materials.html)

Resource check: 2026-12-21.
