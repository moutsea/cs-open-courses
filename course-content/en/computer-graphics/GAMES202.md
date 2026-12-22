# GAMES202

## Course Introduction

- **University**: University of California, Santa Barbara (UCSB)
- **Prerequisites**: GAMES101 or an equivalent introductory graphics course; calculus; GLSL/HLSL and C++ basics are helpful.
- **Programming Language**: C++, GLSL/JavaScript (WebGL)
- **Course Difficulty**: 🌟🌟🌟🌟
- **Estimated Study Time**: 60 hours

### Overview

GAMES202 covers real-time rendering: shadows, global illumination, physically based shading, real-time ray tracing, and denoising.

## Scope, Version, and Access

The course page, BBS assignment archive, and public homework PDFs/skeletons were checked on 2026-12-21. GAMES202 ran in Spring 2021 with 15 lectures taught by Lingqi Yan at UC Santa Barbara, starting March 16, 2021. The offering has ended.

The course focuses on the science behind real-time rendering under a tight frame budget (above 30 frames per second). Topics include real-time soft shadows, environment lighting, precomputed and un-precomputed global illumination, physically based shading, real-time ray tracing, anti-aliasing and supersampling, and acceleration methods. It deliberately avoids teaching game engines or specific shader tricks; the goal is the knowledge needed to build a real-time renderer.

The course page, BBS forum, lecture slides, and most homework documents are public. The official page states five small assignments plus one final project, while the first lecture describes five programming assignments excluding optional Assignment 0. Public PDFs and WebGL starter packages cover optional Assignment 0 and Assignments 1–4. Assignment 5 is a standalone CMake/C++17 denoising project: its `src/main.cpp` reads and writes EXR files, so it has no browser or WebGL entry point. Its input data is distributed through Baidu cloud links with extracted passwords. The SmartChair submission and feedback system is closed. No detailed final-project brief is posted on the public course page, so independent learners should treat any final project as a self-designed study project.

## Assignments, Environment, and Checks

