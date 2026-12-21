# USTC Computer Graphics

## Descriptions

- Offered by: USTC
- Prerequisites: Calculus, Linear Algebra, C/C++ Programming, Data Structures
- Programming Languages: C/C++
- Difficulty: 🌟🌟🌟
- Class Hour: 100 hours

### Overview

USTC Computer Graphics (00106501) covers geometry processing, simulation, rendering, shaders, and image processing through nine C++ assignments.

## Scope, Version, and Access

The course archive, official homework repository, and linked recordings were checked on 2026-12-21. USTC Computer Graphics (course code 00106501) was offered in Spring 2020 by Prof. Liu Ligang of the School of Mathematical Sciences at the University of Science and Technology of China, with the Graphics and Geometric Computing Laboratory. The archived page lists 3 credits, 24 lectures plus a supplementary lecture, and a semester running from February 17 to May 20, 2020.

The syllabus combines C++ object-oriented and image programming with geometry processing, physical simulation, realistic rendering, shaders, and GPU programming. Unlike a rendering-only introduction, it spends substantial time on mesh parameterization, discrete differential geometry, digital geometry processing, mass-spring and finite-element simulation, and fluid simulation, alongside rasterization, the OpenGL pipeline, texture mapping, ray tracing, and path tracing. Grading is 50% homework, 20% final project, and 30% a closed-book final exam.

