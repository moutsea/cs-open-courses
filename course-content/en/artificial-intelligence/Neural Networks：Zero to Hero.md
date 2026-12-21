# Neural Networks: Zero to Hero

## Description

- **Instructor:** Andrej Karpathy
- **Prerequisites:** Solid Python programming and introductory mathematics (derivatives and Gaussian basics); prior deep-learning experience is helpful but not required
- **Programming Language:** Python
- **Difficulty:** 🌟🌟🌟🌟
- **Class Hours:** Approximately 14.5 hours

Neural Networks: Zero to Hero is Andrej Karpathy's hands-on course building backpropagation, language models, WaveNet, GPT, and a tokenizer.

### Overview

The official course page, YouTube playlist, and companion GitHub repository were checked on 2026-12-21. The page lists eight lectures totaling about 14.5 hours and marks the course as ongoing; all listed lecture videos and companion notebooks are publicly available without enrollment.

## Course Content and Format

The course is a sequence of self-contained coding lectures. Each lesson builds a working neural-network component in Python and PyTorch, starting from scalar automatic differentiation and ending with a character-level GPT and its tokenizer. The official course page lists:

1. **The spelled-out intro to neural networks and backpropagation: building micrograd** (2h25m): implement a scalar autograd engine and train a small neural network.
2. **The spelled-out intro to language modeling: building makemore** (1h57m): implement a bigram character-level language model, covering tensors, sampling, and negative log-likelihood.
3. **Building makemore Part 2: MLP** (1h15m): build a multilayer perceptron character model and introduce training, learning rates, splits, and overfitting.
4. **Building makemore Part 3: Activations and gradients, BatchNorm** (1h55m): inspect activation and gradient statistics, diagnose training issues, and implement batch normalization.
5. **Building makemore Part 4: Becoming a backprop ninja** (1h55m): manually backpropagate through a two-layer MLP with batch normalization without calling PyTorch autograd for the backward pass.
6. **Building makemore Part 5: Building a WaveNet** (56m): extend the MLP into a hierarchical, WaveNet-like convolutional architecture using `torch.nn`.
7. **Let's build GPT: from scratch, in code, spelled out** (1h56m): implement a character-level transformer language model following the attention and GPT architecture ideas.
8. **Let's build the GPT Tokenizer** (2h13m): implement a byte-pair-encoding tokenizer from scratch and examine tokenization failure modes.

There are no official graded assignments, exams, or certificates listed on the official page; the course is learning-by-code-along. The companion GitHub repository `karpathy/nn-zero-to-hero` contains notebooks or code for the lectures. The YouTube playlist is public, and the course page notes that more material may be added over time. Access checked on 2026-12-21: karpathy.ai/zero-to-hero.html, the YouTube playlist, and the GitHub repository are public; no login or payment is required.

## Instructor Information

Andrej Karpathy is an AI researcher and educator. According to his official homepage (checked 2026-12-21), he was a founding member and research scientist at OpenAI from 2015 to 2017, Director of AI at Tesla from 2017 to 2022 leading the Autopilot computer-vision team, and returned to OpenAI from 2023 to 2024 to build a team working on midtraining and synthetic data generation. Since 2024 he has created educational AI videos on YouTube. His Stanford PhD work focused on convolutional and recurrent neural networks under adviser Fei-Fei Li. These roles provide context for the course; the course itself is independent study material rather than a Stanford credit course.

## Suggested Self-Study Project (Not an Official Assignment)

Because the course has no official graded projects, the following capstone is a self-designed practice project. It turns the lecture implementations into a reproducible comparison.

- **Stage 1: Data and baselines.** Choose a small public-domain text corpus, fix train/validation splits, and implement a character-level bigram model and a small MLP baseline. Output: tokenizer prep script, baseline notebook, and validation loss logs. Check: the same split and evaluation code are used for every model, and sampling uses a fixed seed.
- **Stage 2: Transformer and ablation.** Implement a small causal transformer language model following the GPT lecture, then run at least one ablation (context length, embedding size, number of heads, or dropout). Output: training script, validation-loss curves, and generated samples. Check: causal masking is unit-tested, gradients are finite, and validation loss improves over the bigram baseline.
- **Stage 3: Tokenizer and reproduction report.** Implement or verify a byte-pair tokenizer, round-trip encode/decode on Unicode and edge-case text, and write a short report comparing tokenization choices and model results. Output: tests, report, and one-command reproduction script. Check: another environment with the stated dependencies reproduces the reported loss and samples from a fixed seed.
- **Course-specific pitfalls:** Copying the lecture code line for line without re-deriving shapes and gradients, training on too little text and mistaking memorisation for generalisation, comparing losses across different tokenizations or context lengths, forgetting to use the causal mask during training or sampling, and ignoring numerical stability in softmax or cross-entropy.

