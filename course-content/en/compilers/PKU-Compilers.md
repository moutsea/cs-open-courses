# PKU Compiler Principles Practice

## Descriptions

- Offered by: Peking University
- Prerequisites: Basics of Computer Systems, Data Structures and Algorithms, Programming Fundamentals
- Programming Languages: Choose one from C/C++/Rust
- Difficulty: 🌟🌟🌟🌟
- Class Hour: 60 hours

PKU Compiler Practice builds a SysY-to-RISC-V compiler in C/C++/Rust through Koopa IR, Docker tests and optional optimization levels.

### Overview

**Resource check: 2026-12-21.** The public online documentation repository was last updated on 2026-11-18; its text describes the practice course redesign completed by 2022 and retains 2022 spring deadlines and a grading section still marked TODO. The current public edition is therefore best treated as a self-paced technical guide rather than a live semester schedule.

The course asks learners to build a compiler that translates SysY, a simplified C-like language, to RISC-V assembly. The design is split into two stages—SysY to Koopa IR, then Koopa IR to RISC-V—and then into ten incremental levels. The original collection credits @PKUFlyingPig's `cs-self-learning` write-up, while the tutorial and tooling were designed by course teaching assistant [@MaxXing](https://github.com/MaxXSoft). His linked blog explains the motivation: avoid long setup delays and toy output, give a Docker environment with automatic tests, and make learners implement the AST, semantic analysis, IR generation and target code instead of hiding them behind a framework.

The published environment uses the Docker image `maxxing/compiler-dev`, a Koopa IR runtime library, and local test programs packaged with the documentation. The course supports C/C++, Rust and other implementation choices as long as the project exposes a Makefile, CMakeLists.txt or Cargo.toml that builds an executable named `compiler` in the requested build directory. The online judge at `course.educg.net` and code hosting at `gitlab.eduxiji.net` use accounts issued to enrolled students; repositories must be private and GitLab access uses HTTPS rather than SSH. The command-line contract has three modes: `-koopa` for SysY-to-Koopa tests, `-riscv` for SysY-to-RISC-V tests, and `-perf` for performance testing with the same RISC-V output format.

The documentation, Koopa library, example compiler `kira-rs`, and support scripts are public. The judge and its issued accounts are restricted. The original text from the online documentation and @MaxXing's blog was reorganized here into a third-person guide while preserving the attribution, source links and technical requirements.

### Prerequisites and Preparation

The listed background is basic computer systems, data structures and algorithms, and programming fundamentals. The documentation also assumes basic Linux command-line skills and Git.

Before Lv0:

- **One implementation language:** C, C++ or Rust. Rust users can inspect the `kira-rs` example and use Cargo; C/C++ users can use Make or CMake. The build must place the final binary in the build directory as `compiler`.
- **Docker:** install Docker and pull `maxxing/compiler-dev`. The course recommends developing and testing inside the container so local and judge environments match. Mount the project directory into `/root/compiler` when starting the container.
- **Koopa IR and RISC-V:** understand basic blocks, SSA values, instructions and the RV32 subset used by the course. The Koopa IR library can parse, build and verify IR, so learners do not need to write a parser for the IR itself.
- **Compiler structure:** lexing, parsing, AST construction, symbol tables, semantic analysis, IR generation and instruction selection. The preface explicitly warns that this is not a low-effort course and recommends reading the documentation in order without skipping.
- **Testing tools:** use the local test scripts inside Docker and the Koopa IR interpreter/validator. Keep expected output and input files with each test so regressions are easy to reproduce.

### Assignments and Project Steps

The course is one cumulative project: grow a compiler from a single `main` function into a full SysY-to-RISC-V compiler. Treat each level as a checkpoint and keep a working commit before starting the next one.

1. **Lv0 — Environment:** configure Docker, inspect Koopa IR and RISC-V, and verify that commands run in the mounted container. Output: a working container shell and a hello-world build. Check: no host-path or permission errors and the project directory appears under `/root/compiler`.
2. **Lv1 — Compile `main`:** implement lexing/parsing for the minimal `main` grammar and generate Koopa IR. Output: Koopa IR for a function returning a constant. Check: the file passes Koopa validation and the level's local tests.
3. **Lv2 — First target code:** lower Koopa IR for the minimal `main` to RISC-V assembly. Output: RV32 assembly that returns the expected value. Check: local tests run the assembly and compare behavior.
4. **Lv3 — Expressions:** support unary operators, arithmetic, comparisons and logical expressions. Output: IR and assembly for expression test programs. Check: the operator precedence and boolean conversion cases pass.
5. **Lv4 — Constants and variables:** support local variables, assignments and constants. Output: stack-frame allocation and load/store instructions. Check: tests for declarations, initializers and assignments pass.
6. **Lv5 — Blocks and scopes:** implement nested blocks and lexical scope. Output: correctly resolved variable bindings. Check: in nested blocks, inner bindings shadow outer bindings of the same name.
7. **Lv6 — `if` statements:** translate `if`/`if-else` and short-circuit conditions. Output: basic blocks and branch instructions. Check: nested conditionals behave as expected and the IR branches skip the right operand when the left operand determines the result.
8. **Lv7 — `while` loops:** support loops, `break` and `continue`. Output: loop headers, exits and back edges. Check: loop-termination and nested-loop tests pass.
9. **Lv8 — Functions and globals:** implement function definitions/calls, calling conventions, SysY library functions and global variables. Output: correct argument passing, return values and global data layout. Check: recursive and multi-argument tests pass. Verify that short-circuiting skips a right-hand function call with side effects.
10. **Lv9 — Arrays:** support one-dimensional arrays, multidimensional arrays and array parameters. Output: address computation and memory accesses. Check: all Lv9 functional tests pass in the Docker environment.
11. **Lv9+ — Optional extension:** implement register allocation, optimizations, SSA form, performance testing, or compile more ambitious programs. Output: an optional pass or extension with a measured effect. Check: functional tests remain green and performance numbers are reproducible.

