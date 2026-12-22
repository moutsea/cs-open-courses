# Haskell MOOC

## 课程简介

- 所属大学：University of Helsinki
- 先修要求：无（掌握一门编程语言更易上手；完成练习需要命令行与基础 Git）
- 编程语言：Haskell
- 课程难度：🌟🌟
- 预计学时：因人而异

赫尔辛基大学的 Haskell MOOC 是一门自定进度的两段式函数式编程与 Haskell 课程，共 16 讲并公开全部练习。

### 概述

资料核对：2026-12-21。当前课程页面 https://haskell.mooc.fi/ 分为两部分，各值 5 个 ECTS 学分。Part 1 共 8 讲，覆盖 Haskell 表达式与类型、递归、列表、高阶函数、类型类、代数数据类型与幺半群，并在 Set 8 以 Graphics 练习收尾。Part 2 共 8 讲，覆盖 Part 1 复习、惰性与纯函数、等式推理、输入输出与 monad、functor、常用库、applicative、QuickCheck、phantom type 与并发。每讲末尾有 10–30 道小型编程练习；全部讲义和练习公开，可按自己的节奏学习。

要获得 Part 1 或 Part 2 的学分，该部分每一讲的练习完成率都须达到至少 50%。成绩另按该部分的练习完成比例分档，达到 50% 得 3 分，达到 80% 得 4 分，达到 99% 得 5 分。学分通过课程网站的 "My status" 页面申请，需要登录。练习题托管在 https://github.com/moocfi/haskell-mooc ；仓库 README 要求使用 Stack，先运行 `stack build` 构建，再在 exercises 目录用 `stack runhaskell SetXTest.hs` 检查。课程默认工具链为 GHC 9.2.8，另提供 `ghc-9.6.6` 分支。完成练习需要熟悉命令行与基础 Git。

2026-12-21 核对访问条件：全部讲次、测验、练习集与 GitHub 仓库公开；只有提交结果和申请学分需要登录。课程没有官方视频录像，也没有固定课表；官方 Telegram 频道开放讨论。课程页面本身兼作教材，README 另列可选 Haskell 参考书和教程，无需单独购买教材。

## 项目与练习

### 练习集 1–8（Part 1）与 9–16（Part 2）（官方）

- **步骤与产出：** 克隆课程仓库，运行 `stack build`，打开每个 `SetX.hs` 实现指定函数，并用 `stack runhaskell SetXTest.hs` 检查。Part 1 最后以 Set 8 Graphics 练习用 Haskell 绘制图形。
- **检查方法：** 每个测试程序会列出通过与否的练习。按学分要求逐讲核对，确认每一讲至少完成 50% 的练习，并在课程网站核对测验完成情况。
- **易错点：** 切换 GHC 分支后没有重新 `stack build`、把惰性求值当成传值调用导致空间泄漏、遗漏类型签名，以及未在 "My status" 确认提交结果。

### 自拟练习项目（非官方）

用纯 Haskell 写一个小型表达式求值器：包含解析器、代数语法树、求值器，以及针对求值与格式化输出的 QuickCheck 性质，再用 IO 封装为命令行程序。这是结合 Part 1 与 Part 2 的自拟项目，不是 Haskell MOOC 官方项目；官方考核是练习集与 Set 8 Graphics 练习。

## 自学周计划

以下 8 周覆盖 16 讲，平均每周两讲。官方课程为自定进度，本顺序只是学习建议；每周以对应练习集收尾。

### 第 1 周：表达式、类型与递归
- **主题：** 第 1–2 讲：Haskell 表达式与类型、程序结构、缩进、递归、守卫、列表、`Maybe`、`Either` 与模式匹配。
- **练习：** 配置 Stack 与 GHCi，阅读第 1–2 讲，完成 Set 1 与 Set 2 练习。
- **可检查产出：** 在练习目录中运行 `stack runhaskell Set1Test.hs` 检查第 1 组。第 2 组拆为 `Set2a.hs` 和 `Set2b.hs`，分别运行 `stack runhaskell Set2aTest.hs` 和 `stack runhaskell Set2bTest.hs` 检查。每一讲至少完成 50% 的练习，并确认已完成题目的测试通过。

