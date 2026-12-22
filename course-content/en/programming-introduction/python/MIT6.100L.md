# MIT6.100L: Introduction to CS and Programming using Python

## Descriptions

- Offered by: MIT
- Prerequisites: None
- Programming Languages: Python
- Difficulty: 🌟🌟
- Class Hour: 50 hours+

MIT 6.100L is a full-semester Python introduction to computer science that slows the pace of 6.100A for learners with little experience.

### Overview

Resource check: 2026-12-21. MIT OpenCourseWare publishes the Fall 2022 edition of 6.100L, Introduction to CS and Programming using Python, taught by Dr. Ana Bell. The syllabus states that it is a full-semester version of 6.100A with the same material at a slower pace, for students with little or no programming experience; no prerequisites are listed. It is aimed at students in MIT EECS majors including [Computer Science and Engineering](https://www.eecs.mit.edu/academics/undergraduate-programs/curriculum/6-3-computer-science-and-engineering/), [Artificial Intelligence and Decision-Making](https://www.eecs.mit.edu/academics/undergraduate-programs/curriculum/6-4-artificial-intelligence-and-decision-making/), and [Electrical Engineering and Computation](https://www.eecs.mit.edu/academics/undergraduate-programs/curriculum/6-5-electrical-engineering-with-computing/), taken as an alternative to 6.100A. The course covers computational thinking, Python, simple algorithms and data structures, testing and debugging, and algorithm complexity across 26 lectures.

The recommended textbook is John Guttag's *Introduction to Computation and Programming Using Python*, third edition, though the OCW materials can be followed without it. The original MIT grading was 45% problem sets, 10% mandatory finger exercises, and 45% microquizzes (best 7 of 10). The OCW archive provides the lecture videos, lecture notes, code, finger exercises with solutions, problem sets 0–5 (Problem Set 0 is an ungraded survey and setup), and recitation materials.

Access checked 2026-12-21: OpenCourseWare and the linked YouTube playlist are publicly available without an account; there is no certificate or credit through OCW. The textbook is a commercial MIT Press book, not required for OCW study. There are no public official projects beyond the problem sets and finger exercises; the project suggested below is self-designed.

## Practice and Projects

### Problem Sets 0–5 and Finger Exercises (official)

- **Steps and output:** Complete the short finger exercises after each lecture and the five graded problem sets (Problem Set 0 is setup). For each problem set, implement the required Python functions or programs, test edge cases, and save your solutions; the OCW problem-set index publishes the PDF specifications and starter code.
- **Check:** Compare finger-exercise solutions with the published solutions; for problem sets, run your own tests on the specification examples and record where your implementation fails before revising. The original microquizzes and official grading are not required to follow the public materials.
- **Pitfalls:** Skipping the finger exercises because they look short, mutating a list while iterating over it, confusing `print` with `return`, and assuming OCW publishes problem-set solutions when it does not.

### Suggested Self-Study Project (Not Official)

Build a small command-line budget or grade tracker in Python: read data from a text or CSV file, validate records with exceptions and assertions, store summaries in dictionaries and lists, sort or search the results, and write tests for edge cases including malformed input. This project is self-designed and is not an official 6.100L assignment; the course's official assessment in the OCW archive is the problem-set and finger-exercise material.

## Weekly Self-Study Plan

This twelve-week plan covers the 26 lectures at roughly two or three per week and aligns the problem sets with the relevant topics. The original course met twice a week for a full semester.

### Week 1: Introduction, strings, and branching
- **Topic:** What computation is, Python strings, input/output, branching, and the first finger exercise (Lectures 1–2).
- **Practice:** Run the lecture code, complete Finger Exercise 1, and start Problem Set 0 setup.
- **Checkable output:** A working Python environment, written answers to Finger Exercise 1, and Problem Set 0 setup complete.

### Week 2: Iteration and guess-and-check
- **Topic:** `while` and `for` loops, looping over strings, guess-and-check, and binary representation (Lectures 3–4).
- **Practice:** Complete Finger Exercises 2–3 and implement a loop-based guess-and-check program.
- **Checkable output:** Finger Exercises 2–3 passing and a working guess-and-check program for integer cube roots.

### Week 3: Floats and approximation
- **Topic:** Floating-point representation, approximation methods, and bisection search (Lectures 5–6).
- **Practice:** Complete Finger Exercises 4–5 and compare linear search with bisection on a range of inputs.
- **Checkable output:** A bisection-search program that reports the guess count and correct answer for several test values.

### Week 4: Functions and decomposition
- **Topic:** Decomposition, abstraction, functions, and functions as objects (Lectures 7–8).
- **Practice:** Complete Finger Exercises 6–7 and Problem Set 1, writing small helper functions with docstrings.
- **Checkable output:** Problem Set 1 programs passing your tests and a short note explaining one decomposition choice.

### Week 5: Tuples, lists, mutability, and aliasing
- **Topic:** Lambda functions, tuples, lists, list mutation, aliasing, and cloning (Lectures 9–11).
- **Practice:** Complete Finger Exercises 8–10 and start Problem Set 2 (Hangman), using functions and loops. Add self-designed exercises on lists and tuples.
- **Checkable output:** Use `test_ps2_student.py` to check the Hangman helper functions. Test the separate examples on list cloning, aliasing, and tuples.

### Week 6: Comprehensions, testing, and exceptions
- **Topic:** List comprehensions, testing and debugging, exceptions, and assertions (Lectures 12–13).
- **Practice:** Finish Problem Set 2 (Hangman). For self-designed practice, add assertions and exception tests to earlier code and try invalid inputs.
- **Checkable output:** Run Hangman against the assignment’s sample interactions and run `test_ps2_student.py`. Record one fix from the separate debugging practice.

### Week 7: Dictionaries and recursion
- **Topic:** Dictionaries, recursion, and recursion on non-numeric data (Lectures 14–16).
- **Practice:** Complete Problem Set 3 (Document Distance) using dictionaries and helper functions. Start Problem Set 4 Part A on recursive tree operations.
- **Checkable output:** Pass `test_ps3_student.py` for Document Distance and `test_ps4a_student.py` for the tree exercises.

### Week 8: Classes and inheritance
- **Topic:** Python classes, methods, attributes, and inheritance (Lectures 17–19).
- **Practice:** Continue with Problem Set 4 Parts B and C. For self-designed practice, implement a small class hierarchy based on the lecture examples.
- **Checkable output:** Pass `test_ps4bc_student.py` for Parts B and C. Check inheritance and method overriding in the separate class exercise.

### Week 9: OOP example, timing, and Big O
- **Topic:** An object-oriented fitness tracker example, timing programs, operation counting, Big O, and Theta (Lectures 20–22).
- **Practice:** Time two implementations of the same task and classify their growth rates; complete selected problem-set exercises.
- **Checkable output:** A timing table and a short written Big O/Theta analysis of your algorithm.

### Week 10: Complexity examples and sorting
- **Topic:** Complexity classes, examples, and sorting algorithms (Lectures 23–24).
- **Practice:** Implement insertion sort and mergesort, count comparisons or time them, and complete Problem Set 5.
- **Checkable output:** Sorting implementations with correctness tests and an empirical comparison table.

### Week 11: Plotting, hashing, and simulations
- **Topic:** Plotting, list access, hashing, simulations, and course wrap-up (Lectures 25–26).
- **Practice:** Plot your timing or simulation results, test a hash-based lookup, and review the complexity notes.
- **Checkable output:** A generated plot and a short simulation report with reproducible inputs.

### Week 12: Synthesis and self-designed project
- **Topic:** Integrated review of functions, data structures, OOP, testing, and complexity.
- **Practice:** Complete the self-designed project above and write its README and tests.
- **Checkable output:** A runnable Python project with tests, sample input/output, and a short design note.

## Course Resources

- Course Website: [OCW materials by lecture](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/material-by-lecture/)
- Course Videos: [OCW lecture videos](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-videos/) and [Fall 2022 YouTube playlist](https://www.youtube.com/playlist?list=PLUl4u3cNGP62A-ynp6v6-LGBCzeH3VAQB)
- Course Textbook: *Introduction to Computation and Programming Using Python*, third edition, by John Guttag (optional reference; not required to follow OCW)
- Course Assignments: [Problem Sets 0–5](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/lists/problem-sets/) and [Finger Exercises](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/finger-exercises/)
- Additional lecture materials: [Materials by Type](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/materials-by-type/)

## Personal Resources

Community-maintained notes and problem-set solutions by @Alidme are collected in [Alidme/MIT6.100L - GitHub](https://github.com/Alidme/MIT6.100L).
