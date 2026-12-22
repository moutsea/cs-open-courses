# Haskell MOOC

## Descriptions

- Offered by: University of Helsinki
- Prerequisites: None (knowing one programming language helps; command line and basic Git are needed for exercises)
- Programming Languages: Haskell
- Difficulty: 🌟🌟
- Class Hour: Varying according to the learner

Helsinki's Haskell MOOC is a self-paced, two-part course on functional programming and Haskell, with 16 lectures and open exercises.

### Overview

Resource check: 2026-12-21. The current course at https://haskell.mooc.fi/ consists of two parts worth 5+5 ECTS credits. Part 1 has eight lectures covering Haskell expressions and types, recursion, lists, higher-order functions, type classes, algebraic data types, and monoids, ending with a Graphics exercise in Set 8. Part 2 has eight lectures covering recursion review, laziness and purity, equational reasoning, input/output and monads, functors, libraries, applicatives, QuickCheck, phantom types, and concurrency. Each lecture ends with 10–30 small programming exercises; all lecture material and exercises are openly available and can be studied at any pace.

To earn credits for Part 1 or Part 2, complete at least 50% of the exercises in each lecture. The grade thresholds for exercises in that part are 50% for grade 3, 80% for grade 4, and 99% for grade 5. Credits are requested through the course's "My status" page, which requires signing in. Exercises are maintained in https://github.com/moocfi/haskell-mooc; the README says to use Stack, build with `stack build`, and check an exercise set with `stack runhaskell SetXTest.hs` from the exercises directory. The course defaults to GHC 9.2.8 and provides a `ghc-9.6.6` branch for newer toolchains. Working on the exercises assumes command-line familiarity and basic Git.

Access checked 2026-12-21: all lecture pages, quizzes, exercise sets, and the GitHub repository are public; signing in is only needed for submitting results and requesting credits. There are no official video recordings and no fixed lecture schedule. The official course channel on Telegram is open for discussion. The course page doubles as the textbook, and the README points to optional Haskell books and tutorials; no separate textbook purchase is required.

## Projects and Practice

### Exercise Sets 1–8 (Part 1) and 9–16 (Part 2) (official)

- **Steps and output:** Clone the course repository, run `stack build`, open each `SetX.hs` file, implement the requested functions, and verify with `stack runhaskell SetXTest.hs`. Part 1 ends with Set 8 Graphics, which draws shapes in Haskell.
- **Check:** Each test program prints which exercises pass. For credit, check that each lecture reaches at least 50% and confirm quiz completion on the course site.
- **Pitfalls:** Skipping `stack build` after changing GHC branches, treating laziness as call-by-value and causing space leaks, forgetting the required type signatures, and submitting results without checking the "My status" page.

### Suggested Self-Study Project (Not Official)

Build a small pure Haskell expression evaluator with a parser, an algebraic syntax tree, an evaluator, and QuickCheck properties for evaluation and pretty-printing, then wrap it in an IO-based command-line interface. This is a self-designed project to combine Parts 1 and 2, not an official Haskell MOOC project; the official assessment is the exercise sets and the Set 8 Graphics exercise.

## Weekly Self-Study Plan

This eight-week plan covers the 16 lectures at an average of two lectures per week. The official course is self-paced, so the sequence is a suggested study order; each week ends with the corresponding exercise sets.

### Week 1: Expressions, types, and recursion
- **Topic:** Lectures 1–2: Haskell expressions and types, program structure, indentation, recursion, guards, lists, `Maybe`, `Either`, and pattern matching.
- **Practice:** Set up Stack and GHCi, read Lectures 1–2, and complete the exercises in Sets 1 and 2.
- **Checkable output:** From the exercises directory, run `stack runhaskell Set1Test.hs` for Set 1. Set 2 is split into `Set2a.hs` and `Set2b.hs`. Run `stack runhaskell Set2aTest.hs` and `stack runhaskell Set2bTest.hs` separately. For each lecture, solve at least 50% of the exercises and verify that your solutions pass their tests.

