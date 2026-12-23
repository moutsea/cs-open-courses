# CMU CS15213: CSAPP

## Descriptions

- Offered by: CMU
- Prerequisites: CS61A, CS61B
- Programming Languages: C
- Difficulty: 🌟🌟🌟🌟🌟
- Class Hour: 150 hours

CMU 15-213/CSAPP connects C programs to machine code, performance, memory, linking, concurrency, and networks through labs and the CS:APP textbook.

### Overview

Checked on 2026-12-21. Direct requests to `csapp.cs.cmu.edu` and `www.cs.cmu.edu/~213/` timed out from this environment, so details were cross-checked against Internet Archive snapshots (retrieved 2026-12-21) and indexed CMU pages: the Fall 2026 listing names 15-213/15-513 instructors Phillip Gibbons and Seth Goldstein (14-513: Taha Khan), while the archived Spring 2026 syllabus and labs page list instructors Dave Andersen, Nathan Beckmann, and Brian Railing and the lab sequence L0-L8 (C Programming, Data, Bomb, Attack, Cache, Malloc checkpoint/final, Shell, Proxy, and a final lab), with labs worth 50% of the grade. Canvas, Ed, Autolab, and lecture recordings require CMU accounts. The public CS:APP 3rd-edition site supplies textbook information and 11 open lab skeletons for self-study; treat older skeletons as compatible only after checking the current offering.

## Study Plan

### Week 1: Bits, bytes, and C data representation

- **Topic:** Unsigned/two's-complement arithmetic, floats, bitwise operations, and C memory model.
- **Practice:** Get the L0 writeup and starter archive from the Spring 2026 schedule linked below. For L0, implement a singly linked queue in `queue.c` and `queue.h`. For L1 Data Lab, solve the integer and floating-point bitwise puzzles.
- **Checkable output:** Build L0 with `make` and use `qtest` to check the supplied traces. Run boundary tests and `dlc` for L1, and record the integer and floating-point edge cases.

### Week 2: Machine-level programs and control flow

- **Topic:** x86-64 registers, condition codes, jumps, loops, procedures, and stack frames.
- **Practice:** Compile small C functions with `gcc -S -O1` and trace them against disassembly; start L2 Bomb.
- **Checkable output:** Annotated assembly walkthrough of recursion/loops and Bomb phase solutions with reasoning.

### Week 3: Procedures, data, and code attacks

- **Topic:** Calling conventions, arrays/structs, memory safety, and return-oriented programming basics.
- **Practice:** Complete L3 Attack using gdb and objdump on the supplied target; document stack offsets and payload bytes.
- **Checkable output:** Exploit scripts passing the provided targets with annotated stack diagrams.

### Week 4: Processor architecture and performance

- **Topic:** Y86-64/sequential and pipelined processors, hazards, and code optimization.
- **Practice:** Work through pipeline exercises and optimize a small C kernel while checking generated assembly.
- **Checkable output:** Cycle-count calculation for a sample instruction sequence and optimization notes showing measured speedup.

### Week 5: Caches and memory hierarchy

- **Topic:** Locality, cache geometry, conflict/capacity misses, and matrix blocking.
- **Practice:** Complete L4 Cache: write a cache simulator and optimize a transpose/matrix kernel.
- **Checkable output:** Simulator results on supplied traces plus miss-rate and runtime improvement for the optimized kernel.

### Week 6: Linking and virtual memory

- **Topic:** Compilation/assembly/linking, ELF symbols, relocations, dynamic libraries, pages, and address translation.
- **Practice:** Inspect object files with `readelf`/`ldd`; start L5 Malloc by implementing an allocator with alignment and coalescing.
- **Checkable output:** ELF/linking annotation sheet and Malloc checkpoint/final passing correctness and utilization tests.

### Week 7: Exceptional control flow, processes, and signals

- **Topic:** Exceptions, `fork`/`exec`/`wait`, signals, job control, and shells.
- **Practice:** Complete L6 Shell with built-ins, pipelines, redirection, and robust signal handling.
- **Checkable output:** Passing shell test suite and a written comparison of job-control state transitions.

