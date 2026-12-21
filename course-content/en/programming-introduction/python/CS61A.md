# CS61A: Structure and Interpretation of Computer Programs

## Descriptions

- Offered by: UC Berkeley
- Prerequisites: Math 1A corequisite (may be taken concurrently); no formal programming prerequisite
- Programming Languages: Python, Gleam, SQL, JavaScript (TypeScript optional)
- Difficulty: 🌟🌟🌟
- Class Hour: 50 hours

UC Berkeley CS61A is a first programming course built around abstraction, recursion, data structures, objects, interpreters in Gleam, and SQL.

### Overview

Resource check: 2026-12-21. This page follows the Fall 2026 offering of CS 61A at UC Berkeley, taught by John DeNero and Kay Ousterhout. The course site lists 40 lectures, 12 labs, 10 homeworks, and four projects: Hog, Computer Aided Typing Software (Cats), Ants Vs. SomeBees, and Animator. Assessment is 300 points: three midterms (20, 20, and 45 points), a final exam (75 points), quizzes (10 points, best 5 of 8), homework (10 points), projects (100 points), lab (10 points), and discussion (10 points). The Fall 2026 update adds a two-week software-application unit using AI-assisted programming and replaces Scheme with Gleam for functional programming and interpreters; the languages used are Python, Gleam, SQL, and JavaScript, with TypeScript optional in the Animator project.

