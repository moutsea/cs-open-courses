# GAMES103

## Course Introduction

- **University**: Style3D / Ohio State University (OSU)
- **Prerequisites**: Linear algebra, calculus, programming (C/C++/C#/JavaScript), and basic graphics knowledge; college physics is helpful for mechanics.
- **Programming Language**: C#
- **Course Difficulty**: 🌟🌟🌟🌟
- **Estimated Study Time**: 50 hours

### Overview

GAMES103 introduces physics-based computer animation through rigid bodies, cloth, finite-element elasticity, and fluid simulation in Unity.

## Scope, Version, and Access

The official course page, slides list, homework pages, and lab PDFs were checked on 2026-12-21. GAMES103 is the 2021 physics-based animation course by Huamin Wang (Ohio State University and Style3D). It ran for 12 lectures from November 2021 into January 2022 and is archived as a completed offering.

The syllabus has four main areas: rigid body simulation; particle systems, springs, constraints, and cloth; finite-element elastic bodies; and fluid simulation. The opening lectures review vector, matrix, and tensor calculus. Rather than teaching one commercial physics engine, the course explains the algorithms behind simulation engines and their trade-offs.

The course page, lecture list, Bilibili recordings, official homework pages, lab PDFs, and Unity packages are public. The course PPT collection is hosted on Aliyun Drive and may require an account. The original SmartChair/CES-Alpha submission system is closed, so the 2021 deadlines are historical. An unofficial repository maintained by @indevn collects notes, slides, reading materials, homework requirements, and reference implementations; it is a study aid rather than an official submission channel.

## Labs, Environment, and Checks

The four labs use Unity and C# starter packages. The rule in every lab is to implement the simulation solver rather than calling Unity's built-in physics engine; basic Unity arithmetic is allowed, with attention to its limited matrix and quaternion operations. Each lab is submitted as a Unity package together with the scene and scripts, and the original grading is closed.

- **Lab 1 — Angry Bunny (rigid body dynamics):** Implement the rigid body update in the supplied script without Unity's built-in physics engine: update position and orientation by Leapfrog integration, apply gravity with linear and angular velocity decay, average the colliding mesh vertices against the floor, and apply an impulse-based collision response; add the side wall collision. The bonus task implements shape matching with the supplied polar decomposition. Check: launch with `L`, reset with `R`, and verify that the bunny flies, spins, collides with floor and wall without sinking through, and returns to its start. Pitfall: using temporary state variables instead of modifying `transform` directly, keeping the quaternion integration consistent, and not letting the average contact point ignore multiple colliding vertices. Deadline in the archive: December 6, 2021.
- **Lab 2 — Cloth Simulation (mass-spring and PBD):** Choose the implicit cloth solver or position-based dynamics; implementing both earns extra credit. The starter resizes a 21×21 = 441-vertex cloth, pins vertices 0 and 20, stores edge lengths, and places a movable sphere with radius 2.7. The implicit route applies damping, predicts positions, computes the gradient with spring and gravity forces, performs 32 diagonal-Hessian update iterations (with optional Chebyshev acceleration), and resolves sphere collisions. The PBD route updates particles, then applies Jacobi strain limiting and sphere collisions. Check: drag the sphere through the cloth and confirm stable deformation without explosions or pinned vertices moving. Pitfall: ignoring pinned vertices, using the wrong edge-length or force sign, and forgetting that only one approach is required for completion. Deadline in the archive: December 20, 2021.
- **Lab 3 — Bouncy House (finite-element elasticity):** Simulate a tetrahedral house mesh with the St. Venant–Kirchhoff material under explicit integration. The starter calls the update ten times per frame. Build the reference edge matrix and inverse `invDm`, assemble gravity and floor friction, compute deformation gradient `F`, Green strain `G = 0.5(FᵀF − identity matrix)`, second Piola–Kirchhoff stress `S = 2s₁G + s₀ tr(G) × identity matrix`, and the four vertex forces; add Laplacian smoothing of velocities for stability. The bonus task computes stress through matrix invariants and the supplied SVD. Check: the house falls, bounces, and deforms without exploding; record a stable simulation clip and note the damping and smoothing settings. Pitfall: explicit tetrahedral simulation is sensitive to time step and stiffness, and Laplacian smoothing must be applied to velocities rather than positions. Deadline in the archive: January 3, 2022.
- **Lab 4 — Pool Ripples (shallow-water simulation):** Load grid heights, add a volume-conserving random water drop on `R`, run the shallow-wave update eight times per frame with damping 0.996, rate 0.005, and Neumann boundaries, then recalculate mesh normals. For one-way coupling, identify grid columns under the two movable blocks, solve the masked Laplacian Poisson equation `Av = b` with the supplied conjugate-gradient solver, scale the resulting virtual pressure `v` down, then use its discrete Laplacian to correct the water surface heights. The bonus task adds rigid-body forces and torques for two-way coupling, which requires handling rotated blocks with bounding boxes or raycasting. Check: ripples propagate across the pool, total water volume stays constant, and moving blocks displace the surface. Pitfall: forgetting to subtract the added volume, solving outside the solvable region, and ignoring the Neumann boundary condition. Deadline in the archive: January 17, 2022.

### Self-Study Adaptation

All four official lab packages and PDFs remain public, but the 2021 submission and grading service is closed. Independent learners can run the Unity scenes and evaluate the same observable criteria: pinned vertices stay fixed, contact does not penetrate, simulations remain stable over several seconds, and the recorded demo shows the requested interaction. If Unity is unavailable, reimplementing the solver equations in C++ or Python is possible, but should be labelled as a self-designed adaptation rather than an official lab submission.

## Weekly Self-Study Plan

The twelve lectures are grouped into ten weeks that match the lab sequence.

### Week 1: Introduction and mathematical background

- **Topic:** Physics-based animation overview; vectors, matrices, and tensor calculus.
- **Practice:** Review the math background and set up Unity with the Lab 1 package.
- **Checkable output:** A running empty simulation scene and a formula sheet for derivatives and matrix operations.

### Week 2: Rigid body dynamics

- **Topic:** Rigid body state, inertia, forces, torques, and time integration.
- **Practice:** Implement position/orientation updates and gravity with decay in the Lab 1 script.
- **Checkable output:** A launched bunny with plausible translational and rotational motion before contact.

### Week 3: Rigid body contacts and Lab 1

- **Topic:** Collision detection, contact averaging, impulse response, and friction; shape matching.
- **Practice:** Finish floor and wall collisions for Lab 1 and compare contact behavior with different damping values.
- **Checkable output:** A recorded demo and a short table of launch/penetration observations.

### Week 4: Mass-spring systems

- **Topic:** Spring forces, Hooke's law, implicit integration, and stability.
- **Practice:** Set up the 21×21 cloth, implement forces, and test the implicit solver on a small step.
- **Checkable output:** A cloth that settles under gravity without exploding and a record of iteration counts.

### Week 5: Constrained approaches and Lab 2

- **Topic:** PBD, projective dynamics, strain limiting, and sphere collision.
- **Practice:** Complete one Lab 2 approach and optionally implement the second.
- **Checkable output:** A draggable sphere deforming the cloth without moving pinned vertices, plus a demo clip.

### Week 6: Collision handling

- **Topic:** Broad-phase and narrow-phase collision detection, contact constraints, and friction.
- **Practice:** Add a collider to a simple particle scene and measure whether collisions remain stable.
- **Checkable output:** A scene with reproducible contact tests and a list of maximum penetration values.

### Week 7: Finite element method and Lab 3

- **Topic:** Tetrahedral meshes, St. Venant–Kirchhoff elasticity, edge matrices, and elastic forces.
- **Practice:** Implement `invDm`, deformation gradient, strain, stress, and vertex forces for the house.
- **Checkable output:** A falling house with finite vertex positions and a recorded stable simulation clip.

### Week 8: FEM stability and soft bodies

- **Topic:** Explicit integration limits, Laplacian velocity smoothing, and hyperelastic alternatives.
- **Practice:** Tune damping and smoothing, then test the SVD-based stress bonus.
- **Checkable output:** A stability table comparing settings and a short note on energy behavior.

### Week 9: Surface waves and Lab 4

- **Topic:** Shallow-water grids, Neumann boundaries, volume conservation, and conjugate-gradient coupling.
- **Practice:** Implement drop insertion and ripple updates, then blocks-to-water coupling.
- **Checkable output:** A pool demo with moving blocks and a volume-conservation check.

### Week 10: Fluids, particles, and review

- **Topic:** Eulerian incompressible fluids, SPH, position-based fluids, and course synthesis.
- **Practice:** Survey the last lectures, document all four labs, and record final demos.
- **Checkable output:** Four demo clips or screenshots, lab checklists, and a summary of solver trade-offs.

## Course-Specific Pitfalls

- These labs ask for the solver itself, not a Unity physics component; verify that forces, impulses, and constraints are implemented in the supplied scripts.
- Explicit integration methods in Labs 1, 3, and 4 can diverge abruptly when parameters are wrong; inspect positions and energies frame by frame rather than judging only one screenshot.
- Many failures come from omitting pinned vertices, volume conservation, or boundary conditions; assert these invariants in small test scenes before tuning visuals.
- Unity packages contain scene and script files; export the complete package and check that the project opens in a clean Unity project.

## Course Resources

- **Course Website**: [GAMES103](http://games-cn.org/games103/), [Course slides and videos](https://games-cn.org/games103-slides/), [Homework site](http://games103.games-cn.org/) (checked 2026-12-21)
- **Course Videos**: [Bilibili](https://www.bilibili.com/video/BV12Q4y1S73g)
- **Reference Materials**: [Course PPT](https://www.aliyundrive.com/s/YGuzfDCzw4n/folder/61824d985307bbf3920044b4afd48abb633441f6) (Aliyun Drive link may require an account)
- **Course Assignments**: Four assignments (Lab 1 Angry Bunny, Lab 2 Cloth Simulation, Lab 3 Bouncy House, Lab 4 Pool Ripples); official lab pages and packages are listed on the [Homework site](http://games103.games-cn.org/), with an unofficial mirror at [GAMES103 HW](https://github.com/indevn/GAMES103/tree/main/HW) (submission closed)

## Resource Summary

All resources and homework requirements collected by @indevn are maintained at [GAMES103 Unofficial](https://github.com/indevn/GAMES103). Detailed implementation articles are also available on Zhihu for reference.
