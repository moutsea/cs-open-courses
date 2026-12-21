# SEEDLabs

## Descriptions

- Offered by: Syracuse University
- Prerequisites: None
- Programming Languages: C, x86 assembly
- Difficulty: 🌟🌟🌟🌟
- Class Hour: 150 Hours

Syracuse's SEED Labs provides more than 40 hands-on security labs with Ubuntu 20.04 virtual machine and container setups, a textbook, and videos.

### Overview

Checked on 2026-12-21. The SEED project at Syracuse University has developed hands-on cybersecurity labs since 2002 with $1.3 million in NSF funding; its site currently reports use by 1,180 institutes worldwide. SEED Labs 2.0 is the current release, built around a 64-bit Ubuntu 20.04 virtual machine, with containers simplifying setup for many labs; Apple Silicon users are directed to an Ubuntu 22.04 VMware Fusion setup while ARM porting continues. The site lists 40+ labs across seven topics: Software Security (9), Networking (12), Web (5), System (2), Cryptography (8), Blockchain (3), and Mobile (2), for 41 listed labs. A few labs are marked beta or require the older Ubuntu 12.04 VM. The third edition of *Computer & Internet Security: A Hands-on Approach* (May 2022) is published in three volumes; the site links lab guides, sample chapters, and four Udemy lecture courses totaling about 50 hours that cover 35 labs and 25 chapters. Lab setup files and source are maintained in the public seed-labs GitHub organization.

## Study Plan

The weekly sequence below is a self-designed sequence through the public labs; it is not an official Syracuse University syllabus.

### Week 1: Lab environment and access control

- **Topic:** Ubuntu 20.04 VM or container setup, accounts, permissions, and Set-UID risks.
- **Practice:** Install the SEED VM or container environment, take a clean snapshot, and complete the Environment Variable and Set-UID lab.
- **Checkable output:** Setup log, environment snapshot name, and a permission/risk report for Set-UID behavior.

### Week 2: Software security and buffer-overflow defenses

- **Topic:** Buffer overflow, stack layout, non-executable stack, and countermeasure evaluation.
- **Practice:** Run the Buffer Overflow Attack Lab (Set-UID version) in the provided VM and record the countermeasure experiment results described in the handout.
- **Checkable output:** A defense verification table showing how each tested protection changes the lab's observed behavior; no standalone exploit tutorial.

### Week 3: Web security defenses

- **Topic:** XSS, CSRF, SQL injection, and clickjacking mitigations.
- **Practice:** Run the corresponding web labs on isolated local containers and verify fixes at the application and browser-policy level.
- **Checkable output:** A vulnerability-class-to-fix checklist with before/after test evidence.

### Week 4: Network security in an isolated lab

- **Topic:** Packet sniffing and spoofing, ARP cache poisoning, and local network defenses.
- **Practice:** Complete one networking lab entirely inside a host-only virtual network and inspect the captured traffic.
- **Checkable output:** An annotated packet capture and a list of detection or prevention controls.

### Week 5: Firewalls, VPNs, and TLS/PKI

- **Topic:** Firewall configuration, VPN tunneling, TLS, PKI, and certificate validation.
- **Practice:** Configure a local firewall/VPN lab and complete the PKI/TLS exercises with a local certificate authority.
- **Checkable output:** Configuration files, a passing connectivity/blocking test matrix, and a certificate-chain review.

### Week 6: Cryptography implementation checks

- **Topic:** Secret-key encryption modes, hash length extension, padding oracles, and random number generation.
- **Practice:** Complete the secret-key encryption and hash labs, then write tests that detect nonce reuse and weak padding handling in sample code.
- **Checkable output:** A cryptography misuse checklist and tests demonstrating detection of the related failure modes.

### Week 7: System and mobile security

- **Topic:** Meltdown and Spectre concepts, kernel mitigations, and Android platform security.
- **Practice:** Read the system-security labs in a clean VM, check kernel mitigation settings where supported, and review the Android repackaging/rooting lab notes as defensive case studies.
- **Checkable output:** A mitigation configuration report and a mobile threat-model summary.

### Week 8: Blockchain lab and portfolio review

- **Topic:** Smart-contract reentrancy and cumulative lab review.
- **Practice:** Complete the Smart Contract Reentrancy lab on a local test chain, fix the contract, and write regression tests; assemble the eight-week lab journal.
- **Checkable output:** A patched contract, test output, and a consolidated report mapping each lab to its defense and verification method.

