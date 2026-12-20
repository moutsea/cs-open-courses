# 机器学习进阶学习路线

本路线适用于已经掌握机器学习基础（ML、NLP、CV、RL）的学习者，例如高年级本科生或低年级研究生，并已在 NeurIPS、ICML、ICLR、ACL、EMNLP、NAACL、CVPR、ICCV 等顶级会议发表至少一篇论文、准备进入机器学习科研方向的人。

路线目标是建立阅读和发表机器学习顶会论文所需的理论基础，重点面向概率方法（Probabilistic Methods）方向。

机器学习进阶路线并不唯一。本路线代表作者 [Yao Fu](https://franxyao.github.io/) 推荐的路径，侧重于贝叶斯传统下的概率建模方法，并涉及相关交叉学科知识。内容于 2026-12-21 对照公开书目资料复核，沿用 cs-self-learning 路线图并保留作者署名。

## 必读教材

- PRML: Pattern Recognition and Machine Learning. Christopher Bishop
- AoS: All of Statistics. Larry Wasserman

这两本书分别代表经典贝叶斯学派与经典频率学派的教材，内容互为补充。

## 字典

- MLAPP: Machine Learning: A Probabilistic Perspective. Kevin Murphy
- Convex Optimization. Stephen Boyd and Lieven Vandenberghe

## 进阶书籍

- W&J: Graphical Models, Exponential Families, and Variational Inference. Martin Wainwright and Michael Jordan
- Theory of Point Estimation. E. L. Lehmann and George Casella

## 如何阅读

### Guidelines

- 必读教材需要完整阅读。
- 参考工具书的作用类似字典：平时不必通读，遇到不熟悉的概念时查阅，而不是依赖通用百科。
- 进阶书籍应在完成必读教材后再读；必读教材通常需要前后反复阅读多遍才能掌握。
- 对比阅读（contrastive-comparative reading）非常重要：同时打开两本讲同一主题的书，比较相同点、不同点与联系。
- 阅读时回顾此前读过的论文，把论文与教材中的对应内容进行比较。

### 基础路径

1. 先读 AoS 第 6 章 Models, Statistical Inference, and Learning，作为最基础的入门。
2. 阅读 PRML 第 10、11 章：
   - 第 10 章讲 Variational Inference，第 11 章讲 MCMC，这是贝叶斯推断的两条主要路线。
   - 如果阅读 PRML 时遇到不懂的术语，可回查前面章节（第 3、4 章通常能找到定义）；若仍不清楚，再查 MLAPP。
   - AoS 第 8 章（Parametric Inference）和第 11 章（Bayesian Inference）也可作为参考。多本书对比阅读的做法是：例如读 PRML 第 10 章遇到 posterior inference 时，回查 PRML 第 3 章（Linear Model for Regression）和 AoS 第 11 章（Bayesian Inference），比较三处对同一概念的解释、异同与联系。
3. 读完 PRML 第 10、11 章后，阅读 AoS 第 24 章（Simulation Methods），并与 PRML 第 11 章对比阅读，两处都讨论 MCMC。
4. 如果此时仍有基础概念不清楚，回到 PRML 第 3 章，与 AoS 第 11 章对比阅读。
5. 然后读 PRML 第 13 章（跳过第 12 章），并与 MLAPP 第 17、18 章对比阅读：
   - MLAPP 第 17 章是 PRML 第 13.2 章的详细展开，主要讲 HMM。
   - MLAPP 第 18 章是 PRML 第 13.3 章的详细展开，主要讲 LDS。
6. 读完 PRML 第 13 章后，再读 PRML 第 8 章（Graphical Models），此时这部分应更容易理解。
7. 以上内容可以进一步对照 CMU 10-708 概率图模型课程材料。

完成上述阅读后，应能掌握：

- 概率模型的基础定义
- 精确推断：Sum-Product
- 近似推断：MCMC
- 近似推断：VI

之后可以继续进入更进阶的内容。
