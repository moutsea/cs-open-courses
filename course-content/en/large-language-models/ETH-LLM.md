# ETH Zürich: Large Language Models

## Course Overview

- University: ETH Zurich
- Prerequisites: No formal prerequisites, but students are expected to be comfortable with probability theory, linear algebra, computational complexity, and machine learning
- Programming Language: Python
- Course Difficulty: 🌟🌟🌟🌟🌟
- Estimated Study Hours: 150 hours

### Overview

ETH Zurich's Spring 2025 LLM course moves from probabilistic foundations to fine-tuning, RAG, RLHF, security, and privacy using public notes.

### Scope, Version, and Access

Checked 2026-12-21. The public offering is Spring 2025 at <https://rycolab.io/classes/llm-s25/>, taught by Ryan Cotterell, Mrinmaya Sachan, and Florian Tramèr. Lectures meet Tuesday 14:00-16:00 in HG E 3 and Friday 10:00-11:00 in CAB G 61; tutorials meet Thursday 16:00-18:00 in NO C 60. Lectures are given in person and live-broadcast over Zoom, with the password shared on the course Moodle page; recordings are posted on Moodle and require an ETH account.

The public course site, many slides, readings, and course notes are open. The extensive course notes appear as arXiv:2311.04329 (Part 1), an Overleaf read-only link (Part 2), and a Google Drive PDF (Part 3), with errata collected on Moodle. Moodle discussions, Zoom access, recordings, assignment submission, and the centrally scheduled exam are restricted to ETH students and course participants. Remote exams can be arranged through ETH's centralized process for eligible students.

### Course Content

The first module establishes probabilistic foundations: basic measure theory, a formal definition of a language model, and tightness of language models with Borel-Cantelli arguments. Modeling foundations cover the language-modeling task, finite-state language models, recurrent neural language models and their representational capacity, Transformer language models and their capacity, tokenization, and deterministic and stochastic decoding. Later modules cover transfer learning, parameter-efficient fine-tuning, in-context learning and prompting, instruction tuning, multimodality, retrieval-augmented language models, reinforcement learning for reasoning and inference-time compute, instruction tuning and RLHF, and security and privacy. The security module covers adversarial examples, watermarks, prompt injection, data poisoning and backdoors, model stealing, memorization, differential privacy, membership inference, and a guest lecture on privacy leakage.

### Assignments and Projects

Grading is 50% final exam and 50% assignments. The final exam is comprehensive and centrally scheduled by ETH. There are three equally weighted individual assignments: Assignment 1 is more theoretical and was due April 30, 2025; Assignments 2 and 3 are more practical and were both due May 30, 2025. Solutions must be individually written and properly typeset, using LaTeX or Markdown with MathJax; the Overleaf template includes a declaration of originality that must be copied into the submission. Submit through Moodle. In exceptional circumstances that affect more than just the two weeks before the deadline, students can request a deadline extension. Examples include prolonged illness, a family emergency, or a serious error in the assignment setup. Work submitted after the applicable deadline is not graded. The public materials do not include an official final project.

- **Steps and output:** Solve the theory assignment with full derivations and typeset proofs; complete the two practical assignments with reproducible code, experiments, and a written analysis; submit each through Moodle before its deadline.
- **Check:** Verify derivations against the course notes, check code on the supplied data and seeds, report metrics and failure cases, and ensure the declaration of originality and formatting are present. Prepare for the comprehensive final exam across all slides and notes.
- **Pitfall:** The course is mathematically demanding; relying on a high-level API tutorial leaves gaps in measure-theoretic definitions, tightness, and expressivity proofs. Assignment collaboration rules vary by assignment, and late work is not graded, so plan around the two May deadlines. Self-learners can use the public notes and exercises but should design their own capstone or exam-style review and label it as self-study rather than an ETH assessment.

### Weekly Self-Study Plan

This eight-week plan follows the Spring 2025 topic order as self-study, not the official ETH calendar.

#### Week 1: Measure theory and language-model definitions

- **Topic:** Basic measure theory, probability spaces, infinite coin tosses, formal language-model definitions, and tightness.
- **Practice:** Work through the measure-theoretic examples in the notes and prove why a non-tight language model can assign mass to infinite strings.
- **Checkable output:** Written proofs with all assumptions and a glossary of measure-theoretic terms.

#### Week 2: Finite-state and recurrent language models

- **Topic:** The language-modeling task, regularization, finite-state language models, probabilistic automata, and RNN language models.
- **Practice:** Implement an n-gram or finite-state model and a tiny RNN language model on the same corpus.
- **Checkable output:** Perplexity comparison and a note on representational capacity and vanishing gradients.

#### Week 3: Transformers, tokenization, and decoding

- **Topic:** Transformer components, positional encodings, capacity results, BPE tokenization, and sampling methods.
- **Practice:** Implement a small Transformer decoder, train a BPE tokenizer, and compare greedy, beam, top-k, and nucleus decoding.
- **Checkable output:** Shape and masking tests, token length comparison, and decoding sample table.

#### Week 4: Transfer learning and parameter-efficient fine-tuning

- **Topic:** Transfer learning, pre-trained models, adapters, LoRA, and parameter-efficient tuning.
- **Practice:** Compare full fine-tuning with LoRA on a small text classification task and count trainable parameters.
- **Checkable output:** Accuracy and parameter-efficiency table with training curves.

#### Week 5: In-context learning, prompting, and multimodal models

- **Topic:** Zero-shot and few-shot prompting, instruction tuning, chain-of-thought, and multimodal models.
- **Practice:** Evaluate prompt templates and few-shot example selection on a held-out classification set.
- **Checkable output:** Prompt sensitivity table with variance across templates and example orders.

#### Week 6: Retrieval-augmented language models and reasoning RL

- **Topic:** Retrieval-augmented generation, reinforcement learning for reasoning, and inference-time compute.
- **Practice:** Build a small retriever plus generator pipeline and analyze how retrieval affects factual accuracy.
- **Checkable output:** Retrieval recall and answer accuracy table with failure examples.

#### Week 7: RLHF and instruction tuning

- **Topic:** Reward modeling, PPO, RLHF, DPO, and alignment evaluation.
- **Practice:** Derive the RLHF objective and run a small preference-optimization or reward-model exercise on toy data.
- **Checkable output:** Derivation notes, toy training curve, and a comparison of RLHF and DPO assumptions.

#### Week 8: Security, privacy, and exam review

- **Topic:** Adversarial examples, watermarks, prompt injection, poisoning, backdoors, model stealing, memorization, differential privacy, and membership inference.
- **Practice:** Audit a small model pipeline for prompt-injection and leakage risks, then write a comprehensive review sheet from the notes.
- **Checkable output:** Threat model with mitigations and a timed practice-exam solution set.

## Course Resources

- Course Website: <https://rycolab.io/classes/llm-s25/>
- Course Notes: <https://arxiv.org/abs/2311.04329>
- ETH Course Catalog Entry: <https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=188463&semkez=2025S&ansicht=LEHRVERANSTALTUNGEN>
- Lecture Recordings: Recordings are posted on the course Moodle page, which requires an ETH account.
