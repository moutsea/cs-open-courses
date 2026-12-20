# Git

## Description

Git is a distributed version control system for source history, branches, and collaboration; learn its data model before advanced commands.

## Why Git

Git is a distributed version control system created by Linus Torvalds in 2005 to manage the Linux kernel source code. By default, a clone includes the full history available from the source repository. A shallow clone, for example with `--depth 1`, limits the history to the requested depth. Commits, branches, and merges can be done locally and synchronized later.

Git's data model is compact and well designed, but commands that rewrite or discard history can lose work when used without understanding them. Novice users benefit from learning how commits, branches, the index, and the working tree relate before relying on graphical clients or advanced commands.

## How to learn Git

A suggested order:

1. Read the [Missing Semester version control lecture](https://missing.csail.mit.edu/2020/version-control/) or watch the [尚硅谷 Git video course](https://www.bilibili.com/video/BV1vy4y1s7k6) for a Chinese walkthrough.
2. Read chapters 1–5 of the open-source book [Pro Git](https://git-scm.com/book/en/v2).
3. Practice branching and merging interactively with [Learn Git Branching](https://learngitbranching.js.org/).
4. After understanding the basics, practice in real repositories and read [How to Write a Git Commit Message](https://chris.beams.io/git-commit) for commit hygiene.
5. To learn the internals, implement a small Git with [Write a Git from scratch](https://wyag.thb.lt/).
6. For further from-scratch projects (editors, virtual machines, containers, TCP, and more), see [build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) and [project-based-learning](https://github.com/practical-tutorials/project-based-learning).

Practical checkpoints and pitfalls:

- Practice in a scratch repository: stage a file, commit, create and switch branches, merge, and inspect history with `git log --oneline --graph`.
- A backup branch only preserves committed history. Before running `git reset --hard` or `git clean -fd`, check `git status` and save uncommitted changes and untracked files outside the repository. Preview what `git clean -fd` would remove with `git clean -nd` before running the cleanup. Before `git push --force`, keep a backup branch or a remote copy of the history being replaced.
- New learners should avoid starting with complex rebases; understand the working tree, staging area, and repository first.

*Resource check: 2026-12-21*
