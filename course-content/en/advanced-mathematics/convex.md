# Stanford EE364A: Convex Optimization

## Descriptions

- Offered by: Stanford
- Prerequisites: Linear algebra (EE263) and probability; basic Python for CVXPY
- Programming Languages: Python
- Difficulty: 🌟🌟🌟🌟🌟
- Class Hour: 150 hours

### Overview

Stanford EE364A Convex Optimization I teaches convex sets, duality, and applications with Boyd's free textbook, CVXPY, and weekly homework.

## Prerequisites and Preparation

The Stanford EE364A page lists good knowledge of linear algebra (as in EE263) and probability, while exposure to numerical computing, optimization, and application fields is helpful but not required. Students use CVXPY to write simple scripts, so basic familiarity with elementary Python programming is required. Review matrices, positive definite matrices, norms, eigenvalues, and probability distributions before the first lecture.

- Factor a small matrix and test positive definiteness with leading minors.
- Review the definition of a convex set and a convex function.
- Install Python and CVXPY; solve a tiny least-squares problem with `cp.Variable` and `cp.Minimize`.
- Review eigen-decomposition and quadratic forms.

## Course Materials and Access

The checked version is the Stanford EE364A course site for Winter quarter 2026–2027 (instructors Stephen Boyd and Babak Ayazifar; lectures Tuesday and Thursday, 10:30–11:50 a.m., Hewlett 200; first lecture 2027-01-05). The site notes that it is under construction and that detailed logistics are on Ed. Public materials include the complete lecture slides PDF, the CVXPY tutorial, examples and additional readings, and the textbook Convex Optimization by Boyd and Vandenberghe, available online through the Stanford textbook site. Ed discussions and homework postings, Gradescope homework submission, and the CGOE lecture videos are restricted to enrolled participants; the site states that videos are available to enrolled students. The linked YouTube and Bilibili lecture recordings are third-party or older recordings and are not the CGOE feed.

