# MIT18.330 : Introduction to numerical analysis

## Descriptions

- Offered by: MIT
- Prerequisites: Calculus II and 18.03 (18.06 useful, not required)
- Programming Languages: Julia
- Difficulty: 🌟🌟🌟🌟🌟
- Class Hour: 150 hours

### Overview

MIT 18.330 (Fall 2023) uses seven Julia problem sets and a final project on floating point, linear systems, roots, eigenvalues, and ODEs.

## Prerequisites and Preparation

The Fall 2023 syllabus requires Calculus II and 18.03 (differential equations), and states that 18.06 linear algebra is useful but not necessary. Expect to implement algorithms, analyse floating-point error, and write a technical report. Review eigenvalues, Taylor series, ordinary differential equations, and basic programming before starting.

- Review Gaussian elimination, Taylor expansion, and initial-value problems.
- Practise writing and testing a short numerical routine in Julia.
- Review norms, condition numbers, and absolute versus relative error.
- Check that Julia can install and load packages, or use the companion book's MATLAB/Python editions for cross-checks.

## Course Materials and Access

The checked version is the public Fall 2023 course repository at `github.com/mitmath/18330` (instructor John Urschel). The repository publishes the syllabus, seven problem sets (`p1.pdf` through `p7.pdf`), and the final project instructions (`final.pdf`). The syllabus describes seven major topics: fundamentals of numerical analysis (floating-point arithmetic, normed spaces, error analysis, algorithm design); direct and iterative methods for linear systems (Gaussian elimination, pivoting, Jacobi, Gauss-Seidel); nonlinear equations (fixed point, bisection, Newton, secant, Aitken, polynomial roots); eigenvalue problems (power method, Householder reflections, QR algorithm); function approximation (interpolation, cubic splines, orthogonal polynomials); numerical differentiation and integration (finite differences, Newton–Cotes, Gaussian quadrature); and numerical solution of differential equations (initial and boundary value problems, introduction to PDEs). Additional topics may include Krylov methods, Monte Carlo, automatic differentiation, and optimization depending on class interest.

The syllabus states that there is no official textbook and lists four online books as references. The linked `fncbook.com` site is the online edition of Fundamentals of Numerical Computation by Tobin A. Driscoll and Richard J. Braun, with Julia, MATLAB, and Python versions. The GitHub repository and fncbook.com are public and require no login; the personal repository under Resources is a third-party study aid. The Fall 2023 materials are an archived offering; current MIT timetables may differ.

