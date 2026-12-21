# MIT 6.858 / 6.5660: Computer System Security

## Descriptions

- Offered by: MIT
- Prerequisites: MIT 6.1020 and 6.1800 (or equivalent programming and computer systems background)
- Programming Languages: C, Python
- Difficulty:🌟🌟🌟🌟🌟
- Class Hour: 150 hours

MIT 6.858 / 6.5660 builds secure systems through research papers and zoobar labs on isolation, symbolic execution, web security, and authentication.

### Overview

The study plan uses MIT's Spring 2023 materials, published under course number 6.5660 after the change from 6.858 in 2023. The public slides, lecture notes, and research papers support a study of threat models and defenses in real systems. Readings include SUNDR, OKWS, EXE, and papers on iOS and Android security. There is no textbook.

Spring 2023 uses zoobar to connect the papers to five labs. They are Lab 1 Buffer overflows, Lab 2 Privilege separation and server-side sandboxing, Lab 3 Symbolic execution, Lab 4 Browser security, and Lab 5 HTTPS and WebAuthn (including ACME). The earlier Spring 2022 archive has a different Lab 5, a secure file system (SecFS) based on SUNDR. That archive also documents the final project option and lists past projects.

Labs carry 55% of the 2023 grade, two quizzes carry 35%, and participation and reading questions account for 10%. The calendar links to Panopto, where the first recording redirected an anonymous viewer to sign-in. Piazza, Gradescope, and in-person quizzes are for MIT participants. Course materials checked on 2026-12-21.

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
- **Practice:** Read the EXE and Knox papers and the Lab 3 handout. Review how the examples describe branch coverage and how a regression test can verify a documented fix.
- **Checkable output:** A reading report with a coverage limitation and a regression test for the corrected behavior.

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

The Spring 2023 archive lists five labs and no final project. Official submissions follow each lab handout. Grading uses the original Makefile and grading scripts. The site practice outputs below are for self-study.

- **Lab 1: Buffer overflows:** For site practice, prepare a reading report on the memory-safety issue discussed in the handout and the role and limits of each mitigation, and verify which protections are enabled in a local sample build.
- **Lab 2: Privilege separation and server-side sandboxing:** The lab separates zoobar components by privilege. The Spring 2023 schedule lists March 3 for Part 1 and March 10 for Parts 2 and 3. The March 17 final submission covers all four parts, including Part 4 on server-side sandboxing and its required Exercises 10–12. For the final check, review the handout’s requirements for all four parts and use its `make check-lab2` tests.
- **Lab 3: Symbolic execution:** Steps: build the symbolic execution tool on the provided skeleton, run it on the supplied Python examples, and explain the branches explored. Check: part 1 and final grading scripts. Pitfalls: path explosion and incorrect branch constraints; start with small programs and verify each discovered path.
- **Lab 4: Browser security:** Review the [official Lab 4 handout](https://css.csail.mit.edu/6.858/2023/labs/lab4.html). For site practice, report results from regression tests for same-origin policy and cookie scope that cover permitted and denied behavior in a local zoobar instance. Pitfall: treating the origin and the cookie scope as the same boundary.
- **Lab 5: HTTPS and WebAuthn:** Steps: complete the ACME certificate exercise and add WebAuthn support to zoobar, then test the flow locally. Check: part 1 and final grading scripts; the lab needs extra local ports such as port 5000 for the certificate authority. Pitfalls: certificate naming and WebAuthn origin/challenge checks cause most failures; use the provided network setup and clean VM snapshots.

### Spring 2022 Lab 5: SecFS final lab

The 2022 archive offers a secure file system project as Lab 5 or as an alternative to the final project. Steps: read the [SUNDR paper](https://www.usenix.org/legacy/event/osdi04/tech/full_papers/li_j/li_j.pdf), inspect the [SecFS skeleton](https://github.com/mit-pdos/secfs-skeleton), extend it to provide confidentiality and integrity against an untrusted server, and design key distribution. Check: the lab repository tests and hand-in requirements described in the 2022 handout. Pitfalls: serialized SUNDR consistency, key management, and clearly separating what the untrusted server can read or modify.

### Self-designed defensive exercises

- **Threat-model review:** Update the Week 1 model to account for the architecture described in the five lab handouts. Link each topic to the trust boundary or security property it affects, and call out assumptions the revised system no longer supports.
- **Mitigation report:** For each zoobar lab, connect a vulnerability class to its defensive control and the evidence that the control works. Cite a concrete test or configuration and describe the behavior the test is meant to reject when the control is present.

## Resources

- Course Website: [6.5660 Spring 2023 calendar](https://css.csail.mit.edu/6.858/2023/), [course site and other terms](https://css.csail.mit.edu/6.858/), [6.858 Spring 2022 archive](https://css.csail.mit.edu/6.858/2022/)
- Lecture Videos: the Spring 2023 course calendar lists Panopto recordings. Playback requires signing in.
- Textbooks: None
- Assignments: [Spring 2023 labs](https://css.csail.mit.edu/6.858/2023/labs/lab1.html) (five labs), [Spring 2022 Lab 5 SecFS](https://css.csail.mit.edu/6.858/2022/labs/lab5.html), [SecFS skeleton](https://github.com/mit-pdos/secfs-skeleton), [SUNDR paper](https://www.usenix.org/legacy/event/osdi04/tech/full_papers/li_j/li_j.pdf)

## Access

Checked on 2026-12-21. The Spring 2023 calendar is public, along with the Spring 2023 and Spring 2022 course sites, lecture notes, slides, paper readings, and lab handouts. Opening the first Panopto recording anonymously redirected to a sign-in page. Playback requires signing in. Piazza, Gradescope submissions, Zoom office hours, and in-person quizzes are limited to MIT course participants. The course site’s Previous years menu links to other offerings.
