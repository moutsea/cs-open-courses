# Machine Learning Compilation

## Course Overview

- University: Online course
- Prerequisites: Python and NumPy; background in a deep learning framework (PyTorch, TensorFlow, or JAX); systems programming (C/CUDA) helpful
- Programming Language: Python
- Difficulty: 🌟🌟🌟
- Estimated Hours: 30 hours

### Overview

Machine Learning Compilation is a 2022 online course by Tianqi Chen on Apache TVM abstractions, TensorIR, and graph optimization for deployment.

## Scope, Version, and Access

The course pages were checked on 2026-12-21. Machine Learning Compilation was offered online in the summer of 2022, with ten episodes scheduled from June 17/18 to September 2/3, 2022, including two weeks without class. Tianqi Chen is the instructor, with Siyuan Feng, Hongyi Jin, and Ruihang Lai as teaching assistants. The course has parallel Chinese and English sites, slides, notes, notebooks, and videos, and all materials are open source.

Prerequisites from the course page are Python and NumPy, background in a deep learning framework such as PyTorch, TensorFlow, or JAX, and helpful experience with systems programming such as C/CUDA. The course uses Apache TVM, Relax, and TensorIR. Core abstraction and graph notebooks run on CPU; the GPU acceleration episodes require a CUDA-capable GPU or a cloud notebook with GPU access. The notebooks are hosted in the public `mlc-ai/notebooks` repository, and recordings are available on Bilibili and YouTube. No textbook is required.

## Assignments and Practice

The schedule includes a TensorIR exercise with Episode 3, Assignment 1 with Episode 4, and a Tensor Core tutorial with Episode 8. There is no verified official final project in the course materials; the project below is a self-designed capstone built on the public assignment and notebooks.

- **Steps and output:** For Assignment 1, start from a PyTorch image classifier on Fashion MNIST with pretrained weights, rebuild it as a TVM Relax module using `BlockBuilder` and `emit_te`, register an external vendor call for a convolution layer, and apply a schedule to the `conv2d` TensorIR function. For the self-designed capstone, take one small model, compile it with TVM for a target device, measure baseline and transformed latency or memory, and document the schedule changes.
- **Check:** Verify numerical outputs against the PyTorch model within tolerance, check that IRModule tests pass, compare measured latency on the same hardware before and after transformation, and record the target, TVM version, and input shapes.
- **Pitfall:** Copying a schedule without measuring its effect on the chosen target hardware hides whether the transformation helps. The notebooks change rarely but TVM APIs evolve, so a mismatch between installed TVM and the notebook version causes import or IR errors; run the setup cell and pin the environment. The self-designed capstone must be labelled self-study, not an official course project.

## Weekly Self-Study Plan

This eight-week plan follows the ten episodes of the 2022 schedule and groups the two no-class weeks into review time.

### Week 1: Overview of machine learning compilation

- **Topic:** Episode 1: why model deployment is hard, ML compilation themes, environment setup, and the course roadmap.
- **Practice:** Install TVM in a local or Colab environment and run the first import and small tensor example; record versions.
- **Checkable output:** A working environment log and a short note on the compilation pipeline.

### Week 2: Tensor program abstraction

- **Topic:** Episode 2: tensor programs, primitives, scheduling, and the tensor expression language.
- **Practice:** Write a small matrix multiplication tensor program and apply basic scheduling primitives.
- **Checkable output:** A notebook with baseline and transformed matmul and a correctness check against NumPy.

### Week 3: TensorIR case study and exercise

- **Topic:** Episode 3: TensorIR case study and the accompanying exercise.
- **Practice:** Complete the exercise by transforming a primitive tensor function and checking the resulting schedule.
- **Checkable output:** Passing exercise tests and an annotated explanation of each schedule primitive used.

### Week 4: End-to-end models and Assignment 1

- **Topic:** Episode 4: end-to-end model integration, Relax dataflow blocks, `BlockBuilder`, `emit_te`, and Assignment 1.
- **Practice:** Migrate a small PyTorch model to a Relax IRModule and register an external NumPy or PyTorch call for convolution.
- **Checkable output:** Passing Assignment 1 checks and a comparison of compiled and original outputs.

### Week 5: Automatic program optimization

- **Topic:** Episode 5: search spaces, cost models, and automatic program optimization.
- **Practice:** Run a small automatic search over schedule configurations and record the best candidate.
- **Checkable output:** A search log with candidate timings and the selected schedule.

### Week 6: Integration with machine learning frameworks

- **Topic:** Episode 6: importing models from deep-learning frameworks and integrating compiled functions into Python.
- **Practice:** Export a small model, import it into TVM, and compare outputs with the source framework.
- **Checkable output:** End-to-end notebook that preserves predictions within tolerance.

### Week 7: GPU and specialized hardware

- **Topic:** Episodes 7 and 8: GPU programming in TVM, specialized hardware, and the Tensor Core tutorial.
- **Practice:** Run the GPU episodes on a CUDA-capable machine or cloud notebook when available; otherwise analyze the schedules and record the expected memory layout.
- **Checkable output:** GPU benchmark table if hardware is available, or a documented mapping of thread bindings and shared memory layouts.

### Week 8: Graph optimization, summary, and capstone

- **Topic:** Episode 9: computational graph optimization, operator fusion, memory planning; Episode 10: summary and future directions.
- **Practice:** Fuse a simple operator sequence, measure memory or latency, and finish the self-designed capstone report.
- **Checkable output:** A fused-graph notebook or analytical report, plus a reproducible capstone with baseline, transformations, and measurements.

## Course Resources

- Course Website：<https://mlc.ai/summer22-zh/> (Chinese schedule, checked 2026-12-21); [English version](https://mlc.ai/summer22) (checked 2026-12-21)
- Course Videos：[Bilibili][Bilibili_link]
- Course Notes：<https://mlc.ai/>
- Course Assignments：<https://github.com/mlc-ai/notebooks/tree/main/assignment> (Assignment 1 and notebooks, checked 2026-12-21)
- Reference Framework: [Apache TVM](https://tvm.apache.org/) (checked 2026-12-21)

[Bilibili_link]: https://www.bilibili.com/video/BV15v4y1g7EU?spm_id_from=333.337.search-card.all.click&vd_source=a4d76d1247665a7e7bec15d15fd12349
