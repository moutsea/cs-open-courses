# University of Helsinki: Full Stack open

## Descriptions

- Offered by: University of Helsinki
- Prerequisites: Good programming skills, basic knowledge of web programming and databases, and Git basics
- Programming Languages: JavaScript/HTML/CSS/NoSQL/SQL
- Difficulty: 🌟🌟
- Class Hour: Varying according to the learner

Helsinki's free Full Stack open spans Part 0–14 and covers React, Node.js, GraphQL, TypeScript, mobile, CI/CD, containers, SQL, and Next.js.

### Overview

Checked on 2026-12-22. The English site at fullstackopen.com/en/ is the continuously updated master version: there are no separate yearly editions, and each part is revised once or twice per year while submitted exercises remain valid. The current outline runs from Part 0 to Part 14. Recent 2026 changes include the new Part 14 on Next.js (added 2026-04-25), Expo updates in Part 10, esbuild and error-boundary material in Part 7, Zustand replacing Redux in Part 6, React Router moving into Part 5, Apollo Server 5 and Apollo Client 4 in Part 8, and migration of Parts 9 and 11–13 to the courses.mooc.fi platform in March 2026. Part 4 moved to Express 5 in August 2025.

The About page states that the course is free of charge, that a certificate is free, and that University of Helsinki ECTS credits are also free. It lists the course as worth 5–14 credits, with an associated project worth 1–10 credits, and says the content matches the university's Spring 2023 full-stack course. Part 0 gives a more granular breakdown: Parts 0–5 form a 5-credit core course (CSM141081), with grade and credit thresholds based on completed exercises (72 exercises for grade 1 through 116 for grade 5). Parts 6–14 are separate courses on MOOC.fi. The official guide lists one credit each for Parts 6–9 and 11–13 and two for Part 10. The optional project is offered through the Open University, with one credit estimated at about 17.5 hours of work and pass/fail grading.

Participants should already have good programming skills, basic web programming and database knowledge, and Git basics; previous JavaScript knowledge is not required. The course recommends reading one part at a time and completing the exercises before advancing, with each part taking roughly 15–20 hours on average. Exercises are submitted through GitHub and marked as done in the submission system, which uses a plagiarism detection system and requires a separate submission for each part. A free certificate can be downloaded from the submission system once enough exercises are complete. Official ECTS credits additionally require Open University enrollment and a 120-minute online exam covering Parts 1–5, which does not count toward the exercise grade. Part 0 says the same exam applies to 5–15 credits.

Authors are Matti Luukkainen for Parts 0–8 and 13, Terveystalo developers for Part 9, Kalle Ilves for Part 10, Smartly developers for Part 11, and Jami Kousa for Part 12; Houston Inc designed and audited the site. The material uses the Creative Commons BY-NC-SA 3.0 license. An official Chinese translation is linked from the site, though its text still reflects an older edition with fewer parts, so the English about and Part 0 pages should be checked for current credit rules.

## Study Plan

This twelve-week plan is a self-designed route through the public material from Part 0 to Part 14. It sets suggested pacing for self-study.

### Week 1: Web application foundations and React

- **Topic:** Part 0 fundamentals of web applications and Part 1 introduction to React.
- **Practice:** Complete the Part 0 orientation, then build React components with props, state, events, and conditional rendering for the Part 1 exercises.
- **Checkable output:** A working React app plus a list of completed exercises with local commit links.

### Week 2: Communicating with the server

- **Topic:** Part 2 promises, Fetch/axios, REST data, forms, and error handling.
- **Practice:** Build a notes-style single-page app that loads and updates data from a REST API, including loading and failure states.
- **Checkable output:** SPA connected to a public or local API with network-flow notes and error-path checks.

### Week 3: Node.js and Express backend

- **Topic:** Part 3 HTTP servers, Express routes, middleware, REST conventions, and deployment setup.
- **Practice:** Implement a REST API with create/read/update/delete routes, request logging, and configuration via environment variables.
- **Checkable output:** Running Express API with request examples and a deployment note.

### Week 4: Express testing and user administration

- **Topic:** Part 4 integration testing, async/await, validation, users, and token authentication.
- **Practice:** Write integration tests for the REST API, add user creation and login, and protect write routes with tokens.
- **Checkable output:** Passing backend test suite and authenticated request transcript.

### Week 5: Frontend testing and routing

- **Topic:** Part 5 React testing, component tests, React Router, and style libraries.
- **Practice:** Add React component tests, introduce routed views for the notes app, and move shared styling into the designated libraries.
- **Checkable output:** Frontend tests passing in watch mode plus a route map.

### Week 6: Advanced state management

- **Topic:** Part 6 state management with Zustand and asynchronous actions.
- **Practice:** Move shared state into a Zustand store, handle optimistic or deferred updates, and test the store behavior.
- **Checkable output:** Refactored state layer with before/after test results.

### Week 7: Custom hooks, esbuild, and error boundaries

