# National Taiwan University: Machine Learning by Hung-yi Lee

## Course Overview

- University: National Taiwan University
- Prerequisites: Proficiency in Python
- Programming Language: Python
- Course Difficulty: 🌟🌟🌟🌟
- Estimated Hours：80 hours

### Overview

Hung-yi Lee's National Taiwan University machine learning course covers generative AI, LLMs, agents, inference, and adaptation through ten homeworks.

## Scope, Version, and Access

The course page was checked on 2026-12-21 and displayed the Spring 2026 offering from National Taiwan University, taught by Hung-yi Lee. The archive links for Spring 2025 and Spring 2023 remain available, and their topics differ substantially: the recent editions center on generative AI, large language models, and AI agents rather than the broader 2023 syllabus. The course page, slides, and homework PDFs are public. Video links point to the instructor's YouTube channel, and some homework materials are hosted on NTU COOL or Kaggle, which require a course or platform account for official participation.

Classes use Python and PyTorch with Google Colab and Kaggle notebooks; the page provides Colab, Kaggle, PyTorch, and JudgeBoi tutorials. Official homework submission deadlines and platforms applied to Spring 2026 students, and the 2026 page lists deadlines from March through June 2026. Self-learners can access public PDFs and Kaggle resources but cannot rely on NTU COOL grading or course TA support.

## Homework and Course Rules

Spring 2026 lists ten homeworks plus a bonus competition:

- Homework 1: LLM malicious instruction defense.
- Homework 2: AI agent as an AI engineer.
- Homework 3: LLM fast inference.
- Homework 4: training a Transformer.
- Homework 5: fine-tuning without forgetting.
- Homework 6: model editing.
- Homework 7: model merging.
- Homework 8: test-time scaling.
- Homework 9: flow matching.
- Homework 10: spoken language model.

The course states that sources must be cited, prediction files must not be edited manually, and code or prediction files must not be shared. A first violation sets the final grade multiplier to 0.9 and gives zero for that homework; repeated violations result in an F for the course. The published deadlines are historical Spring 2026 dates and should not be treated as current deadlines for future offerings.

## Homework Projects

The homeworks are the main project work of the course. Each homework has its own PDF specification and submission format; the list below highlights representative tasks and the checks that matter across them.

### Homework 1: LLM Malicious Instruction Defense

- **Steps and output:** Read the linked specification, inspect the provided data and starter files, implement a defensive detector or mitigation pipeline, and generate the required submission file through the provided tooling.
- **Check:** Evaluate on the local validation data or public leaderboard when available, verify file format and row count, and keep the exact code version that produced the predictions.
- **Pitfall:** Manually editing predictions or sharing code and files violates the course rules; a defense should be evaluated against held-out prompts rather than memorized examples.

### Homework 4: Training a Transformer

- **Steps and output:** Train the Transformer following the homework PDF. Submit one `.txt` file to JudgeBoi with exactly 80 lines and 400 numbers per line. Submit reproducible source code separately to NTU COOL. The homework receives zero points if the code cannot be reproduced.
- **Check:** Verify tokenization, sequence lengths, learning-rate schedule, and deterministic seeds; compare the final validation score with a simple baseline.
- **Pitfall:** Reporting only training accuracy hides overfitting, and copying a public implementation without understanding the data pipeline makes debugging impossible.

### Homework 8: Test-Time Scaling

- **Steps and output:** The only submission is the NTU COOL quiz, which contains 18 paper-reading questions and 2 coding questions.
- **Check:** Use the homework PDF and Colab tutorial to prepare. NTU COOL uses the highest score across quiz attempts.
- **Self-study exercise:** Compare two test-time scaling settings on the same examples and record accuracy and compute cost.

### Homework 9: Flow Matching

- **Steps and output:** Implement the flow-matching objective and sampler described in the PDF, train on the provided data, and evaluate generated samples with the requested metrics.
- **Check:** Inspect loss curves, sample quality, and trajectory consistency; keep a fixed seed for visual comparisons.
- **Pitfall:** Mismatched probability paths or sampling steps produce unstable samples, and skipping the numerical check of the objective makes the bug hard to locate.