The CS61 series starts with CS61A and continues with [CS61B](../../data-structures-algorithms/CS61B.md) on data structures and algorithms and CS61C on computer architecture. Math 1A is a corequisite and may be taken concurrently; there is no formal programming prerequisite, but the syllabus states that learners without prior programming experience typically need more time and recommends [CS10](https://cs10.org/sp22/) or AP Computer Science A preparation. Learners seeking a gentler introduction can compare Berkeley CS10 or Harvard [CS50](https://csdiy.wiki/编程入门/C/CS50/), and can return to CS61A later.

Access checked 2026-12-21: the Fall 2026 course site, syllabus, calendar, resources, project specifications, past exams and study guides, lecture video links, and the online textbook *Composing Programs* are public. Backups for Spring 2026, Fall 2024, Spring 2022, and Fall 2020 are also linked below, along with Spring 2024 and Fall 2022 Bilibili recordings. Gradescope, Ed, PrairieLearn/PrairieTest, Preceptor and Provenance, checkoff interviews, labs, discussions, quizzes, and exams require Berkeley enrollment or course platform access. Askademia links from the lecture calendar are external and may require an account.

## Projects and Assessments

The four projects below are official Fall 2026 CS61A assignments. Project work may be done with a partner, but each student must understand and submit their own work; the course uses Provenance logs and short checkoff interviews with Preceptor or staff to verify understanding.

### Project 1: The Game of Hog (official)

- **Steps and output:** Implement the dice-game rules in Phase 1 (Problems 0–5) and the strategy functions in Phase 2 (Problems 6–11), using control statements and higher-order functions. The checkpoint is due September 10, 2026, and the complete project is due September 17, 2026; the project is worth 25 points.
- **Check:** Run the provided local tests after each problem, complete the checkpoint submission, pass the checkoff interview, and submit the Provenance bundle.
- **Pitfalls:** Misreading the Sow Sad, Boar Brawl, or other special rules, skipping the checkpoint, and sharing typed code with a partner instead of each typing out the solutions.

### Project 2: Computer Aided Typing Software (official)

- **Steps and output:** Build the typing test and autocorrect logic in `cats.py` across Phases 1–4: typing accuracy, autocorrect, multiplayer, and the optional efficiency extension. The checkpoint is due September 28, 2026, and the complete project is due October 2, 2026; the project is worth 20 points.
- **Check:** Run the provided tests and the local GUI, compare autocorrect suggestions with the specification, and verify that only `cats.py` is modified.
- **Pitfalls:** Recomputing expensive word-match scores on every keystroke, changing files outside `cats.py`, mishandling capitalization or exact word matches, and skipping the multi-file submission requirements.

### Project 3: Ants Vs. SomeBees (official)

- **Steps and output:** Implement the tower-defense game in `ants.py` across Phase 1 (basic gameplay), Phase 2 (more ants), and Phase 3 (water and might). Checkpoint 1 is due October 16, checkpoint 2 is due October 21, and the complete project is due October 23, 2026; the project is worth 25 points.
- **Check:** Run the local tests and GUI, verify each ant's action against the game rules, and confirm that only `ants.py` is edited.
- **Pitfalls:** Forgetting to call the superclass constructor in a subclass, updating health or food in the wrong order, returning incorrect damage or blocking behavior, and breaking existing ants while adding new ones.

### Project 4: Animator, Gleam or TypeScript (official)

- **Steps and output:** Choose either the Gleam version or the TypeScript version of the Animator web application. In Phase 1 (Problems 1–8), implement the interpreter for the drawing language in `src/`; in Phase 2 (Problems 9–11), implement the animation interface; in Phase 3 (Problems 12–14), create an extension, deploy the app, and record a demonstration. Checkpoint 1 is due November 19, checkpoint 2 is due November 24, and the complete project is due December 2, 2026; the project is worth 30 points.
- **Check:** Run the provided tests for each phase, verify checkpoint submissions, confirm the extension runs in the browser, and follow the project page's current collaboration, Provenance, AI-use, and coding-agent rules.
- **Pitfalls:** Mixing the two language versions after starting, ignoring evaluation limits or error handling in the interpreter, choosing an extension that is too large, and failing to follow the current AI-assistant policy for the application project.

There is also an optional Hog Strategy Contest due October 12, 2026; it is an extra contest, not one of the four required projects.

## Weekly Self-Study Plan

This twelve-week plan follows the Fall 2026 lecture topics, homework releases, and project checkpoints. Quizzes, checkoffs, and exams require enrollment; self-learners can use the public past exams, study guides, and local project tests.

### Week 1: Welcome, functions, and control
- **Topic:** Course overview, Python functions, control statements, and environment diagrams (Lectures 1–4); Lab 0 and Lab 1; Homework 1 released.
- **Practice:** Install Python, run the local lab/homework tests, complete Lab 0 and Lab 1, and start the Hog rules.
- **Checkable output:** Passing Lab 0 and Lab 1 tests and working solutions for Homework 1 functions.

### Week 2: Higher-order functions and environments
- **Topic:** Higher-order functions, environments, abstraction, and function examples (Lectures 4–7); Homework 2; Hog checkpoint.
- **Practice:** Complete Homework 2, finish Hog Phase 1 (Problems 0–5), and submit the Hog checkpoint before September 10.
- **Checkable output:** Homework 2 tests passing and the Hog Phase 1 checkpoint submitted with local tests green.

### Week 3: Recursion, sequences, and Hog
- **Topic:** Recursion, tree recursion, sequences, and containers (Lectures 9–12); Lab 3; Homework 3; Hog complete.
- **Practice:** Finish Hog Phase 2 (Problems 6–11), submit the complete Hog project by September 17, and begin recursive list functions.
- **Checkable output:** Hog tests passing, checkoff completed, and Homework 3 recursion problems passing local tests.

### Week 4: Objects, linked lists, and trees
- **Topic:** Objects, linked lists, trees, and recursive data (Lectures 13–17); Lab 4 and Lab 5; Homework 4; Cats released.
- **Practice:** Complete Homework 4, start Cats Phase 1 typing logic, and complete the recursion study guide before Midterm 1 on September 14.
- **Checkable output:** Homework 4 tests passing, Cats typing phases working locally, and a completed practice exam attempt.

### Week 5: Mutation, classes, and Cats
- **Topic:** Mutation, classes, attributes, and inheritance (Lectures 18–21); Lab 6; Homework 5; Cats complete.
- **Practice:** Finish Cats Phases 1–4 in `cats.py`, submit the Cats checkpoint by September 28, and submit the full Cats project by October 2.
- **Checkable output:** Cats tests and GUI checks passing, only `cats.py` modified, and Homework 5 mutation tests passing.

### Week 6: Inheritance, iterators, and generators
- **Topic:** Inheritance, iterators, generators, and object examples (Lectures 21–25); Lab 7; Homework 6; Ants released; Midterm 2 in the week of October 5.
- **Practice:** Complete Homework 6, start Ants Phase 1, and take the computer-based Midterm 2 practice set.
- **Checkable output:** Homework 6 class tests passing, Ants basic gameplay tests passing, and a timed Midterm 2 practice result.

### Week 7: Efficiency and functional programming in Gleam
- **Topic:** Efficiency, functional programming, algebraic data types, immutable data, and Gleam (Lectures 24, 27–29); Lab 8; Homework 7; Ants checkpoints and completion.
- **Practice:** Complete Homework 7 in Gleam, finish Ants Phase 1 by October 16 and Phase 2 by October 21, and submit the complete Ants project by October 23.
- **Checkable output:** Gleam homework tests passing, Ants tests and GUI checks passing, and both Ants checkpoints submitted.

### Week 8: Interpreters and web applications
- **Topic:** Interpreters, web applications, browsers, and applications (Lectures 30–33); Lab 9; Homework 8; Animator released.
- **Practice:** Complete Homework 8 interpreter exercises, choose Gleam or TypeScript Animator, and start Phase 1 interpreter problems.
- **Checkable output:** Homework 8 tests passing and Animator interpreter problems 1–4 passing local tests.

### Week 9: SQL fundamentals and Animator checkpoint
- **Topic:** SQL, tables, aggregation, and databases (Lectures 34–37); Lab 10; Homework 9; Animator Checkpoint 1.
- **Practice:** Complete Homework 9 SQL queries, finish Animator interpreter problems 1–8, and submit Checkpoint 1 by November 19.
- **Checkable output:** SQL homework queries passing and Animator Checkpoint 1 submitted with interpreter tests green.

### Week 10: SQL aggregation, search, and Animator interface
- **Topic:** SQL aggregation, databases, search, and ethics (Lectures 36–40); Lab 11; Homework 10; Animator Checkpoint 2.
- **Practice:** Finish Animator interface problems 9–11 and submit Checkpoint 2 by November 24; complete SQL aggregation practice.
- **Checkable output:** SQL aggregation tests passing and Animator Checkpoint 2 submitted with interface tests green.

### Week 11: Animator extension and deployment
- **Topic:** Application extension, deployment, and demonstration (Project 4 Phase 3).
- **Practice:** Implement Animator Problems 12–14, deploy the application, record the demonstration, and verify all project tests.
- **Checkable output:** Complete Animator project passing local tests with an extension, deployment link, and demonstration recording ready for the December 2 deadline.

### Week 12: Review and final exam preparation
- **Topic:** Course synthesis, past final exam questions, and study guides.
- **Practice:** Work through the Fall 2026 final study guide and practice final, review weak topics across recursion, OOP, Gleam, interpreters, and SQL, and finish Homework 10.
- **Checkable output:** A scored practice final attempt, corrected mistakes with explanations, and Homework 10 completed.

## Course Resources

- Course Website: [Fall 2026 current offering](https://cs61a.org/), [Spring 2026 backup](https://lr2933.github.io/cs61a-spring-2026), [Fall 2024 backup](https://insideempire.github.io/CS61A-Website-Archive/), [Spring 2022 backup](https://cs61a.vercel.app/), [Fall 2020 backup](https://web.archive.org/web/20201219202644/https://cs61a.org/)
- Course Syllabus and Changes: [Fall 2026 syllabus](https://cs61a.org/fa26/syllabus/), [What's New in CS 61A](https://cs61a.org/fa26/articles/whats-new/)
- Recordings: [Fall 2026 official calendar and videos](https://cs61a.org/), [Spring 2024 Bilibili](https://www.bilibili.com/video/BV1sy411z7nA/), [Fall 2022 Bilibili](https://www.bilibili.com/video/BV1GK411Q7qp/)
- Textbook: [Composing Programs](https://www.composingprograms.com/)
- Epub of the Textbook: [CC-bit/UCB-CS61A-Textbook](https://github.com/CC-bit/UCB-CS61A-Textbook/)
- Textbook(Chinese): [Composing Programs 中文翻译](https://composingprograms.netlify.app/)
- Assignments: [Fall 2026 labs, homeworks, and projects](https://cs61a.org/), [Fall 2024 backup](https://github.com/InsideEmpire/CS61A-Assignments)
- Practice Exams and Study Guides: [Fall 2026 resources](https://cs61a.org/fa26/resources/)

## Personal Resources

Community-maintained notes and assignment work by @PKUFlyingPig are collected in [PKUFlyingPig/CS61A - GitHub](https://github.com/PKUFlyingPig/CS61A).

Community-maintained work by @InsideEmpire is collected in [InsideEmpire/CS61A - GitHub](https://github.com/InsideEmpire/CS61A-PathwayToSuccess/).

<!-- AUTO-COURSE-UPDATES:START -->
## Latest Course Updates

- **2026-07-21** — Add the Spring 2026 course-site backup and a YouTube recordings playlist.
  - Source: [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/commit/81d874ee0fb37b2289839847026ba7651f3725d5)
  - [Spring 2026 Course Website Backup](https://lr2933.github.io/cs61a-spring-2026)
  - [YouTube Recordings Playlist](https://www.youtube.com/watch?v=gNv81_4X0uU&list=PLHODd-fpPyMC5Mho6PIjIGsGgBW_syyHi)
  <!-- feed-entry:39e98e5220e7573d -->
<!-- AUTO-COURSE-UPDATES:END -->
