# GNU Make

## Description

GNU Make reads Makefile rules to rebuild only targets affected by source changes, a foundation for building multi-file C and C++ projects.

## Why GNU Make

A single-file C program can be built with one `gcc` command, but a project spanning many `.c` files and subdirectories needs a repeatable way to compile and link every part. Editing one semicolon in a large project should not trigger a full rebuild. GNU Make reads a `Makefile` that describes targets, prerequisites, and recipes, then rebuilds only targets whose prerequisites changed. That dependency model underlies most C/C++ build workflows.

## How to learn GNU Make

The guide [How to Write a Makefile](https://seisman.github.io/how-to-write-makefile/overview.html) explains the syntax and common patterns in a practical order. GNU Make is quick to start but takes practice to use well: read real `Makefile`s from open-source projects, keep each rule explicit, and build a template suited to the project rather than copying rules blindly.

Practical checkpoints and pitfalls:

- Write a `Makefile` for two source files, build once, then modify one source file and verify that only the affected object file is recompiled.
- Recipe lines must be indented with a tab character, not spaces. Declare targets such as `clean` that do not produce a file as `.PHONY`.
- Missing header dependencies leave stale object files behind. Compiler-generated dependency files such as `-MMD -MP` and a dry run with `make -n` help inspect how rules are resolved.

*Resource check: 2026-12-21*
