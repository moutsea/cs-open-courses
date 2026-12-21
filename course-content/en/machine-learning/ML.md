# Coursera: Machine Learning

## Descriptions

- Offered by: Stanford
- Prerequisites: Basic coding (for loops, functions, if/else statements) and high-school algebra; no prior machine-learning experience required
- Programming Languages: Python (NumPy, scikit-learn, TensorFlow)
- Difficulty: 🌟🌟🌟
- Class Hour: 100 hours

Coursera's Machine Learning Specialization is a three-course introduction by Andrew Ng, offered with Stanford Online and DeepLearning.AI.

### Overview

This page follows the current three-course specialization as listed on Coursera and checked on 2026-12-21. The original single course was rebuilt as this specialization; the course website link below points to the specialization page. Individual course durations and session dates are reported by Coursera and can vary by enrollment.

## Course Structure and Access

The specialization is a beginner-level, self-paced program offered by Stanford Online and DeepLearning.AI. Coursera lists Andrew Ng with additional instructors including Eddy Shyu and Geoff Ladwig, labels the program Beginner level, and suggests roughly two months at ten hours per week. The page advertises a shareable certificate and instruction in English with many language options; session dates, audit availability, certificate pricing, and financial-aid terms are controlled by Coursera and should be checked at enrollment.

The three courses are:

1. **Supervised Machine Learning: Regression and Classification** (Coursera lists 33 hours): linear regression, gradient descent, logistic regression, classification, feature engineering, and regularization using Python, NumPy, and scikit-learn.
2. **Advanced Learning Algorithms** (Coursera lists 34 hours): neural networks and TensorFlow, decision trees, tree ensembles, and practical machine-learning development and evaluation.
3. **Unsupervised Learning, Recommenders, Reinforcement Learning** (Coursera lists 28 hours): clustering, anomaly detection, dimensionality reduction, recommender systems, and reinforcement learning.

Access notes checked on 2026-12-21: the Coursera specialization page is public, while video lessons, coding labs, quizzes, and graded exercises are delivered inside a Coursera account. Independent learners can explore the syllabus and preview pages without enrolling, but cannot download the official graded notebooks or submit quizzes outside Coursera. The page does not provide a public, downloadable assignment archive.

## Assignments, Quizzes, and Grading

The specialization uses video lectures, hands-on coding labs in Python notebooks, and quizzes. Coursera describes applied-learning outcomes that include building supervised models with NumPy and scikit-learn, training a neural network with TensorFlow, using decision trees and ensembles, applying clustering and anomaly detection, building recommender systems, and training a deep reinforcement-learning model. Assessment weights, passing thresholds, and certificate requirements are managed inside Coursera for each enrollment; the public specialization page does not publish fixed weights. There is no textbook requirement; the video lectures and notebooks carry the material.

## Project and Practice Work

The official applied exercises are Coursera coding labs, not publicly downloadable repositories. The following optional project is a self-designed practice project, not an official specialization assignment.

### Suggested Self-Study Project (Not an Official Assignment)

Choose one public tabular dataset and complete an end-to-end supervised-learning study that mirrors the three courses.

- **Stage 1: Data audit and baseline.** Inspect missing values, class balance, and leakage risks; fix train/validation/test splits; fit a regularized linear or logistic baseline. Output: data card, cleaned dataset, and baseline notebook. Check: identical splits and metrics for every later model.
- **Stage 2: Model comparison.** Train one tree ensemble (random forest or boosted trees) and one small neural network; tune only on validation data; record learning curves and a short error analysis. Output: comparison table and confusion matrix or residual analysis. Check: test data never used for tuning; seeds recorded.
- **Stage 3: Reproducible report.** Package preprocessing, training, and evaluation in a script or notebook with a short written report. Output: report, runnable code, and fixed-seed results. Check: a clean run reproduces the reported validation and test metrics within a stated tolerance.
- **Course-specific pitfalls:** Treating scikit-learn or TensorFlow calls as understanding, leaking features across splits, using accuracy on imbalanced data without a suitable metric, and assuming Coursera labs can be accessed outside the Coursera account. For derivations and deeper theory, compare the linked [CS229](./CS229.md) and [CS189](./CS189.md) courses.

## Weekly Self-Study Plan

This eight-week schedule is a self-designed study sequence based on the public specialization outline and Coursera's listed course order. It is not an official deadline calendar; learners can compress or extend weeks while keeping the checkable output.

### Week 1: Python, NumPy, and linear regression

