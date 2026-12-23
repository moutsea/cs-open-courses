# Digital Design and Computer Architecture

## Descriptions

- Offered by: ETH Zurich
- Prerequisites: ETH lists no formal prerequisites. The upstream catalogue recommends CS50 or an equivalent course and basic C.
- Programming Languages: C, Verilog, MIPS, LC3
- Difficulty: 🌟🌟🌟
- Class Hour: 100 hours

ETH Zurich's DDCA course builds a MIPS processor from transistors and Verilog through nine FPGA labs using a Basys 3 board and Vivado.

### Overview

Checked on 2026-12-23. The Spring 2026 public edition (227-0003-10V) was taught by Onur Mutlu and Mohammad Sadrosadati; lectures, readings, optional homeworks, labs, extra assignments, exams, and technical docs are public on the course wiki, while lab submissions and forums are on Moodle. The official start page lists no formal prerequisites, though the upstream catalogue recommends CS50-level preparation and basic C. The nine labs are held in person in pairs and cover circuits, Verilog, finite-state machines, ALU design and testing, assembly, full-system integration, and MIPS performance using Basys 3 FPGA boards and [Vivado](https://www.amd.com/en/products/software/adaptive-socs-and-fpgas/vivado.html). Spring 2023 and Spring 2020 archives remain available.

## Study Plan

### Week 1: Number systems, logic gates, and Verilog

- **Topic:** Binary/hex arithmetic, Boolean algebra, combinational gates, and basic Verilog modules.
- **Practice:** Implement basic gates and a 2-to-1 mux in Verilog and test them with a testbench or waveform simulation.
- **Checkable output:** A testbench output showing every truth-table row and a short note on bit-width mistakes found.

### Week 2: Combinational building blocks and circuit drawing

- **Topic:** Adders, comparators, decoders, multiplexers, and schematic capture.
- **Practice:** Complete Lab 1 and Lab 3 style exercises: draw a basic circuit, map it to an FPGA, and write Verilog for combinational blocks.
- **Checkable output:** Simulated schematics/Verilog modules passing the provided test vectors, with timing/area observations.

### Week 3: Sequential logic and finite-state machines

- **Topic:** Latches, flip-flops, clocks, setup/hold intuition, and FSM design.
- **Practice:** Design a small FSM controller, encode its state table, and verify transitions on the Basys 3 board or simulator.
- **Checkable output:** State-transition diagram, encoded Verilog, and a test sequence showing reset and every transition.

### Week 4: ALU design and testing

- **Topic:** ALU structure, the zero flag, and systematic testing.
- **Practice:** For Lab 5, implement `add`, `sub`, `and`, `or`, `xor`, `nor`, and `slt` with a 32-bit `Result` and a 1-bit `Zero`.
- **Lab 6:** Reuse the ALU testbench with `bad_ALU.v`. The 12 test vectors should initially report at least 7 errors. Repair the ALU, rerun the vectors, and demonstrate the working circuit. Submit the Lab 4 FSM testbench, FSM source, input file, and a waveform showing current and next states with `right=1`.
- **Checkable output:** Run Vivado synthesis and implementation. Report LUT and bonded IOB usage and longest path delay, and retain the simulation results.

### Week 5: MIPS ISA and assembly programming

- **Topic:** MIPS registers, instruction formats, addressing modes, procedures, and calling conventions.
- **Practice:** Write and trace small MIPS programs by hand; compare C constructs such as loops and arrays with their assembly lowering.
- **Checkable output:** Annotated assembly programs with register/memory traces and expected outputs for at least three inputs.

### Week 6: CPU datapath and control

- **Topic:** Single-cycle MIPS datapath, control signals, and integrating the ALU/register file/memory.
- **Practice:** Wire a small CPU in the simulator/FPGA and execute a minimal instruction sequence.
- **Checkable output:** A datapath diagram plus simulation trace showing instruction fetch, decode, execute, memory, and write-back values.

### Week 7: Pipelining, caches, and virtual memory

- **Topic:** Pipeline hazards, cache organization, virtual memory, and performance analysis.
- **Practice:** Pipeline the CPU or analyze a provided pipeline; simulate cache behavior and address translation on a small trace.
- **Checkable output:** Hazard/forwarding table and cache/TLB calculations explaining miss rates and average access time.

### Week 8: Full system integration and MIPS performance

- **Topic:** System integration, FPGA constraints, performance measurement, and design tradeoffs.
- **Practice:** Integrate the CPU in Labs 8.1/8.2. In Lab 9, time the sum of consecutive integers on that CPU and identify the loop bottleneck. Then add `srl`, `multu`, and `mflo` using the manual’s recommended approach.
- **Checkable output:** Remeasure the workload in Vivado and verify that the original instructions still work. At the end loop, check the sum in `$t2`. Record cycle counts before and after the extension.

## Projects and Practice

### Official Spring 2026 labs

The nine labs (Lab 8 spans two sessions) are completed in pairs, require an in-person demonstration at the next lab session, and have hard report deadlines on Moodle. Manuals, reports, and slides are public on the lab page.

1. **Lab 1, Drawing a Basic Circuit:** Steps: read the manual, draw the schematic, simulate, and demonstrate it. Check: circuit matches the required behavior and passes the in-class check. Pitfalls: missing ground/reference connections and mislabeled pins.
2. **Lab 2, Mapping Your Circuit to FPGA:** Steps: add constraints, synthesize with [Vivado](https://www.amd.com/en/products/software/adaptive-socs-and-fpgas/vivado.html), program the Basys 3 board, and verify inputs/outputs. Check: hardware behaves like simulation. Pitfalls: wrong pin constraints, clock/reset issues, and forgetting to set the top module.
3. **Lab 3, Verilog for Combinational Circuits:** Steps: write synthesizable Verilog, run a testbench, and compare against truth tables. Check: all test vectors pass without latches. Pitfalls: incomplete `case` assignments creating latches and unintended bit widths.
4. **Lab 4, Finite State Machines:** Steps: encode states, implement next-state/output logic, and verify reset and every transition. Check: simulation trace matches the state diagram. Pitfalls: missing reset and non-deterministic initial states.
5. **Lab 5, Implementing an ALU:** Implement Table 1 operations `add`, `sub`, `and`, `or`, `xor`, `nor`, and `slt`. Verify the 32-bit `Result` and the 1-bit `Zero`, which is set when the result is zero. Run Vivado synthesis and implementation. Report LUT and bonded IOB counts, the Zero output pin, and the longest path’s endpoints, delay, routing share, and logic depth.
6. **Lab 6, Testing the ALU:** Reuse your ALU testbench with `bad_ALU.v`. Check that the 12 test vectors initially report at least 7 errors. Use the simulator to locate and repair the faults, rerun the vectors, and demonstrate the working circuit. For the report, submit the Lab 4 FSM testbench, FSM source, input file, and a waveform showing transitions of the current and next states with `right=1`. Drive the FSM with a clock and initialization reset.
7. **Lab 7, Writing Assembly Code:** Use MARS to check the sum of consecutive positive integers from A through B and the grayscale image SAD. Inspect `$t2` for each final result and check the SAD array in memory against the manual. Implement and submit `abs_diff_color` in MIPS assembly and explain how it works. Pass the first four arguments in `$a0` through `$a3` and the last two on the stack.
8. **Lab 8.1/8.2, Full System Integration:** Steps: combine CPU, memory, and I/O across two sessions and resolve interface/wiring errors. Check: the full system executes the test program and passes the in-class demonstration. Pitfalls: leaving integration until the last session and not keeping a working checkpoint.
9. **Lab 9, The Performance of MIPS:** Time the sum of consecutive integers on the Lab 8 processor and identify the loop bottleneck. Extend the processor with standard MIPS instructions. The manual’s recommended approach adds `srl`, `multu`, and `mflo` to run the faster summation program. Remeasure cycle counts in Vivado and verify that the original instructions still work. At the end loop, check the sum in `$t2`.

## Course Resources

- Course Website: [Spring 2026 public edition](https://safari.ethz.ch/digitaltechnik/spring2026/), [Spring 2023 archive](https://safari.ethz.ch/digitaltechnik/spring2023/), [Spring 2020 archive](https://safari.ethz.ch/digitaltechnik/spring2020/)
- Recordings: <https://www.youtube.com/playlist?list=PL5Q2soXY2Zi_FRrloMa2fUYWPGiZUBQo2>
- Textbook1: Patt and Patel, Introduction to Computing Systems
- Textbook2: Harris and Harris, Digital Design and Computer Architecture (MIPS Edition)
- Assignments: see the [Spring 2026 labs](https://safari.ethz.ch/digitaltechnik/spring2026/doku.php?id=labs) or the course website.