## Weekly Self-Study Plan

The eight-week plan below follows the eight public lectures in order. It is a self-designed study schedule rather than an official course timetable; the course page marks the series as ongoing and does not publish weekly deadlines.

### Week 1: Micrograd and backpropagation

- **Topic:** Computation graphs, derivatives, chain rule, scalar autograd, and training a tiny neural network (Lecture 1, micrograd).
- **Practice:** Implement `Value` with forward, backward, and topological sort; train a small MLP on a toy dataset and compare gradients with finite differences.
- **Checkable output:** A test suite covering every operation's gradient on random computation graphs, plus a training-loss curve for the toy network.

### Week 2: Bigram language model

- **Topic:** Tokenisation, bigram counts, negative log-likelihood, sampling, and tensor operations (Lecture 2, makemore).
- **Practice:** Implement a character bigram model from counts, evaluate train/validation loss, and sample text at several temperatures.
- **Checkable output:** A validation loss computation checked against a manual example, a sampling table across temperatures, and a short note on why a bigram model faces a context bottleneck.

### Week 3: MLP language model

- **Topic:** Embeddings, hidden layers, minibatches, learning-rate search, train/dev/test splits, and under/overfitting (Lecture 3).
- **Practice:** Build the MLP character model, sweep at least three learning rates, and compare training and validation loss for different context lengths.
- **Checkable output:** A learning-rate sweep table, train/validation curves, and a fixed-seed sample showing the model has learned local character statistics.

### Week 4: Activations, gradients, and BatchNorm

- **Topic:** Forward/backward activation statistics, dead or saturated units, initialization, and batch normalization (Lecture 4).
- **Practice:** Instrument a deeper MLP with activation and gradient histograms; compare training with and without batch normalization and different initialisation scales.
- **Checkable output:** Diagnostic histograms, a stability comparison table, and a short explanation of which layer or statistic caused instability.

### Week 5: Manual backpropagation

- **Topic:** Backpropagating through cross-entropy, linear layers, tanh, batch normalization, and embeddings without autograd (Lecture 5).
- **Practice:** Reimplement the backward pass manually for the two-layer MLP with BatchNorm; compare every gradient with PyTorch autograd and finite differences.
- **Checkable output:** Per-parameter gradient comparison within tolerance, a loss curve matching the autograd baseline, and a written map from each forward module to its backward rule.

### Week 6: WaveNet-style architecture

- **Topic:** Hierarchical convolutional structure, `torch.nn`, tensor shapes, and typical deep-learning development workflow (Lecture 6).
- **Practice:** Implement the WaveNet-style tree model, track receptive field and tensor shapes, and compare validation loss with the flat MLP.
- **Checkable output:** A shape worksheet verified against code, validation-loss comparison, and generated samples showing the longer effective context.

### Week 7: GPT from scratch

- **Topic:** Attention, query/key/value, causal masking, multi-head attention, transformer blocks, and autoregressive training (Lecture 7).
- **Practice:** Implement scaled dot-product attention, causal masking, and a small GPT; train on the same corpus and compare with the MLP and WaveNet baselines.
- **Checkable output:** Unit tests for attention normalisation and causal masking, parameter/shape logs, validation loss lower than the baselines, and fixed-seed generated text.

### Week 8: Tokenizer and capstone

- **Topic:** Byte-pair encoding, subword tokenisation, encode/decode round trips, and tokenizer failure modes (Lecture 8).
- **Practice:** Implement a BPE tokenizer, test Unicode and whitespace edge cases, and complete the suggested capstone report comparing models and tokenizations.
- **Checkable output:** Round-trip tests on a multilingual edge-case suite, token-count comparison, and the reproducible capstone report with code and seeds.

## Course Resources

- Course Website: <https://karpathy.ai/zero-to-hero.html>
- Lecture Videos (YouTube playlist): <https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ>
- Code and Notebooks (GitHub): <https://github.com/karpathy/nn-zero-to-hero>
- Textbook: None; the course is code-along video instruction.
- Assignments: Self-guided code-along exercises; no official graded assignments or certificates are listed.
