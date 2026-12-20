# LaTeX

## 简介

LaTeX 是基于 TeX 的文档准备系统，适合论文、报告和讲义等结构化技术写作，由软件统一处理排版。

## 为什么学 LaTeX

LaTeX 是建立在 Donald Knuth 开发的 TeX 排版引擎之上的文档准备系统，由 Leslie Lamport 创建。作者只需描述文档结构——章节、公式、图表、引用和交叉引用——排版细节由 LaTeX 按统一规则处理。对于论文、课程报告和长文档，这种“内容与格式分离”的方式便于维护，也能让没有专业排版经验的人产出一致的排版效果。

如果学校或会议明确要求使用 Word 模板，Word 仍然更方便；但在计算机、数学等领域的论文、学位论文和讲义中，LaTeX 使用非常普遍。编写学术写作类文档时，值得提前学习。

## 如何学习 LaTeX

推荐路线：

- 本地环境配置常是第一个障碍。如果配置遇到问题，可以先用在线编辑器 [Overleaf]，它提供多种模板并免去本地安装；需要本地安装时，可参考[安装指南](https://github.com/OsbertWang/install-latex-guide-zh-cn)和 [TeX Live 指南](https://www.tug.org/texlive/doc/texlive-zh-cn/texlive-zh-cn.pdf)。
- 阅读下面三篇入门教程：[Part-1]、[Part-2]、[Part-3]。
- 最好的练习方式是写真实论文；也可以从一门数学课的作业开始，用 LaTeX 排版并提交。

其他入门资料：

- [一份（不太）简短的 LaTeX2ε 介绍](https://mirrors.ctan.org/info/lshort/chinese/lshort-zh-cn.pdf)（[GitHub](https://github.com/CTeX-org/lshort-zh-cn)）由 CTEX 开发小组翻译，适合系统入门，建议通读。
- 刘海洋的《LaTeX 入门》适合作为工具书，遇到具体问题时查阅，可跳过与当前环境无关的 CTEX 套装部分。
- [现代 LaTeX 入门讲座](https://github.com/stone-zeng/latex-talk)。
- [一份其实很短的 LaTeX 入门文档](https://liam.page/2014/09/08/latex-introduction/)。

计算机科学家 Christos Papadimitriou 曾半开玩笑地评价：一份排版规范的 LaTeX 文档，看上去就让人觉得结论可靠。

实操检查点与避坑：

- 编译一份包含章节、公式、插图、文献引用和交叉引用的最小文档；遇到未定义引用时，按模板要求重新运行相应编译命令（或使用 latexmk）。
- 把源码和参考文献文件纳入版本控制；处理中文时，按模板要求选择支持 CJK 的编译引擎与字体配置，不要混用不兼容的模板。
- 编译报错时先查看日志中的第一条错误，再检查后续信息，避免被末尾的连锁错误误导。

[Overleaf]: https://www.overleaf.com
[Part-1]: https://www.overleaf.com/latex/learn/free-online-introduction-to-latex-part-1
[Part-2]: https://www.overleaf.com/latex/learn/free-online-introduction-to-latex-part-2
[Part-3]: https://www.overleaf.com/latex/learn/free-online-introduction-to-latex-part-3

*资料核对：2026-12-21*
