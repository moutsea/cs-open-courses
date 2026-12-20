# LaTeX

## Description

LaTeX is a TeX-based document preparation system for structured technical writing, with consistent typesetting for papers, reports, and notes.

## Why Learn LaTeX

LaTeX is a document preparation system built on Donald Knuth's TeX typesetting engine. Leslie Lamport created LaTeX so authors can describe structure—sections, equations, figures, citations, and cross-references—while LaTeX applies consistent layout rules. For academic papers, course reports, and long documents, this separation makes the source easier to maintain and produces professional-looking output without manual formatting.

Word processors remain convenient when an institution requires a specific Word template or reviewers annotate Word files, but LaTeX is widely used for papers, theses, and course notes in computer science and mathematics.

## How to Learn LaTeX

A practical learning path:

- Environment setup can be the main obstacle. If local installation is difficult, start with [Overleaf], an online LaTeX editor with templates and no local setup. For local installations, the [installation guide](https://github.com/OsbertWang/install-latex-guide-zh-cn) and the [TeX Live guide](https://www.tug.org/texlive/doc/texlive-zh-cn/texlive-zh-cn.pdf) cover common platforms.
- Read the three-part introduction: [Part-1], [Part-2], [Part-3].
- The best practice is writing a real paper or problem set. Beginners can start with a short math assignment and compile it to PDF.

Additional references:

- [The (Not So) Short Introduction to LaTeX2ε](https://mirrors.ctan.org/info/lshort/chinese/lshort-zh-cn.pdf) ([GitHub](https://github.com/CTeX-org/lshort-zh-cn)), translated by the CTEX team, is a concise reference for Chinese and English documents.
- Liu Haiyang's *LaTeX 入门* works as a reference book; consult specific chapters as needed and skip the CTEX suite section if it is not relevant.
- [Modern LaTeX Introduction Seminar](https://github.com/stone-zeng/latex-talk).
- [A Very Short LaTeX Introduction](https://liam.page/2014/09/08/latex-introduction/).

Computer scientist Christos Papadimitriou's joke captures a common impression: a well-formatted LaTeX document looks correct at a glance.

Practical checkpoints and pitfalls:

- Compile a minimal document containing a section, equation, figure, citation, and cross-reference; resolve undefined references by rerunning the appropriate LaTeX/BibTeX commands (or latexmk).
- Keep source files and bibliography in version control. For Chinese text, use an engine and font setup supported by the chosen template rather than mixing incompatible templates.
- Compilation errors are often followed by cascading messages; read the first error in the log file before checking later output.

[Overleaf]: https://www.overleaf.com
[Part-1]: https://www.overleaf.com/latex/learn/free-online-introduction-to-latex-part-1
[Part-2]: https://www.overleaf.com/latex/learn/free-online-introduction-to-latex-part-2
[Part-3]: https://www.overleaf.com/latex/learn/free-online-introduction-to-latex-part-3

*Resource check: 2026-12-21*
