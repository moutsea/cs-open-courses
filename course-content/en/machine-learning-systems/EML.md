# MIT6.5940: TinyML and Efficient Deep Learning Computing

## Descriptions

- Offered by: MIT
- Prerequisites: Computer architecture (6.191) and introductory machine learning (6.390)
- Programming Languages: Python
- Difficulty: 🌟🌟🌟🌟
- Class Hour: 50h

### Overview

MIT 6.5940 covers efficient deep learning: pruning, quantization, architecture search, distillation, LLM deployment, and distributed training.

## Scope, Version, and Access

The course page was checked on 2026-12-21 and displayed the Fall 2026 offering, titled TinyML and Efficient AI Computing, taught by Song Han with Shang Yang. Lectures meet Tuesdays and Thursdays, 4:00–5:30 p.m., in room 54-100. The prerequisites are 6.191 Computation Structures and 6.390 Introduction to Machine Learning; the page states that prerequisite waiver petitions are not approved and that cross-registration is unavailable for the semester.

The course is a PhD-level class with five labs and one final project, and no tests or exams. It covers efficient AI computing for resource-constrained devices, including model compression, pruning, quantization, neural architecture search, distributed training, model serving, model parallelism, gradient compression, on-device fine-tuning, and acceleration for large language models and diffusion models. Lecture slides and public videos are linked from the course page and live.efficientml.ai; Piazza and Canvas are used for discussion and homework submission, with Canvas access limited to enrolled MIT students. The Fall 2024 and Fall 2023 archive pages remain available, and the 2024 page notes that the course was not offered in Fall 2025 while Prof. Han was on sabbatical.

## Labs and Course Requirements

The five labs are done individually and submitted on Canvas. Six late days are allowed for the semester, with at most six days on any assignment; after the allowance, penalties are 50% per late day and the assignment is worth zero two days later. At least four of the five assignments must be turned in, even for zero credit, to pass.

- Lab 1: GPU Basics, using the provided Colab notebook and a GPU runtime.
- Lab 2: Pruning, implementing structured and unstructured pruning workflows.
- Lab 3: Neural architecture search.
- Lab 4: Quantization.
- Lab 5: LLM deployment on a laptop.
- Lab 0: environment and course setup, released before Lab 1 and due on September 24, 2026. The 2026 page lists Lab 0 separately from the five graded labs.

The course page does not print a numeric grading breakdown on the checked view; the requirements list five labs and one final project, with no exams. Lab materials use Python and PyTorch/Colab; on-device deployment in Lab 5 targets a laptop rather than a cluster.

## Final Project

The final project is carried out in groups and has three parts: a proposal chosen from suggested topics or proposed by the team, a poster presentation, and a final report. Fall 2026 lists project ideas on October 29, proposal due November 19, poster presentations on December 3, 8, and 10, and the project report due December 13.

- **Steps and output:** Form a team, select a suggested project or write a proposal with motivation, data, method, compute plan, and evaluation metric, then implement and evaluate the idea and produce a poster and final report.
- **Check:** Compare against a clear baseline, report accuracy and efficiency (latency, memory, or energy as appropriate), document hardware and software versions, and ensure the final report matches the presented poster. For systems projects, include an end-to-end measurement rather than only an analytical estimate.
- **Pitfall:** The labs and project emphasize practical efficiency, so reporting only theoretical FLOP reductions without measured latency or memory is weak evidence. Late days apply to homework, and the project milestones have their own deadlines. Independent learners cannot submit to Canvas or rely on Piazza announcements; follow the public course page and label self-study work accordingly.

### Self-Study Adaptation

Public slides, Colab lab links, and lecture videos allow self-study of the efficient inference and training topics. Learners without Canvas access can complete the Colab labs and a self-designed compression or deployment project on a small model, recording runtime and memory on their own hardware. This is a self-study adaptation, not an official MIT grade.

## Weekly Self-Study Plan

This eight-week plan follows the Fall 2026 schedule and lab sequence.

### Week 1: Introduction, deep-learning basics, and Lab 1

