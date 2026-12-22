# MIT: The Missing Semester of Your CS Education

## Descriptions

- Offered by: MIT
- Prerequisites: None
- Programming Languages: Shell
- Difficulty: 🌟🌟
- Class Hour: 10 hours

MIT's Missing Semester teaches the command-line, editor, Git, debugging, and shipping skills that computer science classes often leave out.

### Overview

Resource check: 2026-12-21. The current offering is the 2026 edition, taught during MIT's Independent Activities Period from January 12 to January 23, 2026. It has nine lectures: Course Overview and the Shell, Command-line Environment, Development Environment and Tools, Debugging and Profiling, Version Control and Git, Packaging and Shipping Code, Agentic Coding, Beyond the Code, and Code Quality. The 2020 edition and its recordings remain online as an archive. The official site publishes lecture notes and exercises for each 2026 lecture, and the 2026 and 2020 YouTube playlists are linked from the course pages. No official solutions are published for the exercises; learners are expected to experiment and discuss questions on the OSSU Discord or by email.

Access checked 2026-12-21: all 2026 lecture notes, exercises, and video recordings are freely available on the official site and YouTube under CC BY-NC-SA. There is no credit, grade, or certificate, and no assigned textbook. The official site lists the community Chinese translation, which was not vetted by MIT. The Bilibili subtitle collections are community resources collected by this site. See Course Resources in the [Chinese version](/zh/course/programming-introduction/MIT-Missing-Semester) for links to both.

## Weekly Self-Study Plan

This nine-week plan follows the 2026 lecture sequence. Because the course is designed as a short IAP class, each week pairs one lecture with its official exercise set and a small verifiable artifact.

### Week 1: Course Overview and the Shell

- **Topic:** What the shell is, navigating the filesystem, command arguments, globs, and the Unix tool ecosystem.
- **Practice:** Complete the Course Overview + Introduction to the Shell exercises: verify `$SHELL`, run `ls -l /`, experiment with globs and `find`, and practice reading a large file with context controls.
- **Checkable output:** A shell transcript showing the correct Unix shell, annotated output of `ls -l /`, and a small test directory with glob and `find` results.

### Week 2: Command-line Environment

- **Topic:** Arguments, streams, environment variables, return codes, signals, and shell scripting conventions.
- **Practice:** Complete the Command-line Environment exercises: construct the requested `ls` flags, write `marco` and `polo` functions, and write a retry script that captures standard output and error until a failing command exposes its bug.
- **Checkable output:** A sourced `marco.sh` that returns to the saved directory from anywhere, a one-line `ls` command meeting all four requirements, and a retry script that reports the failed run and attempt count.

### Week 3: Development Environment and Tools

- **Topic:** Modal editing with Vim, language servers and code intelligence, AI-powered development tools, and IDE extensions.
- **Practice:** Complete the Development Environment and Tools exercises: enable Vim mode where practical, try a VimGolf challenge, configure a language server for a real project, and install one useful IDE extension.
- **Checkable output:** A working jump-to-definition check for a library dependency, a saved VimGolf result, and a short note on the language-server and extension configuration.

### Week 4: Debugging and Profiling

- **Topic:** Print and logging debugging, interactive debuggers, record-replay debugging, system-call tracing, profiling, and network debugging.
- **Practice:** Complete the Debugging and Profiling exercises: fix the supplied merge-sort bug with a debugger, use `rr` to locate the out-of-bounds corruption in the C example, and profile or trace one program.
- **Checkable output:** Corrected merge sort with the test vector passing, an `rr` trace identifying the corrupting loop, and a profiling or `strace` report with one concrete finding.

### Week 5: Version Control and Git

- **Topic:** Git's data model, snapshots and commits, staging, branching and merging, remotes, undo, and advanced Git features.
- **Practice:** Complete the Version Control and Git exercises: explore the class repository history, use `git log` and `git blame` to answer the supplied questions, test `git stash`, and configure a `git graph` alias and global ignore file.
- **Checkable output:** The three history answers with commands, a stash/pop experiment log, the `~/.gitconfig` alias, and a working `git graph` output.

