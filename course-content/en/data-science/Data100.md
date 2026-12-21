# UCB Data100: Principles and Techniques of Data Science

## Description

- Offered by: UC Berkeley
- Prerequisites: Data 8 (or Stat 20), CS 61A or Data 88C (or equivalent), and linear algebra (may be taken concurrently)
- Programming Languages: Python
- Difficulty: 🌟🌟🌟
- Class Hour: 80 hours

Berkeley Data 100 covers the data-science lifecycle: EDA, visualization, sampling, regression, inference, classification, PCA, and clustering.

### Overview

The course home, Fall 2026 schedule, syllabus, resources page, and public `DS-100/fa26-student` repository were checked on 2026-12-21. The public site lists Fall 2026 as the current offering (instructors Jeremy Sanchez and Ramesh Sridharan). Course notes, optional readings, and lecture recordings are publicly linked; DataHub, Pensive, PrairieLearn, PrairieTest, EdStem, and exam facilities require course or Berkeley access.

## Course Scope and Access

The official syllabus describes Data 100 as an intermediate course bridging Data 8 and upper-division computing and statistics courses. It combines data, computation, and inferential thinking around the data science lifecycle: question formulation, data collection and cleaning, exploratory data analysis and visualization, statistical inference and prediction, and decision-making. Key techniques include languages for transforming and querying data, machine-learning methods such as regression, classification and clustering, informative visualization, measurement error and prediction, and scalable data processing.

Prerequisites are enforced according to the Fall 2026 syllabus: Data 8 or Stat 20 for foundations; CS 61A or Data 88C for Python programming; and linear algebra (Math 54, EECS 16A, Math 56, Math 110, or Stat 89A), which may be taken concurrently. No official textbook is required in Fall 2026; weekly course notes accompany lectures. The optional supplementary textbook is *Learning Data Science* at <https://learningds.org/intro.html>. Instructors cannot waive prerequisite requirements; undergraduate exceptions go through the CDSS enrollment-exception process.

Fall 2026 course components and grading:

- In Data 100, homework assignments and projects make up 10% of the grade, discussions 5%, lecture participation 5%, and the prerequisite quiz 5%. Quizterms 1–3 count 15% each and the final exam counts 30%. Under the optional scheme without graded discussions, the final counts 35%. Data 200 keeps the same weights for assignments, lecture participation, and the prerequisite quiz. Its discussions do not count, each Quizterm counts 10%, and the Graduate Final Project counts 20%. The final exam still counts 30%, for a total of 100%. A weighted average of at least 50% across quizterms and the final is required to pass.
- There are 12 homeworks/projects covered by 12 slip days, with at most 4 slip days per assignment. Assignments use public and hidden autograder tests through Pensive/DataHub and require individual written solutions; LLM use is restricted to explicitly permitted sections.
- The Fall 2026 schedule lists Homework 0 (prerequisite math/coding), Homework 1–8, Projects A1, A2, and B, plus computer-based Quizterms in the CBTF and an in-person final.

Access notes checked on 2026-12-21: ds100.org, the Fall 2026 schedule/syllabus, course notes, the optional textbook site, the public GitHub repository `DS-100/fa26-student`, and the Fall 2026 YouTube lecture playlist are public. DataHub notebooks, Pensive/PrairieLearn/PrairieTest grading, EdStem discussions, Askademia recordings if sign-in is required, and CBTF exams are restricted to enrolled students or Berkeley accounts. The public repository contains assignment skeletons and public tests, not official solutions.

## Projects and Assignments

Fall 2026 includes three official projects developed for the course. Their public notebooks are in `DS-100/fa26-student/proj`; each is an official assignment, not a self-designed project. Read the specification and data documentation, complete the notebook, and run the public tests locally or on DataHub. For official submission, save the notebook, run `grader.export(run_tests=True)`, and upload the ZIP to the project's Pensive Coding assignment before the deadline. Check that Pensive also submitted the written-answer PDF and that the plots rendered. Complete the separate submissions listed below.

### Project A1: Exploring Cook County Housing