- **Topic:** Part 7 custom hooks, build tooling with esbuild, error boundaries, and frontend-backend single-repository layout.
- **Practice:** Extract a custom hook, configure an esbuild build, and place error boundaries around risky UI branches.
- **Checkable output:** Single-repository build script, shared backend/frontend deployment setup, and error-state demonstration.

### Week 8: GraphQL

- **Topic:** Part 8 GraphQL servers, schemas, resolvers, Apollo Server and Client, queries, mutations, and subscriptions.
- **Practice:** Implement a small GraphQL API for books or notes and query it from the React client with Apollo.
- **Checkable output:** Schema, resolver tests, and client queries shown working with loading and error states.

### Week 9: TypeScript

- **Topic:** Part 9 TypeScript types, tooling, React with TypeScript, and typed Express endpoints.
- **Practice:** Migrate a small full-stack slice to TypeScript and fix strict type errors on both client and server.
- **Checkable output:** Clean typecheck output and a short list of types shared or duplicated across the stack.

### Week 10: React Native

- **Topic:** Part 10 React Native, Expo, navigation, and native UI patterns.
- **Practice:** Build a small Expo app that fetches and submits data to the existing API.
- **Checkable output:** Expo app running on a simulator or device with a manual test checklist.

### Week 11: CI/CD and containers

- **Topic:** Part 11 continuous integration and delivery, Part 12 containers, and deployment pipelines.
- **Practice:** Add GitHub Actions to run tests and builds, then containerize the backend or full app with a reproducible Dockerfile.
- **Checkable output:** Green CI run, built container image, and startup/health-check instructions.

### Week 12: Relational databases and Next.js

- **Topic:** Part 13 relational databases and Part 14 Next.js.
- **Practice:** Replace or extend the document store with a SQL database, then add a Next.js page or route that uses the same data layer.
- **Checkable output:** SQL schema, migration/seed script, working Next.js feature, and a final course review checklist.

## Projects and Practice

### Official course exercises

The core course covers Parts 0–5. Its submission system records completed exercises for certificates and credit.

- **Steps:** Read each part in order, build the example applications and exercise solutions, submit each part through GitHub and the submission system, and mark exercises completed one part at a time.
- **Completion check:** Parts 0–5 count exercises toward grade and credit (72 for grade 1 through 116 for grade 5, with asterisk exercises included); a free certificate appears in the submission system once the passing threshold is reached. ECTS credit also requires Open University enrollment and a passing 120-minute exam on Parts 1–5.
- **Pitfalls:** Exercises in Parts 1–4 marked with an asterisk count toward the grade but are not required to proceed; Part 5 has no such prerequisite split. You cannot add more exercises to a part after submitting it, and private repositories require adding mattiluukkainen as a collaborator. Plagiarism checks apply, so write solutions independently.

For Parts 6–14, each separate course on MOOC.fi explains its exercises, submissions, and credit.

- [Part 6 State Management](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-state-management)
- [Part 7 Extending the Core Course](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-extension)
- [Part 8 GraphQL](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-graphql)
- [Part 9 TypeScript](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-typescript)
- [Part 10 React Native](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-react-native)
- [Part 11 CI/CD](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-continuous-integration)
- [Part 12 Containers](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-containers)
- [Part 13 Relational Databases](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-relational-databases)
- [Part 14 Next.js](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs)

### Official Full stack project

An optional project is available through the Open University for 1–10 credits (Part 0 mentions 5, 7, or 10 credits); the application is implemented with React and/or Node, or as a React Native mobile app, and may be individual or group work.

- **Steps:** Scope an application, implement front end and backend, document features, track hours, and submit through the project page linked from Part 0.
- **Completion check:** Credits are based on documented hours (about 17.5 hours per credit) and the project is graded pass/fail.
- **Pitfalls:** The project is separate from the course exercises and requires Open University registration; keep the scope small enough to finish and document work sessions.

### Self-designed practice

- **Integrated capstone:** Build a full-stack app that uses React, Node/Express, GraphQL, TypeScript, SQL, a CI workflow, a container, and either a React Native client or a Next.js route. **Completion check:** reproducible local startup, backend and frontend tests, green CI, container health check, and a short architecture note. **Pitfalls:** integrating every technology at once obscures failures; add one layer per week and keep API contracts tested.

## Resources

- Course Website: <https://fullstackopen.com/en/>, <https://fullstackopen.com/zh/>
- Course Information: [About the course](https://fullstackopen.com/en/about), [Part 0 general information](https://fullstackopen.com/en/part0/general_info), [mooc.fi extension platform](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-extension)
- Textbooks: None; the online course material is the text.
- Assignments: refer to the course website; exercises are submitted through GitHub and the site's submission system.
- Community: [Discord group](https://study.cs.helsinki.fi/discord/join/fullstack/), [Telegram group](https://t.me/fullstackcourse/)

## Access

Checked on 2026-12-22. All course material, the submission system, the certificate, and the Discord discussion group are free and public. University of Helsinki ECTS credits are also free of charge but require Open University enrollment and a passing online exam; the certificate alone does not require Open University registration. There are no yearly editions, and the Chinese translation currently lags behind the English material.
