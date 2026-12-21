# CS50P Introduction to Programming with Python

## Descriptions

- Offered by: Harvard University
- Prerequisites: No prerequisites
- Programming Languages: Python
- Difficulty: 🌟🌟
- Class Hour: 30-40 hours

Harvard CS50P is a ten-week Python introduction covering functions, control flow, exceptions, libraries, tests, files, regex, and classes.

### Overview

Resource check: 2026-12-21. CS50P, CS50's Introduction to Programming with Python, is taught by David J. Malan and published as OpenCourseWare at https://cs50.harvard.edu/python/. The current site lists ten weeks numbered 0–9, nine problem sets numbered 0–8, and a final project. Week topics are Functions and Variables, Conditionals, Loops, Exceptions, Libraries, Unit Tests, File Input/Output, Regular Expressions, Object-Oriented Programming, and Et Cetera. The course assumes no prior programming experience and describes itself as focused on Python rather than general computer science; it can be taken before, during, or after CS50x. The final project deadline is 2027-06-30.

Access checked 2026-12-22: all lecture pages, shorts, notes, and problem set specifications are public and free through OpenCourseWare, and the course page links the official YouTube playlist. Submitting problem sets and the final project for feedback and using the gradebook requires a free edX account; the CS50 Codespace at cs50.dev provides the browser programming environment. Before your first submission, sign in with GitHub, select **Authorize CS50**, grant course staff access to your submissions, and select **Join course**. For Bitcoin Price Index, create a CoinCap account and get a v3 API key. Verified certificates and professional certificates are separate paid options. No textbook is required. Staff audit submissions under the academic honesty policy.

## Problem Sets and Final Project

The nine problem sets and final project are official CS50P assessments. Each problem set groups several short Python exercises listed in the specification.

### Problem Set 0: Functions and Variables (official)

