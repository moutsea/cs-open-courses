# Peking University: Large Language Models and Alignment

## Course Overview

- University: Peking University
- Prerequisites: Not explicitly listed; students should be comfortable with deep learning, the Transformer architecture, and Python before attempting the assignments
- Programming Language: Python
- Course Difficulty: 🌟🌟🌟🌟
- Estimated Study Hours: 150 hours

### Overview

Peking University's Spring 2025 course follows LLM pretraining, fine-tuning, RLHF, DPO, multimodal alignment, CUDA, and NVIDIA DPU programming.

### Scope, Version, and Access

Checked 2026-12-21. The public site is the 2025 Spring edition at <https://pku-llm.ai/course/25spring/>, taught by Yaodong Yang and Yixin Zhu with teaching assistants Jiayi Zhou and Jiaming Ji. Classes meet Tuesdays, 15:10-18:00, in 理教407 for 16 weeks from February 18 to June 3, 2025. A 2024 Fall course is also archived on the site. The course notes and pages are licensed CC BY NC ND 4.0.

The course page, weekly schedule, 15 lecture handouts hosted on Dropbox, 14 embedded Vimeo lecture replays, homework pages, and the Align-Anything codebase are public. Submission for Homework 1 is by email to pkullmhwsubmission@126.com. Course-provided compute and hardware are restricted: Homework 2 uses a Huawei cloud server with an Ascend toolkit, and Homework 3 distributes 26 NVIDIA DOCA DPU development environments to groups of an enrolled class of 120 students. Independent learners cannot assume access to those machines.

### Course Content

The 15 sessions progress through introduction to LLMs, basic architecture, pretraining, inference and chain-of-thought, inference and fine-tuning, efficient fine-tuning methods, essentials of reinforcement learning, policy optimization, RLHF alignment, direct alignment, embodied multimodal model alignment, NVIDIA modern AI training architecture, GPU and CUDA programming practice, and two sessions of DPU programming practice with NVIDIA DOCA and BlueField-3. The course follows the main LLM development path from pretraining and supervised fine-tuning to reinforcement learning from human feedback, then connects alignment algorithms to the hardware stack that runs them.

### Assignments and Projects

Homework 1 is an LLM implementation and fine-tuning assignment worth 30 points. Tokenization (10 points) requires implementing a BPE tokenizer from scratch without tokenizer libraries, training it on the 2023 Peking University graduate handbook text with vocabulary size 1024, checking exact encode/decode round trips, comparing with the GPT-2 tokenizer, and answering conceptual questions. LLM implementation (10 points) asks students to reproduce a GPT-2 124M training walkthrough with step-by-step git commits and an engineering report; actual GPU execution is not required. For LoRA fine-tuning (10 points), run the provided code in Colab, on a local machine, or on another compute platform you normally use. A single T5 GPU is an example of a suitable setup, and the assignment specifies no particular GPU model. Tune hyperparameters, analyze loss curves and generations, and repeat on the Alpaca dataset to explain the differences. The analysis matters more than generation quality. Submissions include code in `hw1-code` and a PDF report in a zip file.

Homework 2 uses the PKU-Alignment/align-anything framework on the provided Huawei cloud server with Ascend toolkit. It is weighted 20% for deployment, 40% for reward-model implementation and evaluation (preference-data conversion, reward-model training, evaluation, and visualization), and 40% for DPO fine-tuning and evaluation, with written questions included. The page estimates reward-model training at about two hours within 20GB of device memory using batch size 4 and a 5,000-example limit to control time.

Homework 3 introduces NVIDIA DPU programming with DOCA on BlueField-3. Students work in groups on projects such as the DOCA Secure Channel application or DOCA DPA all-to-all for MPI, with 26 shared DPU development environments for the class, a June 18 deadline, and a two-page report plus a results folder under 10MB submitted by email. Prerequisites include networking and OSI basics, Linux command line, and C programming.

