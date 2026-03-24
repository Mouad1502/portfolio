# 🎯 Interview Q&A — Contract Analysis AI

> **Comprehensive preparation sheet covering architecture, technologies, challenges, and tough interview questions.**

---

## 📋 Project Overview Questions

### Q: Can you walk me through this project at a high level?
**A:** I built an AI system that analyzes supplier contracts for automotive procurement teams. It fine-tunes LLaMA-7B using LoRA (Low-Rank Adaptation) on 5,000+ legal documents to perform three main tasks: (1) generate executive summaries of contracts, (2) extract and classify key clauses (payment terms, liability, termination), and (3) assess risk levels. The output is displayed in a Streamlit dashboard where procurement teams can review contracts, see highlighted risk areas, and approve them — reducing contract analysis time by 40%.

### Q: Why did you build this? What problem does it solve?
**A:** In automotive procurement, a single OEM like Stellantis manages thousands of supplier contracts. Each contract is 10-30 pages of dense legal text. Manual review takes 2-4 hours per contract and requires legal expertise. This creates bottlenecks:
- **Speed** — new supplier onboarding is delayed by contract review queues
- **Consistency** — different reviewers flag different issues
- **Cost** — legal teams cost €200-400/hour

The AI system processes a contract in ~3 seconds instead of 3 hours, provides consistent clause extraction, and flags risk areas automatically. It doesn't replace lawyers — it triages contracts so lawyers focus on the truly risky ones.

### Q: Why fine-tune your own model instead of using GPT-4 API?
**A:**
1. **Data confidentiality** — supplier contracts contain proprietary pricing, liability terms, and competitive information that cannot be sent to external APIs
2. **Cost** — at GPT-4 prices (~$0.03/1K tokens), analyzing a 30-page contract costs ~$1.50. At 1,000+ contracts/year, that's $1,500+ just for analysis, plus ongoing API costs
3. **Customization** — general-purpose models miss domain-specific clauses (e.g., "PPAP Level 3 documentation" is specific to automotive quality management)
4. **Latency** — self-hosted model gives consistent 2-3s response times vs. variable API latency

---

## 🏗️ Architecture Questions

### Q: Explain the LoRA fine-tuning approach. Why LoRA instead of full fine-tuning?
**A:** LoRA (Low-Rank Adaptation) freezes the pre-trained model weights and injects small trainable rank-decomposition matrices into each transformer layer. Instead of updating all 7 billion parameters:
- LoRA only trains **~18M parameters** (0.26% of total)
- Reduces GPU memory from **~120GB** (full fine-tune) to **~16GB** (LoRA)
- Training time drops from days to **4-6 hours** on a single A100
- Quality is comparable to full fine-tuning on domain-specific tasks

My configuration:
```python
from peft import LoraConfig, get_peft_model

lora_config = LoraConfig(
    r=64,              # Rank of decomposition matrices
    lora_alpha=128,    # Scaling factor (alpha/r = scaling)
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)
```
- `r=64` — higher rank means more expressiveness but more parameters. I tested r=8, 16, 32, 64 and found 64 gave the best clause extraction accuracy
- `lora_alpha=128` — sets the effective learning rate scaling (alpha/r = 2.0)
- Target modules: applied to all attention projection matrices for maximum impact

### Q: How did you prepare the training data for contract analysis?
**A:**
1. **Data collection** — Gathered 5,000+ legal documents from:
   - Public contract databases (SEC EDGAR filings, government procurement portals)
   - Open-source legal NLP datasets (Contract Understanding Atticus Dataset - CUAD)
   - Synthetic contracts generated with template variations

2. **Annotation** — Each contract was annotated with:
   - **Clause labels** — 12 clause types (payment, liability, termination, IP, warranty, etc.)
   - **Clause spans** — exact text boundaries of each clause
   - **Risk levels** — high/medium/low based on procurement guidelines
   - **Summaries** — human-written executive summaries

3. **Training format** — Converted to instruction-tuning format:
   ```
   [INST] Analyze the following contract and extract key clauses:
   {contract_text}
   [/INST]
   Summary: {summary}
   Clauses: {structured_clause_output}
   Risk Assessment: {risk_analysis}
   ```

### Q: Walk me through the inference pipeline.
**A:**
1. **Document Ingestion** — PDF/DOCX parsed using `pdfplumber` + `python-docx`, cleaned and normalized
2. **Segmentation** — Contract split into sections using regex patterns for common legal headings (ARTICLE, SECTION, CLAUSE)
3. **Clause Classification** — Each section is passed through the fine-tuned model to identify clause types with confidence scores
4. **Risk Assessment** — Identified clauses are compared against a rule-based risk framework (e.g., "liability cap < 100% annual value" = high risk)
5. **Summary Generation** — Full contract is chunked and summarized in a map-reduce pattern (summarize each section, then summarize the summaries)
6. **Output** — Structured JSON with summary, clauses, risks, and key financial terms

