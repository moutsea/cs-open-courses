# MIT18.06: Linear Algebra

## Descriptions

- Offered by: MIT
- Prerequisites: English; basic vectors and matrices
- Programming languages: None
- Difficulty: 🌟🌟🌟
- Class Hour: Varying from person to person

### Overview

MIT 18.06SC Linear Algebra is Gilbert Strang's OpenCourseWare course on matrix theory, subspaces, least squares, eigenvalues, and SVD.

## Prerequisites and Preparation

18.06SC is designed for independent study and requires comfort with vectors, matrices, and three-dimensional coordinate systems. MIT lists 18.02 Multivariable Calculus as a formal prerequisite for its own students, but the OCW course states that calculus knowledge is not required to learn the subject. Review matrix multiplication, linear combinations, and basic set notation before starting.

- Multiply two 3×3 matrices and verify the result with a short script.
- Graph the solution set of a single linear equation in two variables, such as x + y = 2, as a line.
- Review the definition of a vector space and a subspace.
- Try one problem from the OCW problem sets to gauge notation familiarity.

## Course Materials and Access

The checked version is MIT OpenCourseWare's 18.06SC Fall 2011 archive (instructor Gilbert Strang). The course is organised into three units: Ax = b and the four subspaces; least squares, determinants, and eigenvalues; positive definite matrices and applications. Each session has a video lecture, summary, and suggested readings, followed by problem sets and three unit exams plus a final exam. OCW estimates about 150 hours of study and lists both the 4th edition (2009) and 5th edition (2016) of Introduction to Linear Algebra as references. OCW pages are public and require no login. The textbook site and cover image are hosted by MIT Mathematics; the 3Blue1Brown playlist is a third-party supplement, and the May 15, 2023 final 18.06 lecture is archived on OCW.

![Introduction to Linear Algebra, 5th edition cover](https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_Front.jpg)

