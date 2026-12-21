# Coursera: Algorithms I & II

## Descriptions

- Offered by: Princeton
- Prerequisites: CS61A or equivalent programming background
- Programming Languages: Java
- Difficulty: 🌟🌟🌟
- Class Hour: 60 hours

### Overview

Princeton's Algorithms I and II on Coursera cover Java algorithms and data structures with ten programming assignments and a free booksite.

## Prerequisites and Preparation

The two Coursera courses assume introductory programming and comfort with Java or another object-oriented language. Part II continues directly from Part I, so finish the first course or review its material before starting graph and string algorithms. Set up a Java toolchain and the course library from the booksite, and test a small program with `javac` and `java` before the first assignment.

- Review arrays, generics, and interfaces in Java.
- Work through the booksite's code examples for weighted quick-union and binary search.
- Practise writing a short timing harness with `System.nanoTime()`.
- Confirm that the Java version installed locally matches the version supported by the course autograder.

## Course Materials and Access

The selected version is the Coursera offering of Algorithms, Part I and Algorithms, Part II by Robert Sedgewick (Princeton), checked on 2026-12-22. Coursera lists Part I as five weeks at about ten hours per week and Part II as six weeks at about ten hours per week. Both course pages describe free enrollment and financial aid for eligible learners; graded assignments and the Coursera certificate follow Coursera's current access terms and require a Coursera account. The textbook is Algorithms, 4th Edition, by Robert Sedgewick and Kevin Wayne; its Princeton booksite, Java code, exercises, and assignment descriptions are publicly readable. The linked CUvids recording page is a third-party mirror and may be unavailable.