A complete required submission passes both `-koopa` and `-riscv` functional tests through the local harness. The OJ also offers a `-perf` entry that checks correctness and records execution time for a leaderboard. Any extra language feature or optimization beyond the published levels should be labeled as self-designed work.

### Weekly Self-Study Plan

This ten-week plan follows the documentation levels. It is a self-designed schedule, not the official Peking University calendar.

#### Week 1: Docker, Koopa IR and RISC-V basics

- **Topic:** Course rules, container setup, Koopa IR syntax, RV32 registers and instructions.
- **Practice:** Pull the image, mount a project, run the sample IR through the Koopa tools, and compile a minimal C program to RISC-V by hand.
- **Checkable output:** A running container and a hand-written Koopa program that validates.

#### Week 2: Lv1 — minimal compiler

- **Topic:** Lexer/parser structure for SysY and IR generation for `main`.
- **Practice:** Implement the smallest end-to-end frontend and emit Koopa IR.
- **Checkable output:** Lv1 tests pass and the generated IR matches the expected shape.

#### Week 3: Lv2 — first RISC-V backend

- **Topic:** Translating Koopa IR functions, returns and constants to RV32.
- **Practice:** Emit assembly, assemble it in the container and inspect register use.
- **Checkable output:** Lv2 tests compile, run and return the expected values.

#### Week 4: Lv3 — expressions

- **Topic:** Operator precedence, unary and binary expressions, comparisons and logical operators.
- **Practice:** Implement expression translation recursively and test every operator.
- **Checkable output:** Lv3 expression suite passes, including edge values and boolean conversions.

#### Week 5: Lv4 — constants and variables

- **Topic:** Local variables, initializers, constants and stack frames.
- **Practice:** Add stack allocation and load/store generation. Test declarations, initializers and assignments, including cases with large stack offsets.
- **Checkable output:** Lv4 tests pass and stack frames are documented in a short note.

#### Week 6: Lv5 — blocks and scopes

- **Topic:** Nested blocks, lexical scope and symbol-table lookup.
- **Practice:** Maintain a scoped symbol table. Verify that inner bindings shadow outer bindings of the same name and that the outer bindings are visible again after leaving the block.
- **Checkable output:** Lv5 scope tests pass with a symbol-table trace for one nested example.

#### Week 7: Lv6 — conditionals and short-circuit logic

- **Topic:** `if`/`if-else`, basic-block construction and short-circuit evaluation.
- **Practice:** Lower conditions with explicit true/false blocks.
- **Checkable output:** Lv6 tests pass, including nested conditionals. Inspect the IR branches to confirm they skip the right operand for false `&&` and true `||` left operands.

#### Week 8: Lv7 — loops

- **Topic:** `while`, `break`, `continue` and nested control flow.
- **Practice:** Add loop headers, exit blocks and branch patching; test zero-iteration loops.
- **Checkable output:** Lv7 tests pass and a trace shows correct break/continue targets.

#### Week 9: Lv8 — functions and global variables

- **Topic:** Calling conventions, stack frame layout, recursion, SysY library calls and globals.
- **Practice:** Implement argument passing beyond register arguments, return values and global initialization.
- **Checkable output:** Lv8 tests pass, including recursion and calls with many arguments. Verify that short-circuiting skips a right-hand function call with side effects.

#### Week 10: Lv9 arrays and optional Lv9+

- **Topic:** One-dimensional and multidimensional arrays, array parameters, and optional register allocation/optimization.
- **Practice:** Finish Lv9, rerun the full local suite in Docker, then attempt one Lv9+ topic such as register allocation or constant folding.
- **Checkable output:** Clean full-suite run, submission directory, and an optional measured optimization note.

### Common Pitfalls

- **Mixing host and container state.** Build and test inside the provided Docker image; local compiler versions or paths can make a project that works on the host fail on the judge.
- **Ignoring the command-line contract.** The compiler must accept `compiler 阶段 输入文件 -o 输出文件` and support `-koopa`, `-riscv` and `-perf`. The build system must emit `compiler` in the requested build directory.
- **Skipping validation in early levels.** A malformed IR may look plausible but fail later. Run Koopa validation and local tests after each level rather than debugging a large backend at once.
- **Assuming public deadlines and grading are current.** The documentation retains 2022 spring deadlines and says grading is TODO; verify current course rules with the instructor or current OJ if enrolled.
- **Pushing work to a public repository.** The official judge expects private repositories under the issued GitLab account and uses HTTPS; leaking code can trigger academic-integrity checks.
- **Treating optional Lv9+ as required.** Extra optimization and SSA work can earn bonus attention in self-study, but required functional levels should be complete and reproducible first.

## Course Resources

- Course Website: [Peking University Compiler Practice Online Documentation](https://pku-minic.github.io/online-doc/#/), [documentation source repository](https://github.com/pku-minic/online-doc)
- Assignments: [Online Judge](https://course.educg.net) and [EduXiji GitLab](https://gitlab.eduxiji.net) (course-issued accounts; private repositories), [Koopa IR library](https://github.com/pku-minic/koopa)
- Textbook: None; the online documentation is self-contained
- Reference: [kira-rs example compiler](https://github.com/pku-minic/kira-rs), [@MaxXing's introduction to the course practice](https://blog.maxxsoft.net/index.php/archives/145/)

Resource check: 2026-12-21.
