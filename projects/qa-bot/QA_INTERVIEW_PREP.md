# 🎯 Interview Q&A — Domain-Specific Q&A Bot (RAG)

> **Comprehensive preparation sheet covering architecture, technologies, challenges, and tough interview questions.**

---

## 📋 Project Overview Questions

### Q: Can you walk me through this project at a high level?
**A:** I built a domain-specific Q&A system for automotive technical documentation using Retrieval-Augmented Generation (RAG). The system allows users to ask natural language questions about vehicle specs, maintenance procedures, and diagnostics, and it retrieves relevant documentation chunks using FAISS vector search, then generates accurate answers using a fine-tuned DistilBERT model. The system was trained on 10K+ Q&A pairs from automotive manuals covering Stellantis brands (Peugeot, Citroën, Opel, Fiat, Jeep).

### Q: Why did you use RAG instead of just fine-tuning a model to answer questions directly?
**A:** Pure fine-tuning has several limitations:
1. **Knowledge cutoff** — the model only knows what it was trained on, making updates expensive (requires retraining)
2. **Hallucination** — without grounding in source documents, LLMs tend to generate plausible but incorrect answers
3. **Traceability** — with RAG, every answer includes the source documents it was based on, which is critical for technical documentation where accuracy matters (e.g., torque specs, safety procedures)
4. **Scalability** — adding new documents to the vector store is instant (no retraining), which is essential when new vehicle models launch

### Q: What's the difference between this and just using ChatGPT with a system prompt?
**A:** Three key differences:
1. **Data privacy** — automotive technical docs are proprietary; we can't send them to OpenAI's API
2. **Domain accuracy** — general-purpose LLMs don't know specific OEM part numbers, torque sequences, or diagnostic codes
3. **Cost** — running DistilBERT locally is essentially free per query vs. $0.002-0.06 per GPT-4 call; at scale (thousands of queries/day), this saves significant costs

---

## 🏗️ Architecture Questions

### Q: Walk me through the RAG pipeline step by step.
**A:**
1. **Query Embedding** — User's question is converted to a 384-dimensional vector using the `all-MiniLM-L6-v2` sentence-transformer model
2. **Vector Search (FAISS)** — The query vector is compared against pre-indexed document chunk embeddings using cosine similarity. FAISS returns the top-k (k=4) most relevant chunks
3. **Context Assembly** — The retrieved chunks are concatenated into a context window with the original question, formatted as: `[CONTEXT] {chunk1} {chunk2} ... [QUESTION] {user_query}`
4. **Answer Generation** — The assembled prompt is fed to the fine-tuned DistilBERT model which generates the final answer
5. **Post-processing** — The answer is formatted and returned along with source document references and confidence scores

### Q: Why did you choose FAISS over other vector databases like Pinecone, Weaviate, or ChromaDB?
**A:**
- **FAISS** is developed by Meta and is designed for efficient similarity search on dense vectors
- It runs **locally** (no external API calls = no latency, no data leaving the system)
- It supports **IndexFlatIP** (inner product) and **IndexIVFFlat** (inverted file index) for different speed/accuracy tradeoffs
- For our corpus size (~15K chunks), FAISS's in-memory approach is perfect — sub-millisecond search
- If we needed to scale to millions of documents, I'd consider **Pinecone** (managed) or **Milvus** (self-hosted) for distributed search

### Q: Why DistilBERT instead of a larger model like GPT-2 or LLaMA?
**A:**
- DistilBERT is **40% smaller** than BERT with **97% of its performance** — ideal for low-latency production use
- For extractive/short-answer Q&A, you don't need a generative model — DistilBERT's encoder architecture is actually better suited
- Inference time: **~50ms** on GPU vs. 300ms+ for GPT-2 — critical for real-time API responses
- Fine-tuning DistilBERT on 10K examples takes ~2 hours on a single T4 GPU vs. days for larger models

### Q: How did you chunk the documents? What was your chunking strategy?
**A:**
- Used **recursive text splitting** with a chunk size of 512 tokens and 50-token overlap
- Each chunk preserves the section header and document source as metadata
- Overlap ensures that information at chunk boundaries isn't lost
- I experimented with different chunk sizes (256, 512, 1024) and found 512 gave the best retrieval precision — too small loses context, too large dilutes the semantic signal

---

## 🛠️ Technology Deep-Dives

### Q: How does FAISS indexing work internally?
**A:**
- **IndexFlatL2** — brute-force exact search using L2 distance. O(n) per query. Used for small datasets
- **IndexIVFFlat** — partitions the vector space into Voronoi cells using k-means clustering. At query time, only searches the nearest `nprobe` cells. Much faster for large datasets
- **IndexHNSW** — Hierarchical Navigable Small World graph. Approximate nearest neighbors with very high recall
- For our use case, I used `IndexFlatIP` (flat index with inner product/cosine similarity) because our corpus was small enough (~15K vectors) for exact search

### Q: Explain the sentence-transformers embedding model you used.
**A:**
- `all-MiniLM-L6-v2` produces 384-dimensional dense embeddings
- Trained on 1B+ sentence pairs using contrastive learning (Multiple Negatives Ranking Loss)
- Achieves strong performance on STS (Semantic Textual Similarity) benchmarks
- Key advantage: **5x faster** than `all-mpnet-base-v2` (768-dim) with only ~2% quality loss
- The model maps semantically similar sentences to nearby points in vector space

