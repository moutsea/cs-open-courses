# MIT 6.092: Introduction To Programming In Java

## Descriptions

- Offered by: MIT
- Prerequisites: None required; some prior programming experience helpful
- Programming Languages: Java
- Difficulty: 🌟🌟
- Class Hour: less than 15 hours

MIT 6.092 is a January IAP introduction to Java, pairing seven short lectures and labs with seven small programming assignments.

### Overview

Resource check: 2026-12-21. MIT OpenCourseWare publishes the January IAP 2010 edition of 6.092, Introduction to Programming in Java, taught by Evan Jones, Adam Marcus, and Eugene Wu. The syllabus schedules four weeks with two lecture sessions and two lab sessions per week, each session lasting one hour. The course catalog lists seven lecture topics: types, variables, and operators; more types, methods, and conditionals; loops and arrays; objects and classes; access control, class scope, packages, and the Java API; design, debugging, and interfaces; and inheritance, exceptions, and file input/output. There are seven programming assignments, several with starter files or sample data.

The syllabus says the course is designed for students with some programming experience, while motivated learners with none can still succeed; each class combines a one-hour lecture with a one-hour assisted lab. The suggested textbook is *How to Think Like a Computer Scientist* (Think Java), available online through the link below. The original OCW setup instructions mention Java 6 and Eclipse, so current learners should use a maintained JDK and IDE or command-line tools while keeping the same language features.

Access checked 2026-12-21: the MIT OpenCourseWare syllabus, lecture notes, assignments, starter files, and sample text files are publicly accessible without a login. No lecture recordings are listed on the OCW course pages. The linked textbook page is external and public. Community repositories by @SinanTang, @sirrice, and @Harbour-z are separate from MIT and linked under Personal Resources.

## Projects and Assignments

The seven assignments below are official MIT 6.092 OCW exercises. The original course ran in January IAP; the weekly plan later is a self-paced ordering of the same topics.

### Assignment 0: GravityCalculator (official)

- **Steps and output:** Run the supplied `GravityCalculator` starter, record its unmodified output as a comment, then modify the program to compute the falling object's final position using gravity, initial velocity, falling time, and initial position.
- **Check:** The program prints the computed position for the provided inputs (gravity -9.81 m/s², initial velocity 0, falling time 10, initial position 0) and explains the calculation in comments.
- **Pitfalls:** Using integer division instead of floating-point arithmetic, forgetting the initial velocity or position terms, and leaving the original placeholder output unchanged.

### Assignment 1: FooCorporation (official)

- **Steps and output:** Write a method that computes weekly pay: base pay for up to 40 hours, 1.5 times base pay for overtime hours, base pay must be at least $8.00 per hour, and more than 60 hours is an error; print an error instead of computing invalid cases.
- **Check:** Test the boundary hours 40 and 60, a pay below minimum wage, and several normal employees; verify overtime uses 1.5x and not 2x.
- **Pitfalls:** Applying overtime to all hours instead of only hours over 40, checking hours after computing pay, and failing to print an error when either constraint is violated.

### Assignment 2: Marathon (official)

- **Steps and output:** Given parallel arrays of runner names and times, write a method returning the index of the fastest runner and print that runner's name and time; optionally find the second fastest without duplicating the comparison logic.
- **Check:** Run on the supplied 17 runners, confirm the fastest time and name, and test the second-fastest method by excluding the first winner.
- **Pitfalls:** Returning the minimum time instead of its index, mixing up names and times arrays, and finding the second fastest by sorting the entire array unnecessarily or reusing the winner index.

### Assignment 3: Library (official)

- **Steps and output:** Implement the missing methods in `Book` (title, availability, borrow, return) and `Library` (add, list available books, borrow, return) using the supplied skeleton files.
- **Check:** Write a small driver that adds books, borrows an available one, rejects a second borrow, returns it, and prints the available list; verify each state transition.
- **Pitfalls:** Allowing an unavailable book to be borrowed, removing the wrong book when duplicates exist, forgetting to update both book and library state, and leaving skeleton methods unimplemented.

### Assignment 4: Graphics! (official)

- **Steps and output:** Use the supplied `SimpleDraw`, `BouncingBox`, and `DrawGraphics` classes to add three shapes to the window and three `BouncingBox` objects moving in different directions, stored in an `ArrayList`.
- **Check:** Run the program and confirm the shapes draw and the boxes move and bounce at the window edges.
- **Pitfalls:** Not adding the boxes to the drawing loop, using a fixed list instead of `ArrayList`, starting boxes outside the window, and forgetting to update positions before redrawing.

### Assignment 5: Graphics strikes back! (official)

