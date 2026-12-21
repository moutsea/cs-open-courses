# MIT6.824: Distributed System

## Descriptions

- Offered by: MIT
- Prerequisites: Computer Architecture, Parallel Computing
- Programming Languages: Go
- Difficulty: 🌟🌟🌟🌟🌟🌟
- Class Hour: 200 hours

MIT 6.5840 (6.824) studies distributed systems through papers and five Go labs covering MapReduce, KV, Raft, fault-tolerant KV, and sharded KV.

### Overview

Checked on 2026-12-21. The course is now numbered 6.5840, while the department still hosts it under the `6.824` path; Spring 2026 is the current offering. It is a 12-unit MIT graduate subject meeting Tuesdays and Thursdays, 1:00–2:30 p.m., in 54-100, with 22 lectures, a midterm on 2026-03-19, and a final on 2026-05-15. MIT lists 6.1910 (6.004) and one of 6.1800 (6.033) or 6.1810 as prerequisites, plus substantial programming experience. There is no textbook: each session discusses a classic distributed-systems paper, from MapReduce, GFS, Paxos, and Raft to Spanner, ZooKeeper, Memcached at Facebook, AWS Lambda, Ray, SUNDR, and Bitcoin. Go is the implementation language for all labs.

Spring 2026 grading is 40% labs (including the optional final project), 20% midterm, 20% final, 15% lab check-offs, and 5% paper-question responses. Five check-off meetings ask students to explain their lab code. A total of 72 late hours may be used only on Labs 1, 2, 3, 4, and 5A; late hours cannot be used on Lab 5B–D or on project milestones. Students choose between an optional team final project (teams of two or three, proposal due 2026-03-20, report and code due 2026-05-08) and Lab 5. The starter code is obtained with `git clone git://g.csail.mit.edu/6.5840-golabs-2026 6.5840`; tests live in `src/mr`, `src/kvsrv1`, `src/raft1`, `src/kvraft1`, and `src/shardkv1`. Lab pages recommend `go test -v -race` during development, while grading runs tests without the race flag. Submissions use Gradescope; Piazza, check-offs, exams, and office hours require MIT/course access. The course site, lecture notes, papers, past exams, and archive sites from 2025 back to 2000 are public.

The Spring 2026 lab schedule is: Lab 1 MapReduce (2026-02-13), Lab 2 Key/Value server (2026-02-20), Lab 3 Raft in four parts (3A 02-27, 3B 03-06, 3C 03-13, 3D 04-03), Lab 4 Fault-tolerant Key/Value service (4A 04-10, 4B+C 04-17), and Lab 5 Sharded Key/Value service (5A 04-29, 5B+C+D 05-08). Because solutions circulate widely online, the course expects independent implementation, asks students not to publish code, and requires being able to explain submitted code during check-offs. Note that MIT 6.824/6.5840 is a distributed-systems course, distinct from Stanford CS149's parallel-computing focus.

## Study Plan

### Week 1: Introduction, MapReduce, RPC, and threads

- **Topic:** Distributed-system abstractions, MapReduce execution model, RPC, Go concurrency, and the first lab infrastructure.
- **Practice:** Read the MapReduce paper and Lectures 1–2 notes, complete the Go tour, clone `6.5840-golabs-2026`, and implement Lab 1 in `src/mr` with a coordinator and workers.
- **Checkable output:** `cd src/mr && go test -v -race` passes TestWc, TestIndexer, TestMapParallel, TestReduceParallel, and the job-count test, producing correctly named `mr-out-X` files.

### Week 2: GFS, Paxos, and the key/value server

- **Topic:** Replication and failure in GFS, consensus with Paxos, and at-most-once RPC semantics.
- **Practice:** Read the GFS and Paxos papers and Lecture 3–4 notes. Complete Lab 1 if needed, then implement Lab 2 in `src/kvsrv1` and its lock service.
- **Checkable output:** `cd src/kvsrv1 && go test -v -race -run Reliable` and the concurrent and lock tests pass; duplicate RPCs return cached replies rather than applying twice.

### Week 3: Raft leader election and log replication

- **Topic:** Raft terms, elections, heartbeats, log matching, commit rules, and fast backup.
- **Practice:** Read the extended Raft paper through Section 5 and Lectures 6–7 notes. Implement Lab 3A (leader election) and Lab 3B (log replication) in `src/raft1`.
- **Checkable output:** `cd src/raft1 && go test -v -race -run 3A` and `-run 3B` pass under the tester's timing limits, with a state diagram of Raft's persistent and volatile state.

### Week 4: Linearizability, Raft persistence, and snapshots

