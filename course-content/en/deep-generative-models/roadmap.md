# Deep Generative Models Roadmap

This roadmap follows the Deep Generative Models Roadmap from [cs-self-learning](https://github.com/PKUFlyingPig/cs-self-learning/blob/master/docs/%E6%B7%B1%E5%BA%A6%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B/roadmap.md), originally contributed by Yinmin Zhong in upstream commit [2b4ba63b](https://github.com/PKUFlyingPig/cs-self-learning/commit/2b4ba63b099265e21f17f5382e3d04a0afffc871) on 2025-06-07. It keeps the original two-track reading order and was checked on 2026-12-21 against each course's official page. Links point to the local guides in this catalog unless marked as an external recommendation.

Start with the generative-model foundations to understand how a model learns to produce new samples. Work through the mathematics and a training exercise, then compare diffusion and flow models with GANs and variational autoencoders. For language models, study pretraining and inference before choosing courses on systems, applications, alignment, and multimodal models. Language models and the other families in this guide all contribute to AI-generated content (AIGC).

## Generative-model foundations

- [MIT 6.S184: Generative AI with Stochastic Differential Equations](./MIT6.S184.md): MIT IAP 2026 introduction to flow matching and diffusion models from ODEs and SDEs, with three public labs that build a latent diffusion model from scratch.
- [MIT 6.S978: Deep Generative Models](./MIT6.S978.md): Fall 2024 graduate seminar covering VAE, autoregressive, GAN, diffusion, flow-matching, and application papers, with bi-weekly problem sets and a final project.
- [Stanford CS236: Deep Generative Models](https://deepgenerativemodels.github.io/): external recommendation from the upstream roadmap; a probability-modelling route through autoregressive models, VAEs, flows, GANs, energy-based models, score matching, and diffusion.
- [UC Berkeley CS294-158: Deep Unsupervised Learning](./CS294-158.md): Spring 2024 course covering generative models and self-supervised learning, with four implementation homeworks, a midterm, and a research-style final project.
- [CMU 10-423/623/723: Generative AI](./CMU10423.md): Fall 2026 course connecting Transformer language models, diffusion, multimodal generation, adaptation, safety, and scaling, with a team project and poster.

## Large language models in `deep-generative-models/large-language-models`

These guides live in the nested `large-language-models` directory under deep generative models:

- [Stanford CS336: Language Modeling from Scratch](./large-language-models/CS336.md): Spring 2026 course building tokenization, Transformer architecture, systems optimization, scaling laws, data pipelines, and reasoning RL from scratch; assignments require substantial GPU time.
- [Stanford CS224G: Building and Scaling LLM Applications](./large-language-models/CS224G.md): Winter 2026 project course organised as four two-week sprints, covering context engineering, agentic workflows, evaluation, production deployment, voice AI, and a Demo Day.
- [Hugging Face LLM Course](./large-language-models/HuggingFace-LLM-Course.md): free self-paced course on Transformers, Datasets, Tokenizers, fine-tuning, sharing models, demos, curated datasets, and reasoning-model RL with notebooks and quizzes.
- [Full Stack Deep Learning: LLM Bootcamp](./large-language-models/Full-Stack-Deep-Learning.md): free April 2023 bootcamp recordings plus the 2022 course on prompt engineering, augmented language models, LLMOps, evaluation, deployment, and monitoring.
- [Stanford CS324: Large Language Models](./large-language-models/CS324.md): archived Winter 2021-22 survey of LLM capabilities, harms, data, security, legality, modelling, training, parallelism, scaling, and adaptation, with two projects.
- [CMU 11-868: Large Language Model Systems](./large-language-models/CMU11-868.md): Fall 2026 systems course on GPU kernels, MiniTorch, transformers, distributed training, quantization, serving, and a team project; five required and two optional assignments.
- [CMU 11-667: Large Language Models: Methods and Applications](./large-language-models/CMU11-667.md) and [CMU 11-711: Advanced NLP](./large-language-models/CMU11-711.md): model- and application-focused courses covering LLM training, evaluation, adaptation, retrieval, alignment, and research projects. The current cmu-llms.org page hosts Spring 2026 11-766; Fall 2025 is the latest 11-667 offering.

## Large language model systems in `deep-generative-models`

- [CMU 15-779: Advanced Topics in Machine Learning Systems (LLM Edition)](./CMU15-779.md): systems course on GPU programming, ML compilation, graph optimization, distributed training, and LLM serving with weekly paper reviews and a team project.

## Large language models in the top-level `large-language-models` directory

These guides live in the sibling `large-language-models` directory and cover inference, agents, alignment, and multimodal systems:

- [UC Berkeley CS294/194-196: Large Language Model Agents](../large-language-models/Berkeley-LLM-Agents.md): Fall 2024 lecture series and public MOOC on reasoning, planning, tool use, RAG, code generation, robotics, evaluation, safety, and multi-agent systems.
- [CMU 11-664/763: Inference Algorithms for Language Modeling](../large-language-models/CMU11-664.md): Fall 2025 course implementing decoding, reward-guided meta-decoding, and an inference server with batching, KV caching, and speculative decoding.
- [CMU 11-777: Multimodal Machine Learning](../large-language-models/CMU11-777.md): Fall 2024 project-based course on multimodal representations, fusion, alignment, transformers, generation, embodiment, and vision-language models.
- [ETH Zurich: Large Language Models](../large-language-models/ETH-LLM.md): Spring 2025 theoretical and practical course from probabilistic foundations through fine-tuning, RAG, RLHF, security, and privacy, with public course notes.
- [Peking University: Large Language Models and Alignment](../large-language-models/PKU-LLM-Alignment.md): Spring 2025 course on pretraining, SFT, RLHF, DPO, multimodal alignment, CUDA, and NVIDIA DPU programming, with three substantial homeworks.
- [Tsinghua IIIS: Large Language Models from Scratch](../large-language-models/Tsinghua-LLM-From-Scratch.md): Fall 2025 course on GPU programming, Triton kernels, scaling laws, optimizers, data curation, Qwen architectures, post-training systems, and a team project.

## Additional reference lists

- [Awesome-LLM](https://github.com/Hannibal046/Awesome-LLM): a curated list of LLM-related resources.
- [LLMSys-PaperList](https://github.com/AmberLJC/LLMSys-PaperList): a collection of system-related papers on LLMs.
- [MLsys-Guide](https://github.com/PKU-DAIR/Starter-Guide/blob/main/docs/systems/Readme.md): a beginner's guide to deep learning systems.
