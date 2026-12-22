# MIT6.050J: Information theory and Entropy

## Descriptions

- Offered by: MIT
- Prerequisites: Physics I: Classical Mechanics (8.01 or equivalent)
- Programming Languages: None
- Difficulty: 🌟🌟🌟
- Class Hour: 100 hours

### Overview

MIT 6.050J is a freshman course by Paul Penfield and Seth Lloyd linking codes, noise, probability, inference, thermodynamics, and quantum information.

## Prerequisites and Preparation

The Spring 2008 OpenCourseWare syllabus lists Physics I: Classical Mechanics (8.01, 8.012, 8.01L, 8.01T, or advanced standing) as the prerequisite. The subject is designed for MIT freshmen and carries 9 units, with two two-hour sessions per week and an expected workload of about nine hours per week. No programming course is listed as a prerequisite, although the OCW resource index includes programming assignments and MATLAB exercises appear in the original homework. Review logarithms, probability, and basic physical energy and entropy concepts before Unit 1.

- Convert between bits, nats, and probabilities using log₂.
- Review the binomial distribution and Bayes' rule.
- Refresh the first and second laws of thermodynamics qualitatively.
- Read the preface of the course notes to understand the notation.

## Course Materials and Access

The checked version is MIT OpenCourseWare's Spring 2008 archive (6.050J / 2.110J, offered jointly by EECS and Mechanical Engineering; instructors Paul Penfield and Seth Lloyd). The subject was designed for first-year students and is the sixth offering of the course. OCW publishes 13 units: bits and codes; compression; noise and errors; probability; communications; processes; inference; maximum entropy; physical systems; energy; temperature; and quantum information. The textbook is Penfield's course notes, Information and Entropy, available as a full PDF from OCW. The resource index lists 11 problem sets with solutions, a mid-term quiz, a final exam, and programming assignments. All OCW pages and PDFs are public and require no login.

- **Course website:** [6.050J Spring 2008](https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/)
- **Textbook:** [Information and Entropy course notes](https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/mit6_050js08_textbook/)
- **Access notes:** OCW hosts the full notes and problem set solutions without registration. The original in-class administration and any MATLAB environment are not provided by OCW.

## Assignments and Assessment

The archived syllabus states that problem sets were assigned in class and that the 2003 problem sets were republished in the units as representative examples; OCW indexes Problem Sets 1–11 with solutions. A closed-book mid-term quiz after Unit 8 allowed one sheet of notes, and the final exam allowed two sheets. Official grading weighted class participation at 15%, problem set solutions at 20%, the mid-term quiz at 20%, the final at 30%, and staff judgment at 15%. For self-study, the grading weights are less important than the solution sets: attempt each problem before checking the provided solution, and record whether an error came from the physical model, the probability step, or the algebra.

## Projects and Practice

There is no separate official project in the OCW archive. The following self-designed computation and derivation set is not an official assignment.

**Self-designed practice (not an official assignment): information, coding, and inference calculations.**

- **Step 1: Source coding.** For a four-symbol source with probabilities (1/2, 1/4, 1/8, 1/8), compute Shannon entropy H = 1.75 bits, construct a prefix code with average length 1.75 bits, and verify Kraft's inequality. **Check:** the code is prefix-free, the weighted length equals H within 1e-12, and decoding a 1,000-symbol sample recovers the input.
- **Step 2: Channel coding.** Encode 4-bit messages with a (7,4) Hamming code and test every single-bit error. **Check:** all 16 codewords have minimum Hamming distance 3, every single-bit error is corrected, and the syndrome table matches the error position.
- **Step 3: Probability and inference.** Compute posterior probabilities for a two-state channel with a noisy observation and compare with a small Monte Carlo simulation. **Check:** exact posterior and simulation frequency agree within sampling error, and the likelihood ratio is derived explicitly.
- **Step 4: Statistical physics.** Compute the partition function and average energy of a two-level system with gap ε at temperature T, then take the limits T → 0 and T → ∞. **Check:** average energy limits are 0 and ε/2, and the entropy plot is monotonic in T.
- **Common pitfalls:** mixing bits and nats in entropy formulas, ignoring the channel prior when applying Bayes' rule, and using a non-prefix code when claiming a Huffman optimum.