### Week 6: Packaging and Shipping Code

- **Topic:** Dependencies and environments, artifacts, releases and versioning, reproducibility, virtual machines, containers, configuration, services, orchestration, and publishing.
- **Practice:** Complete the Packaging and Shipping Code exercises: diff the environment before and after activating a virtual environment, build a Python package with `pyproject.toml` and a lockfile, and containerize an application with a Dockerfile and `docker-compose.yml` including Redis.
- **Checkable output:** A `printenv` diff showing the virtual-environment change, an installable package with lockfile, and a working `docker compose` service pair with a verified response.

### Week 7: Agentic Coding

- **Topic:** How coding agents and language models work, privacy, use cases, advanced agents, and safety practices.
- **Practice:** Complete the Agentic Coding exercises: perform one small programming task by hand, with autocomplete, with inline chat, and with an agent; navigate an unfamiliar codebase with an agent; and create an `AGENTS.md`, skill, and subagent for one tool.
- **Checkable output:** A four-way comparison table, a codebase navigation report with file references, and a working instruction file plus skill and subagent configuration tested on one task.

### Week 8: Beyond the Code

- **Topic:** Writing for maintainers, comments, collaboration and reviewing, education, AI etiquette, and clear communication.
- **Practice:** Complete the Beyond the Code exercises: audit comment types in a well-known project, compare a good and a weak commit message, compare three READMEs, evaluate a real issue, and write a minimal reproducible example for a bug.
- **Checkable output:** A comment audit with examples, a rewritten commit message using the Problem → Solution → Implications structure, a README comparison, and a minimal reproduction with expected and actual behavior.

### Week 9: Code Quality

- **Topic:** Formatting, linting, testing, code coverage, pre-commit hooks, continuous integration, command runners, and regular expressions.
- **Practice:** Complete the Code Quality exercises: configure a formatter, linter, and pre-commit hooks; write a unit test and generate a coverage report; set up CI that catches a deliberate failure; and practice the regex search-and-replace exercise.
- **Checkable output:** A project where pre-commit runs cleanly, a coverage report with a new passing test, a CI run that fails on an injected lint or test error and passes after the fix, and the regex replacement result.

## Exercises and Practice

The 2026 lecture pages contain the official exercise sets; MIT does not publish official solutions, so the checkable output column is the practical way to verify completion. The 2020 archive remains useful for topics not covered in 2026, such as data wrangling, security and cryptography, and potpourri, but those topics are outside the 2026 sequence.

### Suggested Self-Study Project (Not Official)

Build a small command-line utility that reads and transforms a file, then add unit tests, a formatter and linter, pre-commit hooks, a CI workflow, a `pyproject.toml` or equivalent package file, and a Dockerfile that runs it. This is a self-designed integration project, not an official Missing Semester project; the course has no graded project.

## Course Resources

- Course Website: [2026 current edition](https://missing.csail.mit.edu/), [2020 archive](https://missing.csail.mit.edu/2020/)
- Course Videos: [2026 lecture playlist](https://www.youtube.com/playlist?list=PLyzOVJj3bHQunmnnTXrNbZnBaCA-ieK4L), [2020 public playlist](https://www.youtube.com/playlist?list=PLyzOVJj3bHQuloKGG59rS43e29ro7I57J)
- Course Notes and Exercises: [2026 lectures](https://missing.csail.mit.edu/2026/)
- Textbook: No textbook required
- Assignments: exercises are embedded in each [2026 lecture page](https://missing.csail.mit.edu/2026/)

<!-- AUTO-COURSE-UPDATES:START -->
## Latest Course Updates

- **2026-07-21** — Update the course website to the current, non-year-specific Missing Semester site.
  - Source: [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/commit/81d874ee0fb37b2289839847026ba7651f3725d5)
  - [Course Website](https://missing.csail.mit.edu)
  <!-- feed-entry:39e98e5220e7573d -->
<!-- AUTO-COURSE-UPDATES:END -->
