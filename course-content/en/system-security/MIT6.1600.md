# MIT6.1600: Foundations of Computer Security

## Descriptions

- Offered by: MIT
- Prerequisites: 6.1200 discrete mathematics, 6.1210 programming in Python 3, and 6.1800 computer systems, or equivalents
- Programming Languages: Python3
- Difficulty: 🌟🌟🌟
- Class Hour: 50 hours

MIT 6.1600 teaches computer security foundations across authentication, transport, platform, software, and human layers with six Python labs.

### Overview

The Fall 2026 calendar is the starting point for independent study. It links 23 lectures, notes, readings, slides, and Panopto entries, and the mit-pdos/6.1600-labs repository offers public starters. The first Panopto entry redirected an anonymous viewer to sign-in. Fall 2023 and Fall 2022 have separate calendar archives. Course materials checked on 2026-12-21.

Srini Devadas teaches the course in five layers, from authentication and transport security through platform and software security to human and end-user security. The six Python 3 labs are Lab 0 Password cracking, Lab 1 Merkle trees, Lab 2 Bad randomness, Lab 3 Performance and side channels, Lab 4 Isolation, and Lab 5 Fuzzing.

The course information handout lists 6.1200, 6.1210 (with Python 3), and 6.1800. Labs are worth 40% and three closed-book quizzes are worth a combined 60%. The calendar supplies readings without a required textbook. Enrolled students hand in lab work through Gradescope according to the requirements in each handout.

## Study Plan

The weekly sequence below is a self-designed study plan around the public lectures, notes, and lab starters; it is not an official Fall 2026 schedule.

### Week 1: Security principles and password authentication

- **Topic:** Security goals, authentication, password storage, collision resistance, and file authentication.
- **Practice:** Read Lectures 1–3 and the Lab 0 handout, then review a sample password-storage configuration for salt handling, hash choice, and work factor.
- **Checkable output:** A password-storage audit checklist documenting the expected setting, observed setting, and any remediation.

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
- **Practice:** Read Lectures 12–15 and the Lab 3 handout, then review constant-time library use and process isolation in a sample design.
- **Checkable output:** A side-channel mitigation report mapping each risk to a control and recording its limitations.

### Week 6: Isolation and software trust

- **Topic:** Isolation, software trust, privilege separation, and runtime defenses.
- **Practice:** Read Lectures 16–19 and the Lab 4 handout, then review the capabilities granted to a sample Python component and a WebAssembly module.
- **Checkable output:** An isolation boundary checklist documenting each component’s allowed access and how to verify the restrictions.

### Week 7: Software security and fuzzing

- **Topic:** Software bugs, fuzzing, and codec robustness.
- **Practice:** Read Lectures 17–19 and the Lab 5 handout. Review the codec properties that regression tests should preserve after a fix.
- **Checkable output:** A reading report that explains which codec properties need regression coverage and why.

### Week 8: Privacy, zero-knowledge, and review

- **Topic:** Privacy, zero-knowledge proofs, differential privacy, and when mathematical assumptions break.
- **Practice:** Read Lectures 20-23 and work through the public past quizzes under time limits.
- **Checkable output:** A summary of privacy guarantees and limits, plus corrected quiz answers.

## Projects and Practice

### Official Fall 2026 labs

Six Python 3 labs are published through the public mit-pdos/6.1600-labs repository; submission and grading run on Gradescope, and Lab 0 is mandatory. Official submissions follow each lab handout. The site practice outputs below are for self-study.

- **Lab 0: Password cracking:** Review password-storage controls described in the handout. For site practice, produce a password-storage audit checklist covering salt handling, hash choice, and work factor. Pitfall: assuming a salt eliminates the need for a suitable work factor.
- **Lab 1: Merkle trees:** Verify inclusion proofs using a local tree. For site practice, report that valid proofs pass and that the malformed-proof rejection tests reject tampered leaves and invalid paths. Pitfall: ignoring leaf ordering when verifying a proof.
- **Lab 2: Bad randomness:** Review the use of maintained cryptographic libraries and system randomness in a sample configuration. For site practice, produce a randomness configuration checklist documenting the source of randomness and library defaults. Pitfall: leaving a deterministic test source enabled in production.
- **Lab 3: Performance and side channels:** Review constant-time library use and process isolation for a sample service. For site practice, write a side-channel mitigation report naming the control and its scope. Pitfall: assuming a library guarantee covers all application code.
- **Lab 4: Isolation:** Review the host capabilities granted to Python and WebAssembly components. For site practice, produce an isolation boundary checklist mapping each permission to the component that needs it. Pitfall: granting filesystem or network access by default.
- **Lab 5: Fuzzing:** The official lab covers MessagePack codec robustness. Submit the repaired `msgpacker.py` and your `codec.py` implementation with the relevant fuzzing code and test cases used, as specified for each part in the handout. The course does not provide test cases.

### Self-designed defensive exercises

- **Certificate validation checklist:** Record the expected rejection for a wrong hostname, dates outside the validity period, and an invalid certificate chain. Give each row a local rejecting test and leave validation enabled throughout.
- **Patch verification report:** Start with the existing regression tests for a known fix in a sample codec. Include evidence for both the fixed behavior and successful processing of valid input.

## Course Resources

- Course Website: [Fall 2026 current offering](https://61600.csail.mit.edu/), [Fall 2026 calendar](https://61600.csail.mit.edu/2026/), [Fall 2023 archive](https://61600.csail.mit.edu/2023/), [Fall 2022 archive](https://61600.csail.mit.edu/2022/)
- Recordings: the [2026 calendar](https://61600.csail.mit.edu/2026/) lists Panopto recordings. Playback requires signing in.
- Textbooks: There is no required textbook, but the lecture notes are good reading materials.
- Assignments: [Calendar and Labs](https://61600.csail.mit.edu/2026/), starter repository [mit-pdos/6.1600-labs](https://github.com/mit-pdos/6.1600-labs)

## Access

Checked on 2026-12-21. The calendar is public, along with course pages, handouts, lecture slides, and the lab starter repository. Opening the first Panopto recording anonymously redirected to a sign-in page. Playback requires signing in. Piazza discussion, Gradescope submissions, and in-person quizzes require MIT course access. The Fall 2023 and Fall 2022 calendars remain available as archives.

## Personal Resources

All the resources and assignments used by @PKUFlyingPig in this course are maintained in [PKUFlyingPig/MIT6.1600 - GitHub](https://github.com/PKUFlyingPig/MIT6.1600).
