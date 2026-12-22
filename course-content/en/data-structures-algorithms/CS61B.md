# CS61B: Data Structures and Algorithms

## Descriptions

- Offered by: UC Berkeley
- Prerequisites: CS61A, CS88, or E7 (or equivalent background)
- Programming Languages: Java
- Difficulty: 🌟🌟🌟
- Class Hour: 60 hours

### Overview

Berkeley CS61B Spring 2026 teaches Java data structures, testing, and software design; CS61BL Summer 2026 is the accelerated lab-based version.

## Prerequisites and Preparation

The Spring 2026 policies assume CS 61A, CS 88, or E7, or equivalent background, with CS 61A as the main model. No prior Java experience is required, but syntax moves quickly in the first weeks. Prepare by practising recursion, references, abstract data types, and basic testing, and install a JDK, Git, and IntelliJ before Homework 1.

- Implement a linked list and an array-backed list in Java using generics.
- Write JUnit tests for empty, singleton, and duplicate-element cases.
- Practise reading a stack trace and stepping through a debugger.
- Review Big-O and asymptotic analysis from CS 61A or an equivalent course.

## Course Materials and Access

**Spring 2026 (CS 61B).** The selected full-semester version is taught by Josh Hug and Kay Ousterhout, with lectures Monday, Wednesday, and Friday from 1–2 p.m. in Wheeler 150 (checked 2026-12-22). The public site publishes the calendar, policies, lecture slides, lecture code, and a YouTube playlist titled "Spring 2026 - Live Lecture Recordings", plus the Spring 2026 online textbook and assignment pages. Grades are tracked on Beacon rather than bCourses; programming assignments are submitted on Gradescope, with Homework 4: CBTF Practice as the stated exception, and Ed is the Q&A forum. Auditing learners cannot access Beacon or receive a student repository; the policy tells auditors to skip the Beacon step in Homework 1 and clone the skeleton repository directly. Ed, Gradescope submissions, Beacon records, and the in-person exams are restricted to enrolled participants.

**Summer 2026 (CS61BL).** CS61BL is a separate eight-week summer offering taught at twice the normal pace by Peyrin Kao and Sherdil Niyaz, with Monday and Wednesday lectures from 9–10 a.m. in Li Ka Shing 245. The public site lists 21 lab pages (Lab 01–12 and Lab 14–22, with no Lab 13), weekly homeworks, four projects, and exam policies. Lectures are recorded in the bCourses Media Gallery and require CalNet access; Beacon, Gradescope, and Ed also require course or campus credentials. CS 61BL's workload page recommends not taking other courses at the same time.

**Archive and Gradescope audit.** The archived Spring 2018 site announced a public autograder using Gradescope entry code MNXYKX and lists eight homework pages (HW0–HW7, with HW0 optional), 13 lab pages (Lab 1–6 and Lab 9–15, plus setup pages), and projects 0, 1A/1B/1gold, 2, and 3. The Spring 2026 policy page still documents code MB7ZPY for the Spring 2021 public autograder, not for current Spring 2026 credit. Older summaries citing 14 labs, 10 homeworks, and 3 projects match neither the Spring 2018 archive nor Spring 2026; use the counts for the chosen offering.