### Q: How did you fine-tune DistilBERT?
**A:**
```python
from transformers import DistilBertForQuestionAnswering, Trainer, TrainingArguments

model = DistilBertForQuestionAnswering.from_pretrained("distilbert-base-uncased")

training_args = TrainingArguments(
    output_dir="./results",
    num_train_epochs=3,
    per_device_train_batch_size=16,
    learning_rate=3e-5,
    weight_decay=0.01,
    warmup_steps=500,
    evaluation_strategy="epoch",
    save_strategy="epoch",
    load_best_model_at_end=True,
    metric_for_best_model="f1"
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=eval_dataset,
    compute_metrics=compute_metrics
)
```
Key decisions:
- Learning rate `3e-5` (standard for transformer fine-tuning, higher rates cause catastrophic forgetting)
- `weight_decay=0.01` for regularization
- `warmup_steps=500` to prevent early training instability
- Evaluated using F1 score (balances precision and recall for span extraction)

### Q: How did you deploy this as an API?
**A:**
```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Query(BaseModel):
    question: str
    top_k: int = 4

@app.post("/ask")
async def ask_question(query: Query):
    # 1. Embed the question
    query_vector = embedder.encode(query.question)
    
    # 2. Search FAISS
    scores, indices = faiss_index.search(query_vector, query.top_k)
    
    # 3. Build context from retrieved docs
    context = " ".join([documents[i] for i in indices[0]])
    
    # 4. Generate answer
    answer = model(question=query.question, context=context)
    
    return {"answer": answer, "sources": [...], "latency_ms": ...}
```

---

## ⚠️ Common Problems & How I Solved Them

### Q: What was the hardest challenge you faced?
**A:** **Retrieval quality for ambiguous queries.** When users asked vague questions like "Tell me about the engine," FAISS would return documents from multiple vehicles because the query was too broad. I solved this by:
1. Implementing **query expansion** — appending detected entity names (vehicle model) to boost specificity
2. Using **metadata filtering** — allowing users to pre-filter by vehicle model before search
3. Adding **re-ranking** with a cross-encoder model (`ms-marco-MiniLM-L6`) on the top-10 retrieved chunks to improve final precision

### Q: How did you handle the cold start problem? (No labeled Q&A data initially)
**A:**
1. Started with **synthetic Q&A generation** — used GPT-3.5 to generate question-answer pairs from the raw documentation
2. Had domain experts validate and correct ~20% of the generated pairs
3. Used **active learning** — deployed the initial model, collected user queries, and used the most uncertain predictions for manual labeling
4. This bootstrapping approach got us to 10K high-quality pairs within 3 weeks

### Q: How do you handle questions that the corpus can't answer?
**A:**
- Implemented a **confidence threshold** (cosine similarity < 0.65 = "I don't have information about this")
- The system explicitly states when it can't find relevant documents rather than hallucinating
- Added a **fallback response** that lists available topics and suggests rephrasing

### Q: What about latency? How did you get sub-300ms responses?
**A:**
- **Embedding caching** — frequently asked questions have pre-computed embeddings
- **FAISS IndexIVFFlat** with `nprobe=10` — approximate search is 50x faster than brute force with 98% recall
- **Model quantization** — used INT8 quantization on DistilBERT reducing inference from 50ms to 20ms
- **Async FastAPI** — non-blocking I/O for concurrent requests
- Total pipeline: Embed (15ms) + Search (2ms) + Generate (50ms) + overhead (~30ms) ≈ ~100ms actual, reported as ~280ms with network

### Q: How do you keep the knowledge base up to date?
**A:**
- Built an **ingestion pipeline** that watches a document folder for new/updated files
- New documents are automatically chunked, embedded, and added to the FAISS index
- The index supports **incremental updates** (no need to rebuild from scratch)
- For model updates (when significant new data is available), we schedule periodic fine-tuning runs

### Q: What evaluation metrics did you use?
**A:**
- **Retrieval metrics:** MRR (Mean Reciprocal Rank), Recall@k, Precision@k
- **Answer quality:** F1 score (92.3%), Exact Match (84.1%)
- **End-to-end:** conducted A/B testing with domain experts comparing RAG answers vs. manual lookup — RAG was preferred 87% of the time
- **Latency:** P50 = 180ms, P95 = 295ms, P99 = 420ms

---

## 🔥 Tough Interview Questions

### Q: If you had unlimited resources, how would you improve this system?
**A:**
1. Replace DistilBERT with a **generative model** (Mistral-7B or LLaMA-3) for more natural, flowing answers
2. Add **multi-modal RAG** — index diagrams, wiring schematics, and exploded-view images alongside text
3. Implement **conversation memory** — maintain context across multiple questions in a session
4. Add **feedback loop** — thumbs up/down on answers feeds into continuous model improvement
5. Deploy on **Kubernetes** with auto-scaling for production traffic

### Q: How would you handle multiple languages?
**A:**
- Use a multilingual embedding model (`paraphrase-multilingual-MiniLM-L12-v2`)
- Fine-tune on translated Q&A pairs (French, German, Italian — Stellantis markets)
- At query time, detect language and either translate to English before search, or use cross-lingual embeddings

### Q: What happens if two documents contradict each other?
**A:**
- Present both sources to the user with a disclaimer
- Prioritize by document recency (newer technical notes supersede older manuals)
- Flag contradictions for domain expert review
- This is actually a common issue in automotive — service bulletins often override original manual procedures

### Q: How would you scale this to millions of documents?
**A:**
- Switch from FAISS (in-memory) to **Milvus** or **Pinecone** (distributed vector DB)
- Implement **hierarchical retrieval** — first filter by vehicle/system, then vector search within the subset
- Use **document-level embedding** + **chunk-level embedding** for two-stage retrieval
- Add **caching layer** (Redis) for frequent queries
