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

The selected version is the Coursera offering of Algorithms, Part I and Algorithms, Part II by Robert Sedgewick (Princeton), checked on 2026-12-22. Coursera lists Part I as five weeks at about ten hours per week and Part II as six weeks at about ten hours per week. Both course pages say that all course features are free and that neither course offers a certificate upon completion. The textbook is Algorithms, 4th Edition, by Robert Sedgewick and Kevin Wayne; its Princeton booksite, Java code, exercises, and assignment descriptions are publicly readable. The linked CUvids recording page is a third-party mirror and may be unavailable.

- **Course pages:** [Algorithms, Part I](https://www.coursera.org/learn/algorithms-part1), [Algorithms, Part II](https://www.coursera.org/learn/algorithms-part2)
- **Platform:** [Coursera](https://www.coursera.org)
- **Textbook and booksite:** [Algorithms, 4th Edition](https://algs4.cs.princeton.edu/home/)
- **Source code:** [Algorithms, 4th Edition code](https://algs4.cs.princeton.edu/code/)
- **Recordings:** [CUvids: Algorithms, 4th Edition](https://cuvids.io/app/course/2/)
- **Access notes:** Course pages and the booksite are public. Enroll with a Coursera account for free access to videos and autograder submissions. The CUvids mirror is operated by a third party.

## Assignments and Assessment

Coursera lists weekly exercises, weekly programming assignments, weekly interview questions, and a final exam for Part I; Part II lists weekly programming assignments and interview questions. Each part has five programming assignments:

- **Part I:** Percolation, Deques and Randomized Queues, Collinear Points, 8 Puzzle, and Kd-Trees.
- **Part II:** WordNet, Seam Carving, Baseball Elimination, Boggle, and Burrows–Wheeler.

The assignments are evaluated by an autograder that checks correctness and performance. The booksite supplies the specification, input data, and test clients for each assignment. Treat autograder pass results as necessary but not sufficient: inspect running time and worst-case inputs yourself.

## Projects and Practice

The ten Coursera assignments are the official projects. The outlines below summarize their public goals and checks; submit on Coursera only within the enrollment terms.

**Official programming assignments (Coursera).**

- **Percolation (Part I).** Model an n-by-n grid with weighted quick-union and virtual top and bottom sites. **Step:** implement `open`, `isOpen`, `isFull`, and `percolates`, keeping a separate full-site structure to avoid backwash. **Completion check:** autograder plus local tests on n = 1, blocked grids, and repeated opens; report the estimated percolation threshold with a 95% confidence interval. **Common pitfalls:** using a single union-find structure for both percolation and fullness, connecting virtual sites in the wrong direction, and ignoring the percolation-threshold simulation requirement.
- **Deques and Randomized Queues (Part I).** Build two generic collections with different removal rules. **Step:** implement a deque with insertion and removal at either end, then a randomized queue with uniform removal and sampling, independent shuffled iterators, and the `Permutation` client. **Completion check:** cover empty collections, both ends of the deque, queue growth and shrinkage, and two iterators that each visit every item once. Check that `Permutation` prints exactly k input occurrences without replacement. **Common pitfalls:** letting `sample()` remove an item, sharing iterator state, and shifting the whole array on each random removal.
- **Collinear Points (Part I).** Find line segments containing at least four points. **Step:** use quadruple enumeration for `BruteCollinearPoints`, then sort the other points by slope from each origin for `FastCollinearPoints`. Emit each maximal segment once from its smallest endpoint. **Completion check:** compare the two implementations on fixtures with at most four points on each line, then check that the fast version emits one maximal segment for five points on a line. **Common pitfalls:** missing duplicate input points, mishandling vertical or horizontal slopes, and emitting subsegments or duplicates in the fast version.
- **8 Puzzle (Part I).** Find a shortest solution for a sliding-tile board. **Step:** implement `Board` with neighbors and Manhattan distance, then use A* ordered by moves so far plus Manhattan distance. Search the initial board and its twin to detect unsolvable inputs. **Completion check:** a solved board takes zero moves, known puzzles yield a sequence of legal moves of the expected minimum length, and an unsolvable board reports `moves() == -1`. **Common pitfalls:** counting the blank in Manhattan distance, mutating the original board while making neighbors, and re-enqueuing the immediate predecessor.
- **Kd-Trees (Part I).** Build a 2-d tree from a point set and support range and nearest-neighbor queries. **Step:** implement insertion, rectangle containment and intersection checks, range search, and nearest-neighbor pruning. **Completion check:** compare query results with brute force on random sets of 50 points, then run the provided visualizer and timing tests. **Common pitfalls:** revisiting the wrong subtree, pruning a subtree before testing its bounding rectangle, and inserting duplicate points in the wrong order.
- **WordNet (Part II).** Represent synsets and hypernym relations as a directed graph; support shortest common ancestor and semantic relatedness. **Step:** build the hypernym digraph and index each noun to all its synset IDs during construction. For each query, run one multi-source BFS from each noun's set of synset vertices. Among vertices reached by both searches, choose the ancestor with the smallest sum of distances. **Completion check:** run the provided tests and check distance and ancestor by hand for a pair that includes a noun in multiple synsets. **Common pitfalls:** confusing noun and verb files, measuring distance to the wrong root, and treating unreachable synsets as zero distance.
- **Seam Carving (Part II).** Resize an image by removing low-energy seams. **Step:** compute pixel energies, find a minimum-energy seam by dynamic programming in each direction, and update the picture after removal. **Completion check:** match the minimum energy found by enumerating seams on a tiny image, then verify both orientations, surviving pixels, and dimensions after consecutive removals. **Common pitfalls:** swapping x and y, ignoring the prescribed border energy, and using energies from stale pixel coordinates after a removal.
- **Baseball Elimination (Part II).** Decide which teams can still finish tied for first or better. **Step:** check trivial elimination from the win totals, then model games among the other teams as a flow network. Use the min cut to report an elimination certificate when the source edges cannot all be saturated. **Completion check:** verify the surviving, trivially eliminated, and nontrivially eliminated teams against the supplied `teams4.txt` example and check the certificate inequality. **Common pitfalls:** including games of the team under test, double-counting matchups, and treating a tie for first as elimination.
- **Boggle (Part II).** Find dictionary words on a letter board. **Step:** use a trie to prune a depth-first search over eight neighbors, track visited dice along each path, and advance the trie by `QU` for a `Q` die. **Completion check:** check a supplied board against its expected words and total score, then test diagonal paths, duplicate discoveries, forbidden die reuse, and a `QU` word. **Common pitfalls:** forgetting to clear visited marks on backtracking, returning one word multiple times, and counting dice instead of letters for word length.
- **Burrows–Wheeler (Part II).** Transform a byte stream and recover it exactly. **Step:** implement `CircularSuffixArray`, the Burrows–Wheeler transform with its starting-row index, the inverse using `next[]`, and move-to-front encoding and decoding. **Completion check:** match the published `ABRACADABRA!` transform and round-trip repeated bytes and a binary file through the forward and inverse pipeline. **Common pitfalls:** sorting ordinary suffixes instead of circular ones, losing the order of equal bytes when building `next[]`, and reading or writing binary data as text.
- **Self-designed consolidation (not an official assignment).** After the five Part I tasks, write a short report comparing the measured runtime of weighted quick-union, merge sort, and hash-table insertion on random inputs of doubling size. **Completion check:** measured slopes match the theoretical order for each structure; include the raw CSV and a plotting script. **Common pitfalls:** timing too few inputs, ignoring Java warm-up, and comparing only one input shape.

## Weekly Self-Study Plan

This ten-week plan follows the public Part I and Part II syllabus, pairing each week with one programming assignment. It is a self-designed schedule, not an official Coursera timetable.

### Week 1: Union-find and algorithm analysis

- **Topic:** Dynamic connectivity, quick-find, quick-union, weighted quick-union with path compression, and order-of-growth analysis (Part I, week 1).
- **Assignment:** Percolation
- **Practice:** Implement all union-find variants and test them on random connectivity sequences; derive the amortized cost of weighted quick-union with path compression.
- **Checkable output:** A table of operation counts for each variant on 1,000 random unions and finds, plus a written cost analysis.

### Week 2: Stacks, queues, and elementary sorts

- **Topic:** Stacks, queues, generic collections, selection sort, insertion sort, and shellsort (Part I, weeks 1–2).
- **Assignment:** Deques and Randomized Queues
- **Practice:** Implement a generic stack and queue with resizing arrays; benchmark elementary sorts on sorted, reversed, and random data.
- **Checkable output:** Unit tests for resizing and iterator behavior, and a comparison table of comparisons and swaps for each sort.

### Week 3: Divide-and-conquer sorting

- **Topic:** Merge sort, quicksort, quickselect, priority queues, and heapsort (Part I, week 3).
- **Assignment:** Collinear Points
- **Practice:** Implement mergesort and quicksort with a cutoff to insertion sort; implement a binary heap and verify the heap invariant after each operation.
- **Checkable output:** Tests on duplicates and already-sorted arrays, plus empirical confirmation of O(n log n) growth.

### Week 4: Symbol tables and balanced trees

- **Topic:** Binary search trees, red–black trees, and 2-3 trees (Part I, week 4).
- **Assignment:** 8 Puzzle
- **Practice:** Implement a BST and check its shape and search cost on random insertion orders; implement a red–black tree or test the provided implementation on sorted keys.
- **Checkable output:** A comparison of height and search comparisons for random and sorted insertions, with a written explanation of the red–black invariants.

### Week 5: Hash tables, geometric search, and the final exam

- **Topic:** Separate chaining, linear probing, BSTs for geometric search, range search, and kd-trees (Part I, week 5); review for the Part I final exam.
- **Assignment:** Kd-Trees
- **Practice:** Implement linear probing and measure probe counts at load factors 0.5 and 0.9. Take a timed Part I practice exam.
- **Checkable output:** Probe-count tables, passing local Kd-Trees checks against brute force, and a scored practice-exam summary.

### Week 6: Undirected graphs and minimum spanning trees

- **Topic:** Graph APIs, depth-first search, breadth-first search, connected components, and minimum spanning trees (Part II, weeks 1–2).
- **Assignment:** WordNet
- **Practice:** Implement BFS/DFS and Kruskal/Prim; verify the cut property on small graphs with a brute-force MST checker.
- **Checkable output:** Agreement between both MST algorithms and brute force on 100 random graphs, with the MST weight recorded.

### Week 7: Directed graphs and shortest paths

- **Topic:** Directed acyclic graphs, topological sort, shortest paths, Dijkstra, and edge-weighted negative-cycle detection (Part II, weeks 2–3).
- **Assignment:** Seam Carving
- **Practice:** Implement topological sort and Dijkstra with an indexed priority queue; test negative cycles with Bellman–Ford.
- **Checkable output:** Cross-checks against brute force on random weighted graphs and a report on runtime at increasing graph sizes.

### Week 8: Maximum flow and minimum cuts

- **Topic:** Maximum flow and minimum cuts (Part II, week 3). Start radix sorting and substring search (Part II, weeks 4–5).
- **Assignment:** Baseball Elimination
- **Practice:** Solve a small flow network by hand. Implement LSD/MSD radix sort and KMP, then test substring search on repetitive and random text.
- **Checkable output:** A flow value that equals the capacity of the cut, verified match positions and counts, and timings for naive search and KMP.

### Week 9: Tries and string search

- **Topic:** Tries, ternary search tries, Boyer–Moore, Rabin–Karp, and regular-expression matching (Part II, weeks 4–5).
- **Assignment:** Boggle
- **Practice:** Compare dictionary lookups with prefix queries. On a tiny board, compare trie-pruned search with exhaustive enumeration.
- **Checkable output:** Matching sets of words and a count of how many fewer paths the search visits with prefix pruning.

### Week 10: Data compression and final review

- **Topic:** Run-length coding, Huffman coding, LZW compression, and the Burrows–Wheeler transform.
- **Assignment:** Burrows–Wheeler
- **Practice:** Implement a Huffman encoder and decoder, compare original and encoded sizes, and revisit weak quiz topics.
- **Checkable output:** Byte-for-byte round trips for text and binary inputs, a size comparison for Huffman coding, and a checklist of local test results for all ten assignments.

## Course Resources

- Course Website: [Algorithm I](https://www.coursera.org/learn/algorithms-part1), [Algorithm II](https://www.coursera.org/learn/algorithms-part2)
- Recordings: [Coursera: Algorithm I](https://www.coursera.org/learn/algorithms-part1), [Coursera: Algorithm II](https://www.coursera.org/learn/algorithms-part2), [CUvids: Algorithms, 4th Edition](https://cuvids.io/app/course/2/)
- Textbooks: [Algorithms, 4th Edition](https://algs4.cs.princeton.edu/home/)
- Assignments: 10 projects across Parts I and II; see the course pages for requirements.
- Source code: [algs4.cs.princeton.edu/code](https://algs4.cs.princeton.edu/code/)
- Source check: 2026-12-22; Coursera course pages, booksite, and textbook code checked.

## Personal Resources

All the resources and assignments used by @PKUFlyingPig in this course are maintained in [PKUFlyingPig/Princeton-Algorithm - GitHub](https://github.com/PKUFlyingPig/Princeton-Algorithm).
