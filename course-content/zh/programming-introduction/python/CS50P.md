# CS50P Introduction to Programming with Python

## 课程简介

- 所属大学：Harvard University
- 先修要求：无
- 编程语言：Python
- 课程难度：🌟🌟
- 预计学时：30-40 小时

哈佛 CS50P 是一门 10 周的 Python 入门课，覆盖函数、控制流、异常、库、测试、文件、正则表达式与面向对象编程。

### 概述

资料核对：2026-12-21。CS50P（CS50's Introduction to Programming with Python）由 David J. Malan 讲授，以 OpenCourseWare 形式发布于 https://cs50.harvard.edu/python/ 。当前页面列出编号 0–9 的 10 周内容、编号 0–8 的 9 个 Problem Set 和一个 Final Project。每周主题依次为函数与变量、条件、循环、异常、库、单元测试、文件输入输出、正则表达式、面向对象编程与杂项。课程不要求编程基础，定位为 Python 专门课程而非通用计算机科学导论，可在 CS50x 之前、期间或之后学习。最终项目截止时间为 2027-06-30。

2026-12-22 核对访问条件：全部讲次、短视频、讲义与 Problem Set 说明通过 OpenCourseWare 免费公开，课程页链接官方 YouTube 播放列表。提交 Problem Set 与最终项目以获得反馈、使用成绩册需要免费的 edX 账号；cs50.dev 提供浏览器内的 CS50 Codespace。首次提交前，用 GitHub 登录，点击 **Authorize CS50**，勾选同意授课方访问你的提交，再点击 **Join course** 加入课程。Bitcoin Price Index 需要注册 CoinCap 账号并获取 v3 API 密钥。Verified Certificate 与 Professional Certificate 为另行付费选项。课程不要求教材，教务按学术诚信政策抽查提交。

## 作业与最终项目

下面 9 个 Problem Set 与 Final Project 属于 CS50P 官方考核。每个 Problem Set 包含若干短小的 Python 练习，题目列表见对应说明页。

### Problem Set 0：函数与变量（官方）