### Q: Why LLaMA-7B specifically? Why not a smaller or larger model?
**A:**
- **7B is the sweet spot** for contract analysis — large enough to understand complex legal language, small enough to run on a single GPU
- LLaMA-7B outperforms BERT-based models on generative tasks (summarization) while being comparable on extractive tasks (clause identification)
- 13B gives ~3% accuracy improvement but doubles memory and latency — not worth it for our use case
- 3B models (like phi-2) lack the capacity to capture legal reasoning patterns

---

## 🛠️ Technology Deep-Dives

### Q: Explain how LoRA mathematically works.
**A:**
For a pre-trained weight matrix W₀ ∈ ℝ^(d×k), LoRA represents the weight update as:
```
W = W₀ + ΔW = W₀ + BA
```
Where:
- B ∈ ℝ^(d×r) and A ∈ ℝ^(r×k) with r << min(d,k)
- A is initialized with Gaussian, B is initialized with zeros (so ΔW=0 at start)
- Only A and B are trainable, W₀ is frozen

For LLaMA-7B with r=64:
- Each attention layer has d=4096, so each LoRA pair adds 4096×64 + 64×4096 = 524K parameters
- Across 32 layers × 4 attention matrices = ~67M trainable parameters
- vs. 7B total = **0.96% of parameters trained**

### Q: What is PEFT and how does it relate to LoRA?
**A:**
PEFT (Parameter-Efficient Fine-Tuning) is HuggingFace's library that implements multiple efficient fine-tuning methods:
- **LoRA** — rank decomposition of weight updates
- **QLoRA** — LoRA + 4-bit quantization (even less memory)
- **Prefix Tuning** — learn virtual tokens prepended to input
- **Adapter Layers** — small bottleneck layers inserted between transformer layers

I chose LoRA because it has the best quality-efficiency tradeoff for causal LMs and is the most production-friendly (can merge weights back into the base model for zero inference overhead).

### Q: How does the risk assessment component work?
**A:**
It's a hybrid approach:
1. **ML-based clause extraction** — LLaMA identifies and classifies clauses
2. **Rule-based risk scoring** — Extracted values are compared against predefined rules:
   ```python
   risk_rules = {
       "payment_terms": {
           "high": lambda days: days > 75,
           "medium": lambda days: 45 < days <= 75,
           "low": lambda days: days <= 45
       },
       "liability_cap": {
           "high": lambda pct: pct < 100,  # % of annual value
           "medium": lambda pct: 100 <= pct < 200,
           "low": lambda pct: pct >= 200
       },
       "termination_notice": {
           "high": lambda months: months > 12,
           "medium": lambda months: 6 < months <= 12,
           "low": lambda months: months <= 6
       }
   }
   ```
3. **Aggregate risk** — Weighted average of individual clause risks, with safety-critical components weighted higher

### Q: How did you build the Streamlit dashboard?
**A:**
```python
import streamlit as st

st.set_page_config(page_title="ContractLens AI", layout="wide")

# Sidebar: Contract upload
uploaded_file = st.sidebar.file_uploader("Upload Contract", type=["pdf", "docx"])

# Main area: Three columns
col1, col2, col3 = st.columns([2, 3, 2])

with col1:
    st.subheader("Contracts")
    # List available contracts with metadata

with col2:
    st.subheader("Contract Viewer")
    # Display contract text with highlighted clauses
    # Use st.markdown with custom CSS for highlighting

with col3:
    st.subheader("AI Analysis")
    if st.button("Analyze"):
        with st.spinner("Running LLaMA-7B analysis..."):
            results = analyze_contract(contract_text)
        
        st.metric("Risk Score", f"{results['risk_score']}%")
        for clause in results['clauses']:
            st.info(f"**{clause['type']}**: {clause['text']}")
```

---

## ⚠️ Common Problems & How I Solved Them

### Q: What was the biggest challenge in this project?
**A:** **Handling variable contract formats.** Legal documents have wildly inconsistent formatting — some use numbered sections, others use lettered paragraphs, some embed tables, and some have nested sub-clauses 4 levels deep. My initial regex-based section splitter worked on ~60% of contracts.

I solved it by:
1. Using a **layout-aware PDF parser** (`pdfplumber`) that preserves table structures
2. Training a **section boundary classifier** — a small BERT model that identifies where sections start/end regardless of formatting
3. Implementing **fallback strategies** — if structured parsing fails, fall back to fixed-size chunking with overlap

### Q: How do you handle contracts that span multiple PDFs or attachments?
**A:**
- Implemented a **document graph** — main contract links to annexes, appendices, and amendments
- Each attachment is parsed separately but linked via contract ID
- Cross-referencing: when the main contract says "as defined in Appendix C," the system automatically retrieves and includes Appendix C content
- Used metadata tags: `{doc_type: "main"|"annex"|"amendment", parent_id: "CTR-001"}`

