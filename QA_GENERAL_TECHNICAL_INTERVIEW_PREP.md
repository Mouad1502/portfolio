# 🧠 Master Technical Interview Guide: AI & Machine Learning Engineering

> **Purpose:** This guide serves as a master sheet for general technical questions frequently asked in AI/ML engineering interviews, ranging from Python fundamentals to Deep Learning and System Architecture.
> 
> *For deep-dives into your specific personal projects, refer to the dedicated prep sheets:*
> 1. Q&A Bot (RAG): `d:\Portfolio\projects\qa-bot\QA_INTERVIEW_PREP.md`
> 2. Contract Analysis (LoRA): `d:\Portfolio\projects\contract-ai\QA_INTERVIEW_PREP.md`

---

## 1. 🤖 Deep Learning & Transformers

**Q: Explain the self-attention mechanism in Transformers.**
**A:** Self-attention allows a model to weigh the importance of different words in a sequence when encoding a specific word. For every word, it creates three vectors: Query (Q), Key (K), and Value (V) by multiplying the embedding by trained weight matrices. The attention score is calculated by taking the dot product of the Query with all Keys, dividing by the square root of the dimension (scaling to prevent vanishing gradients), applying softmax to get probabilities, and multiplying by the Value vectors. This allows the model to capture long-range dependencies infinitely better than RNNs or LSTMs.

**Q: What is the difference between a causal/decoder-only model (like GPT/LLaMA) and an encoder-only model (like BERT)?**
**A:** 
- **Encoder-only (BERT/DistilBERT):** Uses bidirectional attention to look at the entire sequence at once. Best for understanding tasks like text classification, token extraction (NER), or extractive Q&A.
- **Decoder-only (GPT/LLaMA):** Uses masked self-attention, meaning it can only look at previous tokens, not future ones. Best for generative tasks (next-token prediction), summarization, and dialogue.

**Q: How do you prevent overfitting when fine-tuning deep learning models?**
**A:** 
1. **Early Stopping:** Monitor validation loss and stop training when it begins to increase.
2. **Regularization:** Apply L2 weight decay (`weight_decay=0.01` in AdamW).
3. **Dropout:** Randomly drop neurons during training to prevent co-adaptation.
4. **Data Augmentation:** Generate synthetic examples or use techniques like back-translation.
5. **PEFT (LoRA):** Instead of full fine-tuning, training only ~1% of parameters via LoRA serves as an incredibly strong regularizer against catastrophic forgetting.

---

## 2. 🗄️ RAG & Vector Databases

**Q: In RAG, what is "chunking" and how do you decide your strategy?**
**A:** Chunking is breaking large documents into smaller text segments so they fit into an embedding model's context window and improve retrieval precision. Strategy depends on the use case:
- **Fixed-size with overlap:** (e.g., 512 tokens with 50 overlap) standard, safe approach.
- **Sentence/Paragraph splitting:** Uses NLP splitters to ensure chunks don't cut off mid-thought.
- **Semantic boundary:** Splitting documents strictly by headings/sections (best for legal/technical docs).

**Q: What is the difference between Cosine Similarity, L2 Distance, and Dot Product?**
**A:** 
- **Cosine Similarity:** Measures the angle between two vectors (from -1 to 1). Magnitude doesn't matter, only direction. Great for text embeddings.
- **Dot Product:** Measures angle and magnitude. If vectors are normalized to length 1, dot product equals cosine similarity. (FAISS uses `IndexFlatIP` for inner product, which is mathematically just dot product).
- **L2 Distance (Euclidean):** The straight-line distance between two points. Closer to 0 is better.

**Q: Explain the cold start or "Lost in the Middle" problem in LLMs.**
**A:** "Lost in the middle" refers to research showing that when you feed an LLM a massive context window containing 10-20 retrieved chunks, the model pays high attention to the chunks at the very beginning and very end, but often ignores context hidden in the middle. To fix this, I use a cross-encoder to strictly re-rank retrieved chunks, keeping the top-K small (usually 3-5), or employ summary-based retrieval.

---

## 3. 🐍 Python & Software Engineering

**Q: What is the Global Interpreter Lock (GIL) in Python?**
**A:** The GIL is a mutex that protects access to Python objects, preventing multiple native threads from executing Python bytecodes at once. This means multithreading in Python does not utilize multiple CPU cores for CPU-bound tasks. To get true parallelism, you must use `multiprocessing` (which creates separate memory spaces) or run I/O-bound tasks using `asyncio` (like making 100 API calls concurrently).

**Q: How do you handle massive datasets in Python that don't fit into memory (RAM)?**
**A:**
1. **Generators & Iterators:** Read files line-by-line using `yield` instead of loading the whole file into a list.
2. **Chunking in Pandas:** Use `pd.read_csv(..., chunksize=10000)` to process data in batches.
3. **Dask or Polars/PySpark:** Use distributed data-frame libraries like PySpark (which I used on Databricks) or Polars (which uses lazy evaluation and multithreading under the hood).
4. **Memory mapping:** Use `np.memmap` for Numpy arrays.

**Q: Explain Python Decorators. Can you give an AI/ML use case?**
**A:** A decorator is a function that takes another function and extends its behavior without explicitly modifying it, using the `@` syntax. A great ML use case is an `@timeit` decorator to log inference latency, or an `@retry` decorator for making unstable external API calls (like OpenAI) that might hit rate limits.

---

## 4. 📐 System Design & MLOps

**Q: How do you serve a Large Language Model in production?**
**A:** You cannot simply put an LLM inside a standard FastAPI wrapper natively using Hugging Face `pipeline` because it processes one request at a time (blocking). For production:
1. Use continuous batching engines like **vLLM** or **TGI (Text Generation Inference)**.
2. Utilize **PagedAttention** (which vLLM uses) to manage KV cache memory efficiently without fragmentation.
3. Deploy the containerized engine on Kubernetes with GPU nodes.
4. Put a FastAPI/Gateway layer in front to handle auth, load balancing, and rate limiting.

**Q: Describe the lifecycle of a Machine Learning model. What happens after deployment?**
**A:** Deployment is only day one. The lifecycle must include:
1. **Monitoring:** Tracking data drift (is input data distribution changing?), concept drift (is the target variable relationship changing?), and latency.
2. **Feedback Loop:** Capturing explicit user feedback (thumbs up/down on a chatbot response) or implicit metrics (did they copy the generated code?).
3. **Retraining Pipeline:** Storing low-confidence predictions, having humans annotate them, and appending them to the golden dataset for the next LoRA fine-tuning run.

**Q: If your PyTorch training loop on a 40GB GPU throws "CUDA Out of Memory", what do you do?**
**A:**
1. Reduce **batch size**.
2. Implement **gradient accumulation** (simulate larger batch sizes by calling `optimizer.step()` only every N batches).
3. Use **mixed precision training** (`torch.cuda.amp`) to store activations in float16 instead of float32, essentially halving memory usage.
4. Implement **activation checkpointing** (recalculating activations during the backward pass instead of storing them).
5. Switch to parameter-efficient tuning like **LoRA or QLoRA**.