The course page and its slides, homework instructions, and project gallery are public. Recordings are public on Bilibili, and the lecture materials are shared through a `rec.ustc.edu.cn` link that the page says requires no account or password, though it suggests retrying or switching browsers if access fails. The [Ubpa/USTC_CG repository](https://github.com/Ubpa/USTC_CG) publishes all nine homeworks, the C++ warm-up, starter frameworks, documents, and reference samples; students originally worked in private forks and submitted through SmartChair, which is closed. The original UEngine framework is no longer maintained and may fail to compile or run; the official page recommends the newer Utopia framework used in GAMES102 as a replacement for self-study. The archived textbook is a reference only: E. Angel, Interactive Computer Graphics — A top-down approach using OpenGL™, 6th ed., 2011 (Chinese translation of the 5th edition, 2012), while the course emphasizes research papers. The official page also credits course materials from Lingqi Yan, Tong Weihua, and Ren Ng.

## Assignments, Environment, and Checks

The homework sequence uses C++ with CMake (the repository documents Visual Studio 2019 and CMake 3.16.3), Qt for the first mini-drawing tool, OpenCV and Eigen for image and geometry assignments, Tetgen for tetrahedral meshes, Taichi for the simulation assignment, and OpenGL/C++ for the shader and path-tracing assignments. Each assignment supplies documents, a project skeleton, and—after review—sample code. Submission in 2020 required a clean source archive plus a lab report, with optional demo videos for animation or rendering tasks. The repository's own checks are the primary verification: build the project, run the supplied scene or program, compare output images or animations, and explain results in the report.

- **HW0 — C++ warm-up:** Complete seven small exercises covering classes, constructors/destructors, operator overloading, pointers, dynamic memory, templates, STL containers, and static/dynamic libraries, with CMake and Visual Studio debugging. Check: the project builds and each exercise passes its checks; compare with the provided samples only after attempting the exercise. Pitfall: skipping the warm-up makes later framework debugging much harder.
- **HW1 — MiniDraw:** Build a Qt drawing program that supports lines, ellipses, rectangles, polygons, and freehand strokes, with one class per figure type inheriting from a common base class. Check: draw with the mouse in the running GUI, verify each figure type and inheritance/polymorphism, and submit code plus report. Pitfall: duplicating drawing logic per figure instead of using a common interface.
- **HW2 — Image Warping:** Implement inverse distance-weighted interpolation and radial basis function interpolation to warp images. Check: run both methods on the provided images, save results, and discuss interpolation artifacts in the report. Pitfall: unstable RBF solves and incorrect control-point mapping.
- **HW3 — Poisson Image Editing:** Implement polygon scanline rasterization and Poisson image editing, solving the large sparse linear system with Eigen and loading/writing images with OpenCV. The optional extension supports interactive dragging using matrix pre-factorization. Check: a seamless blended image with a clean edit mask and a report explaining the boundary conditions. Pitfall: wrong sparse-matrix assembly or mask boundary handling produces obvious seams or singular systems.
- **HW4 — Minimal surface and mesh parameterization:** Load OBJ meshes, find boundaries of open triangle meshes, solve for a minimal surface with fixed boundary, and map a mesh boundary to a convex planar polygon for parameterization, using Eigen sparse solvers. Check: display the 3D result and 2D parameterization, inspect boundary preservation and distortion in the report. Pitfall: mishandling boundary vertices and singular linear systems.
- **HW5 — ARAP and ASAP parameterization:** Implement as-similar-as-possible and as-rigid-as-possible parameterization with SVD, and compare Floater, ASAP, and ARAP results. Check: saved parameterizations and distortion comparisons in the report. Pitfall: local rotation updates that do not converge and inconsistent boundary constraints.
- **HW6 — Mass-spring simulation:** Implement implicit Euler integration and acceleration for a mass-spring model, using Tetgen for tetrahedralization. Check: submit code, report, and a simulation video showing stable deformation. Pitfall: explicit integration instability, incorrect sparse matrix assembly, and missing damping or constraints.
- **HW7 — Taichi simulation:** Use Taichi to design simulation scenes, explore a parameter space (for example, Young's modulus E on snow), and extend the model or algorithm (for example, water impacting an elastic body); rendering with tools such as Houdini or Blender is optional. Check: reproducible scene code, parameter comparison results, and a report or video. Pitfall: only running the default scene without analyzing parameter effects or documenting the model.
- **HW8 — Shaders:** Implement normal mapping and displacement mapping, use the displacement map for simple denoising in the vertex shader, and optionally add point-light shadows. Check: shader source, rendered screenshots, and a report; inspect tangent-space transforms, displaced geometry, and normals. Pitfall: wrong tangent basis, not updating normals after displacement, and inconsistent texture coordinate conventions.
- **HW9 — Path tracing:** Implement a path tracer with environment-map importance sampling, then build a scene through code or JSON and render it. Check: rendered image, code, report, and optional demo video; verify convergence and explain the sampling strategy. Pitfall: wrong PDF weights, insufficient samples, and long runtimes without a render-time budget.
- **Final project:** An open-ended project presented in the archived project showcase; the 2020 deadline was May 17. Check: project proposal, source code, report, and demo or rendered results. For self-study, design an equivalent project and document acceptance criteria; UEngine compatibility may require using the recommended GAMES102 Utopia framework.

### Self-Study Adaptation

All nine homework specifications, frameworks, and sample references are public, and the Bilibili recordings cover the lectures. Since the 2020 SmartChair submission, exam, and grading are closed, self-study should be checked locally: build each assignment, save the required output image, parameterization, or simulation video, and write a report with equations and results. If UEngine does not build, use the official recommendation of Utopia/GAMES102 or reimplement the assignment in a current C++/OpenGL setup, labelling any framework change as a self-study adaptation.

## Weekly Self-Study Plan

The 24 lectures are grouped into ten weeks following the archived schedule.

### Week 1: Introduction, C++, and drawing

- **Topic:** Course introduction, C++/OOP basics, architecture abstraction, image basics, and image processing.
- **Practice:** Complete HW0 exercises and start HW1 MiniDraw with Qt.
- **Checkable output:** A compiling CMake project, HW0 exercise record, and a MiniDraw window drawing at least one figure.

### Week 2: Rasterization, fitting, and Poisson editing

- **Topic:** Planar rasterization, curve fitting, barycentric coordinates, and Poisson image editing.
- **Practice:** Implement scanline rasterization for HW3 and solve a small Poisson edit.
- **Checkable output:** Rasterized polygon mask, blended image, and report section on sparse matrix setup.

### Week 3: Sampling and image warping

- **Topic:** Discrete sampling, triangulation, mesh programming, and image warping methods.
- **Practice:** Implement IDW and RBF warps from HW2 and compare artifacts.
- **Checkable output:** Before/after warped images for both methods and a comparison note.

### Week 4: Mesh parameterization and minimal surfaces

- **Topic:** Differential coordinates, Laplacian coordinates, mesh parameterization, and minimal surfaces.
- **Practice:** Implement HW4 boundary finding and sparse solves for minimal surface and parameterization.
- **Checkable output:** 3D minimal-surface mesh, 2D parameterization, and boundary check.

### Week 5: Differential geometry and ARAP

- **Topic:** Discrete differential geometry, digital geometry processing, and local-global parameterization.
- **Practice:** Implement ASAP/ARAP from HW5 with SVD and compare with Floater parameterization.
- **Checkable output:** Parameterization comparison table and distortion figures.

### Week 6: Animation and mass-spring systems

- **Topic:** Computer animation, simulation overview, and mass-spring systems.
- **Practice:** Implement implicit Euler mass-spring simulation for HW6.
- **Checkable output:** Stable simulation clip and report on time step, damping, and solver choices.

### Week 7: FEM, fluids, and Taichi

- **Topic:** Finite-element simulation, fluid simulation, other simulation methods, and Taichi.
- **Practice:** Complete HW7 with at least one parameter sweep or extended model in Taichi.
- **Checkable output:** Reproducible Taichi scene, parameter comparison chart, and report/video.

### Week 8: Rendering pipeline, OpenGL, and texturing

- **Topic:** Rendering pipeline, OpenGL, shading, texture mapping, normal/bump/displacement mapping, and shadows.
- **Practice:** Implement HW8 normal and displacement maps with optional point-light shadow.
- **Checkable output:** Shader source, rendered screenshots for each mapping mode, and report.

### Week 9: Shaders, rendering equation, and ray tracing

- **Topic:** Programmable pipeline, GPU shader programming, rendering equation, and ray tracing.
- **Practice:** Finish HW8 and set up the HW9 ray-tracing framework.
- **Checkable output:** Shader demo plus a ray-traced test image with timing notes.

### Week 10: Path tracing, transforms, modeling, and project

- **Topic:** Path tracing, radiosity, transformations, quaternions, multi-view geometry, 3D modeling, CAD, and course summary.
- **Practice:** Complete HW9 importance sampling and path tracing, then finish the self-designed final project.
- **Checkable output:** Final path-traced render, project code/report/demo, and a checklist covering all nine assignments.

## Course-Specific Pitfalls

- The assignment chain builds C++ and numerical-linear-algebra skills; skipping HW0 or Eigen sparse solves makes HW3–HW6 difficult to debug.
- Geometry assignments hinge on boundary detection, mesh topology, and matrix conditioning; validate small meshes and report distortion or residual errors.
- Simulation assignments need stability analysis, not only a video: check time step, damping, and energy or volume behavior.
- UEngine is old; if it fails to build, record the failure and use the recommended Utopia framework or a current OpenGL setup rather than silently changing assignment requirements.

## Course Resources

- Course Website: http://staff.ustc.edu.cn/~lgliu/Courses/ComputerGraphics_2020_spring-summer/default.htm
- Recordings: https://www.bilibili.com/video/BV1iT4y1o7oM/
- Textbooks: E. Angel, Interactive Computer Graphics — A top-down approach using OpenGL™, 6th ed., 2011. (This course does not prescribe a single textbook, and focuses on cutting-edge academic papers; the listed book is for reference only.)
- Assignments: http://staff.ustc.edu.cn/~lgliu/Courses/ComputerGraphics_2020_spring-summer/default.htm, [Ubpa/USTC_CG](https://github.com/Ubpa/USTC_CG), 9 homework assignments and 1 project
