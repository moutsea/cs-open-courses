# Intelligent Computing Systems

## Course Overview

- University: University of Chinese Academy of Sciences
- Prerequisites: Linear algebra, probability and statistics, computer organization
- Programming Languages: Python, C++, BCL
- Course Difficulty: 🌟🌟🌟
- Estimated Hours: 100+ hours

### Overview

Intelligent Computing Systems is a full-stack AI computing course covering deep learning, PyTorch, deep learning processors, BCL, and LLM labs.

## Scope, Version, and Access

The official course site at <https://novel.ict.ac.cn/aics/> could not be reached from the check environment on 2026-12-21: HTTPS failed during the TLS handshake and HTTP returned an empty reply. The course description, outline, experiment page, and textbook page were therefore checked through Internet Archive snapshots dated 2026-07-26, together with the public community repository updated on 2026-06-02.

The course is led by Prof. Yunji Chen at the Institute of Computing Technology, Chinese Academy of Sciences, and has been offered at the University of Chinese Academy of Sciences and other universities. The official site recommends 38 class hours and 2 credits, with variants from 16 to 60 hours depending on the school. Prerequisites listed in the outline include linear algebra, probability and statistics, and computer organization. The second edition of the textbook, *Intelligent Computing Systems: From Deep Learning to Large Models*, was published in July 2024 and states that more than 70% of the content was updated. Lecture videos are posted on the Bilibili channel, while current cloud lab accounts, automatic grading, and course announcements require the official teaching platform or instructor application.

## Course Outline and Experiments

The course follows an application-driven, full-stack design around image style transfer and large models. The second-edition outline has nine chapters: overview, deep learning foundations, deep learning applications, PyTorch framework usage, framework internals, processor principles for deep learning, deep learning processor architecture, intelligent programming language (BCL/BANG), and comprehensive large-model systems.

The 2024 experiment edition replaced TensorFlow with PyTorch, revised lab manuals and topics, and added large-model experiments. The official experiment page lists handwritten-digit classification on CPU and the DLP platform, VGG19 image classification and style transfer on DLP, PyTorch VGG19 classification and real-time style transfer, a custom PyTorch CPU operator, an optional deep-learning processor arithmetic-unit design, BCL operator development and performance tuning, comprehensive Tacotron2/YOLOv5/BERT tasks, and large-model tasks with Stable Diffusion, Llama 2, and Code Llama deployed on DLP. The official setup uses a Cambricon MLU370 (DLP) card through a cloud platform; the experimental environment, manuals, and automatic grading system are provided on the teaching platform, with typical assessment based on labs and an adjustable reading report or written exam. The earlier edition had six labs, including convolution operators, TensorFlow custom operators, and BCL operators integrated into TensorFlow.

## Experiments and Course Project

The labs are the project work of the course; the official page states that students may select some or all chapter labs depending on the school and that comprehensive and large-model labs are usually chosen one of three.

- **Steps and output:** Start with the handwritten-digit classifier on CPU and DLP, then implement VGG19 classification and style transfer, build a custom PyTorch CPU operator, and complete the BCL operator development and performance labs. Finish with one comprehensive task or one large-model deployment task, plus a lab report and automatic-grading record.
- **Check:** Compare CPU and DLP accuracy and latency, verify operator outputs against reference implementations, record performance before and after BCL optimization, and keep the lab manual version aligned with the 2024 PyTorch-based repository. The automatic grading platform reports scores immediately before deadlines.
- **Pitfall:** The 2024 lab topics and manuals were not synchronized to the older Cambricon forum, so mixing old TensorFlow-era instructions with new PyTorch labs produces incompatible environments. The community repository is maintained by students, not the official teaching team; consult its README and changelog for coverage, and do not claim official grading without platform access.

### Self-Study Adaptation (Not Official Grading)