- **Steps and output:** Perform exploratory data analysis on the Cook County housing dataset, clean the data, construct additional features, and design a custom error metric to replace RMSE for this setting. Output: a completed notebook with tables, plots, and written answers.
- **Check:** Run the provided public tests and verify written answers against the notebook output; check that the custom metric behaves sensibly on known predictions and that no rows or target information leak between splits.
- **Separate submission:** Upload the hand-drawn plots for `q1bii` and `q1cii` together as a PDF to **Project A1 Plot Sketch** on Pensive.
- **Pitfalls:** Confusing the custom metric with standard RMSE, silently dropping missing values without justification, indexing errors in Polars/pandas operations, and writing code between question and answer cells as the notebook warns.

### Project A2: Predicting Housing Prices in Cook County

- **Steps and output:** Specify and fit a linear model for housing prices, analyse residuals and error, and propose model improvements. Output: fitted model, error analysis, plots, and written discussion.
- **Check:** For self-study, run public tests locally, compare training error with k-fold cross-validation RMSE on labeled data, and verify the design-matrix dimensions. The official test-set RMSE is available only through Pensive.
- **Separate submission:** Upload the `q5f` test predictions CSV to **Project A2 Test Set Predictions** on Pensive.
- **Pitfalls:** Data leakage from target-derived features, overfitting via excessive polynomial terms without validation, using the test set for decisions, and failing to export/save the notebook before submitting to the autograder.

### Project B: Spam/Ham Classification

- **Steps and output:** Use the provided skeleton and features to distinguish spam from ham emails. For this project, train only logistic regression models. Evaluate accuracy and explain design choices in written responses. Output: trained classifier, accuracy report, and written analysis.
- **Check:** For self-study, run public tests locally and use cross-validation on the labeled training data. Inspect class balance and choose metrics beyond accuracy where appropriate. The official test-set accuracy is available only through Pensive.
- **Separate submission:** Upload the `q8b` test predictions CSV to **Project B Test Set Predictions** on Pensive.
- **Pitfalls:** Overfitting the training emails, leakage through text preprocessing, ignoring class imbalance, mis-exporting the notebook, and using prohibited LLM assistance outside allowed sections.

Official homework sets HW1–HW8 and Projects A1/A2/B require individual work; collaboration may be discussed but code and answers must be written independently as stated in the syllabus. Self-learners can use the public notebooks for practice; official grading and hidden tests remain on course infrastructure.

## Weekly Self-Study Plan

This twelve-week sequence follows the public Fall 2026 lecture topics and homework/project order. It is a self-designed self-study schedule rather than an official deadline calendar; learners should use the public notebooks without expecting official grading.

### Week 1: Data science lifecycle and prerequisites

- **Topic:** Course overview, data science lifecycle, and prerequisite math/coding review (Fall 2026 Lectures 1 and Homework 0).
- **Practice:** Complete the prerequisite coding and math self-check; run a small Python/DataHub-free notebook that loads tabular data and computes basic summaries.
- **Checkable output:** A working Python environment, prerequisite exercise solutions, and a one-page checklist of topics needing review.

### Week 2: Exploratory data analysis parts 1 and 2

- **Topic:** Data cleaning, structure, granularity, summary statistics, missing data, and EDA workflows (Lectures 2–3; Homework 1 Food Safety part 1).
- **Practice:** Load a public tabular dataset, audit missing values and data types, compute grouped summaries, and record cleaning decisions.
- **Checkable output:** An EDA notebook with a data-quality table, summary plots, and a short explanation of each cleaning decision.

### Week 3: Exploratory data analysis III and IV

- **Topic:** Grouping, joins/relationships, transformations, and exploratory analysis pitfalls (Lectures 4–5; Homework 2 Food Safety II).
- **Practice:** Join two related tables, verify row counts and key uniqueness, and test at least one transformation for its effect on summary statistics.
- **Checkable output:** A notebook with join diagnostics, before/after tables, and tests that catch duplicate-key inflation.

### Week 4: EDA V, regular expressions, and visualization

- **Topic:** Text data, regular expressions, visualization principles, and grammar of graphics (Lectures 6–8; Homework 3 NYT Articles, Homework 4 Visualization).
- **Practice:** Extract structured fields from text with regex, check edge cases, and build a multi-panel visualization with clear labels and scales.
- **Checkable output:** A regex test set with edge cases, an extracted-fields table, and a visualization notebook with a short critique of encoding choices.

### Week 5: Sampling and modeling with simple linear regression