- **Course website:** [EE364A Convex Optimization I](https://web.stanford.edu/class/ee364a/index.html)
- **Instructor:** [Stephen Boyd](http://web.stanford.edu/~boyd)
- **Textbook:** [Convex Optimization](https://stanford.edu/~boyd/cvxbook/)
- **Software:** [CVXPY](https://www.cvxpy.org/)
- **Recordings (third-party playlist):** [YouTube playlist](https://www.youtube.com/watch?v=VNON98dKjno&list=PLoCMsyE1cvdXeoqd1hGaMBsCAQQ6otUtO)
- **Access notes:** Course page, slides, and textbook are public. Ed, Gradescope, and CGOE videos require enrollment; the YouTube/Bilibili playlists are third-party mirrors.

## Assignments and Assessment

The current course page states weekly homework assignments posted on Ed, due each Friday at 11:59 p.m. starting the second week, with solutions posted online and submission through Gradescope; homework is graded on a 0/1 scale for a serious attempt at most problems. The Winter 2026–2027 schedule lists Midterm 1 in class on 2027-01-28 (week 4), Midterm 2 in class on 2027-02-18 (week 7), and the final exam in person on 2027-03-18 from 3:30–6:30 p.m. Approximate weights are homework 10%, Midterm 1 20%, Midterm 2 20%, and final 50%; exams are closed-book without electronic devices. The page allows LLMs on homework after a serious attempt but gives zero credit for notation or concepts not yet covered. Because Ed homework is restricted, self-learners should use the public slides and textbook exercises and verify every formulation with a solver.

## Projects and Practice

The course has no single official project; its weekly homework includes CVXPY modeling exercises. The following self-designed modeling project is not an official assignment.

**Self-designed practice (not an official assignment): formulation and duality portfolio.**

- **Stage 1: Least squares and regularization.** Formulate ridge regression and L1-regularized regression with CVXPY on a public dataset; plot regularization paths. **Check:** solver status is optimal, KKT/optimality residual below 1e-6, and validation error is reported without using the test split for tuning.
- **Stage 2: Linear and quadratic programs.** Solve a portfolio or production-planning LP and a support-vector-machine QP; derive the dual of the QP by hand. **Check:** primal and dual objective values agree within 1e-6, and the dual variables satisfy complementary slackness.
- **Stage 3: Duality and KKT.** Build a small problem with an explicit dual, solve both sides, and list active constraints and KKT residuals. **Check:** stationarity, primal feasibility, dual feasibility, and complementarity residuals are all below 1e-6.
- **Stage 4: Semidefinite and geometric problems.** Formulate a maximum-volume ellipsoid or a small SDP relaxation in CVXPY; verify the solution with a separate feasibility check. **Check:** PSD constraint holds with minimum eigenvalue ≥ −1e-7, and objective values are compared with a known analytic bound.
- **Common pitfalls:** writing a nonconvex constraint without realizing it, using solver status as proof of a global optimum without checking convexity, and ignoring numerical scaling or tolerance issues.

## Weekly Self-Study Plan

This eight-week sequence follows the EE364A topic order using the public slides and textbook. It is a self-designed schedule, not the official Winter 2026–2027 calendar.

### Week 1: Convex sets and convex functions

- **Topic:** Convex sets, operations preserving convexity, convex functions, operations, conjugate, and quasiconvex functions (Chapters 2–3).
- **Practice:** Verify convexity of three functions by definition and by restriction to lines; construct perspective functions.
- **Checkable output:** Six-line/definition checks with explicit domain conditions, and a written list of operations that preserve convexity.

### Week 2: Convex optimization problems and LP/QP

- **Topic:** Standard form, linear and quadratic programs, multiple objectives, and feasibility problems (Chapter 4).
- **Practice:** Transform a piecewise-linear objective into an LP and solve it with CVXPY; derive the dual of a simple LP.
- **Checkable output:** CVXPY script with optimal status, primal/dual value comparison, and an explicit formulation table.

### Week 3: Duality and optimality conditions

- **Topic:** Lagrange dual, weak and strong duality, Slater's condition, KKT conditions, and perturbation analysis (Chapter 5).
- **Practice:** Derive the dual of a norm minimisation problem; check KKT residuals numerically on a small QP.
- **Checkable output:** Dual derivation, all KKT residual norms below 1e-6, and a written check of Slater's condition.

### Week 4: Approximation and fitting

- **Topic:** Norm approximation, least norm problems, regularized approximation, robust approximation, and LASSO (Chapter 6).
- **Practice:** Compare L1 and L2 regularization on a synthetic regression problem; measure support size and validation error.
- **Checkable output:** Plot of coefficient paths, validation error table, and a short explanation of sparsity induced by L1 regularization.

### Week 5: Statistical estimation

- **Topic:** Maximum likelihood, MAP estimation, logistic regression, and experiment design (Chapter 7).
- **Practice:** Derive the negative log-likelihood for logistic regression and solve the convex problem in CVXPY.
- **Checkable output:** Gradient/KKT check below 1e-6, predictions evaluated on a held-out split, and a comparison with a closed-form baseline.

### Week 6: Geometric and semidefinite problems

- **Topic:** Projection, separation, ellipsoids, semidefinite programming, and matrix norms (Chapters 8–9).
- **Practice:** Solve a minimum-volume enclosing ellipsoid on a small point set and check the SDP constraint with eigenvalues.
- **Checkable output:** Feasible enclosure verified on test points, minimum eigenvalue constraint within tolerance, and objective bound comparison.

### Week 7: Applications and modeling

- **Topic:** Signal processing, control, circuit design, and finance examples from the slides and textbook (Chapters 6–7 applications and EE364A examples).
- **Practice:** Formulate one application from the slide set (for example, L1 filtering or portfolio optimisation) and solve it for two parameter settings.
- **Checkable output:** Reproducible script, sensitivity table across parameter settings, and a written proof that the formulation is convex.

### Week 8: Duality applications, minimax, and review

- **Topic:** Theorems of alternatives, minimax, extremal volume, and final review (Chapters 5 and 8).
- **Practice:** Work through two past-style exam problems involving duality and KKT, then solve a timed mixed formulation exercise.
- **Checkable output:** Two complete derivations with residuals below 1e-6, and a scored review sheet listing two weak topics to revisit.

## Course Resources

- Course Website: <https://web.stanford.edu/class/ee364a/index.html>
- Recordings: <https://www.youtube.com/watch?v=VNON98dKjno&list=PLoCMsyE1cvdXeoqd1hGaMBsCAQQ6otUtO>
- Textbook: [Convex Optimization](https://stanford.edu/~boyd/cvxbook/)
- Software: [CVXPY](https://www.cvxpy.org/)
- Assignments: refer to the course website
- Source check: 2026-12-22; selected version is Winter quarter 2026–2027 course page.

## Personal Resources

All the resources and assignments used by @PKUFlyingPig in this course are maintained in [PKUFlyingPig/Standford_CVX101 - GitHub](https://github.com/PKUFlyingPig/Standford_CVX101).
