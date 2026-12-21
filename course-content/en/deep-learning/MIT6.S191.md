# MIT 6.S191: Introduction to Deep Learning

## Course Overview

- University: MIT
- Prerequisites: Python programming and basic calculus or linear algebra
- Programming Language: Python, PyTorch, TensorFlow
- Course Difficulty: 🌟🌟🌟
- Estimated Study Hours: 40-60 hours

### Overview

MIT 6.S191 is a compact deep learning bootcamp covering neural networks, sequence models, vision, generative AI, RL, and hands-on software labs.

## Scope, Version, and Access

The official site was checked on 2026-12-21. It displayed the 2027 edition, scheduled for January 4–8, 2027, in person at MIT Room 32-123 from 2–5 p.m. Eastern Time. The 2027 edition is not offered for credit, has no formal MIT registration, and welcomes listeners; interested learners sign up for the mailing list, and materials are open-sourced after the program. The 2026 archive, held March 30–May 25, lists nine lectures and three software labs.

The site expects elementary linear algebra and calculus, including matrix multiplication, derivatives, and the chain rule; Python experience is helpful but not required. All lecture slides, videos, and lab code are released under the MIT license with attribution to MIT Introduction to Deep Learning. The software labs run in Google Colab and require a Google account; the repository instructs learners to select a GPU runtime and installs the `mitdeeplearning` package. Lab notebooks use Python with TensorFlow and PyTorch components. Public lecture videos are on the MIT Deep Learning YouTube playlist.

## Course Structure and Assessment

The program is a short, high-intensity bootcamp rather than a quarter-long course. The 2026 archive covers introduction to deep learning, deep sequence modeling, deep computer vision, deep generative modeling, reinforcement learning, new frontiers, and guest lectures on AI safety, AI for science, and massively parallel training. Software labs cover music generation, facial detection systems, and fine-tuning a language model.

In 2026, 6.S191 was offered as a 3-unit MIT course graded P/D/F based on completing a project proposal assignment. The 2027 page states that the edition is not graded and not for credit, while retaining final project work and project presentations. Listeners can watch lectures and run open labs without MIT registration; official course credit and project competition judging are limited to registered participants.

## Labs and Final Project

The three official software labs are short, guided coding exercises. The final project is a proposal and presentation activity with feedback from staff and an industry panel in past editions.

- **Steps and output:** For Lab 1, build and sample a sequence model for music generation; for Lab 2, implement a facial detection pipeline; for Lab 3, fine-tune a language model using the provided notebook. For the project, define a small deep-learning task, write a proposal, implement a baseline and one improvement, and prepare a short pitch or presentation.
- **Check:** Run each lab end to end with the GPU runtime selected, verify that all `#TODO` cells are completed, and check output shapes, loss values, and generated samples. For the project, compare the improved model with a baseline on a held-out split and record compute requirements.
- **Pitfall:** The program moves quickly, so skipping the calculus or linear-algebra review makes backpropagation and loss derivations hard to follow. Labs assume the Colab GPU runtime and the provided package; local environments that omit the package or use CPU-only runtimes will fail or run too slowly. Do not present a lab notebook as a full research project; the project needs its own evaluation.

### Self-Study Adaptation

Independent learners can follow the public 2026 lectures and labs, then complete a self-designed mini-project using the lab models. Official project competitions and MIT credit are not available outside the program; the self-study project should be labelled accordingly and can use a small public dataset with a clear baseline and error analysis.

## Weekly Self-Study Plan

This eight-week plan follows the 2026 public lecture sequence and the three software labs; the 2027 edition is a five-day intensive version of the same material.

### Week 1: Introduction to deep learning

- **Topic:** Neural networks, loss functions, backpropagation, optimization, and the course overview.
- **Practice:** Implement a small feed-forward network from scratch with NumPy, then compare it with a TensorFlow or PyTorch version.
- **Checkable output:** A training curve and gradient check for both implementations.

### Week 2: Deep sequence modeling and Lab 1

- **Topic:** Recurrent networks, sequence modeling, music generation, and Software Lab 1.
- **Practice:** Complete Lab 1 in Colab with a GPU runtime and sample music from the trained model.
- **Checkable output:** Completed lab notebook, generated audio sample, and loss curve.

### Week 3: Deep computer vision

- **Topic:** Convolutional networks, vision architectures, and transfer learning.
- **Practice:** Train a small image classifier on a public dataset and inspect misclassified examples.
- **Checkable output:** Validation accuracy, confusion matrix, and a short comparison of training from scratch versus transfer learning.

### Week 4: Deep generative modeling

- **Topic:** Generative models, including autoencoders, GANs, diffusion models, and large language models.
- **Practice:** Train a small generative model on a light dataset and inspect sample quality across training steps.
- **Checkable output:** Sample grids at three checkpoints and a loss curve with commentary on instability.

### Week 5: Facial detection systems and Lab 2

- **Topic:** Face detection pipelines, fairness and bias considerations, and Software Lab 2.
- **Practice:** Complete Lab 2, run the detector on several images, and test at least one failure case.
- **Checkable output:** Completed lab notebook, detection visualizations, and a short bias or failure analysis.

### Week 6: Deep reinforcement learning

- **Topic:** Markov decision processes, Q-learning, policy gradients, and applications.
- **Practice:** Implement a small tabular or deep RL agent on a simple control task and plot returns across seeds.
- **Checkable output:** Learning curves across at least three seeds and a note on exploration settings.

### Week 7: LLM fine-tuning and Lab 3

- **Topic:** Language models, parameter-efficient adaptation, and Software Lab 3 on fine-tuning an LLM.
- **Practice:** Complete Lab 3 and compare the fine-tuned model with its base model on held-out prompts.
- **Checkable output:** Completed lab notebook, side-by-side generations, and a small evaluation table.

### Week 8: New frontiers and final project

- **Topic:** Guest lectures on AI safety, AI for science, parallel training, and the final project presentation.
- **Practice:** Finish the self-designed project, rerun the main experiment, and present a short pitch with results and limitations.
- **Checkable output:** Project report or slide deck, reproducible code, and a one-page limitations and compute note.

## Course Resources

- Course Website: <https://introtodeeplearning.com/> (2027 edition and archives, checked 2026-12-21)
- 2026 Archive: <https://introtodeeplearning.com/2026/index.html> (nine lectures and three labs, checked 2026-12-21)
- Course Videos and Labs: [MIT Deep Learning YouTube playlist](https://www.youtube.com/playlist?list=PLtBw6njQRU-rwp5__7C0oIVt26ZgjG9NI) and the course website (checked 2026-12-21)
- Course Code and Notebooks: [MITDeepLearning/introtodeeplearning](https://github.com/MITDeepLearning/introtodeeplearning) (Colab notebooks for Labs 1–3, checked 2026-12-21)
