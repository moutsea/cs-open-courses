# Hugging Face LLM Course

## Course Overview

- University: Hugging Face
- Prerequisites: Good Python skills and basic deep-learning or machine-learning knowledge
- Programming Language: Python
- Course Difficulty: 🌟🌟🌟
- Estimated Study Hours: 60-80 hours

### Overview

Hugging Face's free, self-paced LLM Course teaches Transformers, Datasets, Tokenizers, fine-tuning, demos, and reasoning models with quizzes.

### Scope, Version, and Access

Checked 2026-12-21. The course is hosted at <https://huggingface.co/learn/llm-course/en/chapter1/1> and its source is the public <https://github.com/huggingface/course> repository. It is completely free and open-source, with community translations including Simplified Chinese. The course home page states that no certification is currently available, although a certification program is planned; the table of contents still marks some end-of-chapter quizzes with certification metadata.

Reading the chapters and opening linked notebooks requires no account. The [Chapter 1 exam](https://huggingface.co/learn/llm-course/en/chapter1/11) and [Chapter 11 exam](https://huggingface.co/learn/llm-course/en/chapter11/7) require signing in to a Hugging Face account. Running notebooks in Google Colab requires a Google account; pushing models, datasets, or Spaces to the Hugging Face Hub requires a free Hugging Face account. Some chapters include framework tabs for PyTorch and TensorFlow. Library versions change over time, so pin versions when reproducing older notebooks.

### Course Content

The course spans setup (Chapter 0), Transformer models and inference with LLMs (Chapter 1), using Transformers, pipelines, tokenizers, and optimized inference deployment (Chapter 2), fine-tuning a pretrained model and understanding learning curves (Chapter 3), sharing models and tokenizers on the Hub and building model cards (Chapter 4), the Datasets library including large datasets, custom datasets, and semantic search with FAISS (Chapter 5), building Tokenizers from normalization through BPE, WordPiece, and Unigram (Chapter 6), classical NLP tasks such as token classification, masked language modeling, translation, summarization, causal language model training, and question answering (Chapter 7), asking for help and debugging (Chapter 8), building and sharing Gradio demos (Chapter 9), curating datasets with Argilla (Chapter 10), fine-tuning LLMs with SFTTrainer and LoRA (Chapter 11), and building reasoning models with GRPO and TRL (Chapter 12).

### Assignments and Projects

Chapters 1–11 have end-of-chapter quizzes. Chapter 12 has hands-on GRPO exercises and ends with a [Coming soon page](https://huggingface.co/learn/llm-course/en/chapter12/7). Many sections include runnable notebooks. There are no proctored exams or formal grading in the public course; completion is self-paced. The natural capstone is a self-designed mini-project that fine-tunes or adapts a model and shares it on the Hub.

- **Steps and output:** Choose a small open model and a public dataset, fine-tune with the Trainer or SFTTrainer and LoRA, evaluate on a held-out split, document the data and hyperparameters in a model card, and optionally build a Gradio demo and publish it.
- **Check:** Verify tokenization and label alignment with small examples, confirm that the evaluation split is untouched during training, compare against a zero-shot or base-model baseline, and record model, dataset, and library versions. A demo should handle empty or malformed inputs cleanly.
- **Pitfall:** Copying a notebook without pinning versions leads to import or API errors; fine-tuning on evaluation examples or reporting training loss only produces misleading results. Pushing a model or dataset without a license and data card creates compliance problems. Give credit to the course and dataset authors, and label the capstone as self-study rather than an official certificate.

### Weekly Self-Study Plan

This eight-week plan follows the course chapters as a self-study sequence, not an official schedule.

#### Week 1: Setup and Transformer models

- **Topic:** Chapter 0 environment setup and Chapter 1 introduction, pipelines, and Transformer architectures.
- **Practice:** Set up the environment or open Colab, run a sentiment and generation pipeline, and inspect tokenizer outputs.
- **Checkable output:** Working notebook plus a note comparing encoder-only, decoder-only, and encoder-decoder models.

#### Week 2: Using Transformers

- **Topic:** Chapter 2 pipeline internals, models, tokenizers, padding and truncation, batching, and optimized inference.
- **Practice:** Load the same checkpoint as the Week 1 sentiment pipeline with `AutoTokenizer` and `AutoModelForSequenceClassification`. Batch the same variable-length inputs with padding and attention masks.
- **Checkable output:** Apply `softmax` to the classifier logits across labels and use `model.config.id2label` to name the highest-scoring label. Compare the labels and scores with the pipeline on the same inputs.

#### Week 3: Fine-tuning

- **Topic:** Chapter 3 data processing, Trainer API, full training loop, and learning-curve diagnosis.
- **Practice:** Fine-tune a small pretrained model on a small text-classification dataset and compare Trainer with a manual loop.
- **Checkable output:** Training curves, evaluation metrics, and a short overfitting or underfitting diagnosis.

#### Week 4: Sharing on the Hub

- **Topic:** Chapter 4 Hub repositories, pretrained model loading, pushing models and tokenizers, and model cards.
- **Practice:** Push the fine-tuned checkpoint to a personal Hub repository with a model card and license note.
- **Checkable output:** Public or private Hub link and a model card covering data, metrics, and limitations.

#### Week 5: Datasets and tokenizers

- **Topic:** Chapter 5 Datasets slicing, memory mapping, custom datasets, FAISS semantic search, and Chapter 6 tokenizer training.
- **Practice:** Create a custom dataset from local files and train a small BPE tokenizer on a text sample.
- **Checkable output:** Dataset statistics, tokenizer round-trip checks, and a small semantic-search demo.

#### Week 6: Classical NLP tasks

- **Topic:** Chapter 7 token classification, masked language modeling, translation, summarization, causal LM training, and question answering.
- **Practice:** Fine-tune one model for a task such as summarization or question answering and run error analysis on ten predictions.
- **Checkable output:** Task metric table, ten analyzed errors, and reproducible training command.

#### Week 7: Demos, datasets, and fine-tuning LLMs

- **Topic:** Chapter 9 Gradio demos, Chapter 10 Argilla data curation, and Chapter 11 SFTTrainer and LoRA.
- **Practice:** Build a Gradio demo for the fine-tuned model and run a LoRA SFT experiment on a small instruction dataset.
- **Checkable output:** Local demo, chat template checks, and adapter training metrics.

#### Week 8: Reasoning models and capstone

- **Topic:** Chapter 12 reasoning models, GRPO with TRL, and capstone synthesis.
- **Practice:** Read the DeepSeek R1 and GRPO material, run or simulate a small GRPO exercise if resources allow, and finalize a self-study project card.
- **Checkable output:** Reproducible capstone repository, evaluation summary, and a model card clearly labelled as self-study.

## Course Resources

- Course Website: <https://huggingface.co/learn/llm-course/en/chapter1/1>
- Course Repository: <https://github.com/huggingface/course>
- Course Materials: Interactive chapters, notebooks, and quizzes are linked from the course website
- Course Setup: <https://huggingface.co/learn/llm-course/en/chapter0/1>
