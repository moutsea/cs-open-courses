# Cambridge: Semantics of Programming Languages

## Descriptions

- Offered by: University of Cambridge
- Prerequisites: elementary Discrete Mathematics, including logic and proof methodology, basic functional programming
- Programming Languages: OCaml (ML)
- Difficulty: 🌟🌟🌟
- Class Hour: 20 to 30 hours (12 hours of lecture)

Cambridge Semantics teaches operational semantics and type systems through proofs, with public 2023/24 notes, slides, 12 lectures and model code.

### Overview

**Resource check: 2026-12-21.** This self-study plan uses the 2023/24 archive. Cambridge also publishes a [2026/27 course page](https://www.cl.cam.ac.uk/teaching/2627/Semantics/). In 2023/24, Dr Neel Krishnaswami taught the course for Part IB Computer Science. It runs in Michaelmas with 12 in-person lectures, three suggested supervision hours, and written examination questions on Paper 6 (Questions 9 and 10). The same page notes that the course prepares students for Part II Hoare Logic and Model Checking and Types.

The 2023/24 syllabus takes a structural, operational approach rather than a survey of every semantic framework. Its twelve lectures cover transition systems and structural operational semantics for a simple imperative language (2 lectures); formal type systems (2); mathematical, structural and rule-based induction leading to type safety proofs (2); functions with call-by-name and call-by-value plus recursive definitions (2); products, sums, records and references (1); record subtyping and object encoding (1); semantic equivalence and congruence (1); and shared-variable concurrency, mutex semantics and serializability (1). The public syllabus does not list denotational semantics as a lecture topic, so older descriptions that claim otherwise should not be used as a topic list.

The course materials page publishes the lecture notes, all slides, twelve YouTube lecture recordings, and model implementations of L1 in OCaml, Standard ML and Java plus an L2 implementation in Standard ML. The past-paper page lists relevant questions from 1994 through 2026, with public question PDFs. All past-paper solution notes require a Raven login. Locked notes are limited to supervisors and other teaching staff. Moodle and supervision materials require Cambridge credentials. Everything else cited here was publicly reachable on 2026-12-21.

### Prerequisites and Preparation

The official page places the course in Part IB CST, so it assumes the mathematical maturity of a second-year computer science course. The background listed in the original collection remains a sensible entry check: elementary discrete mathematics with logic and proof methods, plus enough functional programming to read recursive datatype definitions and small interpreters.

Before the first lecture, review:

- **Proof technique:** natural deduction, induction on naturals, structural induction on syntax trees, and rule induction on derivations. Almost every later result is proved by one of these.
- **Small-step operational semantics:** configurations, transition relations, derivation trees, termination and stuck states. Be able to state what a transition system does and does not describe.
- **Type systems:** typing judgments, contexts, axioms and inference rules, and the difference between syntax, typing and semantics.
- **Functional programming:** algebraic datatypes, recursion, environments and closures. L1 implementations are available in OCaml, Java and Standard ML. The L2 implementation uses Standard ML. Use Standard ML to run both sets of examples locally.
- **Reading:** start with the relevant chapters of Pierce's *Types and Programming Languages* (2002) and Winskel's *The Formal Semantics of Programming Languages* (1993). Both are listed on the official page, along with Hennessy's older text.

### Assignments and Project Work

The written assessment is Paper 6, Questions 9 and 10. The syllabus recommends three hours of supervisions, which are ungraded. Supervision sheets and exam solution notes require Cambridge access. Self-learners can use the public materials to build their own checkable exercises.

The following self-designed exercises follow the twelve lectures and the two model languages:

1. **Derivation practice (weeks 1–2):** Write the full small-step derivation for a short imperative program with assignment, sequencing and a conditional, then identify two stuck configurations. Check: every step matches one rule and every rule application has its premises shown.
2. **Typing derivation practice (weeks 2–3):** Type the same programs under the course's expression and statement rules, including an ill-typed example. Check: every subexpression has an explicit type and the failing rule is named.
3. **Structural induction proof (weeks 3–4):** Prove a property of arithmetic expressions by structural induction, then write a rule-induction proof over the operational semantics. Check: the base cases, inductive hypotheses and rule cases are all visible.
4. **Type safety proof (weeks 4–5):** State progress and preservation for the simple imperative language, including the meaning of each stuck state, and prove both results. Check: every case cites a typing or evaluation rule and no case assumes the conclusion.
5. **Functions and recursion (weeks 5–6):** Compare call-by-name and call-by-value on a terminating and a diverging example, then extend the operational rules with local recursive definitions. Check: the differences appear in a concrete trace.
6. **Data and subtyping (weeks 6–7):** Add products, sums and records to the typing rules, then derive record subtyping and an object encoding. Check: the encoding preserves typing and the subtyping relation is transitive.
7. **Semantic equivalence (week 7):** Prove several phrases equivalent in the simple imperative language, including one congruence example and one non-equivalence with a distinguishing context. Check: each equivalence is justified by the definitions, not by syntactic identity.
8. **Concurrency and consolidation (week 8):** Model interleaving for two threads, add mutex semantics, and state the serializability property. Check: a race example has two valid interleavings; finish with two timed past-paper questions and check your derivations against the operational semantics or typing rules in the public lecture notes.

A useful capstone is to extend the L1 model implementation with a small feature from the lectures, such as records or references, together with its typing rules and two soundness test cases. That produces runnable code in addition to written proofs.

### Weekly Self-Study Plan

This eight-week plan is self-designed around the 2023/24 lectures and public materials; it is not an official Cambridge timetable or supervision schedule.

#### Week 1: Transition systems and operational semantics

- **Topic:** Course introduction, transition systems, structural operational semantics, the simple imperative language and language design options.
- **Practice:** Read the notes and Lecture 1–2, then write the full transition relation for the simple imperative language and three sample derivations.
- **Checkable output:** A rules sheet and derivations checked line by line against the lecture notes.

#### Week 2: Types and typing rules

- **Topic:** Formal type systems, typing for statements and expressions, and desirable properties.
- **Practice:** Type five small programs by hand, including one ill-typed program, and build a table mapping each rule to its premises.
- **Checkable output:** Typing derivations with every rule named and a list of properties the course later proves.

#### Week 3: Induction and abstract syntax

- **Topic:** Mathematical induction, abstract syntax trees, structural induction and rule-based inductive definitions.
- **Practice:** Prove an expression-size property by structural induction, then write the induction principle for a small inference-rule system.
- **Checkable output:** Two complete proofs with explicit base cases and inductive steps.

#### Week 4: Type safety

- **Topic:** Progress and preservation proofs for the simple imperative language.
- **Practice:** Prove progress and preservation, paying attention to the treatment of stuck states and the typing of statements.
- **Checkable output:** A written type-safety proof checked against the lecture definitions and a counterexample for a dropped side condition.

#### Week 5: Functions

- **Topic:** Call-by-name and call-by-value function application, typing, local recursion.
- **Practice:** Trace both evaluation strategies on the same program, then implement one strategy in an ML model interpreter.
- **Checkable output:** Two traces that differ observably, plus a typed recursive function that evaluates under the model interpreter.

#### Week 6: Data and references

- **Topic:** Products, sums, records and references in semantics and typing.
- **Practice:** Extend the operational and typing rules for records and mutable references; write one progress-case sketch for each new form.
- **Checkable output:** A rule extension table and at least two hand-checked derivations for a reference program.

#### Week 7: Subtyping and semantic equivalence

- **Topic:** Record subtyping, simple object encoding, semantic equivalence and the congruence property.
- **Practice:** Prove two equivalence and one non-equivalence results; check the congruence property with a contextual example.
- **Checkable output:** A written equivalence proof and a distinguishing context for the non-equivalent pair.

#### Week 8: Concurrency and exam practice

- **Topic:** Shared-variable interleaving, simple mutex semantics, serializability.
- **Practice:** Enumerate interleavings for a two-thread counter example, add a mutex, and attempt two past-paper questions under timed conditions.
- **Checkable output:** An interleaving diagram, a serializability argument, and timed answers. Check your derivations against the operational semantics or typing rules in the public lecture notes.

### Common Pitfalls

- **Watching twelve lectures and assuming understanding.** The lectures are compressed; unless the rules are written out and proofs are attempted without looking at solutions, the induction never becomes mechanical.
- **Confusing syntax with semantics.** A type judgment answers whether a program is well typed; an operational derivation answers how it steps. Proofs must keep the two relations distinct.
- **Leaving out definitions in type safety.** Progress depends on specifying normal forms and stuck states; skipping those definitions makes the proof vacuously true or plainly wrong.
- **Assuming supervision sheets are public.** All exam solution notes require a Raven login, and Moodle is restricted. Use the public notes, model implementations and past questions, and label your own exercises as self-designed.
- **Treating equivalence as textual identity.** Semantic equivalence allows different phrases to behave identically in all contexts; the congruence property must be justified by the operational rules.
- **Checking only one edition.** Check the official syllabus and assessment for the academic year you plan to follow.

## Course Resources

- Course Website: [Semantics of Programming Languages, 2023/24](https://www.cl.cam.ac.uk/teaching/2324/Semantics/)
- Course Materials: [Lecture notes, slides, recordings and L1/L2 model implementations](https://www.cl.cam.ac.uk/teaching/2324/Semantics/materials.html)
- Recordings: [Twelve lecture videos on YouTube](https://www.youtube.com/playlist?list=PL-2hPK7m5S3hVagseKDPxCBZEqg0PqZhs)
- Textbooks: Pierce, B. C. (2002). *Types and Programming Languages*. MIT Press; Winskel, G. (1993). *The Formal Semantics of Programming Languages*. MIT Press
- Assignments: [Past exam questions](https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-SemanticsofProgrammingLanguages.html). All past-paper solution notes require a Raven login. Supervision sheets and Moodle require Cambridge access.

Resource check: 2026-12-21.
