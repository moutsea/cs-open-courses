# MIT6.1600: Foundations of Computer Security

## Descriptions

- Offered by: MIT
- Prerequisites: 6.1200 discrete mathematics, 6.1210 programming in Python 3, and 6.1800 computer systems, or equivalents
- Programming Languages: Python3
- Difficulty: 🌟🌟🌟
- Class Hour: 50 hours

MIT 6.1600 teaches computer security foundations across authentication, transport, platform, software, and human layers with six Python labs.

### Overview

Checked on 2026-12-21. MIT 6.1600 (Foundations of Computer Security, Fall 2026, taught by Srini Devadas) organizes the field into five layers: authentication, transport security, platform security, software security, and human/end-user security. The 2026 calendar lists 23 lectures and six Python 3 labs: Lab 0 Password cracking, Lab 1 Merkle trees, Lab 2 Bad randomness, Lab 3 Performance and side channels, Lab 4 Isolation, and Lab 5 Fuzzing. The course information handout lists 6.1200, 6.1210 (with Python 3), and 6.1800 as prerequisites and weights grades as 40% labs plus three closed-book quizzes totaling 60%. There is no required textbook; lecture notes, readings, slides, and Panopto recordings are linked from the calendar. Lab starters live in the public mit-pdos/6.1600-labs GitHub repository, while code and written answers are submitted through Gradescope. Fall 2023 and Fall 2022 archives remain available.

## Study Plan

The weekly sequence below is a self-designed study plan around the public lectures, notes, and lab starters; it is not an official Fall 2026 schedule.

### Week 1: Security principles and password authentication

- **Topic:** Security goals, authentication, password storage, collision resistance, and file authentication.
- **Practice:** Read Lectures 1-3 and the Lab 0 handout; analyze why salted, slow password hashes resist offline guessing, then complete the Lab 0 Python template and written questions.
- **Checkable output:** Lab 0 sol.py and questions.pdf with a short explanation of the password-storage tradeoffs.

### Week 2: Hash structures and Merkle trees

- **Topic:** Merkle trees, proofs of inclusion, and file authentication.
- **Practice:** Complete Lab 1 by implementing the Merkle tree and testing tamper detection and malformed-proof rejection.
- **Checkable output:** Lab 1 code passing local checks, plus notes on key-value confusion and fake-proof cases.

### Week 3: MACs, signatures, and public-key infrastructure

- **Topic:** Message authentication codes, digital signatures, RSA signatures, and certificates.
- **Practice:** Read Lectures 4-7 and write a local script that checks a signature and a certificate chain against the lecture definitions.
- **Checkable output:** The verification script and a table of PKI failure modes such as name mismatch and expired certificates.

### Week 4: Encryption and key exchange

- **Topic:** Symmetric encryption, authenticated encryption, Diffie-Hellman, and public-key encryption.
- **Practice:** Read Lectures 8-11 and build small local tests that detect nonce reuse and verify authenticated-encryption tamper detection.
- **Checkable output:** A misuse checklist covering nonces, associated data, and key exchange assumptions.

### Week 5: Secure-system architecture and side channels

- **Topic:** Architecting secure systems, isolation, CPU timing attacks, and performance side channels.
- **Practice:** Read Lectures 12-15 and complete the Lab 3 performance and side-channel exercises on local machines only.
- **Checkable output:** Lab 3 templates and a written analysis of measurement noise, assumptions, and mitigations.

### Week 6: Isolation and software trust

- **Topic:** Isolation, software trust, privilege separation, and runtime defenses.
- **Practice:** Read Lectures 16-19 and complete Lab 4 by analyzing Python and WebAssembly isolation boundaries in the local grader.
- **Checkable output:** Lab 4 code and a comparison of Python and WebAssembly isolation guarantees.

### Week 7: Software security and fuzzing

- **Topic:** Software bugs, fuzzing, and codec robustness.
- **Practice:** Read Lectures 17-19 and complete Lab 5 with Atheris on the provided MessagePack codec, then patch one found defect and add a regression test.
- **Checkable output:** Failing input, patch diff, regression test, and a short fuzzing journal.

