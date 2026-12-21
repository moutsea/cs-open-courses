# Princeton: Bitcoin and Cryptocurrency Technologies

## Descriptions

- Offered by: Princeton
- Prerequisites: Basic data structures, probability, and computer networking; no blockchain background required
- Difficulty: 🌟🌟🌟
- Class Hour: 20 hours

Princeton's Bitcoin course explains cryptocurrency as a technical system through cryptography, consensus, mining, privacy, and regulation.

### Overview

Checked on 2026-12-21. Arvind Narayanan's Princeton course explains how Bitcoin and other cryptocurrencies work at a technical level rather than as an investment topic. The Coursera page lists 11 modules, from cryptographic primitives and decentralization to transactions and scripts, mining, anonymity, regulation, alternative mining puzzles, altcoins, and blockchain applications. All course features are available for free, and the course does not award a certificate upon completion. The textbook, *Bitcoin and Cryptocurrency Technologies: A Comprehensive Introduction*, is sold in print and ebook, while the official book site publishes a free pre-publication draft PDF. Owning or buying cryptocurrency is not required for the coursework.

## Study Plan

The weekly sequence below is a self-designed study plan for the public videos, textbook, and readings; it is not an official Princeton schedule.

### Week 1: Cryptographic primitives

- **Topic:** Hash functions, hash pointers, digital signatures, and public keys as identities.
- **Practice:** Read Coursera Module 1 and the textbook introduction, then write a small hash-pointer log locally and test that changing an earlier record breaks verification.
- **Checkable output:** The local script and a one-page report explaining why the structure is tamper-evident.

### Week 2: Decentralization and consensus

- **Topic:** Distributed consensus, proof of work, incentives, and trust assumptions.
- **Practice:** Watch the Coursera Module 2 videos and use the textbook listed below to build a table of the assumptions behind Bitcoin's consensus model.
- **Checkable output:** A failure-mode table stating which security property breaks when each assumption fails.

### Week 3: Mechanics of Bitcoin

- **Topic:** Transactions, scripts, blocks, and the peer-to-peer network.
- **Practice:** Walk through a textbook example block and transaction, labeling each field and its purpose.
- **Checkable output:** A field-by-field diagram and a short note on script validation and block limits.

### Week 4: Wallets and custody

- **Topic:** Key storage, hot and cold wallets, key splitting, exchanges, payment services, and fees.
- **Practice:** Compare storage models in Module 4 and draft a custody threat model without holding real funds.
- **Checkable output:** A key-custody checklist covering backups, recovery, and provider trust.

### Week 5: Mining and incentives

- **Topic:** Mining hardware, energy use, mining pools, and miner strategies.
- **Practice:** Summarize the evidence in Module 5 on energy consumption and mining centralization.
- **Checkable output:** An evidence table with source module references and open uncertainties.

### Week 6: Anonymity and privacy

- **Topic:** Address linkability, mixing, decentralized mixing, Zerocoin and Zerocash, and Tor.
- **Practice:** Read Module 6 and annotate a public transaction graph from textbook examples for privacy leaks.
- **Checkable output:** A privacy risk checklist and a definition of anonymity used in the course.

### Week 7: Community, regulation, and altcoins

- **Topic:** Bitcoin governance, AML rules, the New York BitLicense, and the altcoin ecosystem.
- **Practice:** Read Modules 7 and 10, then compare two regulatory or governance approaches.
- **Checkable output:** A comparison table naming the policy goals, tradeoffs, and limits of each approach.

### Week 8: Mining alternatives, Bitcoin as a platform, and review

- **Topic:** Proof of stake, useful-work puzzles, append-only logs, smart property, and Block Chain integration.
- **Practice:** Complete the remaining Coursera modules and review the three programming assignments.
- **Checkable output:** A one-page synthesis of Bitcoin's security model and review notes from the three programming assignments.

## Projects and Practice

### Official Coursera programming assignments

Coursera lists three programming assignments, one each in Modules 1, 4, and 7, estimated at 180 minutes each: Scrooge Coin, Consensus from Trust, and Blockchain. Follow the platform instructions for each module and use the textbook chapters and course videos as references.

### Self-designed defensive exercises

- **Tamper-evident log:** Steps: implement a hash chain over simple records and an append-only update routine. Check: modifying any earlier record makes verification fail. Pitfall: checking only the latest hash instead of the entire chain.
- **Custody threat model:** Steps: list keys, devices, backups, and custodial providers for a hypothetical wallet. Check: every asset has an owner, backup, and recovery path. Pitfall: treating wallet software as the only trust boundary.
- **Consensus assumption audit:** Steps: state liveness and safety assumptions for a proof-of-work chain. Check: each assumption maps to a concrete failure mode. Pitfall: mixing technical security with price speculation.

## Topics

- Cryptographic hashes, hash pointers, and digital signatures
- Distributed consensus, proof of work, and incentives
- Transactions, scripts, blocks, and peer-to-peer networks
- Wallets, mining, mining pools, and network security
- Anonymity, privacy, regulation, altcoins, and blockchain applications

## Course Resources

- Course Website: [Coursera Course](https://www.coursera.org/learn/cryptocurrency)
- Official Textbook Website: <https://bitcoinbook.cs.princeton.edu/>
- Free Textbook PDF: <https://d28rh4a8wq0iu5.cloudfront.net/bitcointech/readings/princeton_bitcoin_book.pdf>

## Access

Checked on 2026-12-21. The free pre-publication draft PDF is directly downloadable without an account. Coursera requires an account for enrollment; its course page states that all features are available for free and that no certificate is awarded. The print and ebook editions are sold separately through links on the book site. No cryptocurrency purchase is needed.