- **步骤与产出：** 完成 Indoor Voice、Playback Speed、Making Faces、Einstein 与 Tip Calculator。按 [Problem Set 0 说明](https://cs50.harvard.edu/python/psets/0/#what-to-do)提交课程表单。用 GitHub 登录，点击 **Authorize CS50**，勾选同意授课方访问你的提交，再点击 **Join course** 加入课程，然后提交各程序。
- **检查方法：** 用题目样例输入运行每个程序并核对精确输出；通过课程系统提交，并在有提供时于 Codespace 运行 `check50`。
- **易错点：** 输出多出空格或标点、Tip Calculator 使用整数除法，以及漏交表单。

### Problem Set 1：条件（官方）

- **步骤与产出：** 完成 Deep Thought、Home Federal Savings Bank、File Extensions、Math Interpreter 与 Meal Time。
- **检查方法：** 测试每个条件分支与非法边界输入，并用 `check50` 核对输出格式。
- **易错点：** 字符串比较方式错误、文件扩展名未做大小写不敏感处理，以及 Meal Time 的小数时间转换错误。

### Problem Set 2：循环（官方）

- **步骤与产出：** 完成 camelCase、Coke Machine、twttr（移除输入文本中的大小写元音）、Vanity Plates 与 Nutrition Facts。
- **检查方法：** 检查循环终止条件、累计输出和非法输入处理。
- **易错点：** 非法输入导致死循环、边遍历字符串边删除字符，以及车牌规则中数字位置或标点判断错误。

### Problem Set 3：异常（官方）

- **步骤与产出：** 完成 Fuel Gauge、Felipe's Taqueria、Grocery List 与 Outdated。
- **检查方法：** 覆盖 `ValueError`、`EOFError` 与 `KeyError` 路径，核对菜单大小写与日期转换输出。
- **易错点：** 捕获过宽的异常、允许负数或超过 100 的油量，以及菜单键大小写不一致。

### Problem Set 4：库（官方）

- **步骤与产出：** 完成 Emojize、Frank, Ian and Glen's Letters、Adieu, Adieu、Guessing Game、Little Professor 与 [Bitcoin Price Index](https://cs50.harvard.edu/python/psets/4/bitcoin/#before-you-begin)。做 Bitcoin Price Index 时，先注册 CoinCap 账号，在控制台获取 v3 API 密钥，并在 `bitcoin.py` 中使用该密钥。
- **检查方法：** 验证第三方库导入、命令行参数、随机游戏行为，以及 JSON/API 错误处理，并运行 `check50`。用 `python bitcoin.py 1` 请求实际的 CoinCap v3 API，确认密钥有效。`check50` 使用模拟响应。
- **易错点：** 用固定输出代替调用指定库、未检查 `sys.argv`，以及遇到网络或 JSON 错误直接崩溃。

### Problem Set 5：单元测试（官方）

- **步骤与产出：** 完成 twttr 测试练习、Back to the Bank、Re-requesting a Vanity Plate 与 Refueling：把先前程序重构成可导入函数，并编写 `pytest` 测试。
- **检查方法：** 本地运行 `pytest`，确认测试覆盖合法、非法和边界输入，而不只测正常路径。
- **易错点：** 函数只打印不返回值、在测试中导入主脚本执行代码，以及只写断言真假的空泛测试。

### Problem Set 6：文件输入输出（官方）

- **步骤与产出：** 完成 Lines of Code、Pizza Py、Scourgify 与 CS50 P-Shirt，分别统计代码行、解析 CSV、清理 CSV 数据与编辑图像文件。
- **检查方法：** 用给定文件运行程序，核对输出文件内容、缺失文件处理，并在可用时运行 `check50`。
- **易错点：** 打开文件后未关闭、未正确处理 CSV 表头、覆盖不应修改的输入文件，以及假定固定文件名。

### Problem Set 7：正则表达式（官方）

- **步骤与产出：** 用正则完成 NUMB3RS、Watch on YouTube、Working 9 to 5 与 Regular, um, Expressions。
- **Response Validation：** 在 `response.py` 中用 `validator-collection` 或 `validators` 检查邮箱语法，不得使用 `re`。
- **检查方法：** 测试正则匹配与近似但不匹配的输入。Response Validation 对语法正确、错误的邮箱分别输出 `Valid`、`Invalid`。
- **易错点：** 忘记 `^` 与 `$` 锚点、量词贪婪导致错误匹配，以及未校验整个输入字符串。

### Problem Set 8：面向对象编程（官方）

- **步骤与产出：** 完成 Seasons of Love 和 Cookie Jar。CS50 Shirtificate 用 `fpdf2` 生成 `shirtificate.pdf`，继承 `FPDF` 可选。
- **检查方法：** 运行 `pytest test_jar.py`，核对只读属性 `capacity` 和 `size`、非法容量及存取边界。打开 `shirtificate.pdf`，检查标题、衬衫图和姓名的位置。
- **易错点：** 使用可变默认参数、漏查容量或取出数量，以及修改类属性而非实例属性。

### Final Project（官方）

- **步骤与产出：** 在 `project.py` 中实现包含 main 函数与至少 3 个其他函数的程序，在 `test_project.py` 中用 pytest 为其中至少 3 个函数写测试，并在 `requirements.txt` 列出依赖。于 2027-06-30 前按[官方提交说明](https://cs50.harvard.edu/python/project/#how-to-submit)完成提交。将不超过 3 分钟的演示上传到 YouTube 或其他可访问的视频平台，可设为不公开列出，不能设为私享。填写并提交第一步中的表单。在多段 `README.md` 中写明项目名称、视频 URL 和项目说明，然后在存放 README 和代码的项目目录运行 `submit50 cs50/problems/2022/python/project`。
- **检查方法：** 本地 `pytest` 通过，能在干净环境按 `requirements.txt` 运行，并确认 README 解释各文件及设计取舍。提交几分钟后，打开成绩册 [cs50.me/cs50p](https://cs50.me/cs50p) 触发结课检查。如果其他作业也已完成，在成绩册确认课程已完成。
- **易错点：** 必需函数嵌套在类或函数内、测试函数命名不符合 `test_` 加函数名、缺少依赖列表、项目规模小于一个 Problem Set，以及 README 内容过短。

## 自学周计划

以下 10 周对应 CS50P 的第 0–9 周；Final Project 独立于 10 周讲授内容，要求见上文。

### 第 0 周：函数与变量
- **主题：** 函数、参数、返回值、变量、类型与输出格式化。
- **练习：** 观看第 0 周，完成 Problem Set 0（Indoor Voice、Playback Speed、Making Faces、Einstein、Tip Calculator）。
- **可检查产出：** 5 个提交程序通过本地或 check50 检查，输出格式精确一致。

### 第 1 周：条件
- **主题：** 布尔表达式、条件语句与分支逻辑。
- **练习：** 完成 Problem Set 1（Deep Thought、Home Federal Savings Bank、File Extensions、Math Interpreter、Meal Time）。
- **可检查产出：** 每个条件分支（含非法输入）均有通过检查的记录。

### 第 2 周：循环
- **主题：** `while` 与 `for` 循环、输入校验与字符串处理。
- **练习：** 完成 Problem Set 2（camelCase、Coke Machine、twttr、Vanity Plates、Nutrition Facts）。twttr 要移除输入文本中的大小写元音。
- **可检查产出：** 通过提供的测试。Coke Machine 首次输入 `30` 后应仍显示 `Amount Due: 50` 并继续收币，累计有效金额至少达到 50 美分才结束并显示找零。

### 第 3 周：异常
- **主题：** 抛出与捕获异常、`try`/`except` 与结构化错误处理。
- **练习：** 完成 Problem Set 3（Fuel Gauge、Felipe's Taqueria、Grocery List、Outdated）。
- **可检查产出：** 每个程序的错误路径测试，以及通过的 check50 结果。

### 第 4 周：库
- **主题：** 导入模块、第三方包、命令行参数、API 与随机数。
- **练习：** 完成 Problem Set 4（Emojize、Frank, Ian and Glen's Letters、Adieu, Adieu、Guessing Game、Little Professor、Bitcoin Price Index）。做 Bitcoin Price Index 前，注册 CoinCap 账号并获取 v3 API 密钥。
- **可检查产出：** 用样例输入和错误场景验证通过的程序，其中 `bitcoin.py` 还须通过实际的 CoinCap v3 API 验证。

### 第 5 周：单元测试
- **主题：** `pytest`、测试函数、为可测试性重构与边界覆盖。
- **练习：** 完成 Problem Set 5：重构前面四个程序并为每个函数补测试。
- **可检查产出：** `pytest` 全部通过，且同时包含合法与非法输入用例。

### 第 6 周：文件输入输出
- **主题：** 读写文本、CSV 与二进制文件，PIL 图像基础。
- **练习：** 完成 Problem Set 6（Lines of Code、Pizza Py、Scourgify、CS50 P-Shirt）。
- **可检查产出：** 生成指定输出文件，且遇到缺失或格式错误文件不崩溃。

### 第 7 周：正则表达式
- **主题：** 正则语法、分组、锚点、校验与提取。
- **练习：** 完成 Problem Set 7 中的正则练习。
- **Response Validation：** 在 `response.py` 中用 `validator-collection` 或 `validators` 检查邮箱语法，不得使用 `re`。
- **可检查产出：** 正则练习通过所提供的测试。Response Validation 对语法正确的邮箱输出 `Valid`，对语法错误的邮箱输出 `Invalid`。

### 第 8 周：面向对象编程
- **主题：** 类、对象、方法、属性、继承与封装。
- **练习：** 完成 Problem Set 8（Seasons of Love、Cookie Jar、CS50 Shirtificate）。Shirtificate 继承 `FPDF` 可选。
- **可检查产出：** 运行 `pytest test_jar.py` 检查只读属性 `capacity` 和 `size` 及存取边界。打开 `shirtificate.pdf` 检查个性化排版。

### 第 9 周：其他内容
- **主题：** 集合、全局变量、常量、类型提示、`argparse` 及其他 Python 特性。
- **练习：** 复习 Et Cetera 讲次，把前面一个程序重构成带类型提示与 `argparse` 的命令行工具，并规划最终项目。
- **可检查产出：** 带类型提示与参数解析的重构程序，以及一页最终项目计划。

## 课程资源

- 课程网站：[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/)
- 课程视频：[CS50P 2022 YouTube 播放列表](https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V)、[2022 B 站版本](https://www.bilibili.com/video/BV1z5411X7wX)
- 课程教材：无指定教材
- 课程作业：[Problem Sets 0–8](https://cs50.harvard.edu/python/psets/) 与 [Final Project](https://cs50.harvard.edu/python/project/)

## 资源汇总

@csfive 整理的课程笔记与作业实现见 [csfive/CS50P - GitHub](https://github.com/csfive/CS50P)。
