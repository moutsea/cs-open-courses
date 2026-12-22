# The Information Theory, Pattern Recognition, and Neural Networks

## Descriptions

- Offered by: Cambridge
- Prerequisites: Calculus, Linear Algebra, Probabilities and Statistics
- Programming Languages: Anything would be OK, Python preferred
- Difficulty: 🌟🌟🌟
- Class Hour: 30-50 hours

### Overview

David MacKay's Cambridge course on information theory, inference, and neural networks is a free textbook with 16 lectures and Bayesian exercises.

## Prerequisites and Preparation

The course assumes calculus, linear algebra, and probability and statistics, with any programming language acceptable and Python preferred for the exercises. The textbook develops entropy, coding, inference, and learning from first principles, so prepare by reviewing logarithms, probability distributions, vectors and matrices, and basic calculus.

- Compute entropy and expectations for small discrete distributions.
- Review Bayes' rule and conditional independence.
- Practise matrix multiplication and eigenvalues.
- Set up Python with NumPy for small coding exercises.

## Course Materials and Access

The selected source is David J.C. MacKay's official book site for Information Theory, Inference, and Learning Algorithms (Cambridge University Press, 2003, ISBN 9780521642989). The site publishes the full textbook as a free PDF (fourth printing, March 2005), an experimental EPUB, corrections, software, and figures; the home page was last modified in 2014 and remains a public archive. The book covers Shannon's information theory, source and channel coding, data compression, LDPC codes, Bayesian inference, message passing, clustering, and neural networks. The linked YouTube playlist contains 16 lectures by David MacKay uploaded by a third party, and the Chinese page links a Bilibili mirror; neither video channel is operated by Cambridge. All official pages and the book download require no login. The site notes that Cambridge University Press holds copyright and that the online copy follows normal book-use rules.