- **Course repository:** [mitmath/18330](https://github.com/mitmath/18330)
- **Syllabus:** [Fall 2023 syllabus PDF](https://github.com/mitmath/18330/blob/master/syllabus.pdf)
- **Final project instructions:** [Fall 2023 final project PDF](https://github.com/mitmath/18330/blob/master/final.pdf)
- **Recommended online textbook:** [Fundamentals of Numerical Computation](https://fncbook.com)
- **Access notes:** GitHub and fncbook are public. The archived syllabus is Fall 2023; no current-term site is linked from this page.

## Assignments and Assessment

The Fall 2023 syllabus announced seven problem sets, one per major topic, with six problems per set. The issued sets p1.pdf through p4.pdf have eight problems each, and p5.pdf through p7.pdf have seven each. Each includes two coding problems. Students submit any four problems per set. Problem sets account for 70% of the grade (10% each). A final project accounts for 30%: 5% for an on-time one-page proposal and 25% for the final technical report. The proposal is due 2023-11-30 and the report 2023-12-11 in the archived calendar, though self-study learners should treat those dates as the historical schedule. Late assignments were not accepted. The project report is judged on overall structure (5 points), mathematical clarity (5), mathematical correctness (8), technical writing (5), and citing sources (2), for a total matching the 25-point report weight.

## Projects and Practice

The Fall 2023 course includes an official final project: a technical report on a numerical subject related to the course but not covered in depth in class or on a problem set, roughly equivalent to one 75-minute lecture (usually 5–10 typed pages). The report follows approval of a one-page topic proposal and must formally cite all sources used. Steps and checks below summarize the official instructions and add a self-designed coding check; the coding extension is not an official requirement.

**Official final project (Fall 2023 archive).**

- **Stage 1: Proposal.** Choose a topic such as the QR algorithm, conjugate gradient, multigrid, finite elements, or stochastic differential equations. **Check:** submit a one-page proposal explaining the topic by the archived deadline. An outline and planned references are optional, with no minimum number of references.
- **Stage 2: Mathematical development.** Define every object precisely, derive the method, prove convergence or stability where appropriate, and state assumptions. **Check:** each theorem/derivation has explicit hypotheses; numerical examples include exact values or tolerances.
- **Stage 3: Report and citations.** Write 5–10 pages with a logical introduction, examples, and properly cited sources. **Check:** structure, clarity, correctness, writing style, and citations are self-scored against the 25-point rubric before submission.
- **Self-designed coding check (not official).** Implement one algorithm from the report in Julia and compare it with a reference implementation or analytic solution. **Check:** error decays at the predicted order and the measured convergence order is reported.
- **Common pitfalls:** choosing a topic too broad for 5–10 pages, quoting a result without hypotheses, and using a different solver tolerance from the one stated in the report.

## Weekly Self-Study Plan

This eight-week sequence follows the seven topics in the Fall 2023 syllabus plus a review and project week. It is a self-designed schedule, not an official MIT calendar.

### Week 1: Floating point, norms, and error analysis

- **Topic:** Floating-point representation, machine epsilon, normed spaces, conditioning, and stability (syllabus Topic 1; problem set 1).
- **Practice:** Compute machine epsilon in Julia and compare absolute and relative error for catastrophic cancellation. Compute the induced matrix norms of `[1 2; 3 4]` for p = 1, 2, and ∞, using Problem Set 1, Question 8(a) for the infinity-norm example.
- **Checkable output:** A table checked against Julia's `eps` and `LinearAlgebra.opnorm(A, p)` with `1`, `2`, and `Inf`, plus a written conditioning analysis. Confirm that the infinity norm is the maximum absolute row sum of 7.

### Week 2: Direct methods for linear systems

- **Topic:** Gaussian elimination, LU factorisation, partial pivoting, and triangular solves (syllabus Topic 2; problem set 2).
- **Practice:** Implement Gaussian elimination with partial pivoting; solve a Hilbert system and compare with Julia's backslash solver.
- **Checkable output:** Residual ‖Ax − b‖/‖b‖ below 1e-12 on well-conditioned tests, a pivot log for a matrix needing row swaps, and a condition-number explanation for Hilbert systems.

### Week 3: Iterative linear solvers and eigenvalues

- **Topic:** Jacobi and Gauss-Seidel iteration, power method, Householder reflections, and QR algorithm (syllabus Topics 2–4; problem sets 2–4).
- **Practice:** Compare Jacobi and Gauss-Seidel convergence on a diagonally dominant matrix; run power iteration and QR on a small symmetric matrix.
- **Checkable output:** Iteration counts and spectral-radius estimates, eigenvalue residuals ‖Av − λv‖ below 1e-9, and a plot of QR diagonal convergence.

### Week 4: Nonlinear equations

- **Topic:** Fixed-point iteration, bisection, Newton's method, secant method, Aitken acceleration, and polynomial roots (syllabus Topic 3; problem set 3).
- **Practice:** Solve a nonlinear scalar equation with each method and measure iteration counts versus tolerance.
- **Checkable output:** A convergence table showing linear and quadratic rates, Newton residual below 1e-12, and a failure case for an initial guess near a singular derivative.

### Week 5: Polynomial interpolation and splines

- **Topic:** Polynomial interpolation, Runge phenomenon, cubic splines, and orthogonal polynomials (syllabus Topic 5; problem set 5).
- **Practice:** Interpolate a smooth function with equidistant and Chebyshev nodes; fit a cubic spline and check continuity at knots.
- **Checkable output:** Error-vs-degree plots showing the Runge effect, spline continuity residuals below 1e-12, and a written explanation of node choice.

### Week 6: Numerical differentiation and integration

- **Topic:** Finite differences, extrapolation, Newton–Cotes, and Gaussian quadrature (syllabus Topic 6; problem set 6).
- **Practice:** Compute a derivative with decreasing step sizes; compare the composite trapezoid and Simpson rules on the integral of x⁴ over [0, 1] with 8, 16, and 32 equal subintervals. Compare Gauss–Legendre approximations with the exact integral.
- **Checkable output:** Compare the quadrature results with 1/5. Expect order 2 for central differences and the composite trapezoid rule, and order 4 for composite Simpson (the error falls by a factor of about 16 when the step size is halved). Record the Gauss–Legendre error separately.

### Week 7: Initial-value and boundary-value problems

- **Topic:** Euler, Runge–Kutta, shooting, finite differences, and introduction to PDEs (syllabus Topic 7; problem set 7).
- **Practice:** Solve y′ = f(t, y) with Euler and RK4; compare global error at decreasing step sizes; solve a linear boundary-value problem with a finite-difference matrix.
- **Checkable output:** Measured convergence order for RK4 near 4 and Euler near 1, plus boundary-condition residual below 1e-10.

### Week 8: Final project and review

- **Topic:** Additional topics (Krylov methods, finite elements, Monte Carlo, automatic differentiation) and project completion.
- **Practice:** Finish the project implementation and report; review two problem sets with weak residuals; check all citations.
- **Checkable output:** A complete 5–10-page report with reproducible code, rubric self-score, and a list of corrected errors.

## Course Resources

- Course Website: <https://github.com/mitmath/18330>
- Syllabus: <https://github.com/mitmath/18330/blob/master/syllabus.pdf>
- Final project: <https://github.com/mitmath/18330/blob/master/final.pdf>
- Textbook: <https://fncbook.com>
- Assignments: 7 problem sets and a final project (see repository).
- Source check: 2026-12-22; selected version is the Fall 2023 GitHub archive (instructor John Urschel).

## Personal Resources

All the resources and assignments used by @PKUFlyingPig in this course are maintained in [PKUFlyingPig/MIT18.330 - GitHub](https://github.com/PKUFlyingPig/MIT18.330).
