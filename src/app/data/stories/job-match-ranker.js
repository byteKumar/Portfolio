const story = {
  slug: "job-match-ranker",
  kind: "project",
  title: "Resume-to-job matching",
  summary:
    "Ranks job postings for a resume with sentence embeddings and FAISS: nDCG@10 0.427 vs 0.277 for BM25, 23.1 ms p99 over 10,000 jobs.",
  role: "Solo project",
  period: "Nov 2026",
  links: [{ label: "GitHub", href: "https://github.com/byteKumar/job-match-ranker" }],
  stack: ["Python", "PyTorch", "sentence-transformers", "FAISS", "FastAPI", "rank_bm25", "pandas", "GitHub Actions"],
  pitch:
    "I built a ranker that takes a resume and returns the best-matching job postings, and I measured how much it beats keyword matching. There are no human relevance labels for this data, so I made weak labels by mapping job titles to the resume dataset's 24 categories, then graded all 42,912 pairs between 48 held-out resumes and 894 jobs. Embedding retrieval with all-MiniLM-L6-v2 and an exact FAISS index raised nDCG@10 from 0.253 (keyword) and 0.277 (BM25) to 0.427. Re-ranking the top 50 with a cross-encoder made it worse (0.319), and fine-tuning the cross-encoder did not fix that (0.316 ± 0.002), so re-ranking is off by default. The FastAPI service ranks 10,000 jobs per request at 17.7 ms p50 and 23.1 ms p99 on a quiet machine.",
  numbers: [
    { value: "0.427", label: "nDCG@10 for the bi-encoder, vs 0.277 for BM25 and 0.253 for keyword matching (48 resumes x 894 jobs)" },
    { value: "0.319", label: "nDCG@10 after cross-encoder re-ranking of the top 50: worse than retrieval alone" },
    { value: "17.7 / 23.1 ms", label: "p50 / p99 per /rank request over a 10,000-job index (CPU, 1 client, quiet run)" },
    {
      value: "kappa 0.247",
      label: "agreement of the weak labels with a blind 100-pair check (50% exact). An AI did the check, not a person.",
    },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "The question was simple: do sentence embeddings rank job postings for a resume better than keyword matching, and by how much? The keyword baseline mirrors the PepperUni idea of a 0 to 100 score from a job's keywords found in the resume.",
        "Lexical methods need no model and are easy to explain (you can show the matched words), but they miss synonyms such as 'bookkeeping' vs 'accounts payable' and over-reward long resumes that mention many words. The project measures that gap on a fully graded test set.",
        "Data: 2,481 resumes (Resume Dataset, CC0) and LinkedIn job postings from a 2023 snapshot (CC BY-SA 4.0), 29,855 after cleaning and de-duplication. No resume text is committed, because a few resumes still contain names or profile URLs.",
      ],
    },
    {
      title: "How it works",
      paragraphs: ["Offline, I build a fully graded evaluation set and compare every ranker on it, from random to fine-tuned re-ranking. Online, a FastAPI service runs the best one over a 10,000-job index."],
      steps: [
        "Clean the data: parse the resume HTML into sections, strip tags and anonymization placeholders, and clean and de-duplicate the job postings.",
        "Build section-aware text: title, skills, summary and experience go first, because the embedding model reads only 256 tokens and the median resume is about 5,900 characters.",
        "Make weak labels: ordered regex rules map each job title to one of the resume dataset's 24 categories (first match wins, so 'data engineer' hits INFORMATION-TECHNOLOGY before the generic 'engineer' rule). 16,639 jobs got a category. A pair is grade 2 if the categories match, 1 if they are related (for example ACCOUNTANT and FINANCE), and 0 otherwise.",
        "Build the evaluation set: 2 test resumes per category (48 queries), an eval corpus of up to 40 jobs per category (894 jobs), and every test resume graded against every corpus job (42,912 pairs). Separately, 300 training pairs (100 per grade) come from training resumes and jobs outside the eval corpus.",
        "Baselines: random; keyword (share of the job's top-25 keywords found in the resume); BM25 (Okapi, resume as the query, query terms de-duplicated).",
        "Retrieval: all-MiniLM-L6-v2 (22M parameters, 384 dimensions) embeds jobs once. Vectors are L2-normalized so inner product equals cosine similarity, and a FAISS IndexFlatIP does exact search.",
        "Optional re-rank: the cross-encoder ms-marco-MiniLM-L6-v2 reads resume and job together (512 tokens) and re-scores the top 50, either pretrained or fine-tuned on the 300 training pairs.",
        "Service: POST /rank takes resume_text, k (1 to 50, default 10) and rerank (default false). It re-orders plain text into title, skills, summary and experience by detecting headings, embeds it on CPU, searches the 10,000-job index, and returns the top k with matched_skills (the job's keywords found in the resume) and per-stage timings. Models load once at startup.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "Grade every pair in the test pool",
          body: "If only about 10 jobs per resume were labeled, every unlabeled job a model ranks high would count as irrelevant, which punishes models for finding good jobs nobody labeled. Grading all 894 jobs for each of the 48 test resumes means no ranked job is unjudged. The cost is that the labels have to be cheap, so they are weak.",
        },
        {
          title: "Weak labels from job-title categories",
          body: "No human relevance labels exist for this data. Mapping titles to the 24 resume categories is cheap and covers every pair. The cost is noise: grades 1 and 2 often disagree with a reader, which I measured.",
        },
        {
          title: "Exact FAISS flat index, no approximate index",
          body: "Jobs are embedded once; a query is one embedding and one search. At 10,000 x 384 the index is 15.4 MB and needs no training, so IVF or HNSW would add recall loss and tuning for no real speed need. At millions of jobs I would need an approximate index and a recall check.",
        },
        {
          title: "Section-aware embedding text",
          body: "The model reads only 256 tokens, so title, skills, summary and experience go first. I fixed this design before evaluation and measured raw text only as an ablation. It turned out to be a wash: +0.008 nDCG@10 and +0.004 MRR, but -0.033 Recall@50. Putting skills first also caused one real failure.",
        },
        {
          title: "Metrics and hyperparameters fixed before any model ran",
          body: "nDCG@10 uses gains 2^g - 1; MRR and Recall@50 count only grade 2 as relevant; ties are broken by corpus order, never by labels. Fine-tuning used 3 epochs, lr 2e-5, batch 16, with no dev set and no early stopping. This avoids tuning on the test set, at the cost of never searching for better settings.",
        },
        {
          title: "Re-ranking off by default",
          body: "A cross-encoder should be more accurate because it reads resume and job together. In practice it ranked worse offline, and with it p50 latency is 1,613.1 to 1,947.4 ms instead of 17.7 to 31.3 ms. So rerank is an opt-in flag.",
        },
        {
          title: "Label rules left unchanged after the label check",
          body: "The 100-pair check sample includes test pairs, so editing the title rules to fit it would inflate the agreement I report. I kept the rules and wrote down the problems instead.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "Ranking: 48 held-out test resumes, each ranking the full 894-job eval corpus. Train and test never share a resume, and training pairs never use eval-corpus jobs; a test enforces both. Fine-tuning ran with 3 seeds (0, 1, 2), reported as mean ± sample std. Every other number is one evaluation pass. Evaluation and training ran on MPS on an Apple M3 (16 GB).",
        "Label quality: a blind, stratified 100-pair check (34/33/33 by weak grade). It was labeled by an AI subagent, not a person, blind to the weak labels and the title rules. scripts/handcheck.py is ready for a human to label the same pairs.",
        "Latency: uvicorn with 1 worker on CPU (4 torch threads), one sequential httpx client, 20 warm-up requests, a different resume per request, client-side wall time. Index build took 45.4 s (embedding on MPS; FAISS add and write 0.009 s).",
        "Tests and CI: 36 tests cover the title rules, HTML cleaning, label-set leakage and density, metrics, the FAISS index, the bi-encoder and the /rank endpoint. GitHub Actions (ubuntu-latest, CPU-only PyTorch) downloads both datasets and the bi-encoder, rebuilds the labeled sets, checks they match the committed results/dataset_stats.json, and runs all 36 tests in strict mode, where any skipped test fails the run. CI does not rerun the evaluations, training or benchmarks; those numbers come from the Mac.",
      ],
      bullets: [
        "Run 1, retrieval only (overlapped another project's benchmark): p50 31.3 ms, p99 776.3 ms over 1,000 requests.",
        "Run 1, retrieval + re-rank top 50: p50 1,947.4 ms, p99 7,071.1 ms over 300 requests.",
        "Run 2, retrieval only (quiet machine): p50 17.7 ms, p99 23.1 ms over 1,000 requests.",
        "Run 2, retrieval + re-rank top 50 (load rose to 7.2 during the run): p50 1,613.1 ms, p99 2,726.0 ms over 300 requests.",
      ],
      table: {
        head: ["Model", "nDCG@10", "MRR", "Recall@50"],
        rows: [
          ["Random", "0.058", "0.122", "0.053"],
          ["Keyword (PepperUni-style)", "0.253", "0.366", "0.177"],
          ["BM25", "0.277", "0.369", "0.200"],
          ["Bi-encoder, raw text (ablation)", "0.419", "0.539", "0.313"],
          ["Bi-encoder, section-aware text (best)", "0.427", "0.543", "0.280"],
          ["Bi-encoder + pretrained cross-encoder re-rank", "0.319", "0.365", "0.280"],
          ["Bi-encoder + fine-tuned re-rank (3 seeds)", "0.316 ± 0.002", "0.378 ± 0.004", "0.280 ± 0.000"],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "Re-ranking with a cross-encoder made ranking worse",
          body: "nDCG@10 dropped from 0.427 to 0.319, and fine-tuning on 300 weak pairs gave 0.316 ± 0.002, no real change. I diagnosed it on training pairs only: the pretrained cross-encoder, trained on web search, tracks the grade poorly (Spearman 0.229). Fine-tuning lifts it to 0.427, which only matches the bi-encoder's 0.414 even on its own training data, so it has nothing to add on the 50 candidates the bi-encoder already picked. A bigger, slower model is not automatically better; measuring it is what showed that.",
        },
        {
          title: "The weak labels are noisy",
          body: "The blind 100-pair check agreed 50% exactly, 63% on relevant vs not, with Cohen's kappa 0.247. Grade 0 is reliable (88.2% agreement); grades 1 and 2 are not (24.2% and 36.4%). Two causes: the resume dataset's own categories are noisy (a BANKING resume titled Marketing Manager), and some title rules are too broad ('Instructor' maps to TEACHER for a fitness instructor). The check was done by an AI subagent, not a person, so it is not a real hand-check yet.",
        },
        {
          title: "The worst queries were mostly label errors",
          body: "The 10 worst test queries all scored nDCG@10 0.000. Reading their top-10 job titles, 9 of 10 are resumes whose dataset category does not match their content (an insurance fraud investigator filed under APPAREL, a billing associate under PUBLIC-RELATIONS), and the system returned jobs that match the content. One was a real model failure: a biotech field application specialist whose skills list is alphabetical and starts with 'banking', so section-aware text put it first and the system returned bank teller jobs. So absolute scores are understated, and better labels are the highest-value next step.",
        },
        {
          title: "faiss and torch crashed together on macOS",
          body: "faiss-cpu and torch each bundle their own libomp.dylib. Loading both aborts with 'OMP: Error #15' or deadlocks when torch runs on CPU; it did not show on MPS. I fixed it with scripts/fix_libomp.sh, which points faiss at torch's copy so only one OpenMP runtime loads, and verified search against a NumPy brute-force search. I did not use KMP_DUPLICATE_LIB_OK because OpenMP documents it as unsafe. On Linux the two load together without the fix, and CI checks that.",
        },
        {
          title: "The first latency run was disturbed",
          body: "Run 1 overlapped another project's benchmark on the same Mac: p99 776.3 ms, with no per-request timings saved, so the tail cannot be explained. I re-ran it on a quiet machine and saved per-request timings: p99 23.1 ms. Embedding the resume is about 95% of server time (median 16.0 ms), FAISS search is 0.27 ms, and HTTP and JSON add about 1 ms. Latency correlates with resume length (Spearman 0.57) because the tokenizer reads the full text before truncating. I report both runs.",
        },
        {
          title: "Data bugs found by reading the data, not by a metric",
          body: "A regex left style=\"...\"> at the start of every resume section. Pay rates in job titles ('$27.61 hr') matched the HR rule. And 170 resumes (6.9%) used UUID section ids the regex did not match, so their embedding text was a 60-character fragment. None of these showed up as a failing metric.",
        },
      ],
    },
  ],
  code: [
    {
      title: "nDCG@10 with graded gains",
      lang: "python",
      file: "src/jobmatch/metrics.py",
      source:
        "def dcg(grades_in_rank_order: np.ndarray, k: int) -> float:\n    g = grades_in_rank_order[:k].astype(float)\n    return float(((2.0 ** g - 1) / np.log2(np.arange(2, len(g) + 2))).sum())\n\n\ndef ndcg_at_k(order: np.ndarray, grades: np.ndarray, k: int = 10) -> float:\n    ideal = dcg(np.sort(grades)[::-1], k)\n    return dcg(grades[order], k) / ideal if ideal > 0 else 0.0",
    },
    {
      title: "Normalized embeddings and an exact inner-product index",
      lang: "python",
      file: "src/jobmatch/neural.py",
      source:
        "    def encode(self, texts: list[str], batch_size: int = 64) -> np.ndarray:\n        # normalize -> inner product == cosine similarity\n        return self.model.encode(texts, batch_size=batch_size, normalize_embeddings=True,\n                                 convert_to_numpy=True, show_progress_bar=False).astype(np.float32)\n\n\ndef build_index(job_vectors: np.ndarray):\n    \"\"\"Exact inner-product index. At 10k x 384 a flat index is ~15 MB and needs no training.\"\"\"\n    import faiss\n    index = faiss.IndexFlatIP(job_vectors.shape[1])\n    index.add(job_vectors)\n    return index",
    },
  ],
  questions: [
    {
      q: "How did you evaluate without human relevance labels?",
      a: "I made weak labels: ordered regex rules map each job title to one of the resume dataset's 24 categories, and a pair is grade 2 for the same category, 1 for a related one and 0 otherwise. Then I graded every pair between 48 held-out resumes and 894 eval-corpus jobs, 42,912 pairs. I measured label quality with a blind 100-pair check: 50% exact agreement, kappa 0.247. That check was done by an AI subagent, not a person.",
    },
    {
      q: "Why grade every pair instead of a few jobs per resume?",
      a: "With sparse labels, any unlabeled job a model ranks high counts as irrelevant, which punishes a model for finding good jobs nobody labeled. With a fully graded pool, no ranked job is unjudged, so nDCG@10, MRR and Recall@50 are computed over real grades.",
    },
    {
      q: "Why a bi-encoder with an exact FAISS index instead of approximate search?",
      a: "Jobs are embedded once, so a query is one embedding plus one search. At 10,000 x 384 floats the flat index is 15.4 MB and search takes 0.27 ms, so IVF or HNSW would only add recall loss and tuning. At around a million jobs or more I would switch and measure the recall loss.",
    },
    {
      q: "A cross-encoder should be more accurate. Why did it lose?",
      a: "It dropped nDCG@10 from 0.427 to 0.319, and fine-tuning gave 0.316 ± 0.002. On training pairs only, the pretrained model tracks the grade poorly (Spearman 0.229) because it was trained on short web-search queries. Fine-tuning brings it to 0.427, only level with the bi-encoder's 0.414 even on its own training data, so inside the top 50 its order is worse. Next I would try cleaner labels, hard negatives from the bi-encoder's own candidates, and blending the two scores, tuned on a dev split from training resumes.",
    },
    {
      q: "How much do you trust the labels and the scores?",
      a: "Grade 0 is reliable (88.2% agreement in the check); grades 1 and 2 are noisy (24.2% and 36.4%). 9 of the 10 worst test queries are resumes whose dataset category does not match their content, so absolute scores are understated. The bi-encoder's lead over keyword and BM25 (+0.174 and +0.150 nDCG@10) is large enough to be unlikely to flip, but small gaps like section-aware vs raw text are within label noise.",
    },
    {
      q: "Where does the request time go, and how would you make it faster?",
      a: "On the quiet run, embedding the resume is about 95% of server time (median 16.0 ms), FAISS search is 0.27 ms, and HTTP and JSON add about 1 ms. Latency grows with resume length (Spearman 0.57) because the tokenizer reads the full text before truncating to 256 tokens, so cutting the text before tokenizing is the obvious thing to try; I have not measured it. One worker keeps memory low (about 670 MB RSS with both models) but serializes requests, and I only tested one sequential client.",
    },
    {
      q: "Did section-aware text actually help?",
      a: "Not clearly. Against raw text it was +0.008 nDCG@10 and +0.004 MRR, but -0.033 Recall@50. I fixed the design before evaluation and kept it, and report raw text as an ablation. It also caused one real failure: a skills list starting with 'banking' pulled bank jobs for a biotech specialist.",
    },
    {
      q: "How did you prevent leakage between training and test?",
      a: "Train and test never share a resume, and training pairs never use eval-corpus jobs. tests/test_labels.py enforces both and checks that the test pool is fully graded. Metrics and fine-tuning hyperparameters were fixed before evaluation, with no dev set or early stopping on the test queries, and I did not change the title rules after the label check because its sample includes test pairs.",
    },
    {
      q: "Why de-duplicate query terms in BM25?",
      a: "The whole resume is the query, and a long resume repeats words many times. rank_bm25 would add a repeated word's score once per occurrence, so de-duplicating keeps long resumes from being over-rewarded.",
    },
    {
      q: "What are the known gaps in the service?",
      a: "matched_skills misses short skills such as 'GL' or 'QA' because the tokenizer drops tokens under 3 characters, and there is no stemming. Re-ranking adds about 2 s per request on CPU. There is no concurrency or throughput test, and no confidence intervals over the 48 queries.",
    },
  ],
  terms: [
    {
      term: "nDCG@10",
      def: "Scores the top 10 results with graded gains (2^g - 1) and a log discount, divided by the best possible score for that query.",
    },
    { term: "MRR", def: "Mean of 1 / rank of the first relevant (grade 2) job, over all queries." },
    { term: "Recall@50", def: "Share of a query's grade-2 jobs that appear in the top 50." },
    {
      term: "Bi-encoder vs cross-encoder",
      def: "A bi-encoder embeds resume and job separately so jobs can be indexed once; a cross-encoder reads the pair together, which is slower and can only re-score a short list.",
    },
    { term: "FAISS IndexFlatIP", def: "An exact inner-product index; with normalized vectors, inner product equals cosine similarity." },
    { term: "BM25", def: "A lexical ranking function that scores term matches with weights for term rarity and document length." },
    { term: "Cohen's kappa", def: "Agreement between two labelers corrected for the agreement expected by chance." },
    { term: "Weak labels", def: "Labels made by cheap rules instead of human judgment: they cover everything but are wrong some of the time." },
  ],
};

export default story;
