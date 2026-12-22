# GAMES101

## Course Introduction

- **University**: University of California, Santa Barbara (UCSB)
- **Prerequisites**: Linear algebra, calculus, algorithms and data structures, and C++.
- **Programming Language**: C++
- **Course Difficulty**: 🌟🌟🌟
- **Estimated Study Time**: 80 hours

### Overview

GAMES101 is a 22-lecture introduction to modern computer graphics with eight C++ assignments and a final project.

## Scope, Version, and Access

The course pages, BBS assignment archive, and public assignment PDFs were checked on 2026-12-21. GAMES101 ran in Spring 2020 with 22 lectures taught by Lingqi Yan at UC Santa Barbara; the lectures use Chinese delivery with English slides and started on February 11, 2020. The offering has ended.

The syllabus treats graphics as four pillars—rasterization imaging, geometric representation, light propagation, and animation and simulation—and deliberately avoids teaching a specific graphics API. The 22 lectures cover vectors and linear algebra, 2D and 3D transformations, rasterization and anti-aliasing, shading and texture mapping, curves and meshes, ray tracing and acceleration structures, radiometry and path tracing, materials, cameras, light fields, color, and mass-spring simulation.

Lecture videos are public on Bilibili and the GAMES site. The UCSB page and BBS archive list the English slides, schedule, and assignment materials. The BBS correction notice for Assignment 3 is still a historical reference. During verification, the UCSB Assignment 3 PDF and the Tsinghua cloud link for the revised starter returned HTTP 404, and the SmartChair link returned HTTP 500. The other assignment archives were downloadable at the time of the check. Official submission and grading are closed, and the original VirtualBox Ubuntu 18.04 environment is legacy software. The textbook is optional.

## Assignments, Environment, and Checks

Assignments are C++ programs built with CMake. The early rasterizer assignments use Eigen and OpenCV; the rope simulation needs OpenGL, FreeType, and RandR. The original setup document recommends a supplied Ubuntu 18.04 virtual machine and Visual Studio Code, while the later ray-tracing assignments use small self-contained CMake projects. The course provides eight programming assignments plus one final project; the optional Assignment 0 introduces transforms and the build workflow.

