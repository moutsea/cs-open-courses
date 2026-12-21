# Tsinghua IIIS: Large Language Models from Scratch

## Course Overview

- University: Tsinghua University
- Prerequisites: No formal prerequisites are listed. Students should be comfortable with Python and PyTorch, deep learning, and linear algebra; the assignments also use CUDA and Triton.
- Programming Language: Python, PyTorch, CUDA, Triton
- Course Difficulty: 🌟🌟🌟🌟🌟
- Estimated Study Hours: 180 hours

### Overview

Tsinghua IIIS's Fall 2025 course builds LLM inference, Triton kernels, a 100M pretraining run, a 0.6B SFT pipeline, and a team project.

### Scope, Version, and Access

Checked 2026-12-21. The complete public offering is Fall 2025 at <https://kaifeng.ac/llms-from-scratch/2025/>, taught by Kaifeng Lyu with teaching assistants Kexian Tang, Xinghan Li, and Kairong Luo on Fridays, 7:20-9:45pm. The 16-week schedule runs from September 19, 2025 to January 2, 2026. The linked 2026 page at <https://kaifeng.ac/llms-from-scratch/2026/> lists a September 16 start on Wednesdays, period 6, with teaching assistants to be announced, but at check time only the introduction row is populated; this guide therefore follows the complete Fall 2025 public schedule.

The course site, schedule, slides, and assignment repository on GitHub are public. The repository is licensed under Apache 2.0, with small portions of assignments informed by or adapted from Stanford CS336 Spring 2025 and covered by third-party notices. No public lecture recording links were found on the Fall 2025 site. Assignment grading, group project presentations, and course logistics are limited to enrolled Tsinghua students. The assignments require real GPU resources, and the public page lists no compute sponsorship.

### Course Content

The Fall 2025 lectures cover an introduction and language-model basics, GPU programming with CUDA and PyTorch abstractions, Triton programming and the GPU memory hierarchy, attention and FlashAttention, modern recurrent and attention variants (GQA, MLA, sliding-window attention, cross-layer attention, Mamba, DeltaNet) and matrix multiplication on tensor cores, optimization and neural scaling laws, loss landscapes and stochastic differential equation approximations, parameterization and NTK, maximal update parameterization (μP), optimizers including AdamW and Muon, data-centric guest lectures, data curation and filtering/deduplication/mixing, Qwen model construction, and RL systems, followed by group project presentations. Guest lectures include Jian Li, Junyang Lin (Qwen), and Yi Wu (AReal).

### Assignments and Projects

Grading is 60% programming assignments (four assignments at 15% each) and 40% a group project. Assignment 1 (Inference) asks students to write Transformer inference code, load Qwen3 weights, and generate text with their own implementation. Assignment 2 (Triton) asks students to implement several GPU kernels in Triton, including FlashAttention. Assignment 3 (Train a 100M model) asks students to write pretraining code and pretrain a 100M-parameter model on FineWeb-Edu. Assignment 4 (Scale up and SFT) scales the pipeline to a 0.6B model for 10B tokens, then performs supervised fine-tuning. The group project is done in teams of two or three students who choose a topic related to the science of LLMs and present it on January 2.

- **Steps and output:** For the assignments, implement inference, kernels, pretraining, and fine-tuning from the public starter repository, record loss curves, throughput, memory use, and generated samples, and keep code and logs reproducible. For the project, choose a focused question about LLM training or behavior, design an experiment, and present results with a written report.
- **Check:** Inference code should reproduce Qwen3 generations and match reference logits within tolerance; Triton kernels must pass numerical tests and show speedup; pretraining should report tokens processed, loss trajectory, and evaluation samples; SFT should compare base and fine-tuned outputs on a fixed prompt set. The project should include baselines, controlled comparisons, and limitations.
- **Pitfall:** The assignments assume substantial GPU time, especially the 100M pretraining run and the 0.6B 10B-token run, and Triton kernels need an NVIDIA GPU; reducing model size or token count for self-study changes the result and must be reported. Ignoring alignment of tokenizers, attention masks, and loss normalization produces misleading curves. Independent learners should scale down experiments, state the deviation clearly, and label any project as self-study rather than an official Tsinghua grade.

### Weekly Self-Study Plan

This eight-week plan follows the Fall 2025 topic order as self-study, not the official Tsinghua calendar.

#### Week 1: Introduction and GPU programming

- **Topic:** Course overview, language-model basics, GPU architecture, CUDA programming, and PyTorch abstractions.
- **Practice:** Set up a CUDA environment or a cloud GPU notebook, write a vector-add kernel, and profile a PyTorch operation.
- **Checkable output:** Working CUDA environment log, kernel correctness check, and a memory-hierarchy note.

#### Week 2: Triton and attention kernels

- **Topic:** Triton programming, GPU memory hierarchy, attention mechanisms, roofline model, and FlashAttention.
- **Practice:** Implement a tiled matrix multiplication or simple attention kernel in Triton and compare with PyTorch.
- **Checkable output:** Numerical equivalence test, timing table, and roofline estimate.

#### Week 3: Transformer inference and Qwen3

- **Topic:** Attention variants (GQA, MLA, sliding window), Qwen architecture, and inference implementation.
- **Practice:** Implement a minimal decoder and load Qwen3 weights to generate text with sampling.
- **Checkable output:** Generated samples, logit checks against a reference implementation, and memory measurements.

#### Week 4: Optimization and scaling laws

- **Topic:** Neural scaling laws, learning-rate schedules, loss landscapes, saddle points, and stochastic differential equation approximations.
- **Practice:** Train tiny models at three sizes or compute budgets and fit a scaling law.
- **Checkable output:** Loss-versus-compute plot and fitted exponents with residuals.

#### Week 5: Parameterization and optimizers

- **Topic:** Standard parameterization, NTK, maximal update parameterization (μP), AdamW, and Muon.
- **Practice:** Compare learning-rate transfer across widths for standard and μP setups, and implement AdamW from its update equations.
- **Checkable output:** Width-transfer curves and optimizer unit tests.

#### Week 6: Data curation

- **Topic:** Data filtering, deduplication (C4, RefinedWeb, FineWeb, DCLM), data mixing, and mid-training.
- **Practice:** Apply length, quality, and MinHash-style deduplication filters to a small web-text sample.
- **Checkable output:** Retained-token statistics and examples removed by each filter.

#### Week 7: Pretraining a small model

- **Topic:** Pretraining code, tokenization, training loop, distributed basics, and evaluation.
- **Practice:** Pretrain a small model on a scaled-down FineWeb-Edu subset and evaluate held-out loss and samples.
- **Checkable output:** Training log with tokens processed, loss curve, and reproducible evaluation script.

#### Week 8: Scaling up, SFT, and project

- **Topic:** Scaling to 0.6B parameters, supervised fine-tuning, post-training systems, and project presentations.
- **Practice:** Run a small SFT experiment, compare base and tuned outputs, and prepare a project report with limitations.
- **Checkable output:** Fixed-prompt comparison table, SFT loss curve, and a project report clearly labelled as self-study.

## Course Resources

- Course Website: <https://kaifeng.ac/llms-from-scratch/2025/>
- Latest Offering: <https://kaifeng.ac/llms-from-scratch/2026/>
- Assignments: <https://github.com/vfleaking/llms-from-scratch-fall-2025-assignment>