## Weekly Self-Study Plan

This eight-week plan groups the 13 OpenCourseWare units. It is a self-designed schedule, not the official Spring 2008 calendar.

### Week 1: Bits, codes, and compression

- **Topic:** Units 1–3: information representation, codes, and compression (Chapters 1–3).
- **Practice:** Encode a short message with fixed-length, Morse-like, and Huffman codes; compute entropy and average code length.
- **Checkable output:** A table comparing code lengths against H, a prefix-free check, and a written explanation of why the Huffman code is optimal for the chosen distribution.

### Week 2: Noise, errors, and error-correcting codes

- **Topic:** Unit 4: noise, error probability, and error-correcting codes (Chapter 4).
- **Practice:** Build a repetition code and a Hamming (7,4) code; simulate bit-flip channels at error rates 0.01 and 0.05.
- **Checkable output:** Decoded error rates before and after coding, a syndrome table, and a derivation of the Hamming distance requirement.

### Week 3: Probability and communications

- **Topic:** Units 5–6: probability, random variables, and communication systems (Chapters 5–6).
- **Practice:** Compute mutual information for a binary symmetric channel and compare with simulation; derive the optimal receiver threshold.
- **Checkable output:** A mutual-information curve over channel error rates with exact values and simulation confidence intervals.

### Week 4: Processes and inference

- **Topic:** Units 7–8: random processes and Bayesian inference (Chapters 7–8).
- **Practice:** Model a two-state Markov process; update a Bernoulli parameter with a beta prior and check the posterior mean.
- **Checkable output:** A stationary distribution verified by solving πP = π, and a posterior calculation checked against a small enumeration.

### Week 5: Maximum entropy

- **Topic:** Unit 9: the maximum entropy principle and exponential distributions (Chapter 9).
- **Practice:** Derive the maximum-entropy distribution under a fixed mean constraint and verify the Lagrange multiplier condition.
- **Checkable output:** A one-page derivation of the exponential distribution and a numerical check that the entropy is stationary under the constraint.

### Week 6: Physical systems and energy

- **Topic:** Units 10–11: physical systems, energy, and the thermodynamics of computation (Chapters 10–11).
- **Practice:** Compute the partition function and average energy of a two-level system; estimate the Landauer minimum energy for erasing one bit at 300 K.
- **Checkable output:** Partition-function derivation, a plot of average energy versus temperature, and a numerical Landauer bound with units.

### Week 7: Temperature and quantum information

- **Topic:** Units 12–13: temperature, entropy, and quantum information (Chapters 12–13).
- **Practice:** Derive the Boltzmann distribution and compute the entropy of a qubit density matrix in a simple basis.
- **Checkable output:** A verified Boltzmann derivation and a check that the density matrix has trace 1 and is positive semidefinite. Record its nonnegative eigenvalues, including the zero eigenvalue for the pure-state example diag(1, 0).

### Week 8: Review and quiz

- **Topic:** Comprehensive review of coding, inference, and thermodynamics; mid-term quiz and final practice.
- **Practice:** Complete the OCW mid-term quiz and selected final problems under time limits using only permitted note sheets.
- **Checkable output:** A scored review sheet, corrected derivations, and a short list of concepts to revisit with a re-test date.

## Course Resources

- Course Website: [spring2008](https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/)
- Textbook: [Information and Entropy](https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/mit6_050js08_textbook/)
- Assignments: see the course website for details, including written assignments and MATLAB programming assignments.
- Source check: 2026-12-22; selected version is the Spring 2008 OCW archive.