## Projects and Practice

### Official SEED Labs 2.0

The project publishes 41 lab pages across seven categories: Software Security (9), Networking (12), Web (5), System (2), Cryptography (8), Blockchain (3), and Mobile (2). Check each lab’s official page for its guide, setup files, and suggested time. The Week 1 [Environment Variable and Set-UID Lab](https://seedsecuritylabs.org/Labs_20.04/Software/Environment_Variable_and_SetUID/) lists `Labsetup.zip` and suggests 3 supervised hours. The [Buffer Overflow Lab](https://seedsecuritylabs.org/Labs_20.04/Software/Buffer_Overflow_Setuid/) also lists `Labsetup.zip` and suggests 2 supervised hours. It is a representative example from the [Software Security topic](https://seedsecuritylabs.org/Labs_20.04/Software/), with an [experimental guide](https://seedsecuritylabs.org/Labs_20.04/Files/Buffer_Overflow_Setuid/Buffer_Overflow_Setuid.pdf) and matching [textbook chapter](https://www.handsonsecurity.net/files/chapters/buffer_overflow_c.pdf).

- **Setup steps:** Install the prebuilt Ubuntu 20.04 VM or container setup, take a snapshot, and follow the selected lab’s setup instructions. If the lab provides an archive, copy it into a local directory inside the VM and unpack it there. Check: the container or VM builds and the lab's starter commands run. Pitfall: unpacking in a shared folder causes permission and build failures.
- **Lab steps:** Read the PDF overview, run the provided tasks and countermeasure experiments, and answer the lab questions. Check: the lab's stated observations reproduce and the report explains which defense changed the outcome. Pitfall: mixing Ubuntu 20.04 lab files with the retired 12.04 VM or treating beta blockchain labs as stable.
- **Compatibility:** Apple Silicon machines use a VMware Fusion setup with Ubuntu 22.04 because the prebuilt 20.04 VM lacks VirtualBox support; ARM porting is still in progress and some labs are unsupported there. The Heartbleed lab requires the older Ubuntu 12.04 VM.

### Self-designed defensive exercises

- **Fix verification report:** Steps: choose one web or software lab, apply a defense in the sample application, and rerun the lab's checks. Check: the defense blocks the failure while legitimate behavior still passes. Pitfall: breaking the application to make the failure disappear.
- **Configuration audit:** Steps: review kernel, service, and certificate settings touched by Weeks 5-7 and record them in a checklist. Check: every item lists the expected value, observed value, and rationale. Pitfall: applying host changes outside an isolated VM.

## Course Resources

- Course Website: <https://seedsecuritylabs.org/index.html>
- Lab Setup: <https://seedsecuritylabs.org/labsetup.html>
- Labs List: <https://seedsecuritylabs.org/labs.html>
- Recordings: <https://www.handsonsecurity.net/video.html>
- Textbooks: <https://www.handsonsecurity.net/index.html>
- Assignments: more than 40 labs; setup uses the [quickly set up](https://seedsecuritylabs.org/labsetup.html) guidance, the [Buffer Overflow Experiment](https://seedsecuritylabs.org/Labs_20.04/Software/Buffer_Overflow_Setuid/) from the [Software Security Topic](https://seedsecuritylabs.org/Labs_20.04/Software/), its [Experimental Guide](https://seedsecuritylabs.org/Labs_20.04/Files/Buffer_Overflow_Setuid/Buffer_Overflow_Setuid.pdf), and corresponding [Textbook Content](https://www.handsonsecurity.net/files/chapters/buffer_overflow_c.pdf)

## Access

Checked on 2026-12-21. The SEED website, lab list, lab guides, setup manuals, sample chapters, and GitHub repositories are publicly accessible. The 4 GB Ubuntu 20.04 VM and cloud setup instructions are free (cloud hosting may cost extra). The textbook is sold on Amazon in print and ebook, and the roughly 50 hours of lecture videos are hosted as four Udemy courses; the site lists them as paid platform courses. Some Blockchain labs are marked beta testing, and ARM support is incomplete.

## Personal Resources

- SEED Labs source and guides: [seed-labs/seed-labs - GitHub](https://github.com/seed-labs/seed-labs)
- All resources and assignment implementations used by @LaPhilosophie in learning this course are maintained in [LaPhilosophie/seedlab - GitHub](https://github.com/LaPhilosophie/seedlab).
