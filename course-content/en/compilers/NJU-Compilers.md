# NJU Compilers

## Descriptions

- Offered by: Nanjing University
- Prerequisite: Discrete Mathematics, C and Java fundamentals, Data Structures and Algorithms
- Programming Languages: Java
- Difficulty: 🌟🌟🌟
- Learning Hours: 80

NJU Compilers uses ANTLR 4, Java and LLVM 13 to build a SysY-to-RISC-V compiler in 8–10 labs, with public 2024 docs, videos and exercises.

### Overview

**Resource check: 2026-12-21.** The public documentation site currently displays the 2024 edition of the Nanjing University Software Institute compilers course, with 2023 and 2022 material hidden behind comments in its navigation. The 2024 course runs for software-engineering undergraduates and lists its teaching platform as a public documentation site, GitHub repositories for slides, demonstrations and problem sets, and a Bilibili collection of lecture recordings.

The course starts with ANTLR 4 and gradually fills in the theory behind lexing, parsing, attributes and code generation. The 2024 lecture sequence covers ANTLR lexer generation, regular expressions and automata, handwritten lexers, ANTLR parsing, context-free grammars, LL(1), ANTLR's ALL(*) and precedence-climbing ideas, symbol tables, attribute grammars, LLVM IR, IR generation for expressions and control flow (including backpatching), RISC-V assembly, LR(0), SLR/LR(1)/LALR(1), instruction selection and register allocation. The theoretical reading follows the Dragon Book, with supplementary books on ANTLR 4 and compilers.

Assessment in the 2024 edition divides into written homework (about ten voluntary problem sets worth 0 points), labs (60%, eight to ten experiments) and a two-hour open-book final exam (40%). The public lab index lists L0 environment setup, L1 lexer, L2 parser with error recovery, highlighting and formatting, L3 type checking, L4 LLVM IR for `main`, expressions and variables, L5 functions and control flow, L6 RISC-V code generation with register allocation, plus optional L7 static checker and L8 arrays. L0 does not count toward the overall grade. If you attempt it, submit the PDF report specified in the manual. L1–L8 require no lab reports.

The lab toolkit is specific: JDK 11, ANTLR Parser Generator 4.9.1, LLVM 13.0.1 through JavaCPP 1.5.7, GNU Make, a modified RARS simulator that counts executed loads and stores, and the `oj.compilers.cpl.icu` online judge. The documented evaluation environment is Ubuntu 20.04. Slides, demo repositories, problem sets with reference answers, lab manuals and the 2024 Bilibili recordings are public. OJ accounts are issued to enrolled students, and external learners must follow the account-application instructions on the course lab page; written homework is submitted through the restricted Teaching Square platform. Discussion-platform access changes between terms, so the course site's current notice is the authoritative entry.

### Prerequisites and Preparation

The 2024 course-information page lists C, Java, discrete mathematics (proof strategies, sets and relations), data structures and algorithms (stacks, trees, depth-first search, basic graph algorithms, greedy methods) and familiarity with observer/visitor design patterns. Java is required for the labs, and C is needed to understand the source language conventions.

Prepare the environment carefully:

- **Java and ANTLR:** install JDK 11 and `antlr-4.9.1-complete.jar` at the location expected by the lab scripts. Put the jar in `CLASSPATH` and create an `antlr4` alias or IDE plugin. Version mismatches cause grammar or runtime failures that are unrelated to the compiler logic.
- **LLVM Java bindings:** install LLVM 13.0.1, the matching JavaCPP jars and the platform-specific jar. Labs 4–6 use the Java LLVM API to emit and translate IR; do not substitute newer or older jar versions.
- **RISC-V simulator:** use the course's modified RARS jar. It reports executed load/store counts, which the judge uses to check register allocation efficiency.
- **Git and submission.** Create a branch for each lab (`lab0`, `lab1`, …) and preserve the Git commits created automatically during compilation. Configure the Makefile, `submit.sh` and `.gitignore` before coding. Keep generated files out of Git. Before the deadline, submit to the regular assignment. Run `make submit` to package and automatically upload the archive to the OJ, or manually upload `submit.zip` to that assignment.
- **Graded extensions.** Students may request an extension of up to 72 hours after the deadline. The highest lab submission score is counted at 70% under the extension policy.
- **Self-testing after the deadline.** With an OJ account, switch to the lab's `copy` branch and submit to the assignment of the same name. For example, after L2 closes, switch to the `lab2-copy` branch and submit to the `lab2-copy` assignment. Use the public samples for local testing if you do not have an OJ account.
- **Testing:** start from the public sample programs and the lab manuals' expected outputs. Lab1 writes to standard error, Lab2 writes to standard output; mixing those streams fails the judge even when token output is correct.