- **Course pages:** [Algorithms, Part I](https://www.coursera.org/learn/algorithms-part1), [Algorithms, Part II](https://www.coursera.org/learn/algorithms-part2)
- **Platform:** [Coursera](https://www.coursera.org)
- **Textbook and booksite:** [Algorithms, 4th Edition](https://algs4.cs.princeton.edu/home/)
- **Source code:** [Algorithms, 4th Edition code](https://algs4.cs.princeton.edu/code/)
- **Recordings:** [CUvids: Algorithms, 4th Edition](https://cuvids.io/app/course/2/)
- **Access notes:** Course pages and booksite are public. Video access, autograder submissions, and certificates depend on Coursera enrollment; the CUvids mirror is operated by a third party.

## Assignments and Assessment

Coursera lists weekly exercises, weekly programming assignments, weekly interview questions, and a final exam for Part I; Part II lists weekly programming assignments and interview questions. Each part has five programming assignments:

- **Part I:** Percolation, Deques and Randomized Queues, Collinear Points, 8 Puzzle, and Kd-Trees.
- **Part II:** WordNet, Seam Carving, Baseball Elimination, Boggle, and Burrows–Wheeler.

The assignments are evaluated by an autograder that checks correctness and performance. The booksite supplies the specification, input data, and test clients for each assignment. Treat autograder pass results as necessary but not sufficient: inspect running time and worst-case inputs yourself.

## Projects and Practice

The ten Coursera assignments are the official projects. The outlines below summarize their public goals and checks; submit on Coursera only within the enrollment terms.

**Official programming assignments (Coursera).**

- **Percolation (Part I).** Model an n-by-n grid with weighted quick-union and virtual top and bottom sites. **Step:** implement `open`, `isOpen`, `isFull`, and `percolates`, keeping a separate full-site structure to avoid backwash. **Completion check:** autograder plus local tests on n = 1, blocked grids, and repeated opens; report the estimated percolation threshold with a 95% confidence interval. **Common pitfalls:** using a single union-find structure for both percolation and fullness, connecting virtual sites in the wrong direction, and ignoring the percolation-threshold simulation requirement.
- **Kd-Trees (Part I).** Build a 2-d tree from a point set and support range and nearest-neighbor queries. **Step:** implement insertion, rectangle containment and intersection checks, range search, and nearest-neighbor pruning. **Completion check:** compare query results with brute force on random sets of 50 points, then run the provided visualizer and timing tests. **Common pitfalls:** revisiting the wrong subtree, pruning a subtree before testing its bounding rectangle, and inserting duplicate points in the wrong order.
- **WordNet (Part II).** Represent synsets and hypernym relations as a directed graph; support shortest common ancestor and semantic relatedness. **Step:** parse the WordNet files, build adjacency lists, run breadth-first search from each synset, and compute distance and ancestor queries. **Completion check:** run the provided tests and check a few known synset pairs by hand. **Common pitfalls:** confusing noun and verb files, measuring distance to the wrong root, and treating unreachable synsets as zero distance.
- **Self-designed consolidation (not an official assignment).** After the five Part I tasks, write a short report comparing the measured runtime of weighted quick-union, merge sort, and hash-table insertion on random inputs of doubling size. **Completion check:** measured slopes match the theoretical order for each structure; include the raw CSV and a plotting script. **Common pitfalls:** timing too few inputs, ignoring Java warm-up, and comparing only one input shape.

## Weekly Self-Study Plan

This ten-week plan follows the public Part I and Part II syllabus, pairing each week with one programming assignment. It is a self-designed schedule, not an official Coursera timetable.

### Week 1: Union-find and algorithm analysis

- **Topic:** Dynamic connectivity, quick-find, quick-union, weighted quick-union with path compression, and order-of-growth analysis (Part I, week 1).
- **Practice:** Implement all union-find variants and test them on random connectivity sequences; derive the amortized cost of weighted quick-union with path compression.
- **Checkable output:** A table of operation counts for each variant on 1,000 random unions and finds, plus a written cost analysis.

### Week 2: Stacks, queues, and elementary sorts

- **Topic:** Stacks, queues, generic collections, selection sort, insertion sort, and shellsort (Part I, weeks 1–2).
- **Practice:** Implement a generic stack and queue with resizing arrays; benchmark elementary sorts on sorted, reversed, and random data.
- **Checkable output:** Unit tests for resizing and iterator behavior, and a comparison table of comparisons and swaps for each sort.

### Week 3: Divide-and-conquer sorting

- **Topic:** Merge sort, quicksort, quickselect, priority queues, and heapsort (Part I, week 3).
- **Practice:** Implement mergesort and quicksort with a cutoff to insertion sort; implement a binary heap and verify the heap invariant after each operation.
- **Checkable output:** Tests on duplicates and already-sorted arrays, plus empirical confirmation of O(n log n) growth.

### Week 4: Symbol tables and balanced trees

- **Topic:** Binary search trees, red–black trees, and 2-3 trees (Part I, week 4).
- **Practice:** Implement a BST and check its shape and search cost on random insertion orders; implement a red–black tree or test the provided implementation on sorted keys.
- **Checkable output:** A comparison of height and search comparisons for random and sorted insertions, with a written explanation of the red–black invariants.

### Week 5: Hash tables, geometric search, and the final exam

- **Topic:** Separate chaining, linear probing, BSTs for geometric search, range search, and kd-trees (Part I, week 5); review for the Part I final exam.
- **Practice:** Implement linear probing and measure probe counts at load factors 0.5 and 0.9; complete the Kd-Trees assignment and a timed Part I practice exam.
- **Checkable output:** Probe-count tables, passing local Kd-Trees checks against brute force, and a scored practice-exam summary.

### Week 6: Undirected graphs and minimum spanning trees

- **Topic:** Undirected graph API, depth-first search, breadth-first search, connected components, and minimum spanning trees (Part II, weeks 1–2).
- **Practice:** Implement BFS/DFS and Kruskal/Prim; verify the cut property on small graphs with a brute-force MST checker.
- **Checkable output:** Agreement between both MST algorithms and brute force on 100 random graphs, with the MST weight recorded.

### Week 7: Directed graphs and shortest paths

- **Topic:** Directed acyclic graphs, topological sort, shortest paths, Dijkstra, and edge-weighted negative-cycle detection (Part II, weeks 2–3).
- **Practice:** Implement topological sort and Dijkstra with an indexed priority queue; test negative cycles with Bellman–Ford.
- **Checkable output:** Cross-checks against brute force on random weighted graphs and a report on runtime at increasing graph sizes.

### Week 8: String sorting and substring search

- **Topic:** Radix sorts, tries, ternary search tries, Knuth–Morris–Pratt, Boyer–Moore, Rabin–Karp, and regular-expression matching (Part II, weeks 4–5).
- **Practice:** Implement LSD/MSD radix sort and KMP; test substring search on repetitive and random text.
- **Checkable output:** Verified occurrence positions and counts on generated inputs, plus timing comparisons between naive search and KMP.

### Week 9: Data compression and context

- **Topic:** Run-length coding, Huffman coding, LZW compression, and the Burrows–Wheeler transform (Part II, week 5 and Part I review topics).
- **Practice:** Implement Huffman coding and check the encoded bitstream decodes to the original text; implement circular suffix sorting for the Burrows–Wheeler transform.
- **Checkable output:** Round-trip tests on binary and text files, compression ratios, and a table comparing original and encoded sizes.

### Week 10: Part II assignments and final review

- **Topic:** WordNet, Seam Carving, Baseball Elimination, Boggle, and Burrows–Wheeler review (Part II assignments).
- **Practice:** Finish the remaining Part II assignments and verify each with the provided local tests; revisit weak quiz topics.
- **Checkable output:** A checklist of all ten assignments with local test results and notes on any failing or unsubmitted assignment.

## Course Resources

- Course Website: [Algorithm I](https://www.coursera.org/learn/algorithms-part1), [Algorithm II](https://www.coursera.org/learn/algorithms-part2)
- Recordings: [Coursera: Algorithm I](https://www.coursera.org/learn/algorithms-part1), [Coursera: Algorithm II](https://www.coursera.org/learn/algorithms-part2), [CUvids: Algorithms, 4th Edition](https://cuvids.io/app/course/2/)
- Textbooks: [Algorithms, 4th Edition](https://algs4.cs.princeton.edu/home/)
- Assignments: 10 projects across Parts I and II; see the course pages for requirements.
- Source code: [algs4.cs.princeton.edu/code](https://algs4.cs.princeton.edu/code/)
- Source check: 2026-12-22; Coursera course pages, booksite, and textbook code checked.

## Personal Resources

All the resources and assignments used by @PKUFlyingPig in this course are maintained in [PKUFlyingPig/Princeton-Algorithm - GitHub](https://github.com/PKUFlyingPig/Princeton-Algorithm).
