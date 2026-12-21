# MIT6.S184: Generative AI with Stochastic Differential Equations

## Course Introduction

- University: MIT
- Prerequisites: Linear algebra, multivariate calculus, basic probability theory, and familiarity with Python and some PyTorch experience
- Programming Language: Python (with PyTorch)
- Course Difficulty: 🌟🌟🌟🌟
- Estimated Study Hours: 20

### Overview

MIT's IAP 2026 course derives flow matching and diffusion models from ODEs and SDEs, with three labs building a latent diffusion model.

### Scope, Version, and Access

Checked 2026-12-21. The course homepage now redirects to the 2026 version, taught during MIT's IAP 2026 term; Peter Holderrieth is listed for lectures, with Ron Shprints and Ezra Erives also listed on the instructor team. The 2026 course notes, cited as arXiv:2506.02070, are authored by Peter Holderrieth and Ezra Erives and licensed CC BY-NC-SA. A 2025 archive remains linked from the page.

The homepage, lecture slides, course notes PDF, GitHub lab notebooks, Colab links, and solutions are public. Submitting completed lab notebooks as PDFs to Gradescope through Canvas is limited to MIT students. Independent learners can run the notebooks locally or in Colab and check their own outputs.

### Course Content

Five lectures build the mathematical and practical core: flow and diffusion models from ordinary and stochastic differential equations; flow matching through conditional and marginal probability paths and vector fields; score functions, denoising score matching, and SDE sampling; classifier-free guidance; latent spaces, VAEs, U-Nets, Diffusion Transformers, and large-scale case studies; and discrete diffusion with continuous-time Markov chains. Three labs accompany the lectures: working with ODEs and SDEs, flow matching and score matching, and a Diffusion Transformer with VAEs. By the end, learners build a latent diffusion model from scratch.

### Assignments and Projects

There is no official final project or exam in the public 2026 materials; assessment consists of the three lab notebooks. Each lab asks learners to complete guided exercises, export the notebook with outputs preserved, and submit the PDF through Canvas to Gradescope.

- **Steps and output:** Read the corresponding lecture notes, open Lab 1 (ODEs and SDEs), Lab 2 (flow matching and score matching), and Lab 3 (Diffusion Transformer and VAEs) from the public repository or Colab, implement each guided section, and save a reproducible notebook with outputs.
- **Check:** Compare numerical ODE/SDE solutions and flow-matching losses with the analytic identities in the notes, verify tensor shapes and timestep embeddings, and confirm that generated samples and reconstructions are plotted in the saved notebook. Preserve outputs before exporting to PDF.
- **Pitfall:** Clearing cell outputs makes the notebook hard to grade, and treating an SDE sampler as an ODE sampler or ignoring sign and discretization conventions gives plausible but wrong trajectories. Classifier-free guidance needs a consistent unconditional/null-class setup. Independent learners who want a larger result should add a self-designed capstone, such as training a small latent diffusion model on a public dataset, and label it as self-study rather than an official assignment.

### Weekly Self-Study Plan

This six-week sequence fits the 20-hour IAP course as self-study, not the official MIT calendar.

#### Week 1: Generative models, ODEs, and SDEs

- **Topic:** Introduction to generative models, ordinary and stochastic differential equations, and sampling from flow and diffusion models.
- **Practice:** Complete the ODE/SDE exercises in Lab 1 and numerically integrate a simple probability-flow ODE and an SDE with a matching drift.
- **Checkable output:** A notebook with solved Lab 1 sections, trajectory plots, and a comparison of numerical and analytic solutions.

#### Week 2: Flow matching

- **Topic:** Conditional and marginal probability paths, conditional and marginal vector fields, and the flow-matching training objective.
- **Practice:** Derive the conditional vector field for a Gaussian path and implement the flow-matching loss for a two-dimensional toy distribution.
- **Checkable output:** A loss curve, learned vector-field plot, and samples matching the target distribution.

#### Week 3: Score matching and SDE sampling

- **Topic:** Score functions, denoising score matching, and SDE sampling.
- **Practice:** Implement denoising score matching on the toy data and compare SDE sampling with probability-flow sampling.
- **Checkable output:** A side-by-side sample comparison, score loss curve, and written derivation of the equivalence.

#### Week 4: Guidance and classifier-free sampling

- **Topic:** Classifier guidance, classifier-free guidance, and guided generation.
- **Practice:** Train a class-conditional toy model with label dropout and sweep guidance scales.
- **Checkable output:** A guidance-scale sweep table with sample grids showing diversity and fidelity changes.

#### Week 5: Latent spaces and architectures

- **Topic:** VAEs and latent spaces, Diffusion Transformers, U-Nets, and large-scale case studies.
- **Practice:** Complete Lab 3 sections on the VAE and Diffusion Transformer, checking reconstructions and latent interpolations.
- **Checkable output:** Working Lab 3 notebook, reconstruction metrics, and architecture shape checks.

#### Week 6: Discrete diffusion and capstone

- **Topic:** Continuous-time Markov chains, training and sampling CTMC diffusion models, and course synthesis.
- **Practice:** Implement a small CTMC transition-rate exercise and, optionally, run a self-designed mini-capstone training a latent diffusion model.
- **Checkable output:** A short report with corrected Lab 3 outputs and, if attempted, a capstone experiment log clearly labelled as self-study.

## Course Resources

- Course Website: https://diffusion.csail.mit.edu/
- Course Videos: See course website
- Course Textbook: [An Introduction to Flow Matching and Diffusion Models](https://arxiv.org/abs/2506.02070)
- Course Assignments: Three labs, see course website for details
- Course Notes (2026 edition): <https://diffusion.csail.mit.edu/2026/docs/lecture_notes.pdf>
- Lab Notebooks: <https://github.com/eje24/iap-diffusion-labs/tree/2026>
