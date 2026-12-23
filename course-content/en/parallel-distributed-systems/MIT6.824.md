# MIT6.824: Distributed System

## Descriptions

- Offered by: MIT
- Prerequisites: MIT 6.1910 and one of 6.1800 or 6.1810 (or equivalent); substantial programming experience is recommended
- Programming Languages: Go
- Difficulty: 🌟🌟🌟🌟🌟🌟
- Class Hour: 200 hours

MIT 6.5840 (6.824) studies distributed systems through papers and five Go labs covering MapReduce, KV, Raft, fault-tolerant KV, and sharded KV.

### Overview

Checked on 2026-12-23. The course is now numbered 6.5840, while the department still hosts it under the `6.824` path. The public offering covered here is Spring 2026. It was a 12-unit MIT graduate subject meeting Tuesdays and Thursdays, 1:00–2:30 p.m., in 54-100, with 22 lectures, a midterm on 2026-03-19, and a final on 2026-05-15. MIT lists 6.1910 (6.004) and one of 6.1800 (6.033) or 6.1810 (or equivalent) as prerequisites. Substantial programming experience is helpful for the labs. There is no textbook: each session discusses a classic distributed-systems paper, from MapReduce, GFS, Paxos, and Raft to Spanner, ZooKeeper, Memcached at Facebook, AWS Lambda, Ray, SUNDR, and Bitcoin. Go is the implementation language for all labs.

Spring 2026 grading is 40% labs (including the optional final project), 20% midterm, 20% final, 15% lab check-offs, and 5% paper-question responses. Five check-off meetings ask students to explain their lab code. A total of 72 late hours may be used only on Labs 1, 2, 3, 4, and 5A; late hours cannot be used on Lab 5B–D or on project milestones. Students choose between an optional team final project (teams of two or three, proposal due 2026-03-20, report and code due 2026-05-08) and Lab 5. The starter code is obtained with `git clone git://g.csail.mit.edu/6.5840-golabs-2026 6.5840`; tests live in `src/mr`, `src/kvsrv1`, `src/raft1`, `src/kvraft1`, and `src/shardkv1`. Run each lab’s Makefile target from `src` so the tests have the required executables and plugins. The targets enable `-race` by default. Pass `RUN="-run Wc"` to `make mr` to select the word-count test. Grading runs tests without the race flag. Submissions use Gradescope; Piazza, check-offs, exams, and office hours require MIT/course access. The course site, lecture notes, papers, past exams, and archive sites from 2025 back to 2000 are public.

The Spring 2026 lab schedule is: Lab 1 MapReduce (2026-02-13), Lab 2 Key/Value server (2026-02-20), Lab 3 Raft in four parts (3A 02-27, 3B 03-06, 3C 03-13, 3D 04-03), Lab 4 Fault-tolerant Key/Value service (4A 04-10, 4B+C 04-17), and Lab 5 Sharded Key/Value service (5A 04-29, 5B+C+D 05-08). Because solutions circulate widely online, the course expects independent implementation, asks students not to publish code, and requires being able to explain submitted code during check-offs. Note that MIT 6.824/6.5840 is a distributed-systems course, distinct from Stanford CS149's parallel-computing focus.

## Study Plan

### Week 1: Introduction, MapReduce, RPC, and threads

- **Topic:** Distributed-system abstractions, MapReduce execution model, RPC, Go concurrency, and the first lab infrastructure.
- **Practice:** Read the MapReduce paper and Lectures 1–2 notes, complete the Go tour, clone `6.5840-golabs-2026`, and implement Lab 1 in `src/mr` with a coordinator and workers.
- **Checkable output:** From `src`, `make mr` passes TestWc, TestIndexer, TestMapParallel, TestReduceParallel, and the job-count test, producing correctly named `mr-out-X` files.

### Week 2: GFS, Paxos, and the key/value server

- **Topic:** Replication and failure in GFS, consensus with Paxos, and at-most-once RPC semantics.
- **Practice:** Read the GFS and Paxos papers and Lecture 3–4 notes. Complete Lab 1 if needed, then implement Lab 2 in `src/kvsrv1` and its lock service.
- **Checkable output:** From `src`, `make kvsrv1` and `make lock1` pass the key/value server and lock tests; if a retransmitted `Put` receives `ErrVersion`, the client returns `ErrMaybe`.

### Week 3: Raft leader election and log replication

- **Topic:** Raft terms, elections, heartbeats, log matching, commit rules, and fast backup.
- **Practice:** Read the extended Raft paper through Section 5 and Lectures 6–7 notes. Implement Lab 3A (leader election) and Lab 3B (log replication) in `src/raft1`.
- **Checkable output:** From `src`, `make RUN="-run 3A" raft1` and `make RUN="-run 3B" raft1` pass under the tester's timing limits, with a state diagram of Raft's persistent and volatile state.

### Week 4: Linearizability, Raft persistence, and snapshots