### Week 8: Concurrency, networking, and proxy

- **Topic:** Threads, synchronization, race conditions, sockets, and HTTP proxying.
- **Practice:** For Spring 2026 L7 Proxy, forward HTTP requests and responses in Part I. In Part II, handle concurrent requests with POSIX threads. Caching is outside the L7 assessment. Optionally study the final L8 lab materials.
- **Checkable output:** Verify that the proxy forwards requests and returns the origin server's responses, including when multiple clients connect concurrently.

## Projects and Practice

### Official 15-213 labs and public CS:APP skeletons

The January 13 entry in the [CMU 15-213 Spring 2026 schedule](https://www.cs.cmu.edu/afs/cs/academic/class/15213-s26/www/schedule.html) has two publicly downloadable files for L0, `L0-writeup` and `L0-tar-file`. Autolab submission requires a CMU account. The Spring 2026 course lists L0–L8, including split Malloc checkpoints and a final lab. The CS:APP 3e lab site linked below provides a separate set of 11 public lab skeletons. Use the writeups and tests for the version you choose.

- **L0 C Programming Lab:** Implement a singly linked queue in `queue.c` and `queue.h`. Build with `make` and run `./qtest -f traces/trace-01-ops.cmd` and the other supplied traces to check correctness, robustness, and performance.
- **L1 Data Lab:** Build with the provided Makefile, implement bit-level operations, run boundary tests, and check `dlc` and the driver output. Check: all driver tests pass without undefined behavior. Pitfalls: forbidden operators, shifting by word size, and signed overflow.
- **Bomb Lab:** Steps: run gdb, disassemble each phase, infer the expected input, and verify. Check: all phases defused and each phase's logic explained. Pitfalls: using guesswork instead of tracing comparisons and missing hidden phases.
- **Attack Lab:** Steps: inspect vulnerable functions, compute buffer/stack offsets, build payloads, and test locally. Check: target phases reach the required control flow. Pitfalls: wrong endianness, stack alignment, and stale addresses after ASLR changes.
- **Cache Lab:** Steps: implement a cache simulator for the trace format, validate against reference, then optimize the matrix kernel. Check: simulator passes trace tests and kernel meets miss thresholds. Pitfalls: incorrectly handling address fields, LRU updates on writes, and ignoring block size.
- **Malloc Lab:** Steps: choose an allocator design, implement headers/free lists/coalescing, then run correctness and throughput tests. Check: checkpoint and final tests pass with alignment and no overlap. Pitfalls: fragmentation, payload alignment, and boundary-tag mistakes.
- **Shell Lab:** Steps: parse jobs, handle `fork`/`exec`/`wait`, implement built-ins and job control, and test with the driver. Check: all trace tests pass without races or zombie processes. Pitfalls: signal-handler safety, `waitpid` flags, and terminal process-group handling.
- **Spring 2026 L7 Proxy:** In Part I, forward HTTP requests to the origin server and relay its responses. In Part II, use POSIX threads to serve concurrent clients. Check request and response forwarding with the supplied tests for single and concurrent clients. Caching is outside the L7 assessment.
- **CS:APP 3e Proxy Lab:** Follow the textbook handout for this version. Part III adds an in-memory cache for web objects. Check that a repeated request for a cached object can be served without contacting the origin server again.
- **Final lab (L8):** Check the current course schedule because the archived offering lists a final lab after Proxy; complete its provided tests if using the archived materials.

### Supplementary reading

If Chapter 7 on linking is difficult, *Programmer's Self-Cultivation* (《程序员的自我修养》) is a useful companion on linking, ELF files, and dynamic libraries; read it alongside CS:APP Chapter 7 and verify examples with `readelf`/`nm`.

## Course Resources

- Course Website: <http://csapp.cs.cmu.edu/>, [15-213 course page](https://www.cs.cmu.edu/~213/)
- Recordings: <https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22>
- Textbook: Computer Systems: A Programmer's Perspective, 3/E
- Assignments: 11 Projects, [skeleton code all open source](http://csapp.cs.cmu.edu/3e/labs.html)
