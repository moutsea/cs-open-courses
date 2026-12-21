# MIT6.100L: Introduction to CS and Programming using Python

## 课程简介

- 所属大学：MIT
- 先修要求：无
- 编程语言：Python
- 课程难度：🌟🌟
- 预计学时：50h+

MIT 6.100L 是一门全学期的 Python 计算机科学与编程入门课，以较慢节奏覆盖 6.100A 的内容，面向几乎没有编程经验的学习者。

### 概述

资料核对：2026-12-21。MIT OpenCourseWare 公开了 2022 年秋季版本的 6.100L Introduction to CS and Programming using Python，讲师为 Dr. Ana Bell。大纲说明这是 6.100A 的全学期版本，内容相同但节奏放慢，面向几乎没有编程经验的学生，无先修要求。课程面向 MIT EECS 的[计算机科学与工程](https://www.eecs.mit.edu/academics/undergraduate-programs/curriculum/6-3-computer-science-and-engineering/)、[人工智能与决策](https://www.eecs.mit.edu/academics/undergraduate-programs/curriculum/6-4-artificial-intelligence-and-decision-making/)与[电气工程与计算](https://www.eecs.mit.edu/academics/undergraduate-programs/curriculum/6-5-electrical-engineering-with-computing/)等专业，可与 6.100A 二选一。课程共 26 讲，覆盖计算思维、Python、简单算法与数据结构、测试调试与算法复杂度。

推荐教材为 John Guttag 的 *Introduction to Computation and Programming Using Python* 第三版，但仅使用 OCW 材料也能跟上。原 MIT 课程评分为 Problem Sets 45%、必做 Finger Exercises 10%、Microquizzes 45%（10 次取最好 7 次）。OCW 归档提供讲座视频、讲义、代码、带解答的 Finger Exercises、Problem Sets 0–5（Problem Set 0 为不计分问卷与环境设置）以及讨论课材料。

2026-12-21 核对访问条件：OpenCourseWare 与链接的 YouTube 播放列表无需账号即可公开访问；OCW 不提供学分或证书。教材为 MIT Press 商业出版物，使用 OCW 不强制购买。除 Problem Sets 与 Finger Exercises 外没有公开官方项目，下文项目明确标为自拟。

## 练习与项目

### Problem Sets 0–5 与 Finger Exercises（官方）

- **步骤与产出：** 每讲后完成短小的 Finger Exercises，并完成 5 个计分 Problem Sets（Problem Set 0 为环境设置）。每个 Problem Set 按说明实现 Python 函数或程序、测试边界并保存代码；OCW 的 Problem Set 页面提供 PDF 说明与起始代码。
- **检查方法：** Finger Exercises 可与公开解答核对；Problem Sets 用规格中的样例与自行编写的测试验证，记录失败后再修改。原课程的 Microquizzes 与官方评分不要求自学完成。
- **易错点：** 因为 Finger Exercises 很短而跳过、遍历列表时修改列表、混淆 `print` 与 `return`，以及以为 OCW 提供 Problem Set 官方解答。

### 自拟练习项目（非官方）

用 Python 写一个小型命令行记账或成绩管理程序：从文本或 CSV 读取数据，用异常与断言校验记录，用字典和列表保存汇总，对结果排序或查找，并为非法输入等边界编写测试。该项目为自行设计，不是 6.100L 官方作业；OCW 归档中的官方考核材料是 Problem Sets 与 Finger Exercises。

## 自学周计划

以下 12 周按每周 2–3 讲覆盖 26 讲，并把 Problem Sets 安排在对应主题之后。原课程为一学期、每周两次课。

### 第 1 周：导论、字符串与分支
- **主题：** 计算的概念、Python 字符串、输入输出、分支与第一次 Finger Exercise（第 1–2 讲）。
- **练习：** 运行课堂代码，完成 Finger Exercise 1，并开始 Problem Set 0 环境设置。
- **可检查产出：** 可用的 Python 环境、Finger Exercise 1 书面答案与完成的 Problem Set 0 配置。

### 第 2 周：迭代与猜测验证
- **主题：** `while` 与 `for` 循环、字符串遍历、guess-and-check 与二进制表示（第 3–4 讲）。
- **练习：** 完成 Finger Exercises 2–3，并实现基于循环的猜测验证程序。
- **可检查产出：** Finger Exercises 2–3 通过，并有一个能求整数立方根的 guess-and-check 程序。

### 第 3 周：浮点与近似方法
- **主题：** 浮点表示、近似方法与二分查找（第 5–6 讲）。
- **练习：** 完成 Finger Exercises 4–5，并在一组输入上对比线性猜测与二分法。
- **可检查产出：** 能报告猜测次数与正确结果的二分法程序，并用多个测试值验证。

### 第 4 周：函数与任务分解
- **主题：** 任务分解、抽象、函数与函数作为对象（第 7–8 讲）。
- **练习：** 完成 Finger Exercises 6–7 与 Problem Set 1，编写带文档字符串的小型辅助函数。
- **可检查产出：** Problem Set 1 程序通过自行编写的测试，并说明一次任务分解取舍。

### 第 5 周：元组、列表、可变性与别名
- **主题：** lambda、元组、列表、列表修改、别名与克隆（第 9–11 讲）。
- **练习：** 完成 Finger Exercises 8–10，开始 Problem Set 2（Hangman），练习函数与循环。另做自拟的列表和元组练习。
- **可检查产出：** 用 `test_ps2_student.py` 检查 Hangman 的辅助函数，并测试自拟练习中的列表克隆、别名与元组示例。

### 第 6 周：列表推导式、测试与异常
- **主题：** 列表推导式、测试调试、异常与断言（第 12–13 讲）。
- **练习：** 完成 Problem Set 2（Hangman）。自拟练习中，为前面代码补充断言与异常测试，并尝试非法输入。
- **可检查产出：** 用题面交互示例检查 Hangman，并运行 `test_ps2_student.py`。在自拟调试练习中记录一次修复。

### 第 7 周：字典与递归
- **主题：** 字典、递归与非数值数据的递归（第 14–16 讲）。
- **练习：** 完成 Problem Set 3（Document Distance），练习字典和辅助函数。开始 Problem Set 4 Part A，练习递归树操作。
- **可检查产出：** Document Distance 通过 `test_ps3_student.py`，树练习通过 `test_ps4a_student.py`。

### 第 8 周：类与继承
- **主题：** Python 类、方法、属性与继承（第 17–19 讲）。
- **练习：** 继续完成 Problem Set 4 的 Part B 和 Part C。另按课堂示例自拟一个小型类层次。
- **可检查产出：** Part B 和 Part C 通过 `test_ps4bc_student.py`。在自拟练习中检查继承与方法重写。

### 第 9 周：面向对象示例、计时与 Big O
- **主题：** 面向对象 Fitness Tracker 示例、程序计时、操作计数、Big O 与 Theta（第 20–22 讲）。
- **练习：** 对同一任务的两种实现计时并判断增长阶，完成部分 Problem Set 练习。
- **可检查产出：** 计时表与对所用算法的 Big O/Theta 简要分析。

### 第 10 周：复杂度示例与排序
- **主题：** 复杂度类别示例与排序算法（第 23–24 讲）。
- **练习：** 实现插入排序与归并排序，比较次数或耗时，并完成 Problem Set 5。
- **可检查产出：** 通过正确性测试的排序实现，以及实测对比表。

### 第 11 周：绘图、哈希与模拟
- **主题：** 绘图、列表访问、哈希、模拟与课程总结（第 25–26 讲）。
- **练习：** 绘制计时或模拟结果，测试哈希查找，并复习复杂度笔记。
- **可检查产出：** 生成的图表，以及带可复现输入的简短模拟报告。

### 第 12 周：综合与自拟项目
- **主题：** 函数、数据结构、面向对象、测试与复杂度的综合复习。
- **练习：** 完成上面的自拟项目，并补齐 README 与测试。
- **可检查产出：** 可运行的 Python 项目，包含测试、样例输入输出与简短设计说明。

## 课程资源

- 课程网站：[OCW 逐讲材料](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/material-by-lecture/)
- 课程视频：[OCW 讲座视频](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-videos/)、[2022 秋季 YouTube 播放列表](https://www.youtube.com/playlist?list=PLUl4u3cNGP62A-ynp6v6-LGBCzeH3VAQB)、B 站[中文免费精翻](https://www.bilibili.com/video/BV1WE421V7bL?spm_id_from=333.788.videopod.sections&vd_source=3181deb7fb0c10621dd8dbdf8ab90a04)（版本说明见[此处](https://github.com/Alidme/MIT6.100L?tab=readme-ov-file#%E5%85%B3%E4%BA%8E%E4%B8%AD%E6%96%87%E7%B2%BE%E7%BF%BB%E7%9A%84%E8%AF%B4%E6%98%8E)）
- 课程教材：John Guttag *Introduction to Computation and Programming Using Python* 第三版（可选参考，仅用 OCW 也可学习）
- 课程作业：[Problem Sets 0–5](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/lists/problem-sets/)、[Finger Exercises](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/finger-exercises/)
- 补充材料：[Materials by Type](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/materials-by-type/)

## 资源汇总

@Alidme 整理的课程食用指南见 [MIT6.100L 食用指南（持续更新）](https://k14eszn58mj.feishu.cn/docx/NFxmd1JxPodkWjxeuHIcSK5Qnag)，Problem Sets 实现见 [Alidme/MIT6.100L - GitHub](https://github.com/Alidme/MIT6.100L)。
