# MIT Calculus Course

## Descriptions

- Offered by: MIT
- Prerequisites: None
- Programming Languages: None
- Difficulty: 🌟🌟
- Class Hour: Varying from person to person

### Overview

MIT 18.01SC Single Variable Calculus and 18.02SC Multivariable Calculus are self-contained OCW courses with videos, worked examples, and exams.

## Prerequisites and Preparation

18.01SC is designed as an independent-study introduction to single-variable calculus and lists no prior calculus requirement. 18.02SC requires 18.01 Single Variable Calculus, particularly sequences, series, limits, and differentiation and integration of one-variable functions. Review algebra, trigonometry, and function notation before starting, and keep a notebook for worked examples and graph sketches.

- Differentiate and integrate basic polynomials, exponentials, and trigonometric functions.
- Practise sketching a function from its first and second derivatives.
- Review parametric equations and polar coordinates before multivariable work.
- Set up a scratch environment for numerical checks, such as Python with NumPy or a graphing calculator.

## Course Materials and Access

Both courses are MIT OpenCourseWare Scholar courses from Fall 2010 and are public with no login. 18.01SC is taught by David Jerison and covers five units: differentiation; applications of differentiation; the definite integral and its applications; techniques of integration; and exploring the infinite. 18.02SC is taught by Denis Auroux and covers four units: vectors and matrices; partial derivatives; double and line integrals in the plane; and triple and surface integrals in three-space, followed by physics applications. Each part includes lecture videos, printed notes, worked examples, and a problem set with solutions; each unit ends with an exam, followed by a final exam. OCW states that no textbook is required for either Scholar course. The linked 3Blue1Brown series on the essence of calculus is a third-party YouTube supplement.

- **Course websites:** [18.01SC Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/), [18.02SC Multivariable Calculus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/)
- **Video supplement:** [Essence of calculus](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr)
- **Textbook:** No textbook required; the Scholar notes are self-contained.
- **Access notes:** OCW pages and videos are open access; the 3Blue1Brown playlist is hosted independently on YouTube and may require access to YouTube in some regions.

## Assignments and Assessment

18.01SC places problem sets at the end of each part, taken from MIT homework assigned in Fall 2009, with full solutions; each of its five units ends in an exam, and a final exam follows. 18.02SC follows the same pattern with problem sets, four unit exams, a practice final, and a final exam, all with solutions. OCW recommends allowing one hour for each unit exam and three hours for the final. The exams are intentionally challenging; a low first score is a signal to revisit worked examples and problem sets rather than a reason to skip the review.

## Projects and Practice

Neither OCW course includes a project. The following self-designed calculation and proof portfolio is not an official assignment.

**Self-designed practice (not an official assignment): verify calculus results numerically and symbolically.**

- **Step 1: Derivatives and approximation.** Pick a rational function and compute two derivatives by hand. Check values with a numerical finite-difference estimate and compare error as the step size shrinks. **Check:** the numerical derivative approaches the analytic derivative, and the error table matches first-order or second-order scaling for the chosen difference formula.
- **Step 2: Integration methods.** Evaluate one integral by substitution, one by parts, and one by partial fractions. Verify each with Simpson's rule at increasing subdivision counts. **Check:** numerical values agree within 1e-6 for smooth integrands, and every antiderivative differentiates back to the original function.
- **Step 3: Series and convergence.** Compute the Taylor series of sin(x) around 0 to degree 9 and bound the remainder on [0, 1]. **Check:** the degree-9 polynomial matches sin(1) with error below 1e-6. Use the first omitted term to bound the error on [0, 1] by 1/11! (about 2.51e-8).
- **Step 4: Multivariable calculus.** Compute a gradient, find a constrained extremum by Lagrange multipliers, and evaluate a line integral with Green's theorem. **Check:** the critical point satisfies the constraint, the two sides of Green's theorem agree to 1e-9 on a smooth test field, and the Hessian identifies the extremum type.
- **Common pitfalls:** dropping the chain-rule inner derivative, forgetting the Jacobian in a change of variables, and applying Green's theorem without checking orientation or differentiability.

## Weekly Self-Study Plan

This eight-week sequence covers 18.01SC first and 18.02SC second. It is a self-designed plan, not an MIT term calendar.

### Week 1: Limits, continuity, and differentiation

