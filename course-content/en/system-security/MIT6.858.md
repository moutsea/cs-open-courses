# MIT 6.858 / 6.5660: Computer System Security

## Descriptions

- Offered by: MIT
- Prerequisites: MIT 6.1020 and 6.1800 (or equivalent programming and computer systems background)
- Programming Languages: C, Python
- Difficulty:🌟🌟🌟🌟🌟
- Class Hour: 150 hours

MIT 6.858 / 6.5660 builds secure systems through research papers and zoobar labs on isolation, symbolic execution, web security, and authentication.

### Overview

Checked on 2026-12-21. MIT 6.858 moved to the 6.5660 number in 2023, and Spring 2023 is the latest public archive. Lectures examine threat models, attacks on real systems, and defenses through recent research papers. Five labs use the zoobar web application: Lab 1 Buffer overflows, Lab 2 Privilege separation and server-side sandboxing, Lab 3 Symbolic execution, Lab 4 Browser security, and Lab 5 HTTPS and WebAuthn (ACME and WebAuthn). Spring 2023 grading is 55% labs, 35% two quizzes, and 10% participation and reading questions. There is no textbook; readings are papers such as SUNDR, OKWS, EXE, and iOS/Android security. The Spring 2022 archive differs: its Lab 5 was a secure file system (SecFS) final lab built from the SUNDR paper, with an alternative final project option, and past final projects are listed there. Slides, lecture notes, readings, and 2023 video links are public; Piazza, Gradescope, and in-person quizzes are restricted to MIT participants.

## Study Plan

The weekly sequence below is a self-designed study plan around the public readings and lab handouts; it is not the official Spring 2023 schedule.

### Week 1: Threat models and security architecture

- **Topic:** Threat modeling, security architecture, and trust assumptions.
- **Practice:** Read Lectures 1-2 and the Google infrastructure security reading; write a threat model for a small local web service.
- **Checkable output:** A table of assets, adversaries, trust boundaries, and required security properties.

### Week 2: Buffer overflows and defenses

- **Topic:** Memory corruption, bounds checking, and defensive compiler and runtime mechanisms.
- **Practice:** Read Lecture 3 and the baggy bounds checking paper; compile a local sample with stack canary, non-executable stack, and ASLR, then record what each defense changes.
- **Checkable output:** A defense verification table with compiler flags and observed binary properties; no exploit steps.

### Week 3: Privilege separation and sandboxing

- **Topic:** Splitting applications into least-privilege components and server-side sandboxing.
- **Practice:** Read the OKWS paper and the Lab 2 handout, then draw the zoobar components, data flows, and trust boundaries.
- **Checkable output:** A privilege-separation design note naming each component's authority and communication channel.

### Week 4: OS, VM, and software fault isolation

- **Topic:** Containers, virtual machines, WebAssembly, and library sandboxing.
- **Practice:** Read the Containers and VMs, WebAssembly, and KSplit readings and build a comparison table of isolation boundaries.
- **Checkable output:** An isolation comparison with attack surface, performance notes, and failure assumptions for each mechanism.

### Week 5: Client, mobile, and hardware-related security

- **Topic:** iOS and Android security, CPU timing attacks, and transient execution defenses.
- **Practice:** Read the iOS, Android, and transient-execution papers; review a local device or OS hardening checklist against the course concepts.
- **Checkable output:** A platform-hardening checklist with paper citations and open limitations.

### Week 6: Symbolic execution and verification

- **Topic:** Symbolic and concolic execution, bug finding, and verification.
- **Practice:** Read the EXE and Knox papers plus the Lab 3 handout; run a symbolic execution exercise against supplied buggy Python code and record the branch conditions reached.
- **Checkable output:** The symbolic execution tool or test outputs, a bug report for each discovered failure, and proposed fixes with regression tests.

### Week 7: Web, network, and authentication security

- **Topic:** Web security model, TCP/IP security, TLS, certificates, messaging security, and user authentication.
- **Practice:** Read the web security, SSL/TLS, certificates, and U2F readings; inspect a local web service's security headers, TLS configuration, and certificate chain.
- **Checkable output:** A configuration review report plus a WebAuthn login-flow design note.

### Week 8: Untrusted storage, SUNDR, and review