### Week 2: Higher-order functions and type classes
- **Topic:** Lectures 3–4: partial application, lambdas, list comprehensions, folds, tuples, type classes, constraints, and standard type classes.
- **Practice:** Complete Sets 3 and 4, writing small examples for folds and type-class instances in GHCi.
- **Checkable output:** Passing Set 3 and Set 4 tests and a short note comparing `foldr` and `foldl` on a finite list.

### Week 3: Algebraic data types and families of instances
- **Topic:** Lectures 5–6: algebraic and recursive data types, type parameters, record syntax, custom type classes, default implementations, and class hierarchies.
- **Practice:** Complete Sets 5 and 6, designing an ADT and an instance for it before running the tests.
- **Checkable output:** Passing Set 5 and Set 6 tests and a defined recursive data type with at least one custom type class instance.

### Week 4: Monoids, abstractions, IO, and the Part 1 graphics exercise
- **Topic:** Lectures 7–8: monoids, open and closed abstractions, modeling with boxes and cases, a taste of IO, and Set 8 Graphics.
- **Practice:** Complete Sets 7 and 8, and use GHCi to test IO actions and simple graphics output.
- **Checkable output:** Passing Set 7 and Set 8 tests, including a working graphics exercise, and confirmation that in Part 1, each lecture meets the 50% exercise requirement for credit.

### Week 5: Laziness, purity, and equational reasoning
- **Topic:** Lectures 9–10: recap of Part 1, laziness and purity, equational reasoning, infinite lists, strictness, `newtype`, and tracing.
- **Practice:** Complete Sets 9 and 10; compare strict and lazy folds and test an infinite list with `take`.
- **Checkable output:** Passing Set 9 and Set 10 tests plus a written example of equational reasoning on a recursive function.

### Week 6: IO and functors
- **Topic:** Lectures 11–12: `do` notation, IO actions, `IORef`, functors, functor laws, kinds, and `Foldable`.
- **Practice:** Complete Sets 11 and 12 and write a small IO program that reads input, updates state, and prints a result.
- **Checkable output:** Passing Set 11 and Set 12 tests and a runnable IO program with an example session.

### Week 7: Monads, libraries, and applicatives
- **Topic:** Lectures 13–15: monads, `Maybe`/`Logger`/`State`, `mapM`, `Text` and `ByteString`, a WAI/Warp HTTP server, `sqlite-simple`, and applicatives/`Validation`.
- **Practice:** Complete Sets 13, 14, and 15; build the small HTTP server example and test a request locally.
- **Checkable output:** Passing Set 13–15 tests and a local HTTP response from the example server or an equivalent exercise.

### Week 8: Testing, phantom types, and review
- **Topic:** Lecture 16: QuickCheck, phantom types, parallelism and concurrency, and where to go next.
- **Practice:** Complete Set 16, write one QuickCheck property for an earlier function, and review weak exercise topics from both parts.
- **Checkable output:** Passing Set 16 tests, one property test compiled and run, and confirmation that in Part 2, each lecture meets the 50% exercise requirement for credit.

## Course Resources

- Course Website: <https://haskell.mooc.fi/>
- Recordings: None
- Textbooks: [Course material and notes](https://haskell.mooc.fi/)
- Assignments: [Exercise repository](https://github.com/moocfi/haskell-mooc)
- Community: <https://t.me/haskell_mooc_fi>
- Related practice reference: [CS61A](https://csdiy.wiki/%E7%BC%96%E7%A8%8B%E5%85%A5%E9%97%A8/Python/CS61A/)

## Personal Resources

Community-maintained exercise notes and solutions by @showtheunli are collected in [showthesunli/haskell-mooc - GitHub](https://github.com/showthesunli/haskell-mooc). The official course discourages consulting others' implementations while working on exercises.