- **Spring 2026:** [course site](https://sp26.datastructur.es/), [policy details](https://sp26.datastructur.es/policies/), [homeworks](https://sp26.datastructur.es/homeworks/), [projects](https://sp26.datastructur.es/projects/), [textbook](https://cs61b-2.gitbook.io/cs61b-textbook-spring-2026/), [Spring 2026 recordings](https://www.youtube.com/playlist?list=PL8FaHk7qbOD44fDmItR1wrkor8XdfUXC6)
- **CS61BL Summer 2026:** [cs61bl.org](https://cs61bl.org/), [policies](https://cs61bl.org/policies/), [labs](https://cs61bl.org/labs/)
- **Archives:** [Spring 2018](https://sp18.datastructur.es/), [Spring 2024](https://sp24.datastructur.es/), [Fall 2023](https://fa23.datastructur.es/)
- **Grading platform:** [Gradescope](https://www.gradescope.com/)
- **Access notes:** Public pages and lecture recordings cover most concepts; grades, submissions, exams, and CalNet-only bCourses recordings require enrollment. Always use the assignment specifications and skeleton from one offering.

## Assignments and Assessment

**Spring 2026.** The calendar lists ten homeworks (HW1 Setup, HW2 Java Intro, HW3 IntLists, HW4 CBTF Practice, HW5 Asymptotic Analysis, HW6 BSTMaps, HW7 Midterm Review, HW8 HashMaps, HW9 LLRB Set, HW10 Final Review). The policy states at least 10 required homework assignments, 20 points each, capped at 140 points; coding and theory assignments are submitted on Gradescope except Homework 4. Weekly surveys are worth 6 points each up to 60 (ten count), and discussion attendance is 75 points on Track D or zero on Track ND, where design projects receive 875/800 scaling. Mini-projects 0–3 are listed (90 points each, capped at 300) and design projects 4 and 5 are 400 points each (capped at 800, or 875 on Track ND). Midterm 1 is a 225-point computer-based exam at the CBTF, Midterm 2 is 550 points, and the final is 850 points, for 3000 total. Grades are based on fixed point bins rather than a curve, apart from the clobbering policy.

**CS61BL Summer 2026.** The course totals 300 points without curving: lab assignments 40 points (13%), exam prep and recitation credit 15 points (5%), homeworks 15 points (5%, eight weekly homeworks at 2.5 points each with a 15-point cap), Project 0 15 points (5%), Project 1 24 points (8%), Project 2 39 points (13%), Project 3 39 points (13%), midterm 54 points (18%), and final 59 points (20%). Project 3 must be completed with a partner; all exams are in person.

## Projects and Practice

**Official Spring 2026 design projects.**

- **Project 4 (4A–4D): TimeSeries, NGramMap, and Wordnet.** **Steps:** implement an efficient time-series map and an n-gram history map (4A); design an API for a word graph (4B); build the graph with the k = 0 restriction (4C); finish the general k ≠ 0 version (4D). **Completion check:** pass the project's public tests on small and large inputs, verify time and memory behavior, and document the design decisions for the graph representation. **Common pitfalls:** neglecting asymptotic costs of lookup and range queries, mixing node identity with string keys, and failing to test long chains or missing words.
- **Project 5 (5A–5C): Build Your Own World (BYOW).** **Steps:** form a two-person team and complete the partnership and design checkpoints (5A); generate a deterministic world from a seed (5B); add keyboard, mouse, and persistence interactions (5C); complete the synchronous checkoff. **Completion check:** deterministic regeneration from the same seed, interactive acceptance checks, and a checkoff demonstration of required features. **Common pitfalls:** nondeterministic random generation, breaking the input loop or save/load path, and starting implementation before agreeing on the interface.

**Official CS61BL project.** CS61BL has Projects 0, 1, 2, and 3; Project 3 is the partner-based capstone built from scratch with a synchronous checkoff. Use the current CS61BL specification rather than a Spring 2026 CS 61B project page.

**Self-designed practice (not an official assignment): core data structures from scratch.** Implement `LinkedListDeque`, `ArrayDeque`, a BST map, a hash map with resizing, a min-heap, and a disjoint-set structure in Java. **Completion check:** all JUnit tests pass, randomized tests preserve invariants across 1,000 operations, and timing tables match expected asymptotic behavior. **Common pitfalls:** sharing mutable references between methods, forgetting sentinel nodes, and treating hash collisions as impossible.

## Weekly Self-Study Plan

This eight-week sequence mirrors the Spring 2026 lecture order. It is a self-designed study plan, not the official calendar. CS61BL covers the same core topics at double speed in eight weeks with four two-hour labs per week.

### Week 1: Java, classes, lists, and references

- **Topic:** Course setup, Java syntax, classes, references, lists, arrays, and maps (Spring 2026 Weeks 1–2, textbook Chapters 1–3).
- **Practice:** Implement `IntList` and `SLList`; write JUnit tests for empty, single-node, and multi-node lists; inspect reference diagrams in the textbook.
- **Checkable output:** A passing `IntList`/`SLList` test suite and a short explanation of the difference between mutating and reassigning an object reference.

### Week 2: Testing, packages, and deques

- **Topic:** Testing, packages, recursion, `DLList`, resizing arrays, and `ArrayDeque` (Weeks 2–3, Chapters 4–7).
- **Practice:** Build `LinkedListDeque61B` and `ArrayDeque61B` with circular sentinels; test resizing and deque operations against a Java `ArrayDeque` reference.
- **Checkable output:** Randomized deque operations agreeing with `java.util.ArrayDeque` over 1,000 steps, plus boundary tests for empty and one-element deques.

### Week 3: Inheritance and asymptotic analysis

- **Topic:** Interface and implementation inheritance, iterators, comparables, and asymptotics I–III (Weeks 4–6, Chapters 8–13).
- **Practice:** Implement an iterable collection and a comparator; solve the asymptotic analysis exercises and compare two implementations by measured runtime.
- **Checkable output:** Iterator and comparator tests, plus a table of measured slopes for linear, quadratic, and logarithmic algorithms.

### Week 4: Disjoint sets and search trees

- **Topic:** Disjoint sets, BSTs, B-trees, and red–black trees (Weeks 6–8, Chapters 14–17).
- **Practice:** Implement union-find with path compression, a BST map, and a left-leaning red–black tree check; verify height and balance properties.
- **Checkable output:** Random-operation invariant tests and a comparison of tree height on sorted versus random insertion orders.

### Week 5: Heaps, graphs, and traversal

- **Topic:** Heaps, priority queues, tree traversals, graphs, BFS, DFS, and shortest paths (Weeks 8–9, Chapters 18–21).
- **Practice:** Implement a binary min-heap and Dijkstra; compare shortest-path results with a brute-force solver on random small graphs.
- **Checkable output:** Heap invariant tests, shortest-path cross-checks, and runtime measurements for increasing graph sizes.

### Week 6: Minimum spanning trees, DAGs, and hashing

- **Topic:** Minimum spanning trees, directed acyclic graphs, hashing, and tries (Weeks 9–11, Chapters 22–26).
- **Practice:** Implement Kruskal with union-find, topological sorting, and a chained hash map; test collision-heavy inputs and prefix searches.
- **Checkable output:** MST weight checks against brute force, validated topological orders, and hash-table performance at load factors 0.5 and 0.9.

### Week 7: Software engineering and sorting

- **Topic:** Software engineering practices, basic sorts, quicksort, and sorting lower bounds (Weeks 11–14, Chapters 27–32).
- **Practice:** Refactor a small project into interfaces and tests; implement insertion sort, mergesort, and quicksort; measure comparisons on repeated and sorted keys.
- **Checkable output:** A code review checklist, a test suite covering edge cases, and sorting measurements that confirm O(n log n) versus O(n²).

### Week 8: Radix sorts, compression, and review

- **Topic:** Radix sorts, social implications of computing, compression, and final review (Weeks 14–15, Chapters 33–37).
- **Practice:** Implement LSD radix sort and Huffman compression; complete a timed practice exam and review missed concepts.
- **Checkable output:** Round-trip compression tests, a radix-sort timing table, and a scored review sheet with three topics to revisit.

## Course Resources

- Course Website: [CS61BL Summer 2026](https://cs61bl.org/), [CS61B Spring 2026](https://sp26.datastructur.es/), [Spring 2024](https://sp24.datastructur.es/), [Fall 2023](https://fa23.datastructur.es/), [Spring 2018](https://sp18.datastructur.es/)
- Policies: [CS61B Spring 2026 policies](https://sp26.datastructur.es/policies/), [CS61BL Summer 2026 policies](https://cs61bl.org/policies/)
- Recordings: [Spring 2026 official lecture playlist](https://www.youtube.com/playlist?list=PL8FaHk7qbOD44fDmItR1wrkor8XdfUXC6)
- Textbook: [Spring 2026 online textbook](https://cs61b-2.gitbook.io/cs61b-textbook-spring-2026/)
- Assignments: [Spring 2026 homeworks](https://sp26.datastructur.es/homeworks/) and [projects](https://sp26.datastructur.es/projects/). The exact assignment schedule varies by semester.
- Source check: 2026-12-22; Spring 2026, CS61BL Summer 2026, and archived Spring 2018 pages checked.

## Personal resources

All resources and homework implementations used by @InsideEmpire in this course are summarized in [InsideEmpire/CS61B-PathwayToSuccess - GitHub](https://github.com/InsideEmpire/CS61B-PathwayToSuccess).