### Assignments and Project Work

The labs build one SysY compiler in stages. Since each stage reuses the previous one, keep a working baseline and tag it before adding a new phase.

1. **L0 — Environment and workflow.** Run the course initialization script, verify the initial Git commit, student information and `submit.sh`, and keep the repository path free of spaces or Chinese characters. In `src/Main.java`, take the text file path from the command line and print its contents unchanged to `stdout`. Run `make run FILEPATH=hello.txt` and compare the output with `cat hello.txt`, including whether the file ends with a newline. Repeat with a different file path to check for hard-coding, and check that there is no extra newline. To verify the OJ workflow, follow the submission routes above. For self-testing after the deadline, use the corresponding `copy` assignment if you have access, or record your local results.
2. **L1 — Lexer:** implement a SysY lexer with ANTLR 4. Output: token lines or lexical errors on standard error, with hex/octal integers converted to decimal. Check: all token classes and error cases match the required format.
3. **L2 — Parser and tooling:** write `SysYParser.g4` using `tokenVocab`, report all syntax errors, then implement syntax highlighting (ANSI colors and rainbow brackets) and code formatting on standard output. Check: error recovery reports every syntax error; valid programs produce the exact colored/formatted output.
4. **L3 — Type checking:** check declarations, function signatures, scopes, arrays, expression types and return statements. Output: semantic error reports with type numbers or `No semantic errors in the program!` on standard error. Check: each error class has a test program and valid programs print `No semantic errors in the program!` on standard error without false positives.
5. **L4 — LLVM IR for main, expressions and variables.** In Part 1, emit IR for `main` and literal arithmetic expressions. Match the sample IR format, including the blank third line and the `mainEntry` label. The values of `ModuleID` and `source_filename` may vary. In Part 2, add local and global variables and `const int` constants. Cover declarations, initialization and uses, plus assignments to variables. Run the generated `.ll` and check its return value on the official `return a + g_var` sample and on assignment cases.
6. **L5 — Functions and control flow:** translate function definitions and calls, `if`/`if-else`, nested `while`, `break`, `continue` and short-circuit logical expressions. Output: LLVM IR. Check: run compiled programs for each construct, especially nested loops and short-circuit side effects.
7. **L6 — RISC-V code generation and register allocation.** SysY inputs are limited to the L4 subset. Translate the generated LLVM IR to RV32 assembly. Part 1 covers `main` and expressions. Part 2 adds local and global variables and can use memory before register allocation. Part 3 requires linear scan register allocation. Run the assembly in the modified RARS and check functional results and executed load/store counts against the OJ limits.
8. **L7 — Optional static checker:** extend analysis checks beyond the required type checker. Verify that input without semantic errors produces no output. For the manual’s faulty sample, check standard error (`stderr`) for one `Error type 12 at Line 20` and three `Error type 16 at Line 43` diagnostics.
9. **L8 — Optional arrays:** allow one-dimensional arrays as function parameters. Output: LLVM IR. Check the function call and indexed array access against the official `combine` sample that merges two sorted arrays.

The written problem sets in the public repository can be used for exam preparation; answers are marked as reference material and may contain errors. For self-study, label any extra compiler feature or test suite as self-designed; do not assume it matches the official OJ scoring.

### Weekly Self-Study Plan

This ten-week plan follows the 2024 public lecture sequence and lab releases. It is a self-designed schedule, not the official semester calendar.

#### Week 1: Course overview, environment and ANTLR

- **Topic:** Compiler structure, course workflow, L0 setup and ANTLR 4 basics.
- **Practice:** Initialize the lab repository, build the LLVM/RARS environment and run the sample lexer grammar.
- **Checkable output:** A compiled sample project and a successful local packaging test.

#### Week 2: Lexical analysis

- **Topic:** Regular expressions, finite automata, ANTLR lexer rules and L1 requirements.
- **Practice:** Implement the SysY lexer, with comments, numeric bases and all error types.
- **Checkable output:** L1 output matches the sample format on valid and invalid programs; decimal conversion is verified.

#### Week 3: Parsing and AST construction

- **Topic:** Context-free grammars, ANTLR parser rules, operator precedence and L2 error recovery.
- **Practice:** Write `SysYParser.g4`, integrate it with the lexer, and implement error reporting for multiple errors in one file.
- **Checkable output:** All syntax-error samples report every error with the correct line number and type B prefix.

#### Week 4: Semantic analysis and type checking

