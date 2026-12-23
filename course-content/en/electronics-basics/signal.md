# UCB EE120: Signal and Systems

## Descriptions

- Offered by: UC Berkeley
- Prerequisites: CS61A, CS70, Calculus, Linear Algebra
- Programming Languages: Python
- Difficulty: 🌟🌟🌟🌟🌟
- Class Hour: 100 hours

Berkeley EE120 teaches signals and systems through six Python labs, from FFT and heart-rate sensing to Hubble deconvolution and control.

### Overview

Checked on 2026-12-21. The current EE120 site redirects to a CalNet-authenticated Spring 2026 page, and the archived Fall 2019 site also prompts for Berkeley login from this environment. The six Fall 2019 Jupyter labs are preserved in the public @PKUFlyingPig GitHub archive linked below, using Python with numpy, scipy, matplotlib, and scikit-learn. Treat those lab notebooks as the concrete practice; no current official offering is openly accessible without a Berkeley account.

## Study Plan

### Week 1: Signals, systems, and numerical tooling

- **Topic:** Continuous/discrete signals, system properties, complex numbers, and the Python scientific stack.
- **Practice:** Complete Lab 1 style exercises in NumPy: sample sinusoids/exponentials, plot signals, and check system properties.
- **Checkable output:** A notebook with reproducible plots, sampling parameters, and a table testing linearity, time-invariance, causality, and stability.

### Week 2: Convolution and LTI filtering

- **Topic:** Convolution, impulse/frequency response, moving-average and edge-detector filters.
- **Practice:** Implement moving-average and difference filters from scratch. Apply a unit impulse and inspect the step and frequency responses separately.
- **Checkable output:** Filter comparison plots and a test script that checks the unit impulse output against the analytical impulse response. For other inputs, compare the numerical convolution with hand calculations or `scipy.signal.convolve` in the same convolution mode.

### Week 3: Fourier series and transforms

- **Topic:** Fourier series, continuous-time Fourier transform, transform properties, and the uncertainty principle.
- **Practice:** Derive and plot Fourier series coefficients for periodic waveforms; compute CTFT pairs and verify scaling/shift properties.
- **Checkable output:** A formula-to-plot notebook with coefficients and transform properties checked numerically.

### Week 4: Sampling and discrete-time Fourier analysis

- **Topic:** Sampling theorem, aliasing, DTFT, DFT, and reconstruction.
- **Practice:** Sample signals at several rates, recover them with sinc interpolation, and compare spectra.
- **Checkable output:** Aliasing/reconstruction plots with sampling frequencies and measured recovery error.

### Week 5: Fast Fourier transform

- **Topic:** Cooley-Tukey FFT structure, complexity, and practical spectral analysis.
- **Practice:** Implement a radix-2 FFT, validate against `numpy.fft.fft`, and time both implementations for several sizes.
- **Checkable output:** An accuracy comparison plus runtime table showing O(N log N) scaling on power-of-two inputs.

### Week 6: Biomedical and image applications

- **Topic:** Independent component analysis for heart-rate estimation and Fourier deconvolution for audio echoes and blurred images.
- **Practice:** Extract a pulse signal from a finger-video dataset using FastICA. In Lab 5, deconvolve the noisy audio and sweep Gaussian blur parameters for the supplied image.
- **Checkable output:** Report the heart-rate estimate with a spectrum plot. For Q1d, record the frequency bands where noise is amplified. For Q2c, report the Gaussian σ and kernel size that give the minimum RMSE against the manually cleaned reference image.

### Week 7: Laplace and z-transforms

- **Topic:** ROC, poles/zeros, stability, transfer functions, and digital filter design.
- **Practice:** Analyze rational system functions, plot pole-zero maps, and design a Butterworth filter with specified cutoff.
- **Checkable output:** Stability table, pole-zero plots, and a filter response checked against design specifications.

### Week 8: Feedback control

- **Topic:** Feedback, root locus, PID control, stability margins, and an inverted pendulum on a cart.
- **Practice:** Tune a PID controller in the Lab 6 notebook or a self-designed simulation; test disturbance rejection and pole locations.
- **Checkable output:** Closed-loop response plot with rise time, overshoot, settling time, and an explanation of why all poles lie in the left half-plane.

## Projects and Practice

The official Fall 2019 labs are six Python notebooks with real datasets and prewritten helper functions; the public archive below contains the notebooks. Each lab is structured as a sequence of guided questions rather than an autograder project, so verify results by checking plots, expected signal properties, and numerical agreement with reference methods.

- **Lab 1, Python for Signals and Systems:** Steps: run the notebook environment, practice NumPy/scipy plotting, and complete the warm-up questions. Check: all plots render and numerical answers match the provided checks. Pitfalls: radian/degree confusion and off-by-one indexing.
- **Lab 2, LTI filtering:** Steps: build convolution and moving-average/edge filters, compare time and frequency views. Check: filtered outputs match hand-computed samples and filter frequency response follows the expected shape. Pitfalls: using circular instead of linear convolution and forgetting group delay.
- **Lab 3, FFT:** Implement the FFT and compare its output with NumPy. In Q3a, benchmark different input lengths without zero-padding. The timings for your FFT and naive DFT largely overlap, with noticeable dips in your FFT at powers of two. Use NumPy FFT as a reference. In Q3b, zero-pad to the next power of two and check for a staircase pattern in your FFT timings.
- **Lab 4, Non-contact heart rate monitoring:** Steps: preprocess finger-video traces, apply FastICA, and extract the heart-rate peak in frequency. Check: recovered rate is stable across the selected window. Pitfalls: motion artifacts, wrong sampling frequency, and mixing independent components.
- **Lab 5, Deconvolution:** For Q1d, deconvolve the noisy audio and compare spectra to identify the frequency bands where noise is amplified. For Q2c, sweep Gaussian σ and kernel size, compute the RMSE against the manually cleaned reference image for each pair, and record the minimum RMSE with its parameters. Use the filter response to explain amplification near small frequency-domain magnitudes.
- **Lab 6, Control:** Steps: model a plant, compute root locus, tune PID gains, and optionally stabilize the inverted pendulum. Check: closed-loop poles are in the left half-plane and time-domain metrics meet the target. Pitfalls: confusing plant gain with controller gain and testing only one initial condition.

## Course Resources

- Course Website: <https://inst.eecs.berkeley.edu/~ee120/fa19/>, <https://inst.eecs.berkeley.edu/~ee120/>
- Recordings: refer to the course website (access may require a Berkeley account)
- Assignments: 5 written problem sets and 6 programming labs, with details on the course website

## Personal Resources

The course notebooks and homework materials collected by @PKUFlyingPig are maintained in [PKUFlyingPig/UCB-EE120 - GitHub](https://github.com/PKUFlyingPig/UCB-EE120).