- **Assignment 0 — Setup and a 2D transformation (optional):** Use the provided virtual machine or a local C++ toolchain with CMake and Eigen. In homogeneous coordinates, rotate `(2, 1)` by 45° counterclockwise about the origin, then translate by `(1, 2)`. Build with CMake and run `./Transformation`. The result should be approximately `(1.70711, 4.12132)`. Pitfall: the 2020 virtual machine image is outdated; a local compiler and updated library packages are often easier than repairing the old image.
- **Assignment 1 — Rotation and projection:** Fill `get_model_matrix` with a rotation around the z-axis and `get_projection_matrix` with a perspective projection. Check: `./Rasterizer -r 20 image.png` draws the wireframe triangle at the expected orientation and position. Pitfall: the sign convention of `zNear`/`zFar` and the reversed depth convention can flip the image; verify the projection derivation rather than copying matrix entries.
- **Assignment 2 — Triangles and Z-buffering:** Implement `rasterize_triangle` and `insideTriangle`, interpolate depth, and maintain a depth buffer. The optional extension adds 2×2 supersampling. Check: `./Rasterizer` draws solid triangles with correct occlusion and no abnormal dark borders; the README and result image are included. Pitfall: depth is stored reversed and positive; supersampling requires a separate sample list with per-sample depth, not one depth per pixel.
- **Assignment 3 — Pipeline and shading:** Interpolate normals, colors, and texture coordinates in the rasterizer, then implement Blinn-Phong shading, texture shading, bump mapping, and displacement mapping in the original shader exercises. The official starter download was unavailable when checked. Check: render `normal.png`, `phong.png`, `texture.png`, `bump.png`, and `displacement.png` and compare them against the expected lighting and surface detail. Pitfall: bump and displacement mapping depend on tangent-space basis vectors and normalized normals; texture coordinates must be interpolated perspective-correctly.
- **Assignment 4 — Bézier curves:** Implement `recursive_bezier` with the de Casteljau algorithm and `bezier` to sample and draw the curve in OpenCV. Check: call both `naive_bezier` and the implementation; matching curves overlap as yellow pixels. The optional extension adds anti-aliasing. Pitfall: leaving `build`, `.vscode`, or the assignment PDF in the archive is penalized; include `README.md`, `CMakeLists.txt`, and result images.
- **Assignment 5 — Ray-triangle intersection:** Implement ray generation in `Renderer.cpp` and Möller–Trumbore intersection in `Triangle.hpp`. Check: `./RayTracing` produces the reference image with two spheres and a ground plane; include the result image and README. Pitfall: normalize ray directions, reject negative or zero hit distances, and validate barycentric coordinates with a tolerance.
- **Assignment 6 — Bounding volume hierarchy:** Implement `Bounds3::IntersectP` and `BVH::getIntersection`, carrying over the ray and triangle intersection code from Assignment 5. Check: `./RayTracing` matches the reference scene and renders faster than brute force; compare traversal time or intersection counts. The optional extension is surface area heuristic construction. Pitfall: handle equal entry/exit bounds, precomputed inverse directions, and direction-sign flags; remove build folders before submission.
- **Assignment 7 — Path tracing:** Implement `Scene.cpp::castRay` with uniform area-light sampling, BSDF evaluation, Russian roulette, and recursive indirect bounces on the Cornell box scene. Check: `./RayTracing` converges to a recognizable Cornell box; compare noise at different sample counts and keep the render time reasonable. Pitfall: missing cosine or light-PDF factors cause incorrect brightness, and uniform hemisphere sampling without enough samples is very noisy; the assignment notes long runtimes.
- **Assignment 8 — Mass-spring systems:** Implement the `Rope` constructor, Hooke's-law spring forces with semi-implicit Euler integration in `simulateEuler`, and position constraints with damping in `simulateVerlet`. Check: `./ropesim -s 32` shows a stable rope with the pinned nodes fixed and plausible stretching. Pitfall: spring force direction and sign errors make the rope explode; large step sizes destabilize explicit integration, while damping must be applied as specified.
- **Final project:** The archived 2020 `Final_Project.pdf` lists optional advanced rendering topics, including multiple importance sampling, with proposal and submission deadlines in April–May 2020. The original submission platform is closed. For self-study, extend the path tracer with a self-designed feature and clearly label the result as a self-study project rather than an official submission.

### Self-Study Adaptation

Use the public lectures, slides, BBS discussions, and available assignment archives. For Assignment 3, practise the shader techniques in your own rasterizer as a self-study exercise. SmartChair is closed, so official grading and certificates are unavailable. Where available, use the original result images and output files as checks. Keep a README for each task and treat the 2020 virtual machine as optional. The final project can be replaced by a self-designed renderer extension.

## Weekly Self-Study Plan

The twenty-two lectures are grouped into ten study weeks following the course order.

### Week 1: Overview, vectors, and setup

- **Topic:** Course overview, vectors, linear algebra, and the graphics pipeline.
- **Practice:** Watch the opening lectures and set up CMake and Eigen. In homogeneous coordinates, rotate `(2, 1)` by 45° counterclockwise about the origin, then translate by `(1, 2)`.
- **Checkable output:** Run `./Transformation` and verify that it returns approximately `(1.70711, 4.12132)`. Keep notes on the matrix multiplication order.

### Week 2: Transformations and Assignment 1

- **Topic:** 2D and 3D transformations, model/view/projection transforms, and viewport mapping.
- **Practice:** Implement the rotation and perspective projection matrices and run `./Rasterizer -r 20 image.png` for Assignment 1.
- **Checkable output:** `image.png` showing the wireframe triangle at the expected position, plus the derived matrix formulas.

### Week 3: Rasterization and Assignment 2

- **Topic:** Triangle rasterization, depth buffering, sampling, and anti-aliasing.
- **Practice:** Implement `insideTriangle` and `rasterize_triangle`, then test 2×2 supersampling.
- **Checkable output:** Rendered triangles with correct occlusion and an optional supersampled comparison.