- **Topic:** Sampling methods, sampling variability, loss functions, transformations, and simple linear regression (Lectures 9–11; Homework 5 Sampling, Modeling).
- **Practice:** Simulate random samples from a finite population, quantify sampling variability, and fit a simple linear model with transformed features.
- **Checkable output:** A sampling-distribution plot, a model comparison table across transformations, and residual diagnostics.

### Week 6: Ordinary least squares

- **Topic:** OLS derivation, matrix form, geometric interpretation, residuals, and model assumptions (Lectures 12–13; Homework 6 Gradient Descent starts).
- **Practice:** Fit OLS in closed form with NumPy and via a library; verify coefficients agree; inspect residual plots and leverage points.
- **Checkable output:** Closed-form versus library coefficient agreement within tolerance, residual plots, and a written note on violated assumptions.

### Week 7: Gradient descent and case study

- **Topic:** Gradient descent, feature scaling, step-size effects, and a human-context case study (Lectures 14–17; Homework 6 and Project A1).
- **Practice:** Implement gradient descent for linear regression, compare learning rates, and begin the Cook County Housing EDA and custom metric work.
- **Checkable output:** A learning-rate sweep table, convergence plots checked against the gradient, and Project A1 notebook sections passing public tests.

### Week 8: Feature engineering, cross-validation, and regularization

- **Topic:** Feature engineering, one-hot encoding, preprocessing pipelines, cross-validation, and ridge/lasso regularization (Lectures 17–18; Project A1/A2).
- **Practice:** Build a leakage-free preprocessing pipeline, run k-fold cross-validation, and compare unregularized and regularized models on the housing project.
- **Checkable output:** Validation table with fold standard deviations, a leakage checklist, and Project A2 model/error analysis sections.

### Week 9: Probability, estimators, bias, and variance

- **Topic:** Random variables, expectation, variance, estimators, bias–variance trade-off, and parameter inference (Lectures 19–21; Homework 7 Probability and Coding).
- **Practice:** Simulate sampling distributions for an estimator, demonstrate bias–variance changes with model complexity, and compute bootstrap intervals.
- **Checkable output:** A simulation notebook with bias/variance decomposition, bootstrap confidence intervals, and a short interpretation.

### Week 10: Logistic regression and classification

- **Topic:** Logistic regression, cross-entropy loss, decision boundaries, and classification metrics (Lectures 22–23; Homework 7).
- **Practice:** Implement or fit logistic regression, compare with a baseline, and evaluate with a confusion matrix, precision, recall, and ROC/AUC.
- **Checkable output:** A classification notebook with gradient/objective checks, metric table, and threshold analysis.

### Week 11: PCA, clustering, and case study

- **Topic:** Principal component analysis, k-means clustering, choosing dimensions/clusters, and the racial-bias healthcare case study (Lectures 24–26; Homework 8 PCA and Clustering).
- **Practice:** Implement PCA with SVD, choose rank by explained variance, and run k-means with multiple initialisations; analyse cluster stability.
- **Checkable output:** Explained-variance plot, reconstruction error table, clustering stability comparison, and a short ethics/case-study reflection.

### Week 12: Causal inference, wrapping up, and Project B

- **Topic:** Causal inference, course wrap-up, and the Spam/Ham classification project (Lectures 27–28; Project B).
- **Practice:** Distinguish correlation from causation in a small observational dataset. Finish Project B, check class balance, run local validation, and save the notebook before exporting.
- **Checkable output:** A causal diagram with assumptions labelled, a Project B notebook passing public tests, and the `q8b` test predictions CSV. For official grading, submit the notebook ZIP as described above and send the CSV separately to **Project B Test Set Predictions** on Pensive. Review the slip-day rules before submitting.

## Resources

- Course Website: <https://ds100.org/>
- Fall 2026 Schedule: <https://ds100.org/fa26/>
- Fall 2026 Syllabus: <https://ds100.org/fa26/syllabus/>
- Course Notes: <https://ds100.org/course-notes/>
- Lecture Videos (Fall 2026, YouTube playlist): <https://www.youtube.com/playlist?list=PLX-t99G7fm2g>
- Textbook: No required textbook; optional supplementary readings are recommended:
  - [Learning Data Science](https://learningds.org/intro.html)
- Assignments and Projects Repository (Fall 2026, public GitHub): <https://github.com/DS-100/fa26-student>
- Course FAQs: <https://ds100.org/faqs/fa26/>
- DataHub (Berkeley login required): <https://data100.datahub.berkeley.edu/>