- **Steps and output:** For Homework 1, implement and test BPE, write the GPT-2 reproduction notes with git history, run LoRA experiments and write the report. For Homework 2, deploy Align-Anything, convert preference data, train and evaluate a reward model, visualize preferences, and run and analyze DPO. For Homework 3, select a DOCA project, build and run it on BlueField-3, and write a two-page technical report.
- **Check:** Verify BPE round-trip exactness, tokenizer comparison, commit history, loss curves, and generation samples; for reward modeling and DPO report evaluation metrics, case studies, and whether changes match the preference data; for DPU work provide build and run evidence on BlueField and a clear explanation of design choices.
- **Pitfall:** Using library tokenizers violates the BPE assignment, and reporting only final generation quality without hyperparameter analysis misses the rubric. The provided Ascend server and 26 DPU environments are limited to enrolled students; independent learners can complete Homework 1 locally, adapt Homework 2 to a smaller local GPU or CPU setup with explicit scale changes, and for Homework 3 should state clearly that full execution requires BlueField-3 hardware. Label any adapted work as self-study and respect the CC BY NC ND license.

### Weekly Self-Study Plan

This eight-week plan groups the 15 Spring 2025 sessions as self-study, not the official PKU calendar.

#### Week 1: LLM overview and architecture

- **Topic:** Introduction to LLMs, basic architecture, pretraining objectives, and the course roadmap.
- **Practice:** Build a small decoder-only Transformer and train it briefly on a tiny text corpus.
- **Checkable output:** Working training loop with loss curve and a parameter-count breakdown.

#### Week 2: Tokenization and BPE

- **Topic:** BPE algorithm, tokenizer training, vocabulary size trade-offs, and tokenizer failure cases.
- **Practice:** Implement BPE from scratch and train a tokenizer with vocabulary size 1024 on a public text sample.
- **Checkable output:** Round-trip encode/decode check, comparison with a GPT-2 tokenizer, and answers to conceptual questions.

#### Week 3: LLM implementation and training

- **Topic:** GPT-style decoder implementation, data processing, optimizers, and training-loop engineering.
- **Practice:** Reproduce a compact GPT training script step by step with meaningful commits and a short report.
- **Checkable output:** Clean git history, runnable training script, and notes on each optimization.

#### Week 4: Efficient fine-tuning and LoRA

- **Topic:** LoRA, QLoRA, adapter methods, and instruction fine-tuning on Alpaca.
- **Practice:** Run LoRA fine-tuning on a small model, sweep learning rate or rank, and compare training curves and generations.
- **Checkable output:** Loss curves, sample generations, and a hyperparameter comparison table.

#### Week 5: Reinforcement learning and policy optimization

- **Topic:** RL essentials, policy gradients, PPO, reward modeling, and value functions.
- **Practice:** Implement a tiny bandit or policy-gradient example and derive the policy-gradient update.
- **Checkable output:** Toy learning curve and a written derivation of the policy optimization objective.

#### Week 6: RLHF, DPO, and multimodal alignment

- **Topic:** RLHF pipeline, direct preference optimization, embodied and multimodal alignment.
- **Practice:** Convert a small preference dataset, train or simulate a reward model, and compare DPO with a base model.
- **Checkable output:** Preference data format check, reward or DPO evaluation table, and case analysis.

#### Week 7: GPU/CUDA and AI training architecture

- **Topic:** NVIDIA training architecture, GPU and CUDA programming, and performance optimization.
- **Practice:** Write a small CUDA vector-add or reduction kernel and profile it against a CPU baseline.
- **Checkable output:** Correctness test, timing comparison, and notes on memory hierarchy and occupancy.

#### Week 8: DPU programming and project review

- **Topic:** NVIDIA DOCA framework, BlueField-3 architecture, secure channel, and DPA all-to-all.
- **Practice:** Study the DOCA application architecture, trace host-to-DPU communication in the documentation, and write a design note for one project.
- **Checkable output:** Architecture diagram and two-page design report; if hardware is unavailable, explicitly mark execution as not verified and label the exercise as self-study.

## Course Resources

- Course Website: <https://pku-llm.ai/course/25spring/>
- Handouts and Lecture Replays: <https://pku-llm.ai/course/25spring/handouts_replays/>
- Homework 1: <https://pku-llm.ai/course/25spring/homework1/>
- Homework 2: <https://pku-llm.ai/course/25spring/homework2/>
- Homework 3: <https://pku-llm.ai/course/25spring/homework3/>
- Alignment Codebase: <https://github.com/PKU-Alignment/align-anything>