### Week 4: Shading and Assignment 3

- **Topic:** Blinn-Phong shading, graphics pipeline stages, texture mapping, bump mapping, and displacement mapping.
- **Practice:** Practise attribute interpolation and the Assignment 3 shaders in your own rasterizer.
- **Checkable output:** `normal.png`, `phong.png`, `texture.png`, `bump.png`, `displacement.png`, and a README describing each mode.

### Week 5: Geometry and Assignment 4

- **Topic:** Implicit and explicit geometry, Bézier curves and surfaces, mesh processing, and shadow mapping.
- **Practice:** Implement de Casteljau's algorithm and compare the drawn curve with `naive_bezier`.
- **Checkable output:** An OpenCV window or saved image showing overlapping yellow curves, plus README and result images.

### Week 6: Ray tracing and Assignment 5

- **Topic:** Ray casting, ray-triangle intersection, Whitted-style shading, and scene traversal.
- **Practice:** Implement ray generation and Möller–Trumbore intersection.
- **Checkable output:** The two-sphere-and-ground render, README, and a small hand-checked intersection case.

### Week 7: Acceleration structures and Assignment 6

- **Topic:** Bounding volume hierarchies, spatial hierarchies, and ray-box intersection.
- **Practice:** Implement box intersection and BVH traversal, then compare runtime with brute force.
- **Checkable output:** A matching render plus before/after timing or intersection-count notes.

### Week 8: Radiometry and path tracing, Assignment 7

- **Topic:** Radiometry, rendering equation, Monte Carlo integration, and path tracing.
- **Practice:** Implement direct light sampling, indirect bounces, and Russian roulette in `castRay`.
- **Checkable output:** A Cornell box render, a low/high sample-count comparison, and a note on runtime.

### Week 9: Materials, light transport, and project work

- **Topic:** Advanced materials, cameras and lenses, light fields, color, and final-project topics.
- **Practice:** Review the archived final-project list, then prototype one advanced feature such as multiple importance sampling.
- **Checkable output:** A short proposal with a feature list, milestone dates, and a comparison render against Assignment 7.

### Week 10: Animation, simulation, and Assignment 8

- **Topic:** Animation principles, mass-spring systems, ODE integration, rigid bodies, and fluids.
- **Practice:** Implement the rope constructor, Euler simulation, and Verlet simulation, then test multiple solver steps.
- **Checkable output:** A stable rope animation, the required README, and notes comparing Euler and Verlet behavior.

## Course-Specific Pitfalls

- Matrix conventions and reversed depth signs appear in Assignments 1 and 2; derive every transform instead of copying coefficients.
- Rendering assignments 6 and 7 are sensitive to acceleration-structure edge cases and sampling factors; compare images and timings, not only compilation.
- Original submission rules penalize leftover build folders, missing README files, and missing result images; keep deliverable folders clean.
- The 2020 VirtualBox image and old library versions may not work on current systems; record any environment adaptation and keep it separate from the assignment logic.

## Course Resources

- **Course Websites**: [GAMES101](http://games-cn.org/intro-graphics/), [GAMES101](https://sites.cs.ucsb.edu/~lingqi/teaching/games101.html) (checked 2026-12-21)
- **Course Videos**: [Bilibili](https://www.bilibili.com/video/BV1X7411F744?p=1), [Official Site](http://games-cn.org/graphics-intro-ppt-video/)
- **Course Textbook**: Fundamentals of Computer Graphics (3rd edition or later; 4th edition used for lecture chapter references; optional)
- **Course Assignments**: [BBS archive (Assignment 3 starter unavailable)](http://games-cn.org/forums/topic/allhw/) (historical posts and available assignment files; submission closed)

## Resource Summary

The unofficial collection of study materials and homework implementations by @ysj1173886760 is available at [ysj1173886760/Learning: graphics/GAMES101 - GitHub](https://github.com/ysj1173886760/Learning/tree/master/graphics/GAMES101).