Assignments 0–4 use JavaScript, WebGL, and GLSL in a browser, launched through a local server (Visual Studio Code Live Server or Node's `http-server` per the Assignment 0 guide). Assignment 2 also has a C++ offline SH precomputation component built with CMake, and Assignment 4 has a C++ `lut-gen` precomputation. Assignment 5 is a separate CMake/C++17 denoising project using OpenEXR; `src/main.cpp` reads and writes EXR files, and the output image sequences can be converted to video with the provided script and ffmpeg.

- **Assignment 0 — WebGL framework and Blinn-Phong (optional):** Start a local server, open the WebGL framework, and implement the Blinn-Phong shading model. Check: the rendered model responds to a moving point light and the GUI controls; rotate/zoom/move interactions work. Pitfall: opening `index.html` directly from the filesystem fails due to browser resource restrictions; serve the directory over HTTP.
- **Assignment 1 — Real-time shadows:** Complete the two-pass shadow map by passing the light MVP to `ShadowVertex.glsl`, then implement shadow mapping, PCF, and PCSS in `phongFragment.glsl` (including blocker search and penumbra sizing). Check: render images for hard shadow, PCF-blurred edges, and PCSS contact-hardening; compare against the assignment's reference behavior. Due 2021-04-09. Pitfall: depth bias and shadow-map resolution artifacts, wrong light-MVP transform, and incorrect blocker-average or penumbra formulas.
- **Assignment 2 — Precomputed Radiance Transfer:** Offline in C++, project the environment cubemap onto spherical harmonics with `ProjEnv::PrecomputeCubemapSH` and compute diffuse unshadowed and shadowed light transport. In WebGL, load `light.txt` and `transport.txt` into `precomputeL` and `precomputeLT` for PRT shading. For the optional rotation task, enable environment lighting rotation in `WebGLRenderer.js` and pass the rotated `precomputeL` to the shader in real time. Required screenshots in `/images` are `PRT_Unshadowed_*.png` and `PRT_Shadowed_*.png`. Optional outputs are `PRT_InterRef_*.png` for offline inter-reflection and `PRT_Rotation_*.gif` for real-time rotation. Due 2021-05-04. Pitfall: mismatched SH band indexing/coefficient scaling, cubemap sampling errors, and forgetting to re-run offline precomputation after changing data.
- **Assignment 3 — Screen Space Ray Tracing:** In `ssrFragment.glsl`, implement direct lighting with shadows (`EvalDiffuse`, `EvalDirectionalLight`, simple shadow-map lookup), screen-space ray intersection for reflections, and indirect diffuse/specular lighting; optional bonus uses mipmaps to accelerate SSR. Check: rendered comparison screenshots; the first scene's mirror-like reflection is a useful sanity test. Due 2021-06-12. Pitfall: screen-space hits outside the viewport or behind surfaces, missing thickness checks, and reconstructing world position/normal inconsistently with the G-buffer pass.
- **Assignment 4 — Kulla-Conty BRDF:** In the offline `lut-gen` program, compute `E(μ)` and `Eavg` for the GGX/Smith/Schlick microfacet BRDF; in the real-time assignment, query the LUTs and implement the multiple-scattering compensation term `fms`. Check: LUT images, rendered materials at several roughness values, and energy compensation visible in the real-time scene. Due 2021-07-13. Pitfall: integration domains and sampling measures for `E(μ)`/`Eavg`, missing energy compensation at high roughness, and inconsistent roughness mapping between offline and runtime code.
- **Assignment 5 — Real-time ray-tracing denoising:** In `src/denoiser.cpp`, implement `Filter` with a joint bilateral kernel using color, normal, and plane-distance terms; implement `Reprojection` to map current pixels into the previous frame with object-ID and screen-bounds validity checks; implement `TemporalAccumulation` with alpha blending and a 7×7 mean/standard-deviation clamp; optional bonus adds À-Trous wavelet filtering. Check: EXR image sequences converted to videos showing noisy input, single-frame filtering, temporal accumulation, and the complete result, plus README. Due 2021-08-21. Pitfall: normal and plane-distance metrics are sensitive to unnormalized normals, reprojection equations must use the correct object transforms, and invalid history must set alpha to 1.
- **Final project (self-designed for independent learners):** The official page lists one final project, but no complete public brief was available on the checked pages. Independent learners can design a self-study extension—such as a small WebGL real-time renderer or a comparative study of two real-time techniques—with a short report, screenshots/video, and a clear label that it is not an official assignment.

### Self-Study Adaptation

Public PDFs, skeletons, and Bilibili lectures support completing Assignments 0–5. Without the closed SmartChair service there is no official grading; check each assignment with the requested output images or videos, compare feature variants (hard/PCF/PCSS, unshadowed/shadowed/inter-reflection, noisy/denoised), and measure runtime. A self-designed final project should state its scope and acceptance checks in advance.

## Weekly Self-Study Plan

The fifteen lectures are organized into ten weeks following the course topic order.

### Week 1: Overview and Assignment 0

- **Topic:** Real-time rendering overview; graphics pipeline, GLSL, rendering equation, and calculus review.
- **Practice:** Serve the WebGL framework locally and implement the optional Blinn-Phong warm-up.
- **Checkable output:** A browser render with a moving point light, GUI controls, and notes on shader compilation.

### Week 2: Real-time shadows and Assignment 1

- **Topic:** Shadow mapping, PCF, PCSS, VSSM, moment shadow maps, and SDF shadows.
- **Practice:** Implement shadow mapping, PCF, and PCSS in the fragment shader.
- **Checkable output:** Three screenshots (hard shadow, PCF edge, PCSS soft shadow) and a note on bias/penumbra parameters.

### Week 3: Environment lighting and Assignment 2

- **Topic:** Prefiltering, split-sum approximation, spherical harmonics, and precomputed radiance transfer.
- **Practice:** Run the WebGL PRT skeleton and inspect cubemap input and SH projection code.
- **Checkable output:** A working baseline scene and a list of the SH coefficient bands used by the precomputation.

### Week 4: Global illumination and PRT completion

- **Topic:** Reflective shadow maps, light propagation volumes, voxel cone tracing, and PRT inter-reflection.
- **Practice:** Implement offline SH precomputation and the WebGL PRT material, including shadowed transport.
- **Checkable output:** Precomputation logs. Required screenshots are `PRT_Unshadowed_*.png` and `PRT_Shadowed_*.png`. Optional outputs are `PRT_InterRef_*.png` and `PRT_Rotation_*.gif`.

### Week 5: Screen-space global illumination and Assignment 3

- **Topic:** SSAO, SSDO, SSR, and screen-space indirect lighting.
- **Practice:** Implement direct lighting, screen-space ray intersection, and indirect lighting in `ssrFragment.glsl`.
- **Checkable output:** Direct-light and indirect-light screenshots, with a reflection test scene and SSR performance note.

### Week 6: Physically based shading and Assignment 4

- **Topic:** Microfacet BRDFs, GGX, multiple-scattering energy loss, and Kulla-Conty approximation.
- **Practice:** Implement offline `E(μ)`/`Eavg` LUT generation and inspect the results.
- **Checkable output:** LUT images, a sanity plot of energy versus roughness, and a build log for `lut-gen`.

### Week 7: Advanced shading models

- **Topic:** Disney principled BRDF, linear transform cosine, NPR, and volumetric/scattering topics from the lectures.
- **Practice:** Add the runtime Kulla-Conty compensation term and compare several roughness values.
- **Checkable output:** Material comparison renders and a short note on where the compensation term changes the brightness.

### Week 8: Real-time ray tracing, part 1, and Assignment 5

- **Topic:** Backprojection, motion vectors, temporal accumulation, and real-time ray-tracing pipelines.
- **Practice:** Implement single-frame joint bilateral filtering and reprojection in the C++ denoiser.
- **Checkable output:** Filtered EXR frame comparisons and a reprojection validity log.

### Week 9: Denoising and Assignment 5 completion

- **Topic:** Joint bilateral filtering, SVGF, temporal reliability, and neural denoising.
- **Practice:** Implement temporal accumulation with clamping, then render the sequence to video.
- **Checkable output:** Noisy, filtered, temporal, and final result videos, plus a README describing completed parts.

### Week 10: Industrial techniques and review

- **Topic:** Anti-aliasing, supersampling, TAA/SMAA/DLSS, deferred/tiled shading, and engine techniques.
- **Practice:** Review all assignments, compare performance/quality trade-offs, and outline a self-designed final project.
- **Checkable output:** Final results folder, a self-study project plan with acceptance criteria, and a summary of real-time techniques.

## Course-Specific Pitfalls

- WebGL assignments need a local HTTP server and a browser with WebGL enabled; file URLs and stale cached shaders cause misleading failures.
- Shadow, PRT, and SSR assignments are visual algorithms: save intermediate outputs (shadow map, SH precompute, G-buffer, SSR hit mask) so parameter bugs can be separated from shader errors.
- Denoising combines spatial and temporal steps; test single-frame filtering, reprojection, and accumulation separately before combining them.
- The assignment handouts require deleting build/assets folders where specified and keeping a results folder plus README; follow the submission layout even for self-study archives.

## Course Resources

- **Course Website**: [GAMES202](https://sites.cs.ucsb.edu/~lingqi/teaching/games202.html) (checked 2026-12-21)
- **Course Videos**: [Bilibili](https://www.bilibili.com/video/BV1YK4y1T7yY)
- **Course Textbook**: Real-Time Rendering, 4th edition (optional reference; the course states there is no required textbook)
- **Course Assignments**: [5 Projects](http://games-cn.org/forums/topic/games202zuoyehuizong/) (BBS summary linking HW0–HW5 PDFs and skeletons; submission closed)