### 第 2 周：高阶函数与类型类
- **主题：** 第 3–4 讲：部分应用、lambda、列表推导式、fold、元组、类型类、类型约束与标准类型类。
- **练习：** 完成 Set 3 与 Set 4，并在 GHCi 中为 fold 与类型类实例写小例子。
- **可检查产出：** Set 3、Set 4 测试通过，并附一段比较有限列表上 `foldr` 与 `foldl` 的说明。

### 第 3 周：代数数据类型与实例族
- **主题：** 第 5–6 讲：代数与递归数据类型、类型参数、记录语法、自定义类型类、默认实现与类层次。
- **练习：** 完成 Set 5 与 Set 6，先设计一个 ADT 及其实例再运行测试。
- **可检查产出：** Set 5、Set 6 测试通过，并定义了一个递归数据类型及至少一个自定义类型类实例。

### 第 4 周：幺半群、抽象、IO 与 Part 1 图形练习
- **主题：** 第 7–8 讲：monoid、开放与封闭抽象、用盒子与分支建模、IO 初体验与 Set 8 Graphics。
- **练习：** 完成 Set 7 与 Set 8，并在 GHCi 中测试 IO 动作与简单图形输出。
- **可检查产出：** Set 7、Set 8 测试通过，包含可运行的 Graphics 练习，核对 Part 1 每一讲均已完成至少 50% 的练习。

### 第 5 周：惰性、纯度与等式推理
- **主题：** 第 9–10 讲：Part 1 复习、惰性与纯函数、等式推理、无限列表、严格性与 `newtype`、跟踪调试。
- **练习：** 完成 Set 9 与 Set 10；对比严格与惰性 fold，并用 `take` 测试无限列表。
- **可检查产出：** Set 9、Set 10 测试通过，并写一个递归函数上的等式推理示例。

### 第 6 周：IO 与 Functor
- **主题：** 第 11–12 讲：`do` 语法、IO 动作、`IORef`、functor、functor 定律、kind 与 `Foldable`。
- **练习：** 完成 Set 11 与 Set 12，编写一个读取输入、更新状态并打印结果的 IO 小程序。
- **可检查产出：** Set 11、Set 12 测试通过，以及带示例运行记录的可执行 IO 程序。

### 第 7 周：Monad、库与 Applicative
- **主题：** 第 13–15 讲：monad、`Maybe`/`Logger`/`State`、`mapM`、`Text` 与 `ByteString`、WAI/Warp HTTP 服务器、`sqlite-simple`、applicative 与 `Validation`。
- **练习：** 完成 Set 13、14、15；构建小型 HTTP 服务器示例并在本地请求测试。
- **可检查产出：** Set 13–15 测试通过，且示例服务器或等价练习能返回本地 HTTP 响应。

### 第 8 周：测试、Phantom Type 与复习
- **主题：** 第 16 讲：QuickCheck、phantom type、并行与并发，以及后续学习方向。
- **练习：** 完成 Set 16，为前面的函数写一条 QuickCheck 性质，并回看两部分中的薄弱主题。
- **可检查产出：** Set 16 测试通过、一条性质测试编译并运行成功，核对 Part 2 每一讲均已完成至少 50% 的练习。

## 课程资源

- 课程网站：<https://haskell.mooc.fi/>
- 课程视频：无
- 课程教材：[课程讲义与笔记](https://haskell.mooc.fi/)
- 课程作业：[练习仓库](https://github.com/moocfi/haskell-mooc)
- 社区：<https://t.me/haskell_mooc_fi>
- 相关练习参考：[CS61a](https://csdiy.wiki/%E7%BC%96%E7%A8%8B%E5%85%A5%E9%97%A8/Python/CS61A/)

## 资源汇总

@showtheunli 整理的练习笔记与解答见 [showthesunli/haskell-mooc - GitHub](https://github.com/showthesunli/haskell-mooc)。官方课程不建议在做练习时直接参考他人的实现。