- **Topic:** Linearizability, Raft persistence, log compaction, InstallSnapshot, and the tester's Q&A.
- **Practice:** Read the linearizability paper through Section 3.1, the Raft paper Section 7, and Lectures 8–10 notes. Complete Lab 3C and 3D, including snapshot support.
- **Checkable output:** All `raft1` tests pass with `-race`, including crashes, unreliable networks, and snapshot installation; a short note explains log-index versus raft-index translation.

### Week 5: Distributed transactions, replication, and KV Raft

- **Topic:** Two-phase commit, Spanner, chain replication, optimistic concurrency control, and state-machine replication.
- **Practice:** Read the 2PC chapter, Spanner, FaRM, and Lectures 11–14 notes. Implement Lab 4A (RSM) and 4B–4C (snapshotting and duplicate client requests) in `src/kvraft1`.
- **Checkable output:** `cd src/kvraft1/rsm && go test -v -race -run 4A` and the full `kvraft1` suite pass, with no duplicate application of client commands.

### Week 6: Verification, caches, and sharding basics

- **Topic:** IronFleet verification, Memcached at Facebook, AWS Lambda, Ray, and sharded key/value architecture.
- **Practice:** Read Lectures 15–18 notes and start Lab 5 in `src/shardkv1`. Implement 5A: configuration tracking, shard assignment, and query handling.
- **Checkable output:** `cd src/shardkv1 && go test -timeout 15m -v -race -run 5A` passes, and a configuration-change timeline shows how shard groups learn new assignments.

### Week 7: Shard migration and challenge features

- **Topic:** Shard movement, deduplication, garbage collection of obsolete shards, and client behavior during reconfiguration.
- **Practice:** Implement Lab 5B–5D: transfer shards between groups, persist state, garbage-collect old shards, and handle concurrent configuration changes.
- **Checkable output:** `go test -timeout 15m -v -race` passes for `shardkv1`, including unreliable-network and challenge tests; a table lists each shard's state transitions during migration.

### Week 8: Fork consistency, Byzantine faults, and final project

- **Topic:** SUNDR and fork consistency, Bitcoin, Byzantine fault tolerance, and project presentations.
- **Practice:** Read Lectures 19–21 notes, review past exams, and either complete Lab 5B–D or finish the optional final project proposal, implementation, report, and demo.
- **Checkable output:** A timed past-exam attempt with corrected answers, and either a passing Lab 5 suite or a project report and demo artifacts.

## Projects and Practice

### Lab 1: MapReduce

- **Steps:** Clone `git://g.csail.mit.edu/6.5840-golabs-2026 6.5840`; implement the coordinator in `src/mr` to assign map and reduce tasks, handle worker RPCs, reissue tasks on timeout, and write outputs atomically.
- **Check:** `cd src/mr && go test -v -race` passes the supplied tests in `mr_test.go`, including parallel map/reduce and job-count checks; output files are named `mr-out-X` and contain sorted key-value lines.
- **Pitfalls:** Coordinator state needs a lock, dead workers must cause task rescheduling, and workers must write to temporary files before renaming so partial output is never observed. Duplicate work must not corrupt output.

### Lab 2: Key/Value Server

- **Steps:** Implement `Put`, `Get`, and `Append` RPCs in `src/kvsrv1` so operations are at-most-once despite lost replies, then implement the lock service in `src/kvsrv1/lock`.
- **Check:** Run `cd src/kvsrv1 && go test -v -race -run Reliable`, the concurrent test, and the memory-use test with many put clients; lock tests run with `go test -v -race -run Reliable` in `src/kvsrv1/lock`.
- **Pitfalls:** Retries after a lost reply must return the earlier result without reapplying an append; remembering every reply indefinitely inflates memory, so track per-client sequence numbers and prune state carefully; the lock server must remain idempotent when an Acquire RPC is retried.

### Lab 3: Raft

- **Steps:** Implement Raft in `src/raft1` across four parts: 3A leader election and heartbeats; 3B log replication and fast backup; 3C persistence and crash recovery; 3D snapshots and `InstallSnapshot`.
- **Check:** Run `cd src/raft1 && go test -v -race` and the `-run 3A`, `3B`, `3C`, `3D` subsets; grading runs the tests without `-race`, so passing only with the race detector disabled is not sufficient. Submit each part by its own deadline.
- **Pitfalls:** Follow the tester's timing limits: leaders should not send excessive heartbeats and elections must complete promptly after failures. Protect shared Raft state with a lock, persist `currentTerm`, `votedFor`, and log before replying, only apply committed entries in order, and be meticulous when translating between log indices and snapshot-relative Raft indices.

### Lab 4: Fault-tolerant Key/Value Service

