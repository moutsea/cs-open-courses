# UC Berkeley CS294/194-196: Large Language Model Agents

## Course Overview

- University: University of California, Berkeley
- Prerequisites: Students are strongly encouraged to have experience with machine learning and deep learning, for example CS182, CS188, and CS189
- Programming Language: Python
- Course Difficulty: 🌟🌟🌟
- Estimated Study Hours: 100 hours

### Overview

Berkeley's Fall 2024 course treats LLM agents as systems: reasoning, tools, RAG, code generation, robotics, evaluation, safety, and multi-agent work.

### Scope, Version, and Access

Checked 2026-12-21. The public site is the Fall 2024 edition, led by Dawn Song with guest co-instructor Xinyun Chen (Research Scientist, Google DeepMind); graduate student instructors are Alex Pan and Sehoon Kim, and readers are Tara Pande and Ashwin Dara. Lectures meet Mondays, 3:00-5:00pm PT in Latimer 120. Lecture topics cover reasoning, planning and tool use, agent infrastructure, retrieval-augmented generation, code generation and data science, multimodal and robotic agents, evaluation and benchmarking, privacy, safety and ethics, human-agent interaction, personalization, alignment, and multi-agent collaboration. Most sessions are guest lectures by researchers and practitioners working directly on the topic, including speakers from Google DeepMind, OpenAI, AutoGen-AI, LlamaIndex, Google, Databricks, CMU, ServiceNow, Meta AI, NVIDIA, Stanford, and Anthropic.

The course site and slides are public. The Original Recording links in the schedule open bCourses and require a Berkeley login. The Edited Video links are public, and the edited videos and MOOC materials are collected at <https://llmagents-learning.org/f24>. The MOOC Coursework page is also public for self-study, including Lab 1 instructions and code plus the archived quizzes. Enrollment is through CalCentral: class number 32306 for CS194-196 and 32304 for CS294-196, with a waitlist and signup form when needed. Questions go through Edstem rather than email to staff or TAs. Public MOOC materials do not provide access to official Berkeley course submissions, staff feedback, or grades, which are reserved for enrolled students.

### Course Content

The Fall 2024 schedule runs from September 9 to December 2, with no class on November 11. Sessions cover LLM reasoning, a brief history and overview of LLM agents, agentic AI frameworks and AutoGen, a multimodal knowledge assistant with LlamaIndex, enterprise trends and RAG evaluation, compound AI systems and DSPy, agents for software development, enterprise workflow agents, neural and symbolic decision making, generalist robotics with Project GR00T, open-source and science in the era of foundation models, measuring agent capability and responsible scaling, and building safe and trustworthy AI agents. Students write weekly reading summaries due Sunday at 11:59pm before the Monday lecture on Gradescope.

### Assignments and Projects

This is a variable-unit course from one to four units. All enrolled students attend lectures in person and complete weekly reading summaries related to the course content. One-unit students also submit an article summarizing one lecture. Students taking more than one unit submit a lab assignment and a project instead of the article. The two-unit project includes a written report that may be a survey in an LLM-related area. The three-unit project requires an implementation component that programmatically interacts with LLMs, and the four-unit project requires a substantial implementation with potential for real-world impact or intellectual contribution.

The grade breakdown is: for one unit, participation 40%, reading summaries and Q/A 10%, quizzes 10%, article 40%; for two units, participation 16%, reading summaries 4%, quizzes 4%, lab 16%, and project 60%; for three or four units, participation 8%, reading summaries 2%, quizzes 2%, lab 8%, and project 80%. The project components are proposal 10%, milestone 1 10%, milestone 2 10%, presentation 15%, report 15%, and implementation 20% for three- and four-unit students.