- **Topic:** Symbol tables, scopes, function signatures, type rules and L3 diagnostics.
- **Practice:** Implement a visitor-based type checker and cover every error type in the lab manual.
- **Checkable output:** Semantic error suite passes and clean programs print the required success message.

#### Week 5: LLVM IR fundamentals

- **Topic:** LLVM modules, functions, basic blocks, SSA values and the Java LLVM API.
- **Practice:** Configure the LLVM jars. Emit IR for `main` and literal expressions in Part 1, then add local and global variables, constants and variable assignments in Part 2.
- **Checkable output:** The Part 1 IR format matches the sample. The Part 2 IR runs with `clang`/`lli` and produces the expected values, including 3 for the `return a + g_var` sample.

#### Week 6: IR for functions and control flow

- **Topic:** IR generation for functions, `if`, `while`, `break`/`continue` and short-circuit logic.
- **Practice:** Build basic blocks and branch targets systematically; implement backpatching for nested control flow.
- **Checkable output:** L5 programs compile and run correctly, with tests for nested loops and skipped side effects.

#### Week 7: RISC-V assembly and ABI

- **Topic:** RV32 instructions, stack frames, calling conventions, RARS and L6 requirements.
- **Practice:** Emit RV32 assembly for `main` and expressions in Part 1, then add local and global variables in Part 2.
- **Checkable output:** The generated assembly runs in RARS and passes L6 Parts 1 and 2.

#### Week 8: Register allocation and backend completion

- **Topic:** Liveness, interference, linear scan allocation and load/store cost.
- **Practice:** Implement the required Part 3 linear scan allocation. Check executed load/store counts in the modified RARS and fix spills.
- **Checkable output:** All L6 functional tests pass and execution costs meet the OJ limits.

#### Week 9: LR parsing and instruction selection topics

- **Topic:** LR(0), SLR, LR(1), LALR(1), instruction selection and register allocation theory.
- **Practice:** Work through the LR and code-generation problem sets. If you attempt L7, run the checker on a clean program and the manual’s faulty sample.
- **Checkable output:** Written solutions to the problem sets. If you attempt L7, record both results. Input without semantic errors produces no output. The manual’s faulty sample produces one `Error type 12 at Line 20` and three `Error type 16 at Line 43` diagnostics on `stderr`.

#### Week 10: Review, optional arrays and submission

- **Topic:** Course review, optional L8 arrays and OJ workflow.
- **Practice:** Implement L8 if time permits and rerun all lab branches. For post-deadline OJ practice, switch to the corresponding `copy` branch and submit to the matching assignment.
- **Checkable output:** A clean repository, a submission package and a table of OJ results or local test results if no OJ account is available.

### Common Pitfalls

- **Using the wrong tool versions.** ANTLR 4.9.1, JDK 11, LLVM 13.0.1 and the matching JavaCPP jars are tightly coupled; upgrades are not drop-in replacements.
- **Mixing output streams.** L1 requires standard error while L2 requires standard output. Verify with shell redirection instead of trusting the terminal visually.
- **Mixing up L2 and L3 diagnostics.** L2 reports all syntax errors. L3 reports one diagnostic when a statement such as `int b = a(c);` triggers multiple error types. It reports each occurrence when the same error type is triggered repeatedly, such as three variable redefinitions on one line.
- **Skipping Git and Makefile conventions.** The grader builds through the Makefile and inspects commit history, and incorrect branch names or a missing submission script can cause the grader to fail.
- **Ignoring register allocation cost.** L6 uses executed load/store counts as a pass criterion; naive spilling may be functionally correct but still fail.
- **Assuming external access is unconditional.** OJ accounts require the application procedure on the course lab page, and discussion-platform invitations are semester-dependent. External learners should verify current entry rules before relying on the OJ.

## Course Resources

- Course Website: [Compiler@NJU-SE 2024 documentation](http://docs.compilers.cpl.icu/), [slides and demo-code repository](https://github.com/courses-at-nju-by-hfwei/compilers-lectures)
- Recordings: [2024 Compilers Bilibili collection](https://space.bilibili.com/479141149/lists/2312309)
- Textbook: *Compilers: Principles, Techniques, and Tools* (Dragon Book, undergraduate edition); ANTLR 4 and LLVM references are listed on the course site
- Assignments: [2024 lab guide, OJ instructions and account application](http://docs.compilers.cpl.icu/#/2024/lab), [problem-set repository](https://github.com/courses-at-nju-by-hfwei/compilers-problem-set), [Online Judge](https://oj.compilers.cpl.icu/)
- Course Discussion: if external access is offered, use the entry published on the course website

Resource check: 2026-12-21.