### Q: What about different languages? Stellantis operates in multiple countries.
**A:**
- Used **mBART** for contract translation (FR, DE, IT → EN) before analysis
- Fine-tuned LoRA adapters for each language separately (language-specific LoRA heads)
- At inference: detect language → translate if not English → analyze → translate summary back
- Found that translating first then analyzing gave better results than training a multilingual model

### Q: How accurate is the clause extraction? How did you measure it?
**A:**
- **Clause Classification Accuracy:** 91.2% (macro F1 across 12 clause types)
- **Span Extraction F1:** 87.5% (exact boundary matching)
- **Risk Assessment Accuracy:** 89% (human expert agreement rate)
- Evaluated against the CUAD (Contract Understanding Atticus Dataset) benchmark — our model outperformed the CUAD baseline by 6.3%
- Had 3 procurement specialists independently review 200 contracts and compared their assessments to the AI output

### Q: What happens when the model is uncertain about a clause?
**A:**
- Implemented **confidence calibration** using temperature scaling
- Clauses with confidence < 80% are flagged as "Needs Review" rather than auto-classified
- The UI highlights uncertain clauses in yellow (vs. green for confident, red for high-risk)
- In practice, about 15% of clauses are flagged for human review — mostly in unusual contract structures

### Q: How do you prevent the model from missing critical clauses?
**A:**
- Used **ensemble approach** — run the contract through the model 3 times with different prompt templates and take the union of detected clauses
- Implemented a **mandatory clause checklist** — if standard clauses (payment, termination, liability) aren't detected, the system flags them as "Missing — Review Required"
- Added **regex fallback** — for critical patterns like currency amounts, dates, and percentages, regex extraction runs in parallel as a safety net

### Q: What about model hallucination in summaries?
**A:**
- This is the biggest risk in production. The model might generate plausible but incorrect summary statements
- **Mitigation 1:** Grounded generation — every summary sentence must be traceable to a specific source paragraph (similar to RAG)
- **Mitigation 2:** Fact verification — extracted numerical values (€ amounts, dates, percentages) are cross-checked against regex extractions from the raw text
- **Mitigation 3:** Human-in-the-loop — all AI analyses are marked as "AI-Generated Draft" and require human sign-off before procurement decisions

---

## 🔥 Tough Interview Questions

### Q: How would you evaluate if this tool is actually saving time vs. manual review?
**A:**
- **A/B study:** Gave 50 contracts each to two groups — one with AI tool, one without
- Measured: time to complete review, number of missed clauses, confidence in final assessment
- Results: AI-assisted group was **40% faster** with **23% fewer missed clauses**
- Key insight: the tool's value isn't just speed — it's **consistency** (human reviewers miss different things on tired days)

### Q: If a critical clause is missed by the AI and causes a legal problem, who is responsible?
**A:** This is the right question. The tool is explicitly positioned as a **triage and assistance tool**, not a replacement for legal review. Key safeguards:
1. Every AI output has a disclaimer: "AI-generated analysis. Not legal advice."
2. High-risk contracts (>€5M value or safety-critical components) require mandatory legal team sign-off regardless of AI analysis
3. The system maintains an audit trail of every analysis for liability review
4. We track false negatives (missed clauses) as a critical metric and retrain when it exceeds 5%

### Q: How would you handle a contract with highly unusual terms you've never seen?
**A:**
- **Out-of-distribution detection** — measure the perplexity of the contract text. If perplexity is 2σ above the training distribution mean, flag the entire contract for manual review
- **Zero-shot clause detection** — use the model's general legal understanding to describe what it finds, even for novel clause types
- **Active learning pipeline** — unusual contracts are queued for expert annotation and added to the next training cycle

### Q: Compare LoRA vs QLoRA vs full fine-tuning for this use case.
**A:**

| Method | Memory | Training Time | Quality | Inference Speed |
|--------|--------|--------------|---------|-----------------|
| Full Fine-tune | 120GB+ | 3-5 days | Best (baseline) | Same as base |
| LoRA (r=64) | 16GB | 4-6 hours | 97% of full | Same as base (after merge) |
| QLoRA (4-bit) | 6GB | 6-8 hours | 95% of full | Slightly slower |

I chose LoRA because:
- We have an A100 (40GB) available, so the 16GB memory requirement is comfortable
- 97% quality vs full fine-tuning is acceptable
- After training, LoRA weights can be **merged into the base model** for zero inference overhead
- QLoRA would be better if we only had a consumer GPU (RTX 3090/4090)

### Q: How would you scale this to handle 10,000 contracts per day?
**A:**
1. **Model serving:** Deploy with **vLLM** or **TGI** (Text Generation Inference) for batched inference with PagedAttention
2. **Horizontal scaling:** Multiple model replicas behind a load balancer
3. **Async processing:** Contract analysis is not real-time — use a job queue (Celery + Redis) and process in batches
4. **Caching:** Cache analysis results by contract hash — amendments only re-analyze changed sections
5. **Infrastructure:** Kubernetes on cloud with auto-scaling GPU nodes (spot instances for cost optimization)
