# MIT 6.S978: Deep Generative Models

## Course Overview

- University: MIT
- Prerequisites: Graduate-level deep learning (6.S898 or 6.7960 or equivalent) and computer vision (6.8300/6.8301) or natural language processing (6.8610/6.8611)
- Programming Language: Python, PyTorch
- Course Difficulty: 🌟🌟🌟🌟🌟
- Estimated Study Hours: 100+ hours

### Overview

MIT's Fall 2024 seminar surveys variational, autoregressive, GAN, diffusion, and flow models through papers, problem sets, and a project.

### Scope, Version, and Access

Checked 2026-12-21. The public site is the Fall 2024 edition, taught by Kaiming He with teaching assistant Minghao Guo; class meetings are Tuesday and Thursday, 1:00-2:30pm in 26-168. It is a graduate seminar for students conducting or planning research on deep generative models. No newer public offering was found on the site at check time.

The course description, schedule, reading lists, and slide links are public. Piazza and Canvas links, seminar attendance, problem-set grading, and final presentations are limited to MIT students. The site notes that the schedule is preliminary and subject to change.

### Course Content

The seminar builds a common view of generative modelling across computer vision, robotics, biology, and materials science. Lectures and paper readings cover image priors, variational autoencoders, normalizing flows, autoregressive models and tokenizers, autoregressive-plus-diffusion hybrids, GANs, energy-based models, score matching, diffusion models, discrete diffusion, flow matching, and applications in video, 3D geometry, robotics, material science, proteins, and biology. Guest lectures include data ownership in generative models, consistency models, and research talks.

### Assignments and Projects

Grading is 30% bi-weekly problem sets and participation (graded Good, Fair, Poor, or None, with the two lowest dropped; late work is not accepted except for documented medical or life emergencies), 30% seminars, and 40% final project. Seminars are 5% on-time slot registration and slide upload, 20% presentation quality, and 5% discussion and Q&A; each seminar session has three student-presented papers.

The final project is completed by one or two students and consists of a proposal (5%), final presentation (15%), and final blog post (20%).

- **Steps and output:** Form a one- or two-person team, read recent generative-modelling papers, propose a focused research question or reproduction-plus-extension, present the final results, and write a blog post aimed at a general technical audience.
- **Check:** The blog should be introductory and educational, place the method in context, explain what worked and what failed, and include figures or experiments that support the claims. Seminar presentations must clarify the problem, method, and results within the assigned slot and reserve time for discussion.
- **Pitfall:** The course is reading- and research-heavy; treating papers as summaries rather than understanding the derivations and experimental setup leads to weak presentations. Problem sets are bi-weekly and late submissions are not accepted, so plan the reading load early. Self-learners can reproduce one small experiment and publish a self-study blog, clearly labelled as independent work rather than an MIT submission.

### Weekly Self-Study Plan

This eight-week plan follows the Fall 2024 topic order as self-study, not the official MIT calendar.

#### Week 1: Introduction and image priors

- **Topic:** Course framing, classical image priors, Gaussian mixtures, and deep image priors.
- **Practice:** Read the listed image-prior papers and compare a classical prior with a learned prior on a small image reconstruction task.
- **Checkable output:** A one-page comparison of assumptions and inductive biases, plus reconstruction results.

#### Week 2: Variational autoencoders and normalizing flows

- **Topic:** Variational inference, VAEs, change of variables, Glow, and invertible residual networks.
- **Practice:** Derive the ELBO and implement a small VAE and a coupling flow on the same toy dataset.
- **Checkable output:** Validation log-likelihood or ELBO curves and a summary of where each model loses density fidelity.

#### Week 3: Autoregressive models and tokenizers

- **Topic:** PixelRNN, inverse autoregressive flows, visual tokenization, and next-scale prediction.
- **Practice:** Implement a causal autoregressive model on a small sequence and compare pixel-level and token-level factorization.
- **Checkable output:** Sample quality comparison and a note on sequence length versus token vocabulary trade-offs.

#### Week 4: GANs and modern baselines

- **Topic:** StyleGAN-T, scaling GANs, GAN distillation, and modern GAN stabilization.
- **Practice:** Train a small conditional GAN and compare it with a diffusion baseline at equal compute.
- **Checkable output:** Sample grids, training stability notes, and a comparison of sample diversity and inference cost.

#### Week 5: Score matching and diffusion

- **Topic:** Energy-based models, score matching, classifier-free guidance, progressive distillation, and diffusion design spaces.
- **Practice:** Implement a one-dimensional score model and compare denoising and guidance schedules.
- **Checkable output:** Score-field plots, sampler comparison, and a written derivation of the score-matching objective.

#### Week 6: Discrete diffusion and flow matching

- **Topic:** Discrete-state diffusion, flow matching, stochastic interpolants, rectified flow, and scalable flow transformers.
- **Practice:** Implement a small flow-matching objective and compare its trajectory with a diffusion model.
- **Checkable output:** Trajectory visualizations, loss curves, and an analysis of sampling steps and straightness.

#### Week 7: Applications in vision, 3D, robotics, and biology

- **Topic:** Video generation, text-to-3D, diffusion policies, molecular generation, and protein design.
- **Practice:** Read one application paper from each cluster and map its data representation, corruption process, and evaluation metric.
- **Checkable output:** A comparison table linking model design choices to application constraints.

#### Week 8: Seminar presentation and final project

- **Topic:** Research presentation, critical discussion, and final-project synthesis.
- **Practice:** Present a paper in 20 minutes, draft a short blog post, and run one ablation for the self-study project.
- **Checkable output:** Slide deck, written Q&A notes, and a public-facing blog draft with reproducible experiment details.

## Course Resources

- Course Website: <https://mit-6s978.github.io/>
- Course Schedule and Readings: <https://mit-6s978.github.io/schedule.html>
- Course Materials: Slides, papers, and assignments are linked from the official website
