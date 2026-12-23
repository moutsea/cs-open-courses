# Coursera: Nand2Tetris

## Descriptions

- Offered by: Hebrew University of Jerusalem
- Prerequisites: Part I has no prerequisites. Part II requires programming skills at the level of an introductory college computer science course.
- Programming Languages: Chosen by the course taker
- Difficulty: 🌟🌟🌟
- Class Hour: 40 hours

Nand2Tetris builds a complete computer from NAND gates to a Jack compiler and operating system across 12 official projects in two parts.

### Overview

Checked on 2026-12-21. The official nand2tetris.org course page lists 12 projects split into Part I (hardware: Projects 1-6, Boolean logic through assembler) and Part II (software: Projects 7-12, virtual machine, high-level language, compiler, and operating system). Coursera hosts the two matching courses, Nand2Tetris I and II; the free Nand2Tetris Software Suite provides the hardware simulator, CPU emulator, VM emulator, assembler, compiler, and OS tools under `nand2tetris/tools` with project folders under `nand2tetris/projects`. The site supplies `.hdl`, `.tst`, and `.cmp` files so each chip can be checked locally. Part I has no prerequisites. Part II requires programming skills at the level of an introductory college computer science course. Coursera access requires an account and platform access terms vary by session. The Chinese textbook scan link below is the one preserved from the upstream cs-self-learning entry.

## Study Plan

### Week 1: Boolean logic (Project 1)

- **Topic:** NAND gates, NOT/AND/OR/XOR/MUX, multi-bit gates, and hardware-simulator workflow.
- **Practice:** Implement the Project 1 `.hdl` chips using only NAND and previously built gates; run the supplied `.tst` scripts.
- **Checkable output:** All Project 1 chip tests green in the hardware simulator, with a short note on any built-in chip that hid a missing file.

### Week 2: Boolean arithmetic and memory (Projects 2-3)

- **Topic:** Half/full adders, 16-bit ALU, D flip-flop, registers, RAM, and counters.
- **Practice:** Build the ALU and sequential chips, test clocked behavior, and predict outputs before simulation.
- **Checkable output:** Passing Project 2 and 3 test scripts plus a timing table showing register state across clock cycles.

### Week 3: Machine language and assembler (Projects 4 and 6)

- **Topic:** Hack machine language, A/C instructions, symbols, and two-pass assembly.
- **Practice:** Hand-assemble short programs, then implement an assembler that translates `.asm` files into binary `.hack` files.
- **Checkable output:** In [Project 6](https://www.nand2tetris.org/project06), use the supplied Assembler to generate reference `.hack` files from the seven supplied `.asm` programs. Run your own assembler on the same inputs and compare each output with its reference, including programs with and without symbols.

### Week 4: Computer architecture (Project 5)

- **Topic:** CPU datapath, instruction decoding, registers, memory map, and screen/keyboard I/O.
- **Practice:** In [Project 5](https://www.nand2tetris.org/project05), test `Memory.hdl` and `CPU.hdl` separately with the supplied scripts before wiring the Computer chip. Use the Hardware Simulator to load `Computer.hdl` and run the supplied whole-computer tests.
- **Checkable output:** Memory and CPU unit tests pass. The results for `Add.hack`, `Max.hack`, and `Rect.hack` all match their respective `.cmp` files.

### Week 5: Virtual machine I (Project 7)

- **Topic:** Stack arithmetic, memory segments, push/pop translation, and VM emulator.
- **Practice:** Implement an VM translator for arithmetic and memory commands; test on supplied `.vm` programs.
- **Checkable output:** Use the VM Emulator to run the supplied `.vm` programs. In the CPU Emulator, test the translated `.asm` with the supplied `.tst` scripts and verify the results against the `.cmp` files.

### Week 6: Virtual machine II (Project 8)

- **Topic:** Program flow, function calls, stack frames, and return handling.
- **Practice:** Extend the translator for labels, goto, if-goto, call, function, and return; trace a recursive call on paper.
- **Checkable output:** Fibonacci and nested-call test programs produce the expected stack frames and return values.

### Week 7: High-level language and compiler I (Projects 9-10)

- **Topic:** Jack language syntax, recursive-descent parsing, XML tokenizer, and syntax analyzer.
- **Practice:** For [Project 9](https://www.nand2tetris.org/project09), build a Jack application of your choice, compile it with the supplied Jack compiler, and run it in the VM Emulator. For Project 10, write the tokenizer and parser and compare their XML output with the supplied reference files.
- **Checkable output:** The Project 9 application behaves as intended in the VM Emulator. All Project 10 parser tests match the `.xml` comparison outputs for classes containing arrays, expressions, and methods.

### Week 8: Compiler II and operating system (Projects 11-12)

- **Topic:** Code generation for expressions, control flow, subroutines, and a small OS (Math, String, Array, Memory, Screen, Keyboard, Output, Sys).
- **Practice:** Generate VM code for Jack programs and implement the OS classes. For [Project 12](https://www.nand2tetris.org/project12), copy the eight implemented OS `.jack` files into `projects/11/Pong`, compile the directory, then run Pong in the VM Emulator.
- **Checkable output:** Individual OS class tests pass, and Pong runs correctly with the compiled OS classes.

## Projects and Practice

All 12 projects are official and have public specifications on nand2tetris.org. The supplied files and checks depend on the project. Use its specification to find the starter files, test programs, and comparisons where provided.

- **Part I, Hardware (Projects 1-6):** Steps: read the project page and book chapter, implement each chip/tool in the supplied skeleton, run the hardware simulator/CPU emulator tests, and record failures. Check: every `.tst`/`.cmp` comparison succeeds and clocked chips behave correctly. Pitfalls: leaving built-in chip names in place so the simulator silently substitutes its own implementation, forgetting that sequential chips need a clock, and not checking multi-bit bit-widths. For the assembler, check symbol resolution and numeric constants.
- **Part II, Software (Projects 7-12):** Steps: build the VM translator incrementally, test arithmetic before branching/calls, build the Project 9 Jack application, then implement the compiler and OS classes one by one. Verify the supplied VM and OS tests. Compile `projects/11/Pong` with the implemented OS classes and run it in the VM Emulator for the final integration check. Pitfalls: wrong stack-pointer updates, missing `return` stack cleanup, confusing static/local/argument segments, mismatched label scopes, and not testing OS functions with edge cases (negative numbers, division by zero, memory exhaustion).

## Course Resources

- Course Website: [Nand2Tetris I](https://www.coursera.org/learn/build-a-computer), [Nand2Tetris II](https://www.coursera.org/learn/nand2tetris2), [nand2tetris.org projects](https://www.nand2tetris.org/course)
- Recordings: Refer to course website
- Textbook: [The Elements of Computing Systems: Building a Modern Computer from First Principles (CN-zh version)][book]
- Assignments: 12 projects to construct a computer, refer to the course website for more details

[book]: https://github.com/PKUFlyingPig/NandToTetris/blob/master/%5B%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%B3%BB%E7%BB%9F%E8%A6%81%E7%B4%A0%EF%BC%9A%E4%BB%8E%E9%9B%B6%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E7%8E%B0%E4%BB%A3%E8%AE%A1%E7%AE%97%E6%9C%BA%5D.(%E5%B0%BC%E8%90%A8).%E5%91%A8%E7%BB%B4.%E6%89%AB%E6%8F%8F%E7%89%88.pdf

## Personal Resources

The materials and assignments prepared by @PKUFlyingPig are maintained in [PKUFlyingPig/NandToTetris - GitHub](https://github.com/PKUFlyingPig/NandToTetris).