- **Topic:** Python and Jupyter basics, NumPy vectorization, supervised learning vocabulary, linear regression, and cost functions.
- **Practice:** Implement linear regression with one and multiple features using NumPy; plot the cost surface and compare batch gradient descent with scikit-learn.
- **Checkable output:** A notebook with a passing gradient check, a convergence plot, and a short table comparing closed-form and gradient-descent coefficients.

### Week 2: Gradient descent, feature engineering, and regularization

- **Topic:** Learning rate selection, feature scaling, polynomial features, overfitting, and ridge regularization.
- **Practice:** Run controlled learning-rate experiments, standardize features, and compare unregularized and regularized polynomial fits on one validation split.
- **Checkable output:** A validation table selecting a feature transform and regularization strength, plus training/validation curves for at least three settings.

### Week 3: Logistic regression and classification evaluation

- **Topic:** Logistic regression, cross-entropy, decision boundaries, precision, recall, F1, ROC/AUC, and multiclass softmax.
- **Practice:** Implement binary and multiclass logistic regression with gradient descent; evaluate on a fixed held-out split and inspect misclassified examples.
- **Checkable output:** Gradient-check tests, reported precision/recall/AUC, a confusion matrix, and a short error-analysis note.

### Week 4: Neural networks and TensorFlow

- **Topic:** Neurons, activation functions, multilayer networks, forward/backpropagation intuition, training loops, and model selection.
- **Practice:** Train a small neural network in TensorFlow on a tabular or image subset; compare activation functions and learning rates on the same split.
- **Checkable output:** A reproducible training script, validation-accuracy table across at least two configurations, and a saved training-curve figure.

### Week 5: Decision trees, ensembles, and ML development practice

- **Topic:** Decision trees, impurity measures, random forests, boosted trees, bias/variance diagnosis, and data-centric improvement.
- **Practice:** Train a decision tree and an ensemble on one dataset; run one data-centric experiment (feature addition, cleaning, or augmentation) rather than only changing hyperparameters.
- **Checkable output:** A comparison table of tree versus ensemble validation metrics, an ablation showing the effect of the data change, and a written diagnosis of the main error source.

### Week 6: Unsupervised learning and anomaly detection

- **Topic:** K-means clustering, choosing clusters, anomaly detection, Gaussian distributions, and PCA.
- **Practice:** Implement k-means and PCA with NumPy on a fixed dataset; compare PCA reconstruction error across ranks and inspect outlier scores.
- **Checkable output:** Tests showing k-means converges on synthetic clusters and PCA variance explained reaches the chosen threshold, plus a short note on cluster interpretation.

### Week 7: Recommender systems

- **Topic:** Collaborative filtering, content-based recommendations, user/item features, mean normalization, and cold-start limitations.
- **Practice:** Implement a small collaborative-filtering model with matrix factorization on a public ratings subset and compare with a popularity baseline.
- **Checkable output:** A held-out RMSE or ranking comparison table, a baseline-versus-model plot, and a note explaining the cold-start limitation.

### Week 8: Reinforcement learning and capstone

- **Topic:** Markov decision processes, state/action values, Bellman equations, exploration, and a deep reinforcement-learning overview.
- **Practice:** Implement value iteration on a small gridworld and train a simple Q-learning agent; complete the suggested self-study project report.
- **Checkable output:** A Bellman-residual check, a learning curve for the Q-learning agent, and the reproducible capstone report with seeds and metrics.

## Course Resources

- Course Website: <https://www.coursera.org/specializations/machine-learning-introduction>
- Lecture Videos and Coding Labs (Coursera account required): <https://www.coursera.org/specializations/machine-learning-introduction>
- Assignments and Quizzes (Coursera account required): <https://www.coursera.org/specializations/machine-learning-introduction>
- Textbook: None; video lectures, notebooks, and labs are the main materials.

## Personal Resources

Earlier learner notes for this course were maintained in the [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning) repository by pkuflyingpig and contributors; the current course and exercises are maintained on Coursera.

<!-- AUTO-COURSE-UPDATES:START -->
## Latest Course Updates

- **2026-02-21** — The course has been rebuilt as a specialization consisting of three courses. The course resource now points to the updated Coursera specialization page.
  - Source: [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/commit/ed6ce780472caf98bb4d336a5671add542dc08c2)
  - [Course Website](https://www.coursera.org/specializations/machine-learning-introduction)
  <!-- feed-entry:2d2fa93488345272 -->
<!-- AUTO-COURSE-UPDATES:END -->