- **Steps and output:** Complete Indoor Voice, Playback Speed, Making Faces, Einstein, and Tip Calculator. Follow the [Problem Set 0 instructions](https://cs50.harvard.edu/python/psets/0/#what-to-do) to submit the form. Sign in with GitHub, select **Authorize CS50**, grant course staff access to your submissions, and select **Join course** before submitting each Python program.
- **Check:** Run each program with the sample inputs and compare exact output; submit through the course system and run `check50` in the Codespace where provided.
- **Pitfalls:** Extra whitespace or punctuation in output, integer division in Tip Calculator, and missing the required form submission.

### Problem Set 1: Conditionals (official)

- **Steps and output:** Complete Deep Thought, Home Federal Savings Bank, File Extensions, Math Interpreter, and Meal Time.
- **Check:** Test each branch of the conditionals, including invalid or boundary inputs, and verify output formatting with `check50`.
- **Pitfalls:** Comparing strings incorrectly, forgetting case-insensitive extension checks, and mishandling decimal times in Meal Time.

### Problem Set 2: Loops (official)

- **Steps and output:** Complete camelCase, Coke Machine, twttr (remove uppercase and lowercase vowels from input text), Vanity Plates, and Nutrition Facts.
- **Check:** Test loop termination, accumulated output, and invalid input handling for each program.
- **Pitfalls:** Infinite loops on invalid input, removing characters while iterating over the string, and accepting plates that violate middle-number or punctuation rules.

### Problem Set 3: Exceptions (official)

- **Steps and output:** Complete Fuel Gauge, Felipe's Taqueria, Grocery List, and Outdated.
- **Check:** Exercise `ValueError`, `EOFError`, and `KeyError` paths; verify formatted output for mixed-case menu items and date conversion.
- **Pitfalls:** Catching overly broad exceptions, allowing negative or over-100 fuel values, and failing to uppercase/lowercase menu keys consistently.

### Problem Set 4: Libraries (official)

- **Steps and output:** Complete Emojize, Frank, Ian and Glen's Letters, Adieu, Adieu, Guessing Game, Little Professor, and [Bitcoin Price Index](https://cs50.harvard.edu/python/psets/4/bitcoin/#before-you-begin). For Bitcoin Price Index, create a CoinCap account, get a v3 API key from the dashboard, and use it in `bitcoin.py`.
- **Check:** Verify third-party imports, command-line argument handling, random game behavior, and JSON/API error handling with `check50`. Run `python bitcoin.py 1` against the live CoinCap v3 API to verify that your key works. The `check50` tests use a mock API response.
- **Pitfalls:** Hard-coding responses instead of calling the specified library, not validating `sys.argv`, and crashing on network or JSON errors.

### Problem Set 5: Unit Tests (official)

- **Steps and output:** Complete the twttr testing exercise, Back to the Bank, Re-requesting a Vanity Plate, and Refueling by refactoring earlier programs into importable functions and writing `pytest` tests.
- **Check:** Run `pytest` locally and confirm tests exercise valid, invalid, and boundary cases rather than only the happy path.
- **Pitfalls:** Printing inside functions instead of returning values, importing test code from the main script, and writing tests that only check truthiness.

### Problem Set 6: File Input/Output (official)

- **Steps and output:** Complete Lines of Code, Pizza Py, Scourgify, and CS50 P-Shirt. Programs count code lines, parse CSV files, clean CSV data, and edit image files.
- **Check:** Run each program on the supplied files, verify output file contents and error handling for missing files, and run `check50` where available.
- **Pitfalls:** Leaving files open, using `csv.reader` incorrectly for headers, overwriting input files when not asked, and assuming filenames from the prompt.

### Problem Set 7: Regular Expressions (official)

- **Steps and output:** Use regular expressions for NUMB3RS, Watch on YouTube, Working 9 to 5, and Regular, um, Expressions.
- **Response Validation:** In `response.py`, check email syntax with `validator-collection` or `validators`. Do not use `re`.
- **Check:** Test regex matches and near misses. For Response Validation, check that valid and invalid email syntax produces exactly `Valid` or `Invalid`, respectively.
- **Pitfalls:** Forgetting `^` and `$` anchors, using greedy quantifiers unintentionally, and not validating the full input string.

### Problem Set 8: Object-Oriented Programming (official)

- **Steps and output:** Complete Seasons of Love and Cookie Jar. Use `fpdf2` to generate `shirtificate.pdf` for CS50 Shirtificate. Subclassing `FPDF` is optional.
- **Check:** Run `pytest test_jar.py` to verify the read-only properties `capacity` and `size`, invalid capacity, and deposit and withdrawal limits. Open `shirtificate.pdf` and check the title, shirt image, and name placement.
- **Pitfalls:** Using mutable default arguments, missing capacity or withdrawal checks, and modifying class attributes instead of instance attributes.

### Final Project (official)

- **Steps and output:** Design and implement a Python program with a main function and at least three additional functions in `project.py`. Test at least three of those functions in `test_project.py` using pytest and list dependencies in `requirements.txt`. Follow the [submission instructions](https://cs50.harvard.edu/python/project/#how-to-submit) before 2027-06-30. Upload a demo video of at most three minutes to YouTube or an accessible equivalent. Unlisted is fine. Private videos cannot be used. Submit the form linked in Step 1. Write a multi-paragraph `README.md` with the project title, video URL, and description. From the project directory containing the README and code, run `submit50 cs50/problems/2022/python/project`.
- **Check:** Run `pytest` locally, verify the program from a clean environment using `requirements.txt`, and check that the README explains the files and design choices. A few minutes after submitting, open [cs50.me/cs50p](https://cs50.me/cs50p) to trigger the course completion check and confirm completion if the other assignments are complete.
- **Pitfalls:** Nested required functions, test names that do not match `test_` plus function name, missing dependency list, a project too small relative to a problem set, and incomplete README.

## Weekly Self-Study Plan

This ten-week plan follows the CS50P weeks 0–9. The final project is separate from the ten lecture weeks and is described above.

### Week 0: Functions and Variables
- **Topic:** Functions, arguments, return values, variables, types, and formatting output.
- **Practice:** Watch Week 0 and complete Problem Set 0 (Indoor Voice, Playback Speed, Making Faces, Einstein, Tip Calculator).
- **Checkable output:** Five submitted programs passing local/check50 checks with exact output formatting.

### Week 1: Conditionals
- **Topic:** Boolean expressions, conditionals, and branching logic.
- **Practice:** Complete Problem Set 1 (Deep Thought, Home Federal Savings Bank, File Extensions, Math Interpreter, Meal Time).
- **Checkable output:** Passing checks for every conditional branch, including invalid inputs.

### Week 2: Loops
- **Topic:** `while` and `for` loops, input validation, and string processing.
- **Practice:** Complete Problem Set 2 (camelCase, Coke Machine, twttr, Vanity Plates, and Nutrition Facts). In twttr, remove uppercase and lowercase vowels from input text.
- **Checkable output:** Pass the supplied tests. In Coke Machine, enter `30` first and verify that it still displays `Amount Due: 50`. It should keep prompting for coins until the accepted total is at least 50 cents, then stop and display the change owed.

### Week 3: Exceptions
- **Topic:** Raising and handling exceptions, `try`/`except`, and structured error handling.
- **Practice:** Complete Problem Set 3 (Fuel Gauge, Felipe's Taqueria, Grocery List, Outdated).
- **Checkable output:** Error-path tests for each program and passing check50 results.

### Week 4: Libraries
- **Topic:** Importing modules, third-party packages, command-line arguments, APIs, and randomness.
- **Practice:** Complete Problem Set 4 (Emojize, Frank, Ian and Glen's Letters, Adieu, Adieu, Guessing Game, Little Professor, Bitcoin Price Index). For Bitcoin Price Index, create a CoinCap account and get a v3 API key.
- **Checkable output:** Programs verified with sample inputs and error cases, including `bitcoin.py` tested against the live CoinCap v3 API.

### Week 5: Unit Tests
- **Topic:** `pytest`, test functions, refactoring for testability, and edge-case coverage.
- **Practice:** Complete Problem Set 5 by refactoring four earlier programs and writing tests for each.
- **Checkable output:** A `pytest` run where all tests pass and include both valid and invalid cases.

### Week 6: File Input/Output
- **Topic:** Reading and writing text, CSV, and binary files; PIL image basics.
- **Practice:** Complete Problem Set 6 (Lines of Code, Pizza Py, Scourgify, CS50 P-Shirt).
- **Checkable output:** Programs that produce the specified files and handle missing or malformed files without crashing.

### Week 7: Regular Expressions
- **Topic:** Regex syntax, groups, anchors, validation, and extraction.
- **Practice:** Complete the regex exercises in Problem Set 7.
- **Response Validation:** In `response.py`, check email syntax with `validator-collection` or `validators`. Do not use `re`.
- **Checkable output:** The regex exercises pass the supplied tests. Response Validation prints `Valid` for valid email syntax and `Invalid` for invalid syntax.

### Week 8: Object-Oriented Programming
- **Topic:** Classes, objects, methods, properties, inheritance, and encapsulation.
- **Practice:** Complete Problem Set 8 (Seasons of Love, Cookie Jar, CS50 Shirtificate). Subclassing `FPDF` is optional for Shirtificate.
- **Checkable output:** Run `pytest test_jar.py` to check the read-only properties `capacity` and `size` and the deposit and withdrawal limits. Open `shirtificate.pdf` and verify the personalized layout.

### Week 9: Et Cetera
- **Topic:** Sets, global variables, constants, type hints, `argparse`, and other Python features.
- **Practice:** Review the Et Cetera lecture, refactor one earlier program to use type hints and `argparse`, and plan the final project.
- **Checkable output:** A refactored CLI program with type hints and argument parsing, plus a one-page final project proposal.

## Course Resources

- Course Website: [CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/)
- Course Videos: [CS50P 2022 YouTube playlist](https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V), [2022 Bilibili archive](https://www.bilibili.com/video/BV1z5411X7wX)
- Textbook: No textbook required
- Assignments: [Problem Sets 0–8](https://cs50.harvard.edu/python/psets/) and [Final Project](https://cs50.harvard.edu/python/project/)

## Personal Resources

Community-maintained notes and problem-set work by @csfive are collected in [csfive/CS50P - GitHub](https://github.com/csfive/CS50P).