- **Steps and output:** Form a project group September 9-16, submit a proposal September 22-30, complete labs October 1-15, hit milestone 1 on October 19-25 and milestone 2 on October 29-November 20, and submit the final presentation and report by December 17. For a two-unit project, submit a proposal, complete both milestones, give a final presentation, and submit a written report. The report may be a survey of an LLM-related topic. Three- and four-unit projects also require working code that interacts with LLMs and an evaluation.
- **Check:** The project should state the agent problem, describe the system architecture and tool or retrieval loop, evaluate on concrete tasks or benchmarks, and report failure modes, safety risks, and limitations. Implementation projects must include runnable code and evidence of LLM interaction, not only screenshots or prose.
- **Pitfall:** Use the public MOOC as a starting point for an independent agent lab. Write the rubric before selecting test cases, keep the evaluation set reproducible, and log tool calls and errors. A few favorable traces say little about overall behavior, so distinguish recorded outcomes from hypotheses. In the Berkeley course, submit reading summaries before each lecture and follow the CalCentral or waitlist enrollment process.

### Weekly Self-Study Plan

This eight-week sequence follows the Fall 2024 lecture topics as a self-study plan, not the official Berkeley calendar.

#### Week 1: LLM reasoning foundations

- **Topic:** Chain-of-thought prompting, self-correction limits, premise order, and reasoning benchmarks.
- **Practice:** Ask a model to answer a small reasoning set, critique and revise each initial answer, and retain both versions. Compare the revisions with self-consistency voting.
- **Checkable output:** Accuracy table with prompts and model settings that retains the initial and revised answers, and checks whether each revision corrected an error or introduced errors.

#### Week 2: Agent history and tool-use basics

- **Topic:** ReAct, WebShop, agent history, and the difference between a model call and an agent loop.
- **Practice:** Implement a minimal ReAct loop with one search or calculator tool and a stopping rule.
- **Checkable output:** Trajectory log, task success rate on ten tasks, and a diagram of the loop.

#### Week 3: Agent frameworks and multi-agent systems

- **Topic:** AutoGen, StateFlow, multi-agent conversation, and framework trade-offs.
- **Practice:** Build a two-role agent workflow and compare it with a single-agent baseline on the same task.
- **Checkable output:** Success and cost comparison table with message traces.

#### Week 4: RAG and compound AI systems

- **Topic:** Retrieval-augmented generation, grounding, DSPy-style optimization, and system evaluation.
- **Practice:** Add retrieval to an agent and test unsupported-question handling.
- **Checkable output:** Retrieval recall, answer faithfulness notes, and a failure taxonomy.

#### Week 5: Code and software agents

- **Topic:** SWE-agent, OpenHands, agent-computer interfaces, and software engineering benchmarks.
- **Practice:** Run a coding agent on a small bug with tests and record its commands, diff, and final test result.
- **Checkable output:** Reviewed patch, test log, and notes on environment and permission controls.

#### Week 6: Enterprise and web agents

- **Topic:** WorkArena, TapeAgents, enterprise workflow automation, and web interaction safety.
- **Practice:** Build a scripted or agentic browser task on a safe local mock page and log every action.
- **Checkable output:** Action trace, task completion result, and a guardrail checklist for irreversible actions.

#### Week 7: Robotics, reasoning, and decision making

- **Topic:** Voyager, Project GR00T, embodied agents, planning with search, and neural-symbolic systems.
- **Practice:** Simulate a grid-world planning task where an LLM proposes actions and a verifier checks constraints.
- **Checkable output:** Success rate, constraint violation count, and a short analysis of planner failures.

#### Week 8: Safety, evaluation, and final project

- **Topic:** Agent capability measurement, responsible scaling, privacy, red teaming, and trustworthy agents.
- **Practice:** Red-team the agent from earlier weeks, write a final evaluation report, and present a self-study project.
- **Checkable output:** Safety report with severity ratings, reproducible evaluation suite, and project presentation.

## Course Resources

- Course Website: <https://rdi.berkeley.edu/llm-agents/f24>
- Lecture Videos and MOOC Materials: <https://llmagents-learning.org/f24>
- Course Listing and Format: <https://rdi.berkeley.edu/llm-agents/f24>