- **Topic:** Linearizability, Raft persistence, log compaction, InstallSnapshot, and the tester's Q&A.
- **Practice:** Read the linearizability paper through Section 3.1, the Raft paper Section 7, and Lectures 8–10 notes. Complete Lab 3C and 3D, including snapshot support.
- **Checkable output:** From `src`, `make raft1` passes all tests with `-race`, including crashes, unreliable networks, and snapshot installation; a short note explains log-index versus raft-index translation.

### Week 5: Distributed transactions, replication, and KV Raft

- **Topic:** Two-phase commit, Spanner, chain replication, optimistic concurrency control, and state-machine replication.
- **Practice:** Read the 2PC chapter, Spanner, FaRM, and Lectures 11–14 notes. Implement the RSM in Lab 4A. Part 4B builds the fault-tolerant key/value service without snapshots. Part 4C adds snapshots.
- **Checkable output:** From `src`, `make RUN="-run 4A" rsm1` and `make kvraft1` pass, with no duplicate application of client commands.

### Week 6: Verification, caches, and sharding basics

- **Topic:** IronFleet verification, Memcached at Facebook, AWS Lambda, Ray, and sharded key/value architecture.
- **Practice:** Read Lectures 15–18 notes and choose between Lab 5 and the final project before starting Lab 5. For Lab 5, begin in `src/shardkv1` and implement 5A to move shards between groups when the configuration changes. For the project, draft a proposal and evaluation plan.
- **Checkable output:** On the lab track, run `make RUN="-run 5A" shardkv` from `src` and draw a configuration-change timeline for shard moves. On the project track, keep the project proposal, a testable scope, and evaluation criteria.

### Week 7: Shard migration and challenge features

- **Topic:** Shard movement, deduplication, garbage collection of obsolete shards, and client behavior during reconfiguration.
- **Practice:** On the lab track, in 5B recover from a controller failure, in 5C handle concurrent controllers, and in 5D choose an extension. On the project track, implement the system and run the first evaluation cases.
- **Checkable output:** From `src`, run `make shardkv` for the supplied 5A–C tests, including unreliable-network cases, and document the migration state transitions. For 5D, write and run your own tests and describe the extension in `extension.md`. On the project track, record initial results and how to reproduce them.

### Week 8: Fork consistency, Byzantine faults, and final project

- **Topic:** SUNDR and fork consistency, Bitcoin, Byzantine fault tolerance, and project presentations.
- **Practice:** Read Lectures 19–21 notes and review past exams. Finish the lab or project track chosen in Week 6.
- **Checkable output:** A timed past-exam attempt with corrected answers. For the lab, keep the supplied 5A–C results, the 5D extension test results, and `extension.md`. For the project, keep the project report and demo artifacts.

## Projects and Practice

### Lab 1: MapReduce

- **Steps:** Clone `git://g.csail.mit.edu/6.5840-golabs-2026 6.5840`; implement the coordinator in `src/mr` to assign map and reduce tasks, handle worker RPCs, reissue tasks on timeout, and write outputs atomically.
- **Check:** From `src`, `make mr` builds the programs and plugins and passes the supplied tests in `mr_test.go`, including parallel map/reduce and job-count checks; output files are named `mr-out-X` and contain sorted key-value lines.
- **Pitfalls:** Coordinator state needs a lock, dead workers must cause task rescheduling, and workers must write to temporary files before renaming so partial output is never observed. Duplicate work must not corrupt output.

### Lab 2: Key/Value Server

- **Steps:** Implement `Get` and versioned `Put` in `src/kvsrv1`. Then build the lock service in `src/kvsrv1/lock` using those operations.
- **Check:** From `src`, run `make kvsrv1` for the key/value tests, including concurrency and memory use, and `make lock1` for the lock tests. Use `make RUN="-run Reliable" kvsrv1` to run just the reliable-network key/value tests.
- **Pitfalls:** If a retransmitted `Put` receives `ErrVersion`, the client returns `ErrMaybe` because the earlier attempt may have succeeded. On the first attempt, a received `ErrVersion` means the write did not take effect.

### Lab 3: Raft

- **Steps:** Implement Raft in `src/raft1` across four parts: 3A leader election and heartbeats; 3B log replication and fast backup; 3C persistence and crash recovery; 3D snapshots and `InstallSnapshot`.
- **Check:** From `src`, run `make raft1` for the full suite. To check each part separately, use `make RUN="-run 3A" raft1` with the corresponding part number (3A–3D). Grading runs the tests without `-race`, so passing only with the race detector disabled is not sufficient. Submit each part by its own deadline.
- **Pitfalls:** Follow the tester's timing limits: leaders should not send excessive heartbeats and elections must complete promptly after failures. Protect shared Raft state with a lock, persist `currentTerm`, `votedFor`, and log before replying, only apply committed entries in order, and be meticulous when translating between log indices and snapshot-relative Raft indices.