- **Course website:** [18.06SC Fall 2011](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/)
- **Textbook site:** [Introduction to Linear Algebra](https://math.mit.edu/~gs/linearalgebra/)
- **Final lecture:** [Final 18.06 lecture, May 15, 2023](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/final-1806-lecture-2023/)
- **Video supplement:** [Essence of linear algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)
- **Access notes:** OCW lectures, notes, problem sets, and exams are open access. The 3Blue1Brown series is a separate YouTube resource.

## Assignments and Assessment

The archived course includes problem sets with solutions, three unit exams with solutions, and a final exam. The guided sessions are designed for self-study, so learners can check answers immediately after attempting each problem set. Passing a session does not require the exam; however, completing the three unit exams within the recommended one-hour limit is the closest approximation to the original pacing. Keep a single notebook of definitions and examples so that later eigenvector and SVD computations do not depend on memorised formulas.

## Projects and Practice

There is no official project in the OCW archive. The following self-designed computation and proof portfolio is not an official assignment.

**Self-designed practice (not an official assignment): verify the four central computations.**

- **Step 1: Elimination and subspaces.** For a fixed 3×3 matrix, compute the row-reduced echelon form by hand, identify pivot columns and free variables, and list bases for the column, row, and null spaces. **Check:** the null-space basis satisfies A x = 0 to residual below 1e-12, and the column-space basis matches the pivot columns.
- **Step 2: Least squares and projections.** Fit a line to five points using the normal equations and verify that the residual is orthogonal to the column space (Aᵀ(Ax − b) ≈ 0). **Check:** projection idempotence ‖P² − P‖ < 1e-9 and the residual norm is recorded.
- **Step 3: Determinants and eigenvalues.** Compute det(A), characteristic polynomial, eigenvalues, and eigenvectors for a small symmetric matrix. **Check:** ‖A v − λ v‖ < 1e-9 for every pair and Σλ equals the trace.
- **Step 4: SVD and pseudoinverse.** Compute the SVD of a rectangular matrix; reconstruct A from UΣVᵀ and check the rank-r approximation error. **Check:** reconstruction error below 1e-9 except for the deliberately truncated singular values, and the pseudoinverse satisfies A A⁺ A ≈ A.
- **Common pitfalls:** losing sign in elimination swaps, treating linearly dependent columns as a basis, and using AᵀA directly when numerical conditioning requires QR or SVD.

## Weekly Self-Study Plan

This eight-week sequence follows the three units of the OCW archive. It is a self-designed schedule, not an MIT semester calendar.

### Week 1: Gaussian elimination and the geometry of linear equations

- **Topic:** Systems of linear equations, row reduction, matrix multiplication, inverses, and LU factorisation (Unit I).
- **Practice:** Reduce three 3×3 systems by hand and with code; verify LU factors by multiplying them back.
- **Checkable output:** Residual of each solution below 1e-12, a written record of each row operation, and verification that ‖LU − A‖ < 1e-12.

### Week 2: Vector spaces and the four subspaces

- **Topic:** Column space, nullspace, independence, basis, dimension, and the four fundamental subspaces (Unit I).
- **Practice:** Find bases for all four subspaces of two matrices, one singular and one nonsingular.
- **Checkable output:** Basis vectors verified by rank computation, and a table of dimensions satisfying the rank–nullity theorem.

### Week 3: Solving Ax = b and row-reduced form

- **Topic:** Pivot variables, special solutions, complete solutions, and the geometry of Ax = b (Unit I).
- **Practice:** Express solutions in parametric vector form; identify consistency conditions from the augmented matrix.
- **Checkable output:** Parametric solutions checked by substitution, with consistency classified for three right-hand sides.

### Week 4: Orthogonality and least squares

- **Topic:** Orthogonal vectors and subspaces, projections, projection matrices, least squares, and Gram–Schmidt (Unit II).
- **Practice:** Project vectors onto subspaces and fit a least-squares line to a small data set; compare normal equations with QR.
- **Checkable output:** Orthogonality residual below 1e-10, projection matrix idempotence below 1e-9, and a comparison of normal-equation and QR errors.

### Week 5: Determinants and Cramer's rule

- **Topic:** Determinant properties, cofactor formulas, Cramer's rule, and volume interpretation (Unit II).
- **Practice:** Compute determinants by elimination and cofactor expansion; verify the product rule det(AB) = det(A)det(B).
- **Checkable output:** A comparison table showing agreement of both methods and a short derivation of the volume interpretation.

### Week 6: Eigenvalues and diagonalisation

- **Topic:** Eigenvalues, eigenvectors, diagonalisation, powers of a matrix, and differential equations (Unit II).
- **Practice:** Diagonalise a 2×2 and a 3×3 matrix; solve a linear recurrence by matrix powers.
- **Checkable output:** Residual ‖A v − λ v‖ < 1e-9, verified diagonalisation A = SΛS⁻¹, and a computed recurrence term checked against iteration.

### Week 7: Symmetric, positive definite, and complex matrices

- **Topic:** Symmetric matrices, positive definiteness, complex matrices, FFT, and similarity (Unit III).
- **Practice:** Test positive definiteness with leading principal minors and eigenvalue signs; compute a small DFT.
- **Checkable output:** A table of minors and eigenvalues agreeing on definiteness, and a DFT result compared with direct evaluation.

### Week 8: SVD, pseudo-inverse, and final review

- **Topic:** Singular value decomposition, linear transformations, change of basis, image compression, underdetermined systems, and left/right inverses (Unit III).
- **Practice:** Compute an SVD, reconstruct a matrix, compress a small grayscale image, and solve the OCW final exam under time limits.
- **Checkable output:** Reconstruction error report, a compressed-image artifact with singular value plot, and a scored final-exam review.

## Resources

- Course Website: [fall2011](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/)
- Recordings: refer to the course website
- Textbook: Introduction to Linear Algebra, Gilbert Strang
- Assignments: refer to the course website
- Source check: 2026-12-22; selected version is the 18.06SC Fall 2011 OCW archive, with the 2023 final lecture linked separately.