- **Topic:** Course introduction, basics of deep learning, efficiency motivation, and Lab 0/Lab 1 setup; GPU basics.
- **Practice:** Complete Lab 0 and Lab 1 in Colab with a GPU runtime and record profiling output.
- **Checkable output:** Working GPU environment and a short GPU profiling note.

### Week 2: Pruning and sparsity

- **Topic:** Pruning and sparsity parts 1 and 2, structured versus unstructured pruning, and efficiency trade-offs; Lab 2.
- **Practice:** Implement magnitude pruning on a small network and measure accuracy and latency at several sparsity levels.
- **Checkable output:** A sparsity-accuracy-latency table and a pruned model checkpoint.

### Week 3: Quantization

- **Topic:** Quantization parts 1 and 2, post-training quantization, quantization-aware training, and integer arithmetic; Lab 4 is released later in the schedule.
- **Practice:** Quantize a small vision model to int8 and check accuracy and latency against the float baseline.
- **Checkable output:** Accuracy and latency comparison and a note on calibration data.

### Week 4: Neural architecture search

- **Topic:** Neural architecture search parts 1 and 2, search spaces, and hardware-aware NAS; Lab 3.
- **Practice:** Evaluate a small search space or run a provided NAS exercise and compare candidate architectures.
- **Checkable output:** Search log, selected architecture, and resource measurements.

### Week 5: Knowledge distillation and TinyML systems

- **Topic:** Knowledge distillation, MCUNet, TinyEngine, and microcontroller deployment.
- **Practice:** Distill a small student model from a larger teacher and compare accuracy and model size.
- **Checkable output:** Teacher-student comparison table and a memory footprint estimate.

### Week 6: Transformers, LLMs, and efficient deployment

- **Topic:** Transformer and LLM basics, LLM quantization and deployment, and Lab 5.
- **Practice:** Run a small LLM deployment exercise on a laptop or measure inference memory with different quantization settings.
- **Checkable output:** Measured token latency or memory footprint and a quantization trade-off note.

### Week 7: LLM post-training, long context, ViT, and diffusion

- **Topic:** LLM post-training, long-context techniques, vision transformers, and diffusion models; Lab 4 due and Lab 5 released.
- **Practice:** Compare two efficient attention or post-training approaches and record their accuracy and compute cost.
- **Checkable output:** Experiment table with accuracy, latency, and memory columns.

### Week 8: Distributed training and final project

- **Topic:** Distributed training parts 1 and 2, guest lectures, and final project presentation; Lab 5 due and project proposal due.
- **Practice:** Simulate or measure a data-parallel training step, finish the project evaluation, and write the report.
- **Checkable output:** Project report, poster or slide deck, reproducible code, and a clear split between lab results and self-study work.

## Course Resources

- Course Website: [2026 Fall](https://hanlab.mit.edu/courses/2026-fall-65940), [2024 Fall archive](https://hanlab.mit.edu/courses/2024-fall-65940), [2023 Fall archive](https://hanlab.mit.edu/courses/2023-fall-65940) (checked 2026-12-21)
- Recordings: [2024 Fall YouTube playlist](https://www.youtube.com/playlist?list=PL80kAHvQbh-qGtNc54A6KW4i4bkTPjiRF), [2023 Fall YouTube playlist](https://www.youtube.com/playlist?list=PL80kAHvQbh-pT4lCkDT53zT8DKmhE0idB) (checked 2026-12-21); 2026 recordings are linked from the course page and live.efficientml.ai
- Instructor: [Song Han](https://hanlab.mit.edu/songhan)
- Live Streaming: <https://live.efficientml.ai/>
- Textbooks: None
- Assignments: Five labs in total (Lab 1 GPU Basics, Lab 2 Pruning, Lab 3 NAS, Lab 4 Quantization, Lab 5 LLM Deployment on Laptop), checked 2026-12-21

## Personal Resources

All the resources and assignments used by @PKUFlyingPig in this course are maintained in [PKUFlyingPig/MIT6.5940_TinyML - GitHub](https://github.com/PKUFlyingPig/MIT6.5940_TinyML).