### Lab 4: Fault-tolerant Key/Value Service

- **Steps:** Implement 4A in `src/kvraft1/rsm` to make the replicated state machine submit commands to Raft and deliver applied messages in order. Part 4B builds the fault-tolerant key/value service without snapshots. Part 4C adds snapshots.
- **Check:** From `src`, run `make RUN="-run 4A" rsm1` and `make kvraft1`. Check leader changes and network partitions, plus snapshot handling in 4C.
- **Pitfalls:** Apply only committed entries and never let a follower reply before it has applied an entry; snapshot installation must not disturb the Raft peer's state or deadlock with the service's own locks.

### Lab 5: Sharded Key/Value Service

- **Steps:** Implement `src/shardkv1` in four parts. In 5A, move shards between groups. In 5B, recover from a controller failure. In 5C, handle concurrent controllers. In 5D, choose an extension. The service builds on the Lab 2 key/value server and the Lab 4 RSM/Raft implementation.
- **Check:** From `src`, run `make RUN="-run 5A" shardkv`, then `make shardkv` for the supplied 5A–C tests. Both use a 15-minute timeout. Use `make RUN="-run TestInitQuery5A" shardkv` to run that single test. `TestStaticOneShardGroup5A` exercises read and write operations on a single shard group in a fixed configuration over a reliable network. For 5D, write and run your own tests for the chosen extension and describe it in `extension.md`.
- **Pitfalls:** Each shard must migrate with the correct configuration number and be acknowledged by its new owner before deletion; duplicate shards during reconfiguration must not serve inconsistent data; at-most-once semantics must survive shard handoff, and lock ordering between the shard manager and KV service must avoid deadlocks.

### Optional final project and self-designed study

- **Steps:** Teams of two or three may propose a distributed-system project related to course topics, submit a one-page-ish proposal by 2026-03-20, implement it, and submit a report and code by 2026-05-08 plus an in-class demo.
- **Check:** Instructor approval of the proposal, a working system, written results, and a presentation/demo.
- **Pitfalls:** The project is optional and replaces Lab 5; it is not an easier path because of the proposal, implementation, evaluation, and demo milestones. For self-study without enrollment, the public labs can be tested locally using the lab Makefile targets in `src`, while check-offs, Gradescope, Piazza, and exams remain restricted.

## Resources

- Course Website: [MIT 6.5840 Spring 2026](https://pdos.csail.mit.edu/6.824/), [2025 archive](http://nil.csail.mit.edu/6.5840/2025/), [2024 archive](http://nil.csail.mit.edu/6.5840/2024/), [2023 archive](http://nil.csail.mit.edu/6.5840/2023/), [2022 archive](http://nil.csail.mit.edu/6.824/2022/), [2021 archive](http://nil.csail.mit.edu/6.824/2021/), [2020 archive](http://nil.csail.mit.edu/6.824/2020/)
- Information: [General information and grading](https://pdos.csail.mit.edu/6.824/general.html)
- Course materials: the [Spring 2026 schedule](https://pdos.csail.mit.edu/6.824/schedule.html) lists lecture notes, readings, and labs.
- Lecture Videos: see the earlier lecture videos with [Chinese translation](https://mit-public-courses-cn-translatio.gitbook.io/mit6-824/).
- Textbook: None; reading is from classic papers such as MapReduce, GFS, Paxos, Raft, ZooKeeper, Spanner, and SUNDR
- Assignments: [Spring 2026 schedule and five labs](https://pdos.csail.mit.edu/6.824/schedule.html), with individual lab pages for [Lab 1 MapReduce](https://pdos.csail.mit.edu/6.824/labs/lab-mr.html), [Lab 2 KV server](https://pdos.csail.mit.edu/6.824/labs/lab-kvsrv1.html), [Lab 3 Raft](https://pdos.csail.mit.edu/6.824/labs/lab-raft1.html), [Lab 4 KV Raft](https://pdos.csail.mit.edu/6.824/labs/lab-kvraft1.html), and [Lab 5 Sharded KV](https://pdos.csail.mit.edu/6.824/labs/lab-shard1.html)
- Archive materials: the 2021 site preserves the earlier Lab 1–4 sequence and is the basis of the community lab notes below; do not mix 2021 lab instructions with the Spring 2026 repository.

## Personal Resources

The resources and assignments used by @PKUFlyingPig are maintained in [PKUFlyingPig/MIT6.824 - GitHub](https://github.com/PKUFlyingPig/MIT6.824).

@[OneSizeFitsQuorum](https://github.com/OneSizeFitsQuorum) wrote a [Lab Documentation](https://github.com/OneSizeFitsQuorum/MIT6.824-2021) that describes many details to consider when implementing the 2021 lab 1–4 and challenge 1–2; it is useful when debugging stalls, but the Spring 2026 lab structure differs, so cross-check against the current handouts.
