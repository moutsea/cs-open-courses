# Introductory C Programming Specialization

## Descriptions

- Offered by: Duke
- Prerequisites: None
- Programming Languages: C
- Difficulty: 🌟🌟🌟🌟
- Class Hour: 110 hours

Duke's Introductory C Programming Specialization is a four-course sequence on C fundamentals, compilation, debugging, pointers, memory, and files.

### Overview

Resource check: 2026-12-21. The specialization is offered by Duke University on Coursera and is listed as a four-course series taught by Andrew D. Hilton, Anne Bracy, and Genevieve M. Lipp. The four courses are Programming Fundamentals (19 hours), Writing, Running, and Fixing Code in C (20 hours), Pointers, Arrays, and Recursion (21 hours), and Interacting with the System and Managing Memory (24 hours). The Coursera page rates it Beginner, requires no prior experience, and estimates five months at 10 hours per week. The material develops algorithms with the Seven Steps problem-solving process, compiles and tests C programs, uses GDB and Valgrind, practices Git and Emacs in the course environment, and covers pointers, arrays, recursion, dynamic memory, strings, multidimensional arrays, command-line input, and file input/output.

The applied learning project runs across several courses: learners write a sorting algorithm and then build a Monte Carlo simulation that calculates poker-hand probabilities, with parts of the poker program introduced as pointers, dynamic memory, and file handling are added. Access checked 2026-12-21: the specialization page and syllabus summaries are public; enrolling and watching lectures requires a Coursera account, and the page lists "Enroll for free" with Coursera Plus as a paid option. Verified certificates and graded assessment access follow Coursera's paid or financial-aid policies, while free audit availability can vary by course. No separate textbook is required; readings and programming assignments are delivered through Coursera.

## Course Projects and Assignments

### Applied Learning Project: sorting and poker-hand probability (official)

- **Steps and output:** Build a sorting program using the course's algorithm-development steps, then extend a playing-card and hand-evaluation program across the later courses until it can run a Monte Carlo simulation that estimates winning probabilities for poker hands.
- **Check:** Verify the sorter on ordered, reversed, and duplicate-heavy inputs; validate hand evaluation with known poker hands; compare simulation estimates with exact probabilities for small cases; run memory-checking tools on dynamically allocated data.
- **Pitfalls:** Sorting comparisons or bounds that fail on duplicates, card representation that conflates rank and suit, random-number seeding that hides bias, memory leaks or invalid reads in hand and deck structures, and integer overflow in simulation counters.

### Suggested Extension (Not Official)

After completing the Coursera project, add a reproducible experiment that runs the Monte Carlo simulation at several sample sizes, plots error against sample count, and verifies a poker-hand evaluator against exact combinatorial counts. This extra analysis is a self-designed exercise, not a graded Coursera assignment.

## Weekly Self-Study Plan

This eight-week plan groups the four Coursera courses into two weeks each. It follows the published topic order; Coursera lets learners work at their own pace and may change individual module names.

### Week 1: Problem solving and C fundamentals

- **Topic:** The Seven Steps problem-solving process, algorithms, variables, expressions, conditionals, and loops.
- **Practice:** Work through the Programming Fundamentals modules, write small programs for arithmetic and branching, and trace algorithms on paper before coding.
- **Checkable output:** A set of short C programs that compile cleanly and match hand-computed outputs on at least three test inputs each.

### Week 2: Functions, data types, and code planning

- **Topic:** Functions, decomposition, arrays, integer and floating-point representations, and planning programs before typing code.
- **Practice:** Complete the remaining Programming Fundamentals modules and implement a planned program with functions and data validation.
- **Checkable output:** A working multi-function C program plus a short test log covering normal and invalid inputs.

### Week 3: Writing, compiling, and testing C code

- **Topic:** The compilation pipeline, preprocessor, make, code style, systematic testing, and debugging strategy.
- **Practice:** Work through Writing, Running, and Fixing Code in C: compile with explicit warnings, run the supplied Makefile/Valgrind workflow, and write tests before fixing bugs.
- **Checkable output:** A compiled project with a clean build log, a test table showing failing and passing cases, and a Git commit recording the fix.

### Week 4: GDB and Valgrind debugging

- **Topic:** Breakpoints, stepping, inspecting frames, assertions, Valgrind Memcheck, and reading diagnostics.
- **Practice:** Reproduce the course's buggy programs, use GDB to inspect state, and run Valgrind to locate invalid reads, uninitialized values, and leaks.
- **Checkable output:** A debugging log with GDB commands and frame values, plus a Valgrind-clean run after the fix.

### Week 5: Pointers, arrays, and strings

- **Topic:** Address arithmetic, pointer parameters, array decay, C strings, and multidimensional arrays.
- **Practice:** Work through Pointers, Arrays, and Recursion, implementing array and string operations without relying on library shortcuts where the course asks for manual code.
- **Checkable output:** Unit-tested implementations of array and string routines with boundary tests for empty inputs and exact-size buffers.

### Week 6: Recursion

- **Topic:** Recursive functions, base cases, call stacks, and recursive algorithms.
- **Practice:** Implement the recursion exercises and trace recursive calls with GDB or on paper; compare iterative and recursive versions.
- **Checkable output:** Recursive programs that pass the course's test cases, plus a stack-trace diagram explaining one recursion's base and recursive cases.

### Week 7: Dynamic memory and system interaction

- **Topic:** `malloc`, `free`, `realloc`, `getline`, command-line input, file input/output, and memory ownership.
- **Practice:** Work through Interacting with the System and Managing Memory, allocating and freeing data structures under Valgrind.
- **Checkable output:** A program that reads and writes files with dynamic buffers, verified by Valgrind to have no leaks or invalid accesses.

### Week 8: Course project integration

- **Topic:** The card representation, hand evaluation, simulation loops, and project integration used in the Monte Carlo poker project.
- **Practice:** Assemble the sorting and poker-hand components, run the Monte Carlo simulation, and cross-check small cases by enumeration.
- **Checkable output:** A runnable simulation with seeded results, a comparison table against exact probabilities for simple hands, and a short design note explaining memory ownership.

## Course Resources

- Course Website: [Introductory C Programming Specialization](https://www.coursera.org/specializations/c-programming)
- Course Videos: lectures are delivered inside the Coursera courses listed above; no separate public recording archive is linked
- Course Textbook: No required textbook; readings and assignments are provided on Coursera
- Course Assignments: [Programming Fundamentals](https://www.coursera.org/learn/programming-fundamentals), [Writing, Running, and Fixing Code in C](https://www.coursera.org/learn/writing-running-fixing-code), [Pointers, Arrays, and Recursion](https://www.coursera.org/learn/pointers-arrays-recursion), and [Interacting with the System and Managing Memory](https://www.coursera.org/learn/interacting-system-managing-memory)

## Personal Resources

Community-maintained assignment work by @haidongji is collected in [Duke Coursera Intro C](https://code.haidongji.com/Duke_Coursera_Intro_C/).
