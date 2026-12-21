# 深度生成模型学习路线

本路线沿用 [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/blob/master/docs/%E6%B7%B1%E5%BA%A6%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B/roadmap.md) 的 Deep Generative Models Roadmap，原作者为 Yinmin Zhong（上游提交 [2b4ba63b](https://github.com/PKUFlyingPig/cs-self-learning/commit/2b4ba63b099265e21f17f5382e3d04a0afffc871)，2025-06-07）。路线保留原来的两条阅读主线，并于 2026-12-21 对照各课程官方页面核对更新；除标注为外部推荐的条目外，课程链接均指向本站中文指南。

想弄清图像等内容如何生成，可以先选一门带实验的基础课，把数学原理用到模型训练中。学过扩散与流模型后，再对照 VAE 和 GAN，看看各类模型怎样生成新样本。大语言模型也是深度生成模型的一类。若想深入这一方向，先看预训练与推理，再按目标选择系统、应用、对齐或多模态课程。人工智能生成内容（AIGC）可以用到这两条路线介绍的模型。

## 生成模型基础

- [MIT 6.S184: Generative AI with Stochastic Differential Equations](./MIT6.S184.md)：MIT 2026 年 IAP 课程，从常微分与随机微分方程讲解流匹配和扩散模型，三个公开实验从零构建潜空间扩散模型。
- [MIT 6.S978: Deep Generative Models](./MIT6.S978.md)：2024 年秋季研究生研讨课，覆盖 VAE、自回归、GAN、扩散、流匹配与应用论文，含双周习题与期末项目。
- [Stanford CS236: Deep Generative Models](https://deepgenerativemodels.github.io/)：上游路线图补充的外部推荐，从概率建模视角系统讲解自回归模型、VAE、流、GAN、能量模型、得分匹配与扩散。
- [UC Berkeley CS294-158: Deep Unsupervised Learning](./CS294-158.md)：2024 年春季课程，覆盖生成模型与自监督学习，含四次实现作业、期中考试与研究型期末项目。
- [CMU 10-423/623/723: Generative AI](./CMU10423.md)：2026 年秋季课程，把 Transformer 语言模型、扩散、多模态生成、适配、安全与扩展训练连在一起，含团队项目与海报展示。

## deep-generative-models/large-language-models 目录下的大语言模型课程

以下指南位于深度生成模型目录下嵌套的 `large-language-models` 子目录：

- [Stanford CS336: Language Modeling from Scratch](./large-language-models/CS336.md)：2026 年春季课程，从零实现分词、Transformer 架构、系统优化、扩展律、数据管线与推理强化学习，作业需要较多 GPU 时间。
- [Stanford CS224G: Building and Scaling LLM Applications](./large-language-models/CS224G.md)：2026 年冬季项目课程，以四个双周冲刺组织上下文工程、Agent 工作流、评测、生产部署、语音 AI 与 Demo Day。
- [Hugging Face LLM Course](./large-language-models/HuggingFace-LLM-Course.md)：免费自定进度课程，通过 Notebook 与测验学习 Transformers、Datasets、Tokenizers、微调、模型分享、演示、数据集整理与推理模型强化学习。
- [Full Stack Deep Learning: LLM Bootcamp](./large-language-models/Full-Stack-Deep-Learning.md)：2023 年 4 月免费 Bootcamp 录像与 2022 年课程，覆盖提示工程、增强语言模型、LLMOps、评测、部署与监控。
- [Stanford CS324: Large Language Models](./large-language-models/CS324.md)：2021–2022 冬季归档课程，梳理 LLM 能力、危害、数据、安全、法律、建模、训练、并行、扩展与适配，含两个项目。
- [CMU 11-868: Large Language Model Systems](./large-language-models/CMU11-868.md)：2026 年秋季系统课程，覆盖 GPU 算子、MiniTorch、Transformer、分布式训练、量化、服务部署与团队项目，含五次必做和两次选做作业。
- [CMU 11-667: Large Language Models: Methods and Applications](./large-language-models/CMU11-667.md) 与 [CMU 11-711: Advanced NLP](./large-language-models/CMU11-711.md)：偏重模型与应用的课程，覆盖 LLM 训练、评测、适配、检索、对齐与研究项目。当前 cmu-llms.org 展示 2026 年春季 11-766，2025 年秋季是 11-667 最近一期。

## `deep-generative-models` 目录下的大语言模型系统课程

- [CMU 15-779: Advanced Topics in Machine Learning Systems (LLM Edition)](./CMU15-779.md)：系统课程，覆盖 GPU 编程、机器学习编译、图级优化、分布式训练与 LLM 服务，含每周论文阅读和团队项目。

## 顶级 large-language-models 目录下的大语言模型课程

以下指南位于同级的 `large-language-models` 目录，侧重推理、Agent、对齐与多模态系统：

- [UC Berkeley CS294/194-196: Large Language Model Agents](../large-language-models/Berkeley-LLM-Agents.md)：2024 年秋季系列讲座与公开 MOOC，覆盖推理、规划、工具调用、RAG、代码生成、机器人、评测、安全与多智能体系统。
- [CMU 11-664/763: Inference Algorithms for Language Modeling](../large-language-models/CMU11-664.md)：2025 年秋季课程，实现解码、奖励引导元解码与带批处理、KV cache、投机解码的推理服务。
- [CMU 11-777: Multimodal Machine Learning](../large-language-models/CMU11-777.md)：2024 年秋季项目制课程，覆盖多模态表示、融合、对齐、Transformer、生成、具身与视觉语言模型。
- [ETH Zurich: Large Language Models](../large-language-models/ETH-LLM.md)：2025 年春季课程，从概率基础讲到微调、RAG、RLHF、安全与隐私，配有公开课程笔记。
- [Peking University: Large Language Models and Alignment](../large-language-models/PKU-LLM-Alignment.md)：2025 年春季课程，覆盖预训练、SFT、RLHF、DPO、多模态对齐、CUDA 与 NVIDIA DPU 编程，含三次大作业。
- [Tsinghua IIIS: Large Language Models from Scratch](../large-language-models/Tsinghua-LLM-From-Scratch.md)：2025 年秋季课程，覆盖 GPU 编程、Triton 算子、扩展律、优化器、数据筛选、Qwen 架构、后训练系统与团队项目。

## 其他参考资料

- [Awesome-LLM](https://github.com/Hannibal046/Awesome-LLM)：大语言模型相关资料汇总。
- [LLMSys-PaperList](https://github.com/AmberLJC/LLMSys-PaperList)：大语言模型系统相关论文汇总。
- [MLsys-Guide](https://github.com/PKU-DAIR/Starter-Guide/blob/main/docs/systems/Readme.md)：深度学习系统入门指南。
