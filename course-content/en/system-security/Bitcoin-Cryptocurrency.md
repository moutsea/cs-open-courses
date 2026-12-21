# Princeton: Bitcoin and Cryptocurrency Technologies

## Descriptions

- Offered by: Princeton
- Prerequisites: Basic data structures, probability, and computer networking; no blockchain background required
- Difficulty: 🌟🌟🌟
- Class Hour: 20 hours

Princeton's Bitcoin course explains cryptocurrency as a technical system through cryptography, consensus, mining, privacy, and regulation.

### Overview

The Princeton course taught by Arvind Narayanan is available on Coursera. All course features are available for free, and Coursera does not award a certificate. The official site for *Bitcoin and Cryptocurrency Technologies: A Comprehensive Introduction* provides a free draft PDF alongside links to the print and ebook editions. The coursework requires no cryptocurrency purchase or holdings.

The 11 modules explain the technical choices behind Bitcoin and other cryptocurrencies. Cryptographic primitives and decentralized consensus set up the treatment of transactions, scripts, and mining. The later material considers anonymity, regulation, alternative mining puzzles, altcoins, and applications of blockchains. Course materials checked on 2026-12-21.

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

- **Custody threat model:** Begin with a recovery scenario for a hypothetical wallet. The inventory should give each key, device, backup, and third-party custody dependency an owner, a backup, and a recovery path. Draw a boundary around what each party controls.
- **Tamper-evident log:** Build a small append-only record log with hash links. Preserve a verification run that rejects a change to an earlier record by checking the entire chain.
- **Consensus assumption audit:** Use a table to connect each failure mode to the proof-of-work assumptions it breaks and the implications for safety and liveness. A common pitfall is treating price forecasts as evidence about protocol behavior.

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
