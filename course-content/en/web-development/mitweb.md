# MIT Web Development Crash Course

## Descriptions

- Offered by: MIT
- Prerequisites: None required; designed for students with little or no web development experience
- Programming Languages: JavaScript/TypeScript, HTML/CSS, Node.js, MongoDB, SQL
- Difficulty: 🌟🌟🌟
- Class Hour: Varying according to the learner

MIT web.lab (6.9620, formerly 6.148) is a January IAP web class and competition: two weeks of lectures, then a team project judged for prizes.

### Overview

Checked on 2026-12-22. This page keeps the legacy title "MIT Web Development Crash Course"; the course is officially listed as web.lab (6.9620, formerly 6.148), a six-unit MIT IAP subject with an optional competition. The current official site is site.weblab.is. The older weblab.mit.edu address now redirects to weblab.is, whose root serves an unrelated link-shortcut application rather than course content, so site.weblab.is is the address to use.

The 2026 edition ran during IAP from January 5 to January 30. The first two weeks combined daily lectures and hands-on workshops on Git, HTML/CSS, JavaScript, React, APIs and promises, Node.js servers, MongoDB Atlas, UI and Figma, authentication, sockets, games, TypeScript, relational databases, containers and Docker, Tailwind, and deployment. The final two weeks were reserved for team project work with staff office hours. The official FAQ says the class is designed for students with little or no web development experience, uses a 6.9620 listing worth six MIT units, and expects successful teams to spend 40 or more hours on the final project. Most lectures are recorded and posted; the required in-person pieces are the Milestone 1 pitch and, for finalists, the closing ceremony. Eligibility covers MIT undergraduates and graduate students plus students from cross-registration programs such as Wellesley and Harvard, and at least one team member must be on campus during the final week to present to judges.

Teams of one to three members complete four milestones. In 2026, Milestone 0 (team and ten ideas) was due January 7, Milestone 1 was a pitch session on January 10–11 with two design mockups, Milestone 2 (minimum viable project) was due January 21 at 6 p.m., and Milestone 3 (final submission) was due January 28 at noon for competing teams or January 29 at 11:59 p.m. for credit-only teams. All four milestones are required for course credit and competition eligibility. Approximately 8–10 semifinalists are announced by 20:00 on January 28, the submission deadline for competing teams. Semifinalists give a live demo during judging on January 29. The awards ceremony runs 18:00–20:30 on January 29. The semifinalist luncheon takes place on January 30. Prizes in 2026 included $4,000, $3,000, $2,000, $1,000, and $500 placements plus special prizes.

The site publishes the schedule, FAQ, competition handbook, slides, and recordings, and the `weblab-class` GitHub organization hosts the Catbook workshop repository and a project skeleton. Competition rules require a dynamic, database-backed site with personalized user accounts, nontrivial content and front-end interaction, source hosted on GitHub through the course portal, support for Chrome or Firefox, original top-level design, and citations for all third-party code, data, and media.

## Study Plan

This eight-week sequence is a self-paced adaptation for independent learners; the official IAP schedule compresses the first four topic weeks into two lecture weeks and the project into the last two weeks.

### Week 1: Development setup, HTML/CSS, and JavaScript basics

- **Topic:** Git, terminal, VS Code, semantic HTML, CSS layout, Flexbox, and core JavaScript.
- **Practice:** Configure Node.js and Git, then build a static multi-page profile site with a navigation bar, flexible layout, and small JavaScript interactions.
- **Checkable output:** A Git repository with small commits, a responsive static site, and a browser checklist.

### Week 2: Advanced JavaScript and React

- **Topic:** Arrays, callbacks, promises, React components, props, state, hooks, and routing.
- **Practice:** Build a React “Catbook” feed with reusable post components, local state, and a form that adds a post.
- **Checkable output:** Running React app with component notes and interaction checks.

### Week 3: APIs, Node.js, and Express

- **Topic:** HTTP APIs, Fetch, async/await, Node.js modules, Express routes, and environment configuration.
- **Practice:** Implement an Express API for posts and users, connect the React client to it, and handle loading and failure states.
- **Checkable output:** Documented API endpoints and a front end consuming live data.

### Week 4: Databases, authentication, and deployment

- **Topic:** MongoDB Atlas, Mongoose models, sessions and authentication, sockets, TypeScript, relational databases, Docker, and deployment.
- **Practice:** Move data into MongoDB, add register/login/logout with session handling, and write a deployment checklist for a hosting platform.
- **Checkable output:** Database-backed app with authentication and a deployment smoke test.

### Week 5: Project definition and pitch

- **Topic:** Team formation, theme fit, problem framing, and interface sketching.
- **Practice:** Draft ten ideas, choose one, create two Figma or hand-drawn mockups, and rehearse a three-minute pitch with problem, users, and key features.
- **Checkable output:** Idea list, two designs, and a pitch outline with feedback notes.

