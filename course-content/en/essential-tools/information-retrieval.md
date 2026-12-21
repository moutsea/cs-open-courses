# Information Retrieval

## Introduction

A practical guide to finding reliable answers with documentation, search engines, and issue trackers, then checking them against primary sources.

## Search Habits

> When a problem appears, **read the documentation first**. Checking official docs, FAQs, and error messages often answers the question before a web search or a question to another person is needed.

The core habits are RTFM (read the manual) and STFW (search the web): consult primary documentation first, and search effectively when the documentation does not cover the case.

Effective searching starts with understanding what a search engine does with a query.

## How Search Engines Work

A search engine typically processes information in three stages: [^1]

1. **Crawling and fetching**: crawlers follow links, download pages (usually HTML), and store them.
2. **Preprocessing**: indexing programs extract text, segment languages such as Chinese, and build indexes for retrieval.
3. **Ranking**: when a query arrives, the ranking system estimates relevance from the index and assembles the results page.

Crawling is the process of an automated program collecting pages and media from the web. Preprocessing is largely internal to the search engine, but it explains why exact wording, language, and page structure affect recall. Ranking is the part users interact with directly: Google, Bing, Baidu, and other engines accept a query and return ordered results. The rest of this article focuses on forming queries that produce better results.

## Basic Search Techniques

A search engine can be treated as a large database queried by keywords and operators. Clearer queries narrow the result set faster. The following techniques apply to most engines, though exact syntax differs.

### Use English

For programming and software questions, English queries are often more productive because:

1. Most official documentation, issue trackers, and source code are written in English.
2. English identifiers and technical terms are more precise and easier to match than translated terms.
3. Chinese segmentation and translation can introduce ambiguity; a Chinese query may match fewer exact technical pages.

When English is difficult, translation tools such as Baidu Translate or Sogou Translate help bridge the gap. Examples in the rest of the guide are written in Chinese where they illustrate segmentation and synonyms, and can be translated for English searches.

### Refine Keywords

Avoid typing a full question as a sentence. Search engines do segment natural-language queries, but keyword combinations usually give more precise results and better ordering. A search engine is a retrieval system, not a person who interprets intent; reducing a question to its essential terms works better.

For example, to learn how to integrate vcpkg into a project rather than installing it globally, a long query such as `vcpkg如何集成到工程上而不是全局中` may return weak matches. Splitting it into `vcpkg 集成 工程 全局` gives the search engine clearer terms. As questions become more specific, segmentation errors become more likely, so keywords, phrases, or short clauses are safer.

### Replace Keywords

If the first query returns little, try synonyms or drop a term. In the vcpkg example, replace `工程` with `项目`, or remove `集成`, and then move on to advanced operators.

### Advanced Searching

Most major engines—Google, Bing, Baidu, Ecosia, and others—support advanced operators, although syntax varies. Common forms include:

* **Exact match**: wrap a phrase in double quotes. Searching `"线性代数"` matches pages containing that complete phrase rather than splitting it into `线性` and `代数`.
* **Exclude terms**: prefix a word with `-` to remove unwanted matches.
* **Include terms**: prefix a word with `+` to require it.
* **File type**: `filetype:pdf` restricts results to PDF files.
* **Site**: `site:stackoverflow.com` searches only within a specific site.

Check each engine's help pages for supported syntax, such as [Baidu Advanced Search](https://baike.baidu.com/item/高级搜索/1743887?fr=aladdin) or [Bing Advanced Search Keywords](https://help.bing.microsoft.com/#apex/bing/zh-CHS/10001/-1).

#### GitHub Advanced Search

GitHub provides an [Advanced Search page](https://github.com/search/advanced) and supports qualifiers; [GitHub Query Syntax](https://zhuanlan.zhihu.com/p/273766377) (in Chinese) gives examples. Useful qualifiers include:

* `in:name <keywords>`: match repository names.
* `in:description <keywords>`: match repository descriptions.
* `in:readme <keywords>`: match README content.
* `stars:>100 <keywords>` or `forks:>=10 <keywords>`: filter by star or fork count.
* `stars:10..20 <keywords>`: filter by a range.
* `size:>=5000 <keywords>`: repositories at least the given size in kilobytes.
* `pushed:>2019-11-15 <keywords>` or `created:>2019-11-15 <keywords>`: filter by update or creation date.
* `license:apache-2.0 <keywords>`: filter by license.
* `language:java <keywords>`: filter by primary language.
* `user:<username>`: repositories owned by a user.
* `org:<organization>`: repositories owned by an organization.

Qualifiers can be combined. Browsing curated "awesome" repositories first is often faster than searching the whole site, because maintainers have already grouped relevant projects.

### More Tips

Choose the source type according to the question:

* For language and library usage questions (C++, Qt, OpenGL, etc.), add `site:stackoverflow.com` or consult the relevant official documentation.
* For a specific application or development environment, check its bug tracker, issue list, and official forum first; for example, Qt questions often have answers in the Qt forum, and QGIS or GDAL questions are discussed on Stack Exchange.
* QQ groups can answer questions, but responses are often slow; ask with a minimal reproducible example and state the environment.
* Chinese platforms such as Zhihu, Jianshu, Cnblogs, and CSDN contain many practical notes from other developers. Treat them as secondary sources and verify claims against official docs or code.

### About Baidu

Many developers prefer Google or Bing International, and some recommend alternatives such as Ecosia or Yandex. Availability, indexing coverage, and result quality vary by region and language. For Chinese-language content, Baidu often indexes more pages than Bing or Google, although result ranking can be noisy and low-quality pages may appear near the top. When Chinese material is needed and other engines return little, Baidu is a reasonable complement; treat search engines as tools and cross-check important answers in primary sources.

## Code Search

Beyond general web search, finding code—either in a local project or in open-source repositories—calls for code-aware tools.

### Local Code Search

* ACK/ack: a long-standing search tool written in Perl.
* The Silver Searcher (`ag`): implemented in C.
* The Platinum Searcher (`pt`): implemented in Go.
* FreeCommander's built-in search: fast on solid-state drives.
* IDE built-in search: convenient, though not always flexible for complex queries.

### Open Source Code Search

* [Searchcode](https://searchcode.com) searches open-source code and is known for fast results.
* [一行代码](https://www.alinecode.com) is a Chinese code search tool.

Practical checkpoints and pitfalls for search practice:

- Start with official documentation, the issue tracker, and exact error strings. Search error text in quotes and include the language, library version, operating system, and framework version.
- Compare the publication or update date with the version in use; answers for older versions may not apply.
- Check at least two independent sources for critical configuration or security advice, and reproduce the fix locally before relying on it.
- Do not paste credentials, private source code, or personal data into public search boxes or pastebins.

[^1]: [Introduction to How Search Engines Work - Zhihu](https://zhuanlan.zhihu.com/p/301641935)

*Resource check: 2026-12-21*