### Self-Study Adaptation

Independent learners can follow the public PDFs and tutorials, run notebooks on free Colab or Kaggle GPUs, and build a public portfolio of results. Without NTU COOL or course staff, official grading and competition leaderboards may not be accessible; label reproduced homework work as self-study and do not share solutions in public repositories.

## Weekly Self-Study Plan

This eight-week plan follows the Spring 2026 lecture sequence and pairs each topic with the relevant homework.

### Week 1: AI agents 1 and LLM security

- **Topic:** AI agent operation and the Spring 2026 rules; Homework 1 on LLM malicious instruction defense; Colab, Kaggle, PyTorch, and JudgeBoi tutorials.
- **Practice:** Complete the tooling tutorials and build a baseline for Homework 1 on the public data.
- **Checkable output:** A reproducible notebook, local validation metrics, and a submission file generated by code.

### Week 2: AI agents II and context engineering

- **Topic:** Context engineering, agent interaction, and the impact of agents on research; Homework 2 on an AI engineer agent.
- **Practice:** Build a small tool-using agent and log its context, actions, and failure cases.
- **Checkable output:** An agent trace, a task-success table, and a short reflection on context limits.

### Week 3: Faster LLM inference

- **Topic:** FlashAttention and KV cache; Homework 3 on LLM fast inference.
- **Practice:** Profile attention and generation latency, then apply caching or a faster attention implementation.
- **Checkable output:** Before-and-after latency and memory measurements on the same prompts.

### Week 4: Long inputs and positional encoding

- **Topic:** Long-context modeling and positional embeddings; Homework 4 on training a Transformer.
- **Practice:** Train the homework Transformer with fixed seeds and compare positional-encoding choices on a validation split.
- **Checkable output:** Training curves, validation metrics, and a replay log from a clean environment.

### Week 5: Harness engineering and self-correction

- **Topic:** Harness engineering, self-correction, and Homework 5 on fine-tuning without forgetting.
- **Practice:** Evaluate a self-correction loop and fine-tune a small model while tracking forgetting on a general benchmark.
- **Checkable output:** Task improvement and regression metrics before and after fine-tuning.

### Week 6: Model self-improvement, editing, and merging

- **Topic:** Self-improving models, Homework 6 on model editing, and Homework 7 on model merging.
- **Practice:** Compare one model-editing method with one weight-merging method on the same evaluation set.
- **Checkable output:** A comparison table with accuracy, editing success, and side effects on unrelated prompts.

### Week 7: Test-time scaling and flow matching

- **Topic:** Homework 8 on test-time scaling and Homework 9 on flow matching.
- **Practice:** Measure accuracy against compute for test-time scaling and train a small flow-matching model with fixed seeds.
- **Checkable output:** A compute-accuracy curve and a sample grid with loss curves.

### Week 8: Spoken language models and synthesis

- **Topic:** Homework 10 on spoken language models, guest talks, and course synthesis.
- **Practice:** Complete the spoken-language-model homework or a self-designed audio experiment, then review all ten homework topics.
- **Checkable output:** A final submission or self-study report and a concept map connecting agents, inference, adaptation, and generation.

## Course Resources

- Course Websites: [Spring 2026 current offering](https://speech.ee.ntu.edu.tw/~hylee/ml/2026-spring.php), [Spring 2025 archive](https://speech.ee.ntu.edu.tw/~hylee/ml/2025-spring.php), [Spring 2023 archive](https://speech.ee.ntu.edu.tw/~hylee/ml/2023-spring.php) (checked 2026-12-21)
- Course Videos: See the lecture links on the [Spring 2026 course page](https://speech.ee.ntu.edu.tw/~hylee/ml/2026-spring.php) and the instructor's [YouTube playlist channel](https://www.youtube.com/channel/UC2ggjtuuWvxrHHHiaDH1dlQ/playlists) (checked 2026-12-21)
- Course Textbook: N/A
- Course Assignments: See the Homework section of the [Spring 2026 course page](https://speech.ee.ntu.edu.tw/~hylee/ml/2026-spring.php); older assignments remain available in the 2025 and 2023 archives (checked 2026-12-21)
