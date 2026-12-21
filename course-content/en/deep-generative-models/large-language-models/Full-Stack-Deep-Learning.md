# Full Stack Deep Learning: LLM Bootcamp

## Course Overview

- University: Full Stack Deep Learning (UC Berkeley PhD alumni team)
- Prerequisites: Python programming experience; experience with machine learning, frontend, or backend development is helpful
- Programming Language: Python
- Course Difficulty: 🌟🌟🌟🌟
- Estimated Study Hours: 60+ hours

### Overview

Full Stack Deep Learning's free LLM Bootcamp (2023) and 2022 course cover prompts, retrieval, LLMOps, evaluation, deployment, and ML operations.

### Scope, Version, and Access

Checked 2026-12-21. The LLM Bootcamp is the Spring 2023 (April 2023) two-day in-person program in San Francisco; its recorded lectures and materials are free and clearly noted as recorded when tools and model capabilities were different. The instructors are Charles Frye, Sergey Karayev, and Josh Tobin, a team of UC Berkeley PhD alumni with industry experience. The broader Deep Learning Course page hosts the free FSDL 2022 lectures, labs, and links to 2021, 2020, 2019, and 2018 iterations. The site header also lists newer "Working with AI Agents" material from The Full Stack, which is separate from this guide.

Public recordings, slides, and labs are free to use with no account. Self-study comes without grading or a certificate. The original 2022 cohort required registration and offered a certificate of completion. Independent learners may contact the team at admin@fullstackdeeplearning.com for material questions.

### Course Content

The LLM Bootcamp covers launching an LLM app in one hour, LLM foundations, prompt engineering ("Learn to Spell"), augmented language models, the askFSDL project walkthrough, UX for language interfaces, LLMOps, and what comes next. Guest sessions cover training a model, agents, and a fireside discussion; the session list includes Reza Shabani on training your own LLM and Harrison Chase on agents. The FSDL 2022 course adds the wider ML lifecycle: course vision and when to use ML, development infrastructure and tooling, troubleshooting and testing, data management, deployment, continual learning, foundation models, ML teams and project management, and ethics, with labs on experiment management, testing, data labeling, web deployment, and model monitoring.

### Assignments and Projects

In the 2022 synchronous course, [teams of five](https://fullstackdeeplearning.com/course/2022/announcement/#how-do-the-projects-work) spent four weeks building an ML application. Course staff reviewed the proposal and final project, and the project was graded on completion. The [2022 schedule](https://fullstackdeeplearning.com/course/2022/) lists September 5 for group proposals and October 10 for the final showcase and submission deadline.

The 2023 LLM Bootcamp offers the askFSDL walkthrough as a guided example. Independent learners can use it and the 2022 labs to prepare for a self-designed capstone.

- **Steps and output:** Pick a narrow application, write a one-page specification with users and success metrics, build a small retrieval or tool-using pipeline, create an evaluation set, and deploy a working demo with a short model or system card.
- **Check:** Run the evaluation set before and after each change, measure latency and cost per request, verify error and empty-result handling, and record exact prompts, model versions, and data sources. Confirm that secrets are not committed and that failures are visible in logs.
- **Pitfall:** Tutorial demos often hide evaluation, retries, and failure UX. Copying a prompt without measuring it on your own data produces brittle applications; relying on a model's confidence instead of logs and evals makes debugging guesswork. Because the 2023 bootcamp content predates many current models and tools, verify API and library behavior against current documentation rather than assuming old interfaces still work.

### Weekly Self-Study Plan

This eight-week plan combines the April 2023 LLM Bootcamp with selected FSDL 2022 material as self-study, not an official syllabus.

#### Week 1: LLM app in one hour and foundations

- **Topic:** LLM Bootcamp launch talk, LLM foundations, model and API selection, and the modern application stack.
- **Practice:** Build a minimal question-answering app from a public API or local model and record latency and token cost.
- **Checkable output:** Running demo, request log, and a note comparing two models on cost, latency, and quality.

#### Week 2: Prompt engineering

- **Topic:** Prompting patterns, decomposition, few-shot examples, structured output, and prompt evaluation.
- **Practice:** Create ten test inputs with expected properties and compare three prompt variants.
- **Checkable output:** Prompt evaluation table with pass rates and documented failure modes.

#### Week 3: Augmented language models and agents

- **Topic:** Retrieval, tool use, chains, agents, and safety boundaries for external actions.
- **Practice:** Add a retrieval or calculator tool to the Week 1 app and log each tool call.
- **Checkable output:** Tool trace, evaluation results with and without the tool, and an action-safety checklist.

#### Week 4: askFSDL walkthrough and UX

- **Topic:** The askFSDL project walkthrough, language-interface UX, streaming feedback, error states, and user expectations.
- **Practice:** Redesign the app's input and output flow for clarity, include citations or confidence cues, and test with one user.
- **Checkable output:** Before/after interface notes, user feedback summary, and screenshot or recording.

#### Week 5: LLMOps and reliability

- **Topic:** Deployment, monitoring, logging, caching, rate limits, cost controls, and evaluation in production.
- **Practice:** Add structured logging, basic tracing, a timeout, and a regression test to the project.
- **Checkable output:** Log sample, dashboard or metric summary, and a failure runbook.

#### Week 6: Data, infrastructure, and testing

- **Topic:** FSDL 2022 development infrastructure, data management, labeling, troubleshooting, and testing.
- **Practice:** Version a small labeled evaluation dataset and write tests for preprocessing and model outputs.
- **Checkable output:** Data card, test suite results, and a short data-quality report.

#### Week 7: Deployment, monitoring, and continual learning

- **Topic:** FSDL 2022 deployment, web serving, monitoring, model drift, and continual improvement loops.
- **Practice:** Deploy the app locally or to a small sandbox, run a load check, and simulate a drift or bad-input case.
- **Checkable output:** Deployment URL or local run instructions, load-test numbers, and an incident log.

#### Week 8: Capstone and responsible deployment

- **Topic:** Foundation models, ML teams and project management, ethics, and final project review.
- **Practice:** Finalize the self-designed capstone, complete an evaluation report, and write a short model card with limitations.
- **Checkable output:** Reproducible repository, evaluation summary, model card, and a demo walkthrough labelled as self-study.

## Course Resources

- Course Website: <https://fullstackdeeplearning.com/course/>
- LLM Bootcamp: <https://fullstackdeeplearning.com/llm-bootcamp/>
- Course Materials: Lecture recordings, slides, and project material are linked from the official site