### Week 8: Privacy, zero-knowledge, and review

- **Topic:** Privacy, zero-knowledge proofs, differential privacy, and when mathematical assumptions break.
- **Practice:** Read Lectures 20-23 and work through the public past quizzes under time limits.
- **Checkable output:** A summary of privacy guarantees and limits, plus corrected quiz answers.

## Projects and Practice

### Official Fall 2026 labs

Six Python 3 labs are published through the public mit-pdos/6.1600-labs repository; submission and grading run on Gradescope, and Lab 0 is mandatory.

- **Lab 0: Password cracking:** Steps: implement the password-storage and collision analysis in sol.py, answer questions.tex, and submit sol.py, questions.pdf, and supplementary files. Check: Gradescope autograder plus written answers. Pitfalls: autograder timeouts vary by problem, answers must not be hard-coded, and Lab 0 doubles as prerequisite self-check.
- **Lab 1: Merkle trees:** Steps: implement the tree, run warm-up exercises, and test the three included verification scenarios. Check: attack.py and the written questions. Pitfalls: verify proof shapes and leaf ordering carefully; make check and make venv do not run natively on Windows.
- **Lab 2: Bad randomness:** Steps: implement the ECDSA and WEP analysis templates and answer the theory problems. Check: ecdsa/sol.py, wep/attacker.py, and the Lab 2 Questions assignment. Pitfalls: state the randomness assumption clearly and reconcile code output with the theory answers.
- **Lab 3: Performance and side channels:** Steps: complete the timing and SSH side-channel tasks in timing/attacker.py and ssh/attack.py and answer Problem 1. Check: hidden grader functions and the zero-point practice testing assignments. Pitfalls: tests are nondeterministic, so repeat runs and do not rely on a single measurement.
- **Lab 4: Isolation:** Steps: complete the four Python isolation puzzles in attack.py and the WebAssembly exercise without modifying grader.py. Check: grader.py results and written answers. Pitfalls: modifying the grader invalidates the submission, and each puzzle tests a different isolation assumption.
- **Lab 5: Fuzzing:** Steps: use Atheris to fuzz the buggy MessagePack codec, report failing inputs, then build and test the codec. Check: starter repository tests and written answers. Pitfalls: define useful fuzz entry points and reproduce failures deterministically before patching.

### Self-designed defensive exercises

- **Patch verification report:** Steps: fix one codec bug found in Lab 5, keep the crashing input as a regression test, and rerun the fuzzer briefly. Check: the test fails before the patch and passes after it. Pitfall: patching one input path while leaving another parser branch unchecked.
- **Certificate validation checklist:** Steps: test a local server certificate for hostname, validity dates, and chain construction. Check: each failure mode has a rejecting test. Pitfall: disabling validation checks to make a test pass.

## Course Resources

- Course Website: [Fall 2026 current offering](https://61600.csail.mit.edu/), [Fall 2026 calendar](https://61600.csail.mit.edu/2026/), [Fall 2023 archive](https://61600.csail.mit.edu/2023/), [Fall 2022 archive](https://61600.csail.mit.edu/2022/)
- Recordings: refer to the [2026 calendar](https://61600.csail.mit.edu/2026/), where lectures link to Panopto videos
- Textbooks: There is no required textbook, but the lecture notes are good reading materials.
- Assignments: [Calendar and Labs](https://61600.csail.mit.edu/2026/), starter repository [mit-pdos/6.1600-labs](https://github.com/mit-pdos/6.1600-labs)

## Access

Checked on 2026-12-21. Course pages, calendar, handouts, lecture slides, and the lab starter repository are public; linked Panopto recordings are viewable from the site. Piazza discussion, Gradescope submissions, and in-person quizzes require MIT course access. The Fall 2023 and Fall 2022 calendars remain available as archives.

## Personal Resources

All the resources and assignments used by @PKUFlyingPig in this course are maintained in [PKUFlyingPig/MIT6.1600 - GitHub](https://github.com/PKUFlyingPig/MIT6.1600).
