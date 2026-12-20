# CMake

## Description

CMake is a cross-platform build-system generator that reads CMakeLists.txt and produces native build files; learn Makefile basics before using it.

## Why CMake

CMake is a cross-platform build-system generator for C and C++ projects (and other languages). Rather than compiling source files itself, it reads a `CMakeLists.txt` project description and generates native build files for Make, Ninja, Visual Studio, Xcode, and other tools. It also provides testing and packaging support through CTest and CPack.

Learning GNU Make and the `Makefile` format first is strongly recommended. CMake's configure step sits above a lower-level build tool; understanding targets, prerequisites, and incremental builds makes the generator model easier to follow.

## How to learn CMake

`CMakeLists.txt` is more abstract than a `Makefile`, and IDE features that generate it (for example, Visual Studio and CLion) do not remove the need to understand project declarations, targets, include paths, and build options. Start with the [Official CMake Tutorial](https://cmake.org/cmake/help/latest/guide/tutorial/index.html). Chinese-speaking learners can also use [this one-hour video tutorial](https://www.bilibili.com/video/BV14h41187FZ) from the IPADS group at SJTU.

Practical checkpoints and pitfalls:

- Configure a minimal project out of source with `cmake -S . -B build`, build it with `cmake --build build`, and confirm that generated files land under `build`.
- Inspect the source files and compile options attached to each target, change one option, and verify that only affected targets are rebuilt.
- Cached variables in an old build directory can override new settings, and in-source build artifacts can confuse a later configure. Check the generator and cache, then remove the build directory before configuring again when results do not match the `CMakeLists.txt`.

*Resource check: 2026-12-21*
