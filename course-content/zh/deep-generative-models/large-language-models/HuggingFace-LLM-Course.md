# Hugging Face LLM Course

## 课程简介

- 所属大学：Hugging Face
- 先修要求：熟练掌握 Python，并了解基础机器学习或深度学习
- 编程语言：Python
- 课程难度：🌟🌟🌟
- 预计学时：60-80 学时

### 概述

Hugging Face 免费自定进度 LLM 课程，通过 Notebook 与测验学习 Transformers、Datasets、Tokenizers、微调、演示和推理模型。

### 范围、版本与访问

2026-12-21 核对。课程地址为 <https://huggingface.co/learn/llm-course/en/chapter1/1>，源码位于公开仓库 <https://github.com/huggingface/course>。课程完全免费且开源，并提供包括简体中文在内的社区翻译。课程主页说明目前没有官方证书，但正在筹备认证项目；目录中部分章节测验仍带有认证标记。

阅读章节与打开链接的 Notebook 无需账号。[第 1 章考试](https://huggingface.co/learn/llm-course/en/chapter1/11)和[第 11 章考试](https://huggingface.co/learn/llm-course/en/chapter11/7)需登录 Hugging Face 账号。在 Google Colab 中运行 Notebook 需要 Google 账号；向 Hugging Face Hub 推送模型、数据集或 Space 需要免费 Hugging Face 账号。部分章节提供 PyTorch 与 TensorFlow 两种框架选项。库版本会随时间变化，复现旧 Notebook 时应固定依赖版本。

### 课程内容

课程包括环境配置（第 0 章）、Transformer 模型与 LLM 推理（第 1 章）、使用 Transformers 管道、分词器与优化推理部署（第 2 章）、微调预训练模型与学习曲线诊断（第 3 章）、在 Hub 分享模型与分词器并编写模型卡片（第 4 章）、Datasets 库及大数据、自定义数据集与 FAISS 语义检索（第 5 章）、从归一化到 BPE、WordPiece、Unigram 的分词器构建（第 6 章）、词元分类、掩码语言建模、翻译、摘要、因果语言模型训练与问答等经典任务（第 7 章）、求助与调试（第 8 章）、用 Gradio 构建并分享演示（第 9 章）、用 Argilla 整理数据集（第 10 章）、用 SFTTrainer 与 LoRA 微调大语言模型（第 11 章），以及用 GRPO 与 TRL 构建推理模型（第 12 章）。

### 作业与项目

第 1–11 章有章末测验。第 12 章安排 GRPO 实作，末节为 [Coming soon](https://huggingface.co/learn/llm-course/en/chapter12/7)。许多小节配有可运行的 Notebook。公开课程没有监考考试或正式评分，按自定进度完成。最自然的结课任务是自拟小项目：微调或适配一个模型，并发布到 Hub。

- **步骤与产出：** 结课时可以在 Hub 发布一份可复现的模型卡片，附数据来源、训练超参数和留出集结果。选用小型开源模型与公开数据集，用 Trainer 或 SFTTrainer 做 LoRA 微调。需要让读者试用时，再加一个可发布的 Gradio 演示。
- **检查方法：** 先记下模型、数据集和库的版本，再挑几条样例检查分词和标签是否对应。评测集要留到测量时使用，同一批样例上比较零样本或基座模型基线与微调结果。演示可单独拿空输入和异常输入试一遍。
- **易错点：** 训练损失下降后，仍需在未用于训练或调参的数据上验证收益。复跑 Notebook 前把依赖固定下来，减少导入和接口版本问题。上传模型或数据时补齐许可和数据卡片，给课程及数据作者署名。分享结课产物时注明是个人自学作品，避免和官方证书混淆。

### 每周自学计划

以下 8 周按课程章节安排，属于自学顺序，不是官方时间表。

#### 第 1 周：环境配置与 Transformer 模型

- **主题：** 第 0 章环境配置，第 1 章导论、pipeline 与 Transformer 架构。
- **练习：** 配置环境或打开 Colab，运行情感分析与生成 pipeline，并检查分词器输出。
- **可检查产出：** 可运行 Notebook，以及 encoder-only、decoder-only 与 encoder-decoder 模型对比说明。

#### 第 2 周：使用 Transformers

- **主题：** 第 2 章 pipeline 内部机制、模型、分词器、填充与截断、批处理及优化推理。
- **练习：** 用 `AutoTokenizer` 和 `AutoModelForSequenceClassification` 加载与第 1 周情感分析 pipeline 相同的检查点。对同一组变长输入做填充，并用注意力掩码批量推理。
- **可检查产出：** 对分类器的 logits 沿标签维度做 `softmax`，再用 `model.config.id2label` 查出最高分对应的标签。用同一组输入对比脚本与 pipeline 的标签和分数。

#### 第 3 周：微调

- **主题：** 第 3 章数据处理、Trainer API、完整训练循环与学习曲线诊断。
- **练习：** 在小文本分类数据集上微调小型预训练模型，并比较 Trainer 与手写循环。
- **可检查产出：** 训练曲线、评测指标，以及过拟合或欠拟合的简短诊断。

#### 第 4 周：在 Hub 分享

- **主题：** 第 4 章 Hub 仓库、加载预训练模型、推送模型与分词器、模型卡片。
- **练习：** 把微调后的 checkpoint 推送到个人 Hub 仓库，附模型卡片与许可说明。
- **可检查产出：** 公开或私有 Hub 链接，以及包含数据、指标和局限的模型卡片。

#### 第 5 周：数据集与分词器

- **主题：** 第 5 章 Datasets 切片、内存映射、自定义数据集、FAISS 语义检索，以及第 6 章分词器训练。
- **练习：** 从本地文件创建自定义数据集，并在文本样本上训练小型 BPE 分词器。
- **可检查产出：** 数据集统计、分词往返检查与小规模语义检索演示。

#### 第 6 周：经典 NLP 任务

- **主题：** 第 7 章词元分类、掩码语言建模、翻译、摘要、因果语言模型训练与问答。
- **练习：** 为摘要或问答等任务微调一个模型，并对十条预测做错误分析。
- **可检查产出：** 任务指标表、十条错误分析记录与可复现训练命令。

#### 第 7 周：演示、数据集与 LLM 微调

- **主题：** 第 9 章 Gradio 演示、第 10 章 Argilla 数据整理、第 11 章 SFTTrainer 与 LoRA。
- **练习：** 为微调模型构建 Gradio 演示，并在小型指令数据集上完成一次 LoRA SFT 实验。
- **可检查产出：** 本地演示、对话模板检查与适配器训练指标。

#### 第 8 周：推理模型与结课项目

- **主题：** 第 12 章推理模型、TRL 中的 GRPO 与结课项目整合。
- **练习：** 为自学项目补完卡片，交代如何获得评测结果。读完 DeepSeek R1 和 GRPO 的材料后，算力允许的话，可运行或模拟一次小规模的 GRPO 练习。
- **可检查产出：** 把模型卡片标注为自学成果，附评测总结与能复跑的结课仓库。

## 课程资源

- 课程网站：<https://huggingface.co/learn/llm-course/en/chapter1/1>
- 课程仓库：<https://github.com/huggingface/course>
- 课程资料：交互式章节、Notebook 和测验均可从课程网站进入
- 环境配置：<https://huggingface.co/learn/llm-course/en/chapter0/1>