Learners without a course cloud account can follow the CPU and PyTorch portions using the 2024 community repository [Yuichi1001/2024-AICS-EXP](https://github.com/Yuichi1001/2024-AICS-EXP), which archives lab topics, manuals, and answers and was adapted for the UCAS Spring 2025 offering with updates through 2026. The older [ysj1173886760/Learning: ai-system](https://github.com/ysj1173886760/Learning/tree/master/ai-system) repository covers the old edition, and [PyToy](https://github.com/ysj1173886760/PyToy) is a compact Python deep-learning framework inspired by the course. DLP hardware experiments require the official cloud platform or equivalent access; without it, a self-study report should label CPU/PyTorch exercises and simulated operator work clearly.

## Weekly Self-Study Plan

This eight-week plan follows the second-edition chapters and the 2024 experiment sequence.

### Week 1: Course overview and the style-transfer driver

- **Topic:** AI development, intelligent computing systems, the image style-transfer driver, and the full-stack roadmap.
- **Practice:** Run a small style-transfer example on CPU and record the end-to-end steps from model to output image.
- **Checkable output:** A CPU baseline script and a diagram linking algorithm, framework, operator, and hardware.

### Week 2: Deep learning foundations and handwritten digits

- **Topic:** Machine learning basics, neural networks, training methods, regularization, cross-validation, and three-layer handwritten-digit classification; Chapter 2 labs.
- **Practice:** Implement the three-layer classifier on CPU using PyTorch and compare with the DLP lab description.
- **Checkable output:** Training and validation accuracy, loss curve, and a note on where DLP acceleration enters.

### Week 3: Deep learning applications and VGG19

- **Topic:** CNN image classification, RNNs, large models, optimization, quantization, and the VGG19/style-transfer labs; Chapter 3.
- **Practice:** Implement VGG19 classification and a non-real-time style-transfer pipeline on a small image pair.
- **Checkable output:** Classification accuracy, generated style-transfer image, and latency table.

### Week 4: PyTorch framework usage

- **Topic:** PyTorch programming model, inference, training, and the driven example; Chapter 4.
- **Practice:** Reimplement the style-transfer training step in PyTorch and log memory and runtime.
- **Checkable output:** A reproducible PyTorch training script and a short comparison with the previous pipeline.

### Week 5: Framework internals and custom operators

- **Topic:** Computational graphs, execution, deep-learning compilation, distributed training, and real-time style transfer with a custom PyTorch CPU operator; Chapter 5 labs.
- **Practice:** Write a custom CPU operator, test it against a reference, and profile inference before and after optimization.
- **Checkable output:** Operator unit tests, latency comparison, and notes on graph execution.

### Week 6: Deep-learning processor principles

- **Topic:** General-purpose CPUs, vector processors, deep-learning processors, and large-scale processor design; Chapter 6.
- **Practice:** Compare a matrix multiply on CPU and GPU/DLP descriptions and calculate theoretical peak throughput.
- **Checkable output:** A throughput and memory-bandwidth comparison table with stated assumptions.

### Week 7: Deep-learning processor architecture

- **Topic:** Compute, storage, communication, and DLP architecture design; optional processor arithmetic-unit lab; Chapter 7.
- **Practice:** Work through the serial and parallel inner-product designs and record simulation or model results.
- **Checkable output:** Datapath diagram, arithmetic-unit notes, and a check of the design against the lab specification.

### Week 8: Intelligent programming language and large-model labs

- **Topic:** BCL/BANG programming model, operator development and performance tuning, comprehensive labs, and large-model deployment; Chapters 8–9.
- **Practice:** Complete a BCL operator exercise or a CPU adaptation, then attempt one large-model lab or write a deployment analysis report.
- **Checkable output:** Operator code, performance measurements, and a final report distinguishing official cloud-lab results from self-study work.

## Course Resources

- Course Website: [Official Website](https://novel.ict.ac.cn/aics/) (direct connection failed on 2026-12-21; archived pages checked 2026-12-21)
- Course Overview: [Course Overview](https://web.archive.org/web/20260726230940/https://novel.ict.ac.cn/aics/kcjj/kcjj/) (2026-07-26 snapshot)
- Syllabus: [Course Syllabus](https://web.archive.org/web/20260726230943/https://novel.ict.ac.cn/aics/kcjj/kcdg/) (2026-07-26 snapshot)
- Course Labs: [Official Lab Materials](https://web.archive.org/web/20260726231436/https://novel.ict.ac.cn/aics/kcjj/kcsy/) (2026-07-26 snapshot)
- Course Videos: [bilibili](https://space.bilibili.com/494117284) (checked 2026-12-21)
- Course Textbook: [Intelligent Computing Systems](https://web.archive.org/web/20260726230942/https://novel.ict.ac.cn/aics/kcjj/kcjc/) by Yunji Chen (2026-07-26 snapshot). The second edition (July 2024) is titled *From Deep Learning to Large Models*.

## Personal Resources

### New Edition Experiments Since 2024

- The 2024 edition of the Intelligent Computing Systems lab revised the knowledge structure, experiment topics, and lab manuals, including full adoption of PyTorch instead of TensorFlow and new large-model experiments.
- Because new lab topics and manuals were not synchronized to the Cambricon Forum, the community repository below collects the revised lab topics, manuals, and personal solutions.
- The repository was adapted for the UCAS Spring 2025 offering and continued receiving code updates in 2026; consult its README and changelog for current coverage. The latest recorded update was 2026-06-02.
- New-edition labs, manuals, and answers maintained by @Yuichi: [Yuichi1001/2024-AICS-EXP](https://github.com/Yuichi1001/2024-AICS-EXP)

### Old Edition Experiments

- Old edition coursework: 6 experiments, including writing convolution operators, adding operators to TensorFlow, and writing operators in BCL and integrating them into TensorFlow (details were on the official website).
- Old edition lab manuals: [Experiment 2.0 Instruction Manual](https://forum.cambricon.com/index.php?m=content&c=index&a=show&catid=155&id=708)
- @ysj1173886760 compiled resources and homework implementations used in this course at [ysj1173886760/Learning: ai-system - GitHub](https://github.com/ysj1173886760/Learning/tree/master/ai-system).
- Related framework: [PyToy](https://github.com/ysj1173886760/PyToy), a small Python deep-learning framework inspired by the course.
