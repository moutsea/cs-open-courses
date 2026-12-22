# Hugging Face LLM Course

## 课程简介

- 所属大学：Hugging Face
- 先修要求：熟练掌握 Python，并了解基础机器学习或深度学习
- 编程语言：Python
- 课程难度：🌟🌟🌟
- 预计学时：60-80 学时

### 概述

第一次用 Hugging Face 工具链，可以按自己的节奏免费做 Notebook。课程从 Transformers、Datasets 和 Tokenizers 练到微调、演示及推理模型，并用测验检查理解。

### 范围、版本与访问

只读讲义或打开 Notebook 可以从 <https://huggingface.co/learn/llm-course/en/chapter1/1> 直接开始。课程免费开源，源码在 <https://github.com/huggingface/course>，社区提供简体中文等译本。部分章节同时给 PyTorch 和 TensorFlow 版本。复跑旧 Notebook 时先固定依赖，减少库更新带来的差异。

要在 Colab 执行代码，先登录 Google。参加[第 1 章考试](https://huggingface.co/learn/llm-course/en/chapter1/11)与[第 11 章考试](https://huggingface.co/learn/llm-course/en/chapter11/7)均需登录 Hugging Face 账号。用同一个免费账号也可把模型、数据集或演示推到 Hub。2026-12-21 核对时，主页说明目前没有官方证书，认证项目仍在筹备中；目录中部分测验虽带认证标记。

### 课程内容

课程包括环境配置（第 0 章）、Transformer 模型与 LLM 推理（第 1 章）、使用 Transformers 管道、分词器与优化推理部署（第 2 章）、微调预训练模型与学习曲线诊断（第 3 章）、在 Hub 分享模型与分词器并编写模型卡片（第 4 章）、Datasets 库及大数据、自定义数据集与 FAISS 语义检索（第 5 章）、从归一化到 BPE、WordPiece、Unigram 的分词器构建（第 6 章）、词元分类、掩码语言建模、翻译、摘要、因果语言模型训练与问答等经典任务（第 7 章）、求助与调试（第 8 章）、用 Gradio 构建并分享演示（第 9 章）、用 Argilla 整理数据集（第 10 章）、用 SFTTrainer 与 LoRA 微调大语言模型（第 11 章），以及用 GRPO 与 TRL 构建推理模型（第 12 章）。

### 作业与项目

第 1–11 章有章末测验。第 12 章安排 GRPO 实作，末节为 [Coming soon](https://huggingface.co/learn/llm-course/en/chapter12/7)。许多小节配有可运行的 Notebook。公开课程没有监考考试或正式评分，按自定进度完成。最自然的结课任务是自拟小项目：微调或适配一个模型，并发布到 Hub。

- **步骤与产出：** 选用小型开源模型和公开数据集，用 Trainer 或 SFTTrainer 试 LoRA；把数据来源、训练超参数和留出集结果写进模型卡片，发布到 Hub。若想让别人直接试用，再补一个 Gradio 演示。
- **检查方法：** 先记下模型、数据集和库的版本，再挑几条样例检查分词和标签是否对应。评测集要留到测量时使用，同一批样例上比较零样本或基座模型基线与微调结果。演示可单独拿空输入和异常输入试一遍。
- **易错点：** 训练损失下降后，仍需在未用于训练或调参的数据上验证收益。复跑 Notebook 前把依赖固定下来，减少导入和接口版本问题。上传模型或数据时补齐许可和数据卡片，给课程及数据作者署名。分享结课产物时注明是个人自学作品，避免和官方证书混淆。

### 每周自学计划

以下 8 周按课程章节安排，属于自学顺序，不是官方时间表。

#### 第 1 周：环境配置与 Transformer 模型

- **主题：** 第 0 章环境配置，第 1 章导论、pipeline 与 Transformer 架构。
- **练习：** 先用一条输入看 tokenizer 把文字拆成什么，再在本地或 Colab 跑通情感分析和生成两条 pipeline。
- **可检查产出：** 在可运行 Notebook 中结合结果，解释 encoder-only、decoder-only 和 encoder-decoder 的区别。

#### 第 2 周：使用 Transformers

- **主题：** 第 2 章 pipeline 内部机制、模型、分词器、填充与截断、批处理及优化推理。
- **练习：** 拿几条长短不同的情感文本组成一批，用填充和注意力掩码跑分类。用 `AutoTokenizer` 和下方的分类模型载入与第 1 周情感分析 pipeline 相同的检查点，确保比较用的是同一组输入。

  ```
  AutoModelForSequenceClassification
  ```

- **可检查产出：** 对照表用来对比脚本和 pipeline 的标签和分数。脚本侧对 logits 沿标签维度做 `softmax`，最高分通过 `model.config.id2label` 对应到标签。

#### 第 3 周：微调

- **主题：** 第 3 章数据处理、Trainer API、完整训练循环与学习曲线诊断。
- **练习：** 拿一个小文本分类集做同题对照，用 Trainer 和手写训练循环微调小型预训练模型。
- **可检查产出：** 结论说明是否出现过拟合或欠拟合，并标出作为依据的训练曲线和评测指标。

#### 第 4 周：在 Hub 分享

- **主题：** 第 4 章 Hub 仓库、加载预训练模型、推送模型与分词器、模型卡片。
- **练习：** 先把数据、指标、局限和许可写清楚，再把模型卡片和微调后的 checkpoint 一起放到个人 Hub 仓库。
- **可检查产出：** 提供能找到 checkpoint 的 Hub 链接，公开或私有均可，同仓附模型卡片。

#### 第 5 周：数据集与分词器

- **主题：** 第 5 章 Datasets 切片、内存映射、自定义数据集、FAISS 语义检索，以及第 6 章分词器训练。
- **练习：** 选本地文件制作可载入的数据集，再挑其中的文本给小型 BPE 分词器学习词表。
- **可检查产出：** 用编码和解码的往返结果核对分词。另附数据集统计和一个小规模语义检索演示。

#### 第 6 周：经典 NLP 任务

- **主题：** 第 7 章词元分类、掩码语言建模、翻译、摘要、因果语言模型训练与问答。
- **练习：** 给摘要或问答模型选一个任务做微调。评测时抽十条预测，逐条找出偏差并解释原因。
- **可检查产出：** 把十条分析和任务指标表放在一起，附命令让读者能重新训练。

#### 第 7 周：演示、数据集与 LLM 微调

- **主题：** 第 9 章 Gradio 演示、第 10 章 Argilla 数据整理、第 11 章 SFTTrainer 与 LoRA。
- **练习：** 从小型指令数据跑一次 LoRA SFT，检查对话模板与训练输入的关系，再让微调模型接入 Gradio。
- **可检查产出：** 本地演示用来试跑对话，另附模板检查结果和适配器训练指标。

#### 第 8 周：推理模型与结课项目

- **主题：** 第 12 章推理模型、TRL 中的 GRPO 与结课项目整合。
- **练习：** 为自学项目补完卡片，交代如何获得评测结果。读完 DeepSeek R1 和 GRPO 的材料后，算力允许的话，可运行或模拟一次小规模的 GRPO 练习。
- **可检查产出：** 把模型卡片标注为自学成果，附评测总结与能复跑的结课仓库。

## 课程资源

- 课程网站：<https://huggingface.co/learn/llm-course/en/chapter1/1>
- 课程仓库：<https://github.com/huggingface/course>
- 课程资料：交互式章节、Notebook 和测验均可从课程网站进入
- 环境配置：<https://huggingface.co/learn/llm-course/en/chapter0/1>
