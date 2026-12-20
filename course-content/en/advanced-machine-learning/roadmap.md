# Advanced Machine Learning Roadmap

This learning path is intended for learners who have already covered the basics of machine learning (ML, NLP, CV, and RL), such as senior undergraduates or early-stage graduate students, and who have published at least one paper at a top conference (NeurIPS, ICML, ICLR, ACL, EMNLP, NAACL, CVPR, or ICCV) and plan to pursue a research path in machine learning.

The goal is to build the theoretical foundation needed to read and publish papers at top machine-learning conferences, especially within the probabilistic methods track.

Multiple advanced learning paths exist in machine learning. This sequence represents the path recommended by the author [Yao Fu](https://franxyao.github.io/), centered on probabilistic modeling in the Bayesian tradition and connecting related interdisciplinary material. The roadmap was checked on 2026-12-21 against the public book references; it follows the cs-self-learning roadmap and retains the author's attribution.

## Essential Textbooks

- PRML: *Pattern Recognition and Machine Learning* by Christopher Bishop
- AoS: *All of Statistics* by Larry Wasserman

These two books represent classic Bayesian and frequentist teaching respectively and complement each other.

## Reference Books

- MLAPP: *Machine Learning: A Probabilistic Perspective* by Kevin Murphy
- *Convex Optimization* by Stephen Boyd and Lieven Vandenberghe

## Advanced Books

- W&J: *Graphical Models, Exponential Families, and Variational Inference* by Martin Wainwright and Michael Jordan
- *Theory of Point Estimation* by E. L. Lehmann and George Casella

## Reading Guidelines

### How to Approach

- Essential textbooks are meant to be read in full.
- Reference books serve as dictionaries: consult them when an unfamiliar concept appears instead of relying on a general encyclopedia.
- Advanced books should be approached after completing the essential textbooks; the essential books are normally revisited multiple times before they feel mastered.
- Contrastive-comparative reading is important: open two books on the same topic and compare their similarities, differences, and connections.
- While reading, recall previously read papers and compare them with the textbook treatment.

### Basic Pathway

1. Start with AoS Chapter 6: Models, Statistical Inference, and Learning as a basic introduction.
2. Read PRML Chapters 10 and 11:
   - Chapter 10 covers variational inference and Chapter 11 covers MCMC, the two main routes for Bayesian inference.
   - Consult earlier PRML chapters or MLAPP whenever a term is unclear. AoS Chapter 8 (Parametric Inference) and Chapter 11 (Bayesian Inference) can also serve as references.
   - A concrete comparison method: when PRML Chapter 10 introduces posterior inference, check PRML Chapter 3 (Linear Model for Regression) and AoS Chapter 11 (Bayesian Inference), then compare how the three places interpret the same term, including similarities, differences, and connections.
3. After PRML Chapters 10 and 11, read AoS Chapter 24 (Simulation Methods) and compare it with PRML Chapter 11, focusing on MCMC.
4. If foundational concepts remain unclear, return to PRML Chapter 3 and compare it with AoS Chapter 11.
5. Read PRML Chapter 13 (skip Chapter 12) and compare it with MLAPP Chapters 17 and 18:
   - MLAPP Chapter 17 expands on PRML Section 13.2 and focuses on HMMs.
   - MLAPP Chapter 18 expands on PRML Section 13.3 and focuses on LDS models.
6. After PRML Chapter 13, read PRML Chapter 8 (Graphical Models); this part should be easier after the earlier chapters.
7. Cross-reference these topics with the CMU 10-708 probabilistic graphical models course materials.

By this point, the reader should understand:

- Basic definitions of probabilistic models
- Exact inference: sum-product
- Approximate inference: MCMC
- Approximate inference: variational inference

Afterward, the sequence can be extended to more advanced topics.