- **Steps:** Implement 4A in `src/kvraft1/rsm` to make the replicated state machine submit commands to Raft and deliver applied messages in order; then implement 4B snapshot compaction and 4C duplicate client detection in the KV server.
- **Check:** Run `cd src/kvraft1/rsm && go test -v -race -run 4A` and the full `cd src/kvraft1 && go test -v -race` suite; all parts must survive leader changes, network partitions, and snapshots.
- **Pitfalls:** Apply only committed entries and never let a follower reply before it has applied an entry; client retries must be deduplicated by client ID and sequence number; snapshot installation must not disturb the Raft peer's state or deadlock with the service's own locks.

### Lab 5: Sharded Key/Value Service

- **Steps:** Implement `src/shardkv1` in four parts: 5A configuration and query handling; 5B shard movement by configuration number; 5C garbage collection of obsolete shards; 5D challenge features such as concurrent reconfigurations. The service builds on the Lab 2 key/value server and the Lab 4 RSM/Raft implementation.
- **Check:** Run `cd src/shardkv1 && go test -timeout 15m -v -race -run 5A`, then the full suite with the same timeout. Individual tests can be run with `make RUN="-run TestInitQuery5A" shardkv` from `src`; static tests check structure.
- **Pitfalls:** Each shard must migrate with the correct configuration number and be acknowledged by its new owner before deletion; duplicate shards during reconfiguration must not serve inconsistent data; at-most-once semantics must survive shard handoff, and lock ordering between the shard manager and KV service must avoid deadlocks.

### Optional final project and self-designed study

- **Steps:** Teams of two or three may propose a distributed-system project related to course topics, submit a one-page-ish proposal by 2026-03-20, implement it, and submit a report and code by 2026-05-08 plus an in-class demo.
- **Check:** Instructor approval of the proposal, a working system, written results, and a presentation/demo.
- **Pitfalls:** The project is optional and replaces Lab 5; it is not an easier path because of the proposal, implementation, evaluation, and demo milestones. For self-study without enrollment, the public labs and test suites allow local verification with `go test -v -race`, while check-offs, Gradescope, Piazza, and exams remain restricted.

## Resources

- Course Website: [MIT 6.5840 Spring 2026](https://pdos.csail.mit.edu/6.824/), [2025 archive](http://nil.csail.mit.edu/6.5840/2025/), [2024 archive](http://nil.csail.mit.edu/6.5840/2024/), [2023 archive](http://nil.csail.mit.edu/6.5840/2023/), [2022 archive](http://nil.csail.mit.edu/6.824/2022/), [2021 archive](http://nil.csail.mit.edu/6.824/2021/), [2020 archive](http://nil.csail.mit.edu/6.824/2020/)
- Information: [General information and grading](https://pdos.csail.mit.edu/6.824/general.html)
- Lecture Videos: links are provided from each lecture on the [Spring 2026 schedule](https://pdos.csail.mit.edu/6.824/schedule.html); a Chinese translation of the earlier lecture videos is available at [MIT 6.824 中文翻译](https://mit-public-courses-cn-translatio.gitbook.io/mit6-824/)
- Textbook: None; reading is from classic papers such as MapReduce, GFS, Paxos, Raft, ZooKeeper, Spanner, and SUNDR
- Assignments: [Spring 2026 schedule and five labs](https://pdos.csail.mit.edu/6.824/schedule.html), with individual lab pages for [Lab 1 MapReduce](https://pdos.csail.mit.edu/6.824/labs/lab-mr.html), [Lab 2 KV server](https://pdos.csail.mit.edu/6.824/labs/lab-kvsrv1.html), [Lab 3 Raft](https://pdos.csail.mit.edu/6.824/labs/lab-raft1.html), [Lab 4 KV Raft](https://pdos.csail.mit.edu/6.824/labs/lab-kvraft1.html), and [Lab 5 Sharded KV](https://pdos.csail.mit.edu/6.824/labs/lab-shard1.html)
- Archive materials: the 2021 site preserves the earlier Lab 1–4 sequence and is the basis of the community lab notes below; do not mix 2021 lab instructions with the Spring 2026 repository.

## Personal Resources

The resources and assignments used by @PKUFlyingPig are maintained in [PKUFlyingPig/MIT6.824 - GitHub](https://github.com/PKUFlyingPig/MIT6.824).

@[OneSizeFitsQuorum](https://github.com/OneSizeFitsQuorum) wrote a [Lab Documentation](https://github.com/OneSizeFitsQuorum/MIT6.824-2021) that describes many details to consider when implementing the 2021 lab 1–4 and challenge 1–2; it is useful when debugging stalls, but the Spring 2026 lab structure differs, so cross-check against the current handouts.
