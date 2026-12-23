# MIT 6.007 Signals and Systems

## Descriptions

- Offered by: MIT
- Prerequisites: Calculus, Linear Algebra
- Programming Languages: Matlab Preferred
- Difficulty: 🌟🌟
- Class Hour: 50-70 hours

MIT RES.6-007 is Alan Oppenheim's classic course on continuous and discrete-time signals, Fourier analysis, filtering, sampling, and feedback.

### Overview

Checked on 2026-12-21. MIT OpenCourseWare hosts this course as RES.6-007, Spring 2011, originally developed in 1987 for distance education; all lecture videos, lecture notes, readings, and 26 problem sets with solutions are public without registration. The OCW readings cite Oppenheim and Willsky, *Signals and Systems* (Prentice Hall, 1982); the second edition (1997, with Nawab) is also widely used, so keep one edition's notation consistent. The course has no official programming assignments; the coding tasks below are self-designed extensions of the problem sets.

## Study Plan

### Week 1: Signals, systems, and complex exponentials

- **Topic:** Continuous-time and discrete-time signal representation, periodic signals, unit impulse/step, and system properties.
- **Practice:** Work the problems on signals and systems in OCW Problem Set 1-2; plot a few basic signals and test linearity/time-invariance for sample systems.
- **Checkable output:** A table classifying sample systems (linear/time-invariant/causal/stable) with counterexamples and plots of the signals.

### Week 2: Convolution and LTI systems

- **Topic:** Convolution sums and integrals, impulse response, and properties of linear time-invariant systems.
- **Practice:** Compute discrete convolution by hand and numerically; verify associativity and commutativity on small sequences.
- **Checkable output:** A script whose numerical convolution matches the hand-worked answers, plus a short derivation of the convolution integral.

### Week 3: Fourier series

- **Topic:** Continuous-time and discrete-time Fourier series, harmonic decomposition, and convergence intuition.
- **Practice:** Derive Fourier series coefficients for a square wave and a triangle wave; reconstruct partial sums numerically.
- **Checkable output:** Plots of partial Fourier reconstructions showing Gibbs behavior, with coefficients checked against analytical formulas.

### Week 4: Continuous-time Fourier transform

- **Topic:** CTFT definition, transform pairs, convolution/multiplication properties, and impulse spectra.
- **Practice:** Compute transforms of basic pulses and exponentials; use transform properties to avoid re-integrating.
- **Checkable output:** A transform-pair reference sheet with derivations and plots of magnitude/phase for each pair.

### Week 5: Discrete-time Fourier analysis

- **Topic:** DTFT, periodicity in frequency, DTFT properties, and the sampling relationship between CT and DT spectra.
- **Practice:** Derive the DTFT of finite sequences; compare analytical magnitude/phase plots with numerical FFT samples.
- **Checkable output:** A notebook overlaying analytical and numerical spectra and marking the 2π periodicity.

### Week 6: Filtering, modulation, and sampling

- **Topic:** Ideal and practical filters, amplitude modulation, sampling theorem, aliasing, and interpolation.
- **Practice:** Simulate a sinusoid above and below the Nyquist rate; design a simple low-pass filter and inspect the recovered signal.
- **Checkable output:** Aliasing demonstration plots with exact sampled frequencies and a filter experiment reporting passband/stopband behavior.

### Week 7: Laplace and z-transforms

- **Topic:** Region of convergence, pole-zero diagrams, system function, stability, and CT/DT filter mapping.
- **Practice:** Determine ROC and stability for rational transforms; sketch pole-zero plots and relate them to impulse responses.
- **Checkable output:** A worked table of transforms with ROC, pole-zero plots, and stability conclusions.

### Week 8: Feedback and system applications

- **Topic:** Feedback concepts, second-order systems, Butterworth filters, and the inverted-pendulum example.
- **Practice:** Re-derive the feedback equations and run the OCW Problem Set 25-26 review; optionally stabilize an inverted pendulum in a self-designed Python simulation.
- **Checkable output:** A concise feedback analysis with closed-loop transfer function, stability margins, and the simulation or derivation evidence.

## Projects and Practice

### Official OCW problem sets

The official assignments are 26 problem sets (PDF) with official solution PDFs on the OCW assignments page. Each set maps to one lecture topic from introduction through feedback and the inverted pendulum.

- **Steps:** Watch the matching lecture, read the assigned textbook sections, solve the problem set on paper without looking at the solution, then compare and annotate errors.
- **Completion criteria:** Every problem has a written derivation or plot; errors are corrected with a one-line reason, and the result can be reproduced later.
- **Pitfalls:** Treating the solution PDF as reading material, skipping the ROC or convergence conditions, mixing CT/DT transform conventions, and relying on numerical plots without analytical checks.

### Self-designed coding exercises (not official assignments)

No public programming labs belong to RES.6-007. For code practice, implement convolution, FFT-based filtering, sampling/aliasing, and a first-order feedback loop in Python or MATLAB, and label the work as self-designed. Check reproducibility by comparing with hand calculations or known transform pairs; keep units and sample rates explicit.

## Course Resources

- Course Website: <https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/>
- Recordings: <https://www.bilibili.com/video/BV1CZ4y1j7hs>
- Textbooks: Oppenheim & Willsky, Signals and Systems (OCW cites the 1982 Prentice Hall edition; the 2nd edition is also widely used)
- Assignments: <https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/pages/assignments/>