- **Official book site:** [Information Theory, Inference, and Learning Algorithms](http://www.inference.org.uk/mackay/itila/)
- **Book download and printing history:** [The Book](https://www.inference.org.uk/mackay/itila/book.html)
- **Lectures (third-party YouTube playlist):** [16 lectures on information theory](https://www.youtube.com/playlist?list=PLruBu5BI5n4aFpG32iMbdWoRVAA-Vcso6)
- **Access notes:** Book site and PDF are public. YouTube/Bilibili playback and availability depend on the third-party platforms and region.

## Assignments and Assessment

The course archive has no formal graded assignments or exams. The official site describes the textbook as containing exercises at the ends of chapters, and the lecture videos assign post-lesson exercises from the book. For self-study, treat every exercise as a short check: write the derivation, compute numerical values where possible, and compare against the book's worked solutions or software. The book includes MATLAB and Python-style code snippets for many algorithms; re-implement one short routine per chapter in a language of choice.

## Projects and Practice

The course archive has no separate project. The following self-designed computation and derivation project is not an official assignment.

**Self-designed practice (not an official assignment): build an information-and-inference notebook.**

- **Stage 1: Entropy and compression.** Compute the entropy of a binary source with p = 0.2, construct a Huffman code, and compare its expected length with H(p). **Check:** the prefix code is valid, expected length lies within [H, H+1), and encoding/decoding 10,000 symbols is lossless.
- **Stage 2: Channel capacity.** Compute the capacity of a binary symmetric channel with crossover probability 0.11 and compare it with a Monte Carlo mutual-information estimate. **Check:** capacity formula is derived, numerical value is recorded, and simulation agrees within sampling error.
- **Stage 3: Bayesian inference and message passing.** Implement belief propagation on a small tree and compare marginals with exact enumeration; complete one LDPC decoding experiment on a small parity-check matrix. **Check:** tree marginals match enumeration to 1e-12; LDPC decoder reduces bit errors on a noisy codeword.
- **Stage 4: Clustering and neural networks.** Implement k-means on two-dimensional data and a two-layer perceptron on a small classification set; compare training and test error. **Check:** k-means objective decreases monotonically; perceptron gradient check passes and test accuracy is reported with a fixed random seed.
- **Common pitfalls:** using base-10 logarithms while labelling bits, assuming the channel capacity is achieved by a uniform input without checking, and treating message passing on a loopy graph as exact.

## Weekly Self-Study Plan

This eight-week sequence follows the textbook's main themes and lecture order. It is a self-designed schedule, not a Cambridge timetable.

### Week 1: Entropy and source coding

- **Topic:** Probability, entropy, relative entropy, mutual information, and Shannon's source coding theorem (Chapters 1–4).
- **Practice:** Derive the entropy bound for a binary source and build a Huffman code for a four-symbol distribution.
- **Checkable output:** Entropy derivation, average code length within one bit of H, and a lossless round-trip test.

### Week 2: Channel capacity and error-correcting codes

- **Topic:** Noisy channels, capacity, the binary symmetric channel, repetition codes, and block codes (Chapters 9–11).
- **Practice:** Compute capacity and simulate decoding error rates for repetition codes of length 3 and 5 at crossover 0.05.
- **Checkable output:** Capacity curve, simulated error rates with confidence intervals, and a written comparison of rate against reliability.

### Week 3: Data compression and coding algorithms

- **Topic:** Arithmetic coding, Lempel–Ziv compression, and practical code design (Chapters 4–7).
- **Practice:** Implement arithmetic coding on a short binary message and an LZ-style dictionary encoder.
- **Checkable output:** Round-trip decoding of test strings and compression ratios compared across methods.

### Week 4: Bayesian inference and probabilistic models

- **Topic:** Bayes' rule, priors, likelihoods, model comparison, and Occam factors (Chapters 20–28).
- **Practice:** Give the heads probability p a Beta(1, 1) prior and observe heads followed by tails. Derive the Beta(2, 2) posterior and integrate the likelihood against the prior to obtain the marginal likelihood ∫₀¹ p(1−p) dp = 1/6.
- **Checkable output:** Posterior mean and credible interval, a derivation of the marginal likelihood, and a discussion of how the prior changes the result.

### Week 5: Message passing and LDPC codes

- **Topic:** Graphical models, belief propagation on trees, factor graphs, and low-density parity-check codes (Chapters 16, 26, 47–48).
- **Practice:** Run sum-product on a small tree and compare with enumeration; implement a min-sum decoder for a short LDPC matrix.
- **Checkable output:** Exact marginal agreement on the tree and bit-error-rate measurements on simulated noisy codewords.

### Week 6: Clustering and unsupervised learning

- **Topic:** K-means, Gaussian mixtures, soft clustering, and maximum likelihood (Chapters 20–22).
- **Practice:** Run k-means on two Gaussian clusters with different initialisations; compare with a Gaussian mixture EM update.
- **Checkable output:** Monotonic objective trace, recovered cluster centres within 0.1 of the generating centres on a fixed seed, and a comparison table.

### Week 7: Neural networks and learning algorithms

- **Topic:** Perceptrons, multilayer networks, backpropagation, and generalization (Chapters 38–44).
- **Practice:** Implement a small two-layer network on a synthetic classification problem; check gradients numerically and run one regularization experiment.
- **Checkable output:** Gradient-check error below 1e-6, training/test curves, and a short report on the effect of weight decay.

### Week 8: Information theory in learning and review

- **Topic:** Variational methods, minimum description length, model selection, and a cumulative review of the textbook.
- **Practice:** Compare two models by a description-length score; complete a set of mixed exercises from the book chapters.
- **Checkable output:** A computed description-length comparison with components listed, plus a scored exercise log of corrected mistakes.

## Course Resources

- Course Website: <http://www.inference.org.uk/mackay/itila/>
- Book page: <https://www.inference.org.uk/mackay/itila/book.html>
- Recordings: <https://www.youtube.com/playlist?list=PLruBu5BI5n4aFpG32iMbdWoRVAA-Vcso6>
- Textbooks: Information Theory, Inference, and Learning Algorithms
- Assignments: At the end of each lesson video, there are post-lesson exercises from the textbook.
- Source check: 2026-12-22; book site (last modified 2014) and third-party lecture playlist checked.

## R.I.P Prof. David MacKay

David J.C. MacKay (1967–2016) was a Cambridge professor known for his work on information theory, machine learning, and sustainable energy. This site keeps his book and lecture links available for study.
