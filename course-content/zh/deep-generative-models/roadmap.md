# 深度生成模型学习路线

本路线沿用 [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/blob/master/docs/%E6%B7%B1%E5%BA%A6%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B/roadmap.md) 的 Deep Generative Models Roadmap，原作者为 Yinmin Zhong（上游提交 [2b4ba63b](https://github.com/PKUFlyingPig/cs-self-learning/commit/2b4ba63b099265e21f17f5382e3d04a0afffc871)，2025-06-07）。路线保留原来的两条阅读主线，并于 2026-12-21 对照各课程官方页面核对更新；除标注为外部推荐的条目外，课程链接均指向本站中文指南。

想弄清图像等内容如何生成，可以先选一门带实验的基础课，把数学原理用到模型训练中。学过扩散与流模型后，再对照 VAE 和 GAN，看看各类模型怎样生成新样本。大语言模型也是深度生成模型的一类。若想深入这一方向，先看预训练与推理，再按目标选择系统、应用、对齐或多模态课程。人工智能生成内容（AIGC）可以用到这两条路线介绍的模型。

## 生成模型基础

- [MIT 6.S184: Generative AI with Stochastic Differential Equations](./MIT6.S184.md)：想从方程推到代码，可以做三个公开实验，把潜空间扩散模型搭起来。MIT 2026 年 IAP 的讲解用常微分与随机微分方程说明流匹配和扩散。
- [MIT 6.S978: Deep Generative Models](./MIT6.S978.md)：习题每两周一次，完成后可用期末项目把一个问题做深。阅读范围包括 VAE、自回归模型、GAN、扩散、流匹配和应用论文，依据 2024 年秋季研究生研讨课。
- [Stanford CS236: Deep Generative Models](https://deepgenerativemodels.github.io/)：如果更习惯从概率模型入手，可以选上游推荐的这门外部课程。用流和能量模型理解密度建模，再对照自回归、VAE、GAN 以及从得分匹配到扩散的方法。
- [UC Berkeley CS294-158: Deep Unsupervised Learning](./CS294-158.md)：想练模型实现和研究，可以跟 2024 年春季课的四次作业，再挑一个问题做期末项目。生成模型与自监督学习都在课内，另有期中考核。
- [CMU 10-423/623/723: Generative AI](./CMU10423.md)：团队项目和海报适合练习解释模型取舍。2026 年秋季的内容从语言模型和图像扩散出发，也讨论多模态生成、适配、安全与如何扩展训练。

## deep-generative-models/large-language-models 目录下的大语言模型课程

以下指南位于深度生成模型目录下嵌套的 `large-language-models` 子目录：

- [Stanford CS336: Language Modeling from Scratch](./large-language-models/CS336.md)：做实现之前先估算 GPU 时间。沿斯坦福 2026 年春季作业，可以从写分词和 Transformer 入手，再处理系统性能、扩展律、数据和推理强化学习。
- [Stanford CS224G: Building and Scaling LLM Applications](./large-language-models/CS224G.md)：想把原型推进到 Demo Day，可以参考 2026 年冬季的四次双周冲刺。项目涉及上下文工程、Agent 工作流和语音 AI，评测与上线也是交付的一部分。
- [Hugging Face LLM Course](./large-language-models/HuggingFace-LLM-Course.md)：想边读边运行代码，可用免费的 Notebook 和测验按自己的进度学习。工具从分词、数据集和 Transformers 开始，练习延伸到微调、分享模型、做演示、整理数据和推理强化学习。
- [Full Stack Deep Learning: LLM Bootcamp](./large-language-models/Full-Stack-Deep-Learning.md)：如果已有机器学习应用，2022 年课程可以补部署和监控。刚开始做 LLM 应用，可看 2023 年 4 月免费录像来练提示、模型增强和评测，再串起 LLMOps 流程。
- [Stanford CS324: Large Language Models](./large-language-models/CS324.md)：要了解早期研究怎样检验语言模型的长处与风险，可从这两项项目进入 2021–2022 冬季归档。讲座把数据、安全和法律问题与建模、训练、并行、扩展及适配放在同一学期。
- [CMU 11-868: Large Language Model Systems](./large-language-models/CMU11-868.md)：可用五次必做和两次选做作业检查系统实现，再通过团队项目整合。2026 年秋季从 GPU 算子和 MiniTorch 做到 Transformer、分布式训练、量化与服务部署。
- [CMU 11-667: Large Language Models: Methods and Applications](./large-language-models/CMU11-667.md) 与 [CMU 11-711: Advanced NLP](./large-language-models/CMU11-711.md)：想把训练、适配、检索或对齐做成研究项目，可以在两份指南里比较评测和项目要求。找 11-667 时选 2025 年秋季版，该课最近一期在归档里。cmu-llms.org 现展示的是 2026 年春季 11-766。

## `deep-generative-models` 目录下的大语言模型系统课程

- [CMU 15-779: Advanced Topics in Machine Learning Systems (LLM Edition)](./CMU15-779.md)：偏重系统研究的读者可以用每周论文和团队项目串起两类问题：GPU 程序如何通过编译与图优化跑得更快，以及如何分布式训练模型并在训练后提供 LLM 服务。

## 顶级 large-language-models 目录下的大语言模型课程

以下指南位于同级的 `large-language-models` 目录，侧重推理、Agent、对齐与多模态系统：

- [UC Berkeley CS294/194-196: Large Language Model Agents](../large-language-models/Berkeley-LLM-Agents.md)：想跟着公开 MOOC 动手，可从 2024 年秋季讲座找规划和工具调用的例子，再按任务选 RAG、代码生成或机器人。推理、评测、安全和多智能体协作也在讲座范围内。
- [CMU 11-664/763: Inference Algorithms for Language Modeling](../large-language-models/CMU11-664.md)：要自己实现推理服务，可以用 2025 年秋季的作业做对照。先比较解码与奖励引导的元解码，再用批处理、KV cache 和投机解码分析服务表现。
- [CMU 11-777: Multimodal Machine Learning](../large-language-models/CMU11-777.md)：如果已有一个图文、语音或具身方向的题目，可以沿 2024 年秋季项目课做评测。课程讨论表示如何融合、怎样对齐，也涉及 Transformer、生成和视觉语言模型。
- [ETH Zurich: Large Language Models](../large-language-models/ETH-LLM.md)：公开笔记适合回查概率推导。跟 2025 年春季课程练过语言模型基础后，可以用微调、RAG 或 RLHF 检查理解，并读安全和隐私材料。
- [Peking University: Large Language Models and Alignment](../large-language-models/PKU-LLM-Alignment.md)：可从三次大作业估算自学所需时间和硬件。2025 年春季课把预训练、SFT、RLHF、DPO 和多模态对齐，同 CUDA 及 NVIDIA DPU 编程放在一起。
- [Tsinghua IIIS: Large Language Models from Scratch](../large-language-models/Tsinghua-LLM-From-Scratch.md)：想从算子一路练到训练流程，可以跟 2025 年秋季课从 GPU 编程和 Triton 开始，接着读扩展律、优化器、数据筛选、Qwen 架构及后训练系统，最后参考团队项目选题。

## 其他参考资料

- [Awesome-LLM](https://github.com/Hannibal046/Awesome-LLM)：大语言模型相关资料汇总。
- [LLMSys-PaperList](https://github.com/AmberLJC/LLMSys-PaperList)：大语言模型系统相关论文汇总。
- [MLsys-Guide](https://github.com/PKU-DAIR/Starter-Guide/blob/main/docs/systems/Readme.md)：深度学习系统入门指南。