- **Topic:** Function concepts, limits, continuity, differentiation rules, implicit differentiation, and inverse functions (18.01SC Units 1A–1B).
- **Practice:** Compute limits from graphs and algebraically; differentiate ten functions combining product, quotient, and chain rules.
- **Checkable output:** A one-page limit table with justifications and a derivative worksheet checked numerically at three points per function.

### Week 2: Applications of differentiation

- **Topic:** Curve sketching, optimisation, related rates, Newton's method, and the mean value theorem (18.01SC Unit 2).
- **Practice:** Sketch a cubic with extrema and inflection points; solve an optimisation and a related-rates problem; run Newton's method for a root.
- **Checkable output:** A sketch matching the sign chart of the derivative, a verified optimum with boundary checks, and a Newton iteration table showing quadratic convergence.

### Week 3: The definite integral and its applications

- **Topic:** Riemann sums, the fundamental theorem of calculus, areas, volumes, average value, probability, and numerical integration (18.01SC Unit 3).
- **Practice:** Compute left, right, and midpoint Riemann sums for a polynomial; compute a volume of revolution and compare with numerical integration.
- **Checkable output:** A refinement table showing Riemann sums converging to the exact integral, and an alternative-method check of the volume within 1e-6.

### Week 4: Integration techniques and infinite series

- **Topic:** Trigonometric integrals, partial fractions, integration by parts, improper integrals, L'Hôpital's rule, and Taylor series (18.01SC Units 4–5).
- **Practice:** Solve one integral of each standard type; test convergence of three improper integrals and three series; compute a Taylor polynomial.
- **Checkable output:** Step-by-step solutions, convergence conclusions with named tests, and a Taylor approximation error bound.

### Week 5: Vectors, matrices, and partial derivatives

- **Topic:** Vectors, dot and cross products, matrices, systems of equations, parametric curves, partial derivatives, gradients, and directional derivatives (18.02SC Units 1–2).
- **Practice:** Compute a tangent plane and directional derivative; find and classify critical points of a two-variable function.
- **Checkable output:** A verified tangent-plane equation with residual below 1e-9, and a Hessian classification of every critical point.

### Week 6: Lagrange multipliers and constrained optimisation

- **Topic:** Constrained differentials, Lagrange multipliers, and optimisation on compact regions (18.02SC Unit 2C).
- **Practice:** Maximise a product under a fixed sum by Lagrange multipliers; check the entire boundary numerically.
- **Checkable output:** Constraint residual below 1e-9, an explicit Lagrange system, and a table comparing interior and boundary candidates.

### Week 7: Double, line, and triple integrals

- **Topic:** Double integrals, vector fields, line integrals, Green's theorem, triple integrals, flux, and the divergence theorem (18.02SC Units 3–4).
- **Practice:** Change the order of integration in a double integral; evaluate a line integral directly and by Green's theorem; compute a flux integral directly and by divergence.
- **Checkable output:** Both sides of Green's theorem and the divergence theorem agree to 1e-9, with the region and orientation stated.

### Week 8: Surface integrals, Stokes' theorem, and final review

- **Topic:** Surface integrals, Stokes' theorem, physics applications, and a timed practice final (18.02SC Units 4B–4C and Appendix).
- **Practice:** Evaluate a surface integral and verify Stokes' theorem on a hemisphere or a cube; complete a timed final exam from OCW.
- **Checkable output:** A statement of surface orientation, numerical agreement of both sides of Stokes' theorem, and a graded final review listing three topics to redo.

## Course Resources

- Course Website: [18.01](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/), [18.02](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/)
- Recordings: refer to course website
- Textbook: refer to course website
- Assignments: refer to course website
- Source check: 2026-12-22; selected versions are 18.01SC and 18.02SC Fall 2010 OpenCourseWare Scholar courses.

<!-- AUTO-COURSE-UPDATES:START -->
## Latest Course Updates

- **2026-07-21** — Update the course resources with corrected MIT OpenCourseWare links for Single Variable Calculus and Multivariable Calculus.
  - Source: [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/commit/ffc70148d38a9cd3c81a198178357868a63cf7fa)
  - [MIT 18.01SC: Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010)
  - [MIT 18.02SC: Multivariable Calculus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010)
  <!-- feed-entry:5ed02432031b0da4 -->
<!-- AUTO-COURSE-UPDATES:END -->