### Week 6: Architecture and skeleton

- **Topic:** Repository setup, data modeling, API contracts, and testing strategy.
- **Practice:** Clone the public skeleton into a new design, define schemas and endpoints, and list automated and manual checks for each core flow.
- **Checkable output:** Project README, schema diagram, API contract, and test plan.

### Week 7: Minimum viable product

- **Topic:** Core feature implementation, login, dynamic content, database integration, and risk review.
- **Practice:** Implement the login system, one database-driven dynamic view, and the primary feature; list remaining features, browser target, and technical risks.
- **Checkable output:** Deployed MVP with a working account flow and a risk list.

### Week 8: Testing, polish, and final demo

- **Topic:** Integration testing, security basics, accessibility, citations, and final presentation.
- **Practice:** Run end-to-end checks, test error and empty states, audit third-party assets for citations, and record a live demo.
- **Checkable output:** Final deployed site, README with sources, test notes, and demo script.

## Projects and Practice

### Official milestones and competition (2026)

- **Milestone 0: Team and ten ideas:** **Steps:** form a team of one to three eligible members, register on the portal, brainstorm ten ideas that fit the year's theme, and submit the form. **Completion check:** submitted team and idea list by January 7 at 11:59 p.m. **Pitfalls:** check eligibility and team size before forming a team; all milestones are required for credit.
- **Milestone 1: Project pitch:** **Steps:** choose one idea, create at least two detailed designs in Figma or another tool, sign up for a 10-minute slot on January 10 or 11, and present for three minutes. **Completion check:** presentation covers team, theme and problem, key features, and two designs; staff give feedback rather than a score. **Pitfalls:** missing the scheduled in-person pitch requires arranging a make-up through Piazza; do not wait until coding starts to define the user problem.
- **Milestone 2: Minimum viable product:** **Steps:** deliver a login system, dynamic content, a database actually powering the site, and the most important feature; answer the five technology, browser, feature, and risk questions. **Completion check:** submitted by January 21 at 6 p.m. with the required minimum features working. **Pitfalls:** a mock database or static pages do not satisfy the requirement; choose Cloud or local development, but document the technology stack and remaining risks.
- **Milestone 3: Final submission and judging:** **Steps:** submit the site by January 28 at noon for competing teams or January 29 at 11:59 p.m. for credit-only teams; semifinalists prepare a 5-minute presentation with a live demo for January 29. **Completion check:** the submitted site must load and login must work without errors; semifinalists present for judges and finalists attend the closing ceremony. **Pitfalls:** a broken link, login, or crash eliminates a team from semifinal judging; avoid changes while judging; every team must cite all third-party code, data, and media in the README.

Competition rules also forbid starting development before January 5 at 11 a.m., require a dynamic database-backed site with personalized accounts, require hosting source on GitHub through the portal, and require original high-level design. Teams must support Chrome or Firefox and comply with MIT integrity policies; past winners above the published prize threshold may be ineligible.

### Self-designed practice

- **Independent web.lab project:** External learners can follow the public lectures and build a four-week project using the `weblab-class` Catbook and skeleton repositories, adapting the four milestones with a small team. **Completion check:** a deployed database-backed application with login, dynamic user-specific content, one nontrivial front-end interaction, tests, and a README citing all assets. **Pitfalls:** this independent track carries no MIT credit, prize eligibility, or official judging; do not reuse non-public prior code; budget extra time for deployment and authentication because there is no staff office hours.

## Resources

- Course Website: <https://site.weblab.is/>, [2026 schedule](https://site.weblab.is/schedule), [Info and FAQ](https://site.weblab.is/info), [2026 competition information](https://site.weblab.is/competition_info_2026.pdf), [MIT Independent Activities Period](https://elo.mit.edu/iap/)
- Lecture Videos: [MIT Web Lab on YouTube](https://www.youtube.com/@mitweblab); slides and recordings are linked from the schedule and info pages.
- Textbooks: None; no textbook, with workshop slides and online guides provided instead.
- Assignments: [2026 schedule with homework and milestone links](https://site.weblab.is/schedule), [weblab-class GitHub organization](https://github.com/weblab-class) for Catbook and skeleton templates.

## Access

Checked on 2026-12-22. Public: the site.weblab.is course pages, schedule, info and FAQ, 2026 competition handbook, lecture slides and YouTube recordings, and the weblab-class GitHub repositories. Most lectures are recorded and the class is designed for beginners. Restricted: MIT registration for 6.9620 credit, competition eligibility (MIT students and cross-registered students, with at least one member on campus in the final week), portal, Piazza, Panopto and Zoom links, the in-person Milestone 1 pitch, and finalist events. The legacy weblab.mit.edu domain and the weblab.is root currently redirect to an unrelated link-shortcut app, not the course site.