- **Steps and output:** Refactor the bouncing-box program so `Bouncer` moves objects that implement the supplied `Sprite` interface; complete the required sprite/bouncer methods in the provided project archive.
- **Check:** Run the program and verify each sprite moves, reflects at every edge, and keeps its own direction and size.
- **Pitfalls:** Implementing all methods of the `Sprite` interface incorrectly, using the wrong object's dimensions for edge checks, reversing only one velocity component, and breaking polymorphism by checking concrete classes.

### Assignment 6: Magic squares (official)

- **Steps and output:** Read the supplied files `Mercury.txt` and `Luna.txt` line by line, parse the numbers, and verify whether every row, every column, and both diagonals have the same sum; handle `IOException`.
- **Check:** Report the computed common sum and whether each file is a magic square; verify a file that fails on rows, columns, or diagonals is rejected with a clear message.
- **Pitfalls:** Assuming fixed whitespace or single-digit numbers, summing the wrong diagonal, ignoring exception handling, and not closing file resources.

## Weekly Self-Study Plan

The original course runs in four weeks; this seven-week plan gives one assignment per week at a self-study pace. Lecture topics follow the OCW lecture notes.

### Week 1: Types, variables, operators, and GravityCalculator
- **Topic:** Java compilation, primitive types, variables, operators, and the first assignment.
- **Practice:** Read Lecture 1, run the unmodified `GravityCalculator`, then implement the falling-position calculation.
- **Checkable output:** A compiled `GravityCalculator` printing the correct position and containing the original output as a comment.

### Week 2: Methods, conditionals, and FooCorporation
- **Topic:** Methods, conditionals, boolean logic, and input validation.
- **Practice:** Read Lecture 2 and write the pay calculator with minimum-wage and maximum-hour checks.
- **Checkable output:** Output for at least four test employees covering normal, overtime, minimum-wage error, and over-60-hours error cases.

### Week 3: Loops and arrays with Marathon
- **Topic:** Loops, arrays, indexing, and methods returning indices.
- **Practice:** Read Lecture 3, implement fastest and optional second-fastest methods, and test with the supplied runners.
- **Checkable output:** Printed fastest runner name and time plus a test proving the second-fastest result.

### Week 4: Objects and classes with Library
- **Topic:** Classes, objects, encapsulation, and state changes.
- **Practice:** Read Lecture 4 and implement `Book` and `Library` from the skeleton.
- **Checkable output:** A driver demonstrating add, list, borrow, failed re-borrow, return, and updated available list.

### Week 5: Access control, packages, and Graphics!
- **Topic:** Packages, visibility, the Java API, `ArrayList`, and simple graphics.
- **Practice:** Read Lecture 5 and complete the three-shape, three-moving-box graphics program.
- **Checkable output:** A running animation with three shapes and three boxes bouncing in different directions.

### Week 6: Design, debugging, and interfaces with Graphics strikes back!
- **Topic:** Interfaces, polymorphism, object design, assertions, and debugging with Eclipse warnings.
- **Practice:** Read Lecture 6 and refactor the bouncing graphics using `Sprite` and `Bouncer`.
- **Checkable output:** A running refactored animation where each sprite bounces correctly and is handled through the interface.

### Week 7: Inheritance, exceptions, and file input/output with Magic squares
- **Topic:** Inheritance, exception handling, file input/output, and two-dimensional data.
- **Practice:** Read Lecture 7 and complete the Magic squares reader; then review advanced follow-on material at the linked MIT 6.005/6.031 course.
- **Checkable output:** A program that reads both supplied files, reports row/column/diagonal sums, and handles input/output errors cleanly.

## Course Resources

- Course Website: [MIT 6.092 January IAP 2010 syllabus](https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/pages/syllabus/)
- Course Videos: None (no lecture recordings are listed on OCW)
- Textbooks: [How to Think Like a Computer Scientist](https://greenteapress.com/wp/think-java/)
- Lecture Notes: [MIT 6.092 lecture notes](https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/pages/lecture-notes/)
- Assignments: [MIT 6.092 assignments](https://ocw.mit.edu/courses/6-092-introduction-to-programming-in-java-january-iap-2010/pages/assignments/)
- Follow-on course: [MIT 6.005/6.031](../../软件工程/6031.en.md)

## Personal Resources

Community-maintained problem-set work by @SinanTang is collected in [SinanTang/MIT6092-Introduction-to-Programming-in-Java_problem-sets - GitHub](https://github.com/SinanTang/MIT6092-Introduction-to-Programming-in-Java_problem-sets).

Community-maintained problem-set work by @sirrice is collected in [sirrice/6092 - GitHub](https://github.com/sirrice/6092).

Community-maintained problem-set work by @Harbour-z is collected in [Harbour-z/MIT6.092 - Github](https://github.com/Harbour-z/Course_learning/tree/main/MIT6.092).