- **Topic:** Untrusted storage servers, SUNDR, secure processors, and course synthesis.
- **Practice:** Read the SUNDR paper and Lecture 22; write a confidentiality and integrity design note for a remote file service with an untrusted server.
- **Checkable output:** A design note defining threat model, server capabilities, verification steps, and key distribution, plus a review sheet of all five labs.

## Projects and Practice

### Official Spring 2023 labs

The Spring 2023 archive lists five labs and no final project. Lab handouts specify deliverables and grading uses unmodified Makefile and grading scripts.

- **Lab 1: Buffer overflows:** Steps: read the handout, explore zoobar, and complete the required parts and written analysis. Check: automated grading scripts on the provided Makefile and lab submission parts (part 1, part 2, all parts). Pitfalls: keep the starter code at the matching semester version and do not change grading scripts; frame the write-up around the memory-safety failure and the defense that blocks it.
- **Lab 2: Privilege separation and server-side sandboxing:** Steps: split zoobar into components with separate privileges, implement the required interfaces, and document each trust boundary. Check: parts 1-3 grading scripts. Pitfalls: an incomplete split leaves one component able to act for the whole application; test failure cases for each boundary.
- **Lab 3: Symbolic execution:** Steps: build the symbolic execution tool on the provided skeleton, run it on the supplied Python examples, and explain the branches explored. Check: part 1 and final grading scripts. Pitfalls: path explosion and incorrect branch constraints; start with small programs and verify each discovered path.
- **Lab 4: Browser security:** Review the lab handout and check browser defenses in a local zoobar instance. Check: regression tests for same-origin policy and cookie scope cover permitted and denied behavior. Pitfall: treating the origin and the cookie scope as the same boundary.
- **Lab 5: HTTPS and WebAuthn:** Steps: complete the ACME certificate exercise and add WebAuthn support to zoobar, then test the flow locally. Check: part 1 and final grading scripts; the lab needs extra local ports such as port 5000 for the certificate authority. Pitfalls: certificate naming and WebAuthn origin/challenge checks cause most failures; use the provided network setup and clean VM snapshots.

### Spring 2022 Lab 5: SecFS final lab

The 2022 archive offers a secure file system project as Lab 5 or as an alternative to the final project. Steps: read the [SUNDR paper](https://www.usenix.org/legacy/event/osdi04/tech/full_papers/li_j/li_j.pdf), inspect the [SecFS skeleton](https://github.com/mit-pdos/secfs-skeleton), extend it to provide confidentiality and integrity against an untrusted server, and design key distribution. Check: the lab repository tests and hand-in requirements described in the 2022 handout. Pitfalls: serialized SUNDR consistency, key management, and clearly separating what the untrusted server can read or modify.

### Self-designed defensive exercises

- **Mitigation report:** Steps: pair each zoobar lab with a written list of the vulnerability class, the defense implemented, and a test that fails when the defense is removed. Check: every claim maps to a concrete test or configuration. Pitfall: describing a fix without demonstrating the blocked failure mode.
- **Threat-model review:** Steps: review the threat model from Week 1 after finishing the labs and update assumptions. Check: each lab maps to one threat-model row. Pitfall: treating the model as static while the system design changes.

## Resources

- Course Website: [6.5660 Spring 2023 latest public archive](https://css.csail.mit.edu/6.858/), [6.858 Spring 2022 archive](https://css.csail.mit.edu/6.858/2022/)
- Lecture Videos: the Spring 2023 course calendar lists Panopto recordings. Playback requires signing in.
- Textbooks: None
- Assignments: [Spring 2023 labs](https://css.csail.mit.edu/6.858/2023/labs/lab1.html) (five labs), [Spring 2022 Lab 5 SecFS](https://css.csail.mit.edu/6.858/2022/labs/lab5.html), [SecFS skeleton](https://github.com/mit-pdos/secfs-skeleton), [SUNDR paper](https://www.usenix.org/legacy/event/osdi04/tech/full_papers/li_j/li_j.pdf)

## Access

Checked on 2026-12-21. The Spring 2023 calendar is public, along with the Spring 2023 and Spring 2022 course sites, lecture notes, slides, paper readings, and lab handouts. Opening the first Panopto recording anonymously redirected to a sign-in page. Playback requires signing in. Piazza, Gradescope submissions, Zoom office hours, and in-person quizzes are limited to MIT course participants. The latest public archive is Spring 2023. Older terms are linked from the site’s Previous years menu.
