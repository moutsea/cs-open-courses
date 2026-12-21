> Contributed by [@HardwayLinka](https://github.com/HardwayLinka)

## Description

A personal knowledge workflow built on source quality, bidirectional notes in Obsidian, PDF and video annotations, RSS capture, and Anki review.

## Overview

Computer science knowledge is broad and changes quickly, so sustained learning is necessary. Daily sources are fragmented: long manuals, short blog posts, course videos, and news items each contain something useful. A personal learning workflow connects these fragments, captures them in a searchable knowledge base, and supports later review. The workflow below, contributed by @HardwayLinka, describes one such setup built around a few principles and tools.

![](https://raw.githubusercontent.com/HardwayLinka/image/master/Drawing%202022-10-20%2011.23.41.excalidraw.png)

## Core Logic

Early attempts to learn from Chinese blogs often produced code that failed or missed details, because many posts are informal and lightly checked. Chinese books provided more systematic explanations, but rapid changes in computer science and the translation lag of English works can leave them behind current versions. First-hand sources therefore deserve priority. A rough hierarchy of reliability is:

`source code` > `official documentation` > `English books` > `English blogs` > `Chinese blogs`

A diagram of this "information loss" view:

![](https://cdn.sspai.com/2022/10/11/bf07c1965a2e5bdf3f00644737789e2e.png)

Second-hand or later-hand material is not worthless. Authors reorganize source knowledge through flowcharts, mind maps, analogies, and extensions, and such transformations can speed up understanding and consolidation, much like study guides. Reading multiple interpretations also exposes different perspectives. A learner should prefer higher-quality sources with less distortion while cross-checking several sources for accuracy.

Real-world learning rarely stays inside one topic. While studying a subject, new terms, classic papers, or unfamiliar code often appear. Following those leads and linking related ideas—"recursive" learning—turns isolated notes into a network of knowledge.

## Choosing the Right Note-taking Software

The workflow is built around "multiple sources for one concept, and explicit connections between concepts," a structure similar to academic papers with footnotes and references. Daily notes are looser, so the software needs flexible linking.

Programmers are used to jumping from a function call to its implementation in an IDE. Bidirectional-link note-taking tools such as Roam Research, Logseq, Notion, and Obsidian support a similar relationship between notes. Obsidian was chosen in this workflow for these reasons:

- It stores notes locally, opens quickly, and can hold a large library of e-books and documents.
- Notes are plain Markdown files, so other tools and extensions can read them without a proprietary format.
- It has a large and active plugin ecosystem, allowing different information sources and formats to live in one place ("all in one").

## Information Sources

With plugins, Obsidian can display PDF files and natively handles Markdown. To reach an "all in one" setup, other formats are converted to PDF or Markdown. Two questions follow:

- Which formats appear in practice?
- How are they converted to PDF or Markdown?

![](https://cdn.sspai.com/2022/10/11/3801b1c9b94286566fe677e3b12cc7b0.png)

### Formats

Formats depend on where material is published. Typical sources include:

![](https://cdn.sspai.com/2022/10/11/07e97f372850054958d4961a3787a93f.png)

The main categories are `articles`, `papers`, `e-books`, and `courses`, in formats such as `web pages`, `PDF`, `MOBI`, `AZW`, and `AZW3`.

### Conversion to PDF or Markdown

Online articles and courses are mostly web pages. A clipping tool such as Simplified Read (简悦) saves articles from most platforms as Markdown for import into Obsidian.

![](https://cdn.sspai.com/2022/10/11/211cffa78f20a9e7286a7419e9e0b878.png)

Papers and e-books already in PDF need no conversion; other e-book formats can be converted with Calibre.

![](https://cdn.sspai.com/2022/10/11/51575f65f6f4c6edfa6c5b97fd16d625.png)

Obsidian's PDF support and native Markdown then allow notes and cross-references across these documents (see "Information Processing" below).

![](https://cdn.sspai.com/2022/10/11/d64a9a2d6406d2d367dcb505ede69c83.png)

### Managing Information Sources

File resources such as PDFs can be kept locally or in cloud storage. Web resources can be filed in browser bookmarks or clipped into Markdown notes, but browser bookmarks are inconvenient on mobile. Cubox provides cross-platform web bookmarking from a phone. The [official Cubox pricing page](https://cubox.cc/pricing/) lists the free plan's library limit. Reviewing saved pages regularly keeps the reading list manageable.

![](https://cdn.sspai.com/2022/10/11/ad7ebfcb4619f64a41d328b88e0e3a12.png)

Bookmarked pages often come from personal sites rather than full blogging platforms such as Zhihu or Juejin. Such sites may lack mobile apps, so new posts are easy to miss. RSS solves this: it is a web feed format that lets readers subscribe to updates from many sites. On desktop, RSSHub Radar discovers and generates RSS feeds, and Feedly subscribes to them; both provide Chrome extensions.

![](https://cdn.sspai.com/2022/10/11/5df6cd9d967f190df35928e781f9185f.png)

Collection alone does not internalize information. The next stage is processing: reading, understanding the language of English sources, highlighting key passages, marking questions, connecting related topics, and writing summaries. The tools below support that stage.

## Information Processing

### English Sources

A translation workflow that jumps between separate dictionary, sentence, and paragraph tools is slow. A single selection-based tool covering words, sentences, and paragraphs is more efficient; this workflow uses "Quicker" + "Saladict", which translates text outside the browser and aggregates results from multiple translation services.

![](https://cdn.sspai.com/2022/10/11/a7ebb1d3c46702b56bd6d171dfcfc075.png)

For careful vocabulary study, the Collins Advanced dictionary explains English words in English and gives context. Reading definitions in English is useful for understanding nuance.

![](https://cdn.sspai.com/2022/10/11/article/827c9a8048c83e504ccb15893702bf09)

### Multimedia Information

Video courses from universities are a major source of technical material. Subtitles from YouTube and Netflix can be exported with Language Reactor, including Chinese translations, and pasted into Obsidian as readable notes. Language Reactor can also display bilingual subtitles while watching and show definitions when a word is selected.

![](https://cdn.sspai.com/2022/10/11/364c8e6ed263affa84d9eee61338b4af.png)

Text is not always the most efficient representation for abstract or procedural content. The Obsidian plugin Media Extended links notes to specific timestamps in a video, so a subtitle line or note can jump directly to the corresponding moment without cutting the video into clips.

![](https://cdn.sspai.com/2022/10/11/17554cfdf662d5719ada453674012fdb.gif)

Another Obsidian plugin, Annotator, jumps from notes to the corresponding passage in a PDF.

![](https://cdn.sspai.com/2022/10/11/article/b56994bf9a306830d8b0b8112677d3ec)

Obsidian's built-in bidirectional links connect notes to each other; the plugins above extend those links to multimedia. That completes the information-processing stage. Review is the next part of the cycle: initial learning is demanding, while review and practice reinforce the material.

## Information Review

Obsidian has a plugin that connects to Anki, a spaced-repetition memory application. Note excerpts can be exported to Anki as flashcards, and each card can link back to the original note.

![](https://cdn.sspai.com/2022/10/11/1f7cebd8dd28f664d77cbf0ab228c406.gif)

## Conclusion

This workflow developed over roughly two years of part-time learning, driven by repetitive tasks and the tools found to address them. Tools should serve actual needs rather than be assembled for their own sake; choose the smallest set that supports the work.

This article describes how the workflow evolved. For implementation details, the following articles are recommended in order:

1. [3000+ Hours Accumulated Learning Workflow](https://sspai.com/post/75969)
2. [Advanced Techniques in Obsidian | Creating Notes that Link to Any File Format](https://juejin.cn/post/7145351315705577485)

*Resource check: 2026-12-21*
