const story = {
  slug: "news-intelligence-studio",
  kind: "project",
  title: "News intelligence studio",
  summary:
    "Team NLP system for news: fake/real classifier, topics, summaries and claim checks. My part was topic modeling, where NMF beat LDA and KMeans.",
  role: "Team of 3 (CS6120, Team 116). My part: topic modeling (LDA, NMF, KMeans comparison and theme label review).",
  period: "Spring 2026",
  links: [{ label: "GitHub", href: "https://github.com/byteKumar/news-intelligence-studio" }],
  stack: ["Python", "scikit-learn", "pandas", "NumPy", "SciPy", "Streamlit", "Jupyter", "pytest"],
  pitch:
    "For our CS6120 NLP final project, my team of three built a news analysis system: given an article, it predicts FAKE or REAL, finds its closest topic, writes a 3-sentence extractive summary and checks individual claims against retrieved evidence. My part was topic modeling. I trained LDA, NMF and KMeans on the same 21,973 News Category articles with 18 topics each and scored them on coherence, topic diversity and confidence. NMF won with a quality score of 0.77, against 0.61 for KMeans and 0.40 for LDA, and trained in 3.6 s against 19.8 s for LDA. My teammates built the data preparation and the classifier, which reached 97.85% test accuracy, and integrated the notebook and demo.",
  numbers: [
    { value: "0.77", label: "NMF quality score, vs 0.61 for KMeans and 0.40 for LDA" },
    { value: "21,973", label: "News Category articles modeled, 18 topics per model" },
    { value: "3.6 s", label: "NMF training time, vs 19.8 s for LDA on the same articles" },
    { value: "97.85%", label: "team classifier test accuracy on 3,300 articles (a teammate's part)" },
  ],
  sections: [
    {
      title: "Why we built it",
      paragraphs: [
        "It was the final project for CS6120 Natural Language Processing at Northeastern University (Spring 2026), Team 116. The idea was one tool that looks at a news article from several angles: an article-level credibility signal from a fake/real classifier, a topic, a short summary, and claim-level verdicts tied to retrieved evidence.",
        "We split the work by component. Satyam Priyam was responsible for data preparation, preprocessing, the classification experiments and the benchmark outputs. Killol Rajgor was responsible for project integration, the notebook and demo workflow, and the report and presentation. My part was topic modeling: answering 'what is this article about?' without labels, which meant choosing between LDA, NMF and KMeans and comparing three very different methods fairly. Debugging, the verification extension, benchmark decisions and the final documentation were shared.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "The data loader merges three public datasets: Kaggle Fake and Real News (44,898 rows), FakeNewsNet from BuzzFeed and PolitiFact (422 rows) and the News Category Dataset v3 (209,527 rows, 42 categories). It builds two tables, one for classification and one for topics. Steps 2 to 6 are my part.",
      ],
      steps: [
        "Classification set (teammate's part): 22,000 articles, 11,000 FAKE and 11,000 REAL, split 15,400 / 3,300 / 3,300. TF-IDF (1–2 grams, 9,000 features) feeds 4 classifiers. The best on validation macro-F1 is refit on train plus validation and scored once on test.",
        "Topic set: a category-stratified sample of News Category articles (headline plus short description), 21,973 articles. Text is lowercased with URLs and non-letters stripped, and a custom stop-word list adds news filler such as said, reuters, told, video, photos, twitter and facebook to scikit-learn's English list.",
        "Each model gets the input it expects. LDA uses word counts (3,200 features, 1–2 grams). NMF and KMeans use TF-IDF (4,200 features, 1–2 grams, sublinear term frequency). All three find 18 topics with random_state 42.",
        "Each model is scored from its top 10 words per topic on three measures: a coherence proxy from document co-occurrence, topic diversity (unique top words over all top-word slots), and average topic confidence (the mean of each article's top topic weight).",
        "Each measure is min-max normalized across the three models and combined as 0.60 × coherence + 0.25 × diversity + 0.15 × confidence. Training time is reported but not used. The highest score wins: NMF.",
        "The winner's topics are labeled automatically from the 2 most common categories among its 6 highest-weight articles plus its top 4 words, for example Politics / Wellness with health, care, health care, gop. I reviewed these labels. The vectorizer, model, labels and keywords are saved to models/topic_model_artifacts.joblib.",
        "At analysis time the analyzer runs three things on an article: the classifier (FAKE or REAL, confidence, and the terms that pushed the decision), topic inference (top topic, matched keywords, top 5 topics, and the gap between the first and second) and the extractive summarizer (top 3 sentences by word frequency plus a small bonus for appearing early).",
        "Fact verification extracts up to 3 claim-like sentences, retrieves evidence passages by TF-IDF cosine similarity, and labels each claim SUPPORTED, REFUTED or NOT ENOUGH EVIDENCE. Everything is available through demo.py, a Streamlit app and a notebook.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "One corpus, one topic count, one scorecard",
          body: "All three models ran on the same 21,973 articles with 18 topics and were scored on the same three measures, so the comparison is about the method. The inputs are not identical, though: LDA gets counts while NMF and KMeans get TF-IDF, and the vocabularies differ (3,200 vs 4,200 features).",
        },
        {
          title: "Coherence and diversity over confidence and speed",
          body: "Quality = 0.60 × coherence + 0.25 × diversity + 0.15 × confidence, and training time is shown but not used to choose. Readable, distinct topics mattered more than how sharply articles are assigned. The weights are a project choice, which the README lists as a limitation.",
        },
        {
          title: "A coherence proxy computed on the training matrix",
          body: "For each pair of a topic's top 10 words: log((documents containing both + 1) / documents containing the higher-ranked word), averaged over all pairs and topics. It reuses the document-term matrix each model was trained on. The cost is that it is not a standard measure such as C_v or NPMI.",
        },
        {
          title: "NMF over LDA and KMeans",
          body: "NMF matched KMeans on coherence (both −3.28) with much more distinct topics (diversity 0.91 vs 0.76). LDA had the most distinct topics (0.98) but was far less coherent (−4.10) and about 5× slower. The trade-off: NMF had the lowest average confidence (0.046), so it scored 0 on that term.",
        },
        {
          title: "News-specific stop words",
          body: "On top of scikit-learn's English list, the topic vectorizers drop words common to almost any news story, such as said, according, reuters, told, video, photos, twitter, facebook and instagram, so they cannot become a topic's top words. Listicle words such as things, ways and best were not on the list.",
        },
        {
          title: "Automatic labels, then a human pass",
          body: "Labels come from the data: the top 2 categories among each topic's 6 highest-weight articles, plus the top 4 words. They are regenerated on every rebuild, and I reviewed them as part of my role. The Streamlit app also maps raw category names to broader display themes such as Public affairs or Health & wellness.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "All topic numbers come from the saved outputs in results/ (topic_model_benchmark.csv, topic_selection.json, topic_distribution.csv). They come from one run with one fixed seed, 42. A smaller run saved in the executed notebook (11,986 articles, 12 topics) picked NMF too: 0.77 against 0.46 for KMeans and 0.40 for LDA.",
        "The team's classifier numbers, for context: LinearSVC was chosen from 4 models on validation macro-F1 (0.976) and scored 97.85% accuracy and 0.978 macro-F1 on 3,300 held-out test articles. 45 FAKE articles were predicted REAL and 26 REAL articles were predicted FAKE. By source: Kaggle 98.19% on 2,762 articles, News Category 96.35% on 520, FakeNewsNet 88.89% on only 18.",
        "The repo has 6 pytest tests covering text normalization, summary length, claim extraction, retrieval and verification, and that the article pipeline returns a prediction, confidence, summary and topic name. No test checks topic quality itself.",
      ],
      table: {
        head: ["Model", "Vectorizer", "Coherence proxy", "Diversity", "Avg confidence", "Quality score", "Train time"],
        rows: [
          ["NMF (selected)", "TF-IDF, 4,200 features", "−3.28", "0.91", "0.046", "0.77", "3.6 s"],
          ["KMeans", "TF-IDF, 4,200 features", "−3.28", "0.76", "0.058", "0.61", "4.1 s"],
          ["LDA", "Counts, 3,200 features", "−4.10", "0.98", "0.25", "0.40", "19.8 s"],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "Topic sizes are very uneven",
          body: "Assigning each article to its top NMF topic put 5,968 of the 21,973 articles in one topic (man, america, black, police) and 4,395 in another (ways, good, way, home), while the smallest topic got 382 (clinton, hillary, sanders). The quality score has no balance term, so it did not catch this.",
        },
        {
          title: "Some topics formed around filler words",
          body: "Several topics are built on headline phrasing rather than subjects: things, know, did; best, worst, best way; life, living, real, lessons. The custom stop words removed reporting filler like said and reuters, but not these listicle words.",
        },
        {
          title: "Confidence is not on one scale",
          body: "LDA outputs topic probabilities, so its average top weight was 0.25. NMF outputs raw non-negative weights (0.046 on average) and KMeans uses normalized inverse distances (0.058). So the 0.15 confidence term mostly rewards LDA's output scale. The same issue reaches the app: it reports NMF weights as a 'probability', and its High band needs a score of at least 0.42.",
        },
        {
          title: "Min-max over three models exaggerates gaps",
          body: "With three candidates, each measure's worst model always gets 0 and the best gets 1. KMeans and NMF had almost the same coherence (−3.278 vs −3.284, normalized to 1.00 and 0.99), but KMeans' diversity of 0.76 became 0. The score ranks the three models more than it measures them.",
        },
        {
          title: "The coherence measure is a proxy",
          body: "It has the same form as UMass coherence, computed on the training documents, rather than a standard measure such as C_v or NPMI. The repo also records no search over the number of topics: the saved run uses 18 and the notebook run 12.",
        },
        {
          title: "Classifier accuracy is partly source cues (team finding)",
          body: "Many REAL Kaggle articles carry publisher patterns such as 'WASHINGTON (Reuters)', so a bag-of-words model can partly learn the source. Accuracy fell to 88.89% on FakeNewsNet, though on only 18 test articles. Fact verification is lexical too: it catches overlap and negation, not paraphrase or entailment.",
        },
        {
          title: "One run, one seed",
          body: "Every number comes from one fixed split and seed 42, so there is no spread across runs to report.",
        },
      ],
    },
  ],
  code: [
    {
      title: "Coherence proxy from document co-occurrence",
      lang: "python",
      file: "src/train_pipeline.py",
      source: "def _coherence_proxy(binary_X: sparse.csr_matrix, top_word_lists: list[list[str]], vocab_lookup: dict[str, int]) -> float:\n    \"\"\"Compute a lightweight coherence proxy from term co-occurrence.\"\"\"\n    doc_freq = np.asarray(binary_X.sum(axis=0)).ravel()\n    scores = []\n    for words in top_word_lists:\n        idxs = [vocab_lookup[w] for w in words if w in vocab_lookup]\n        for i in range(1, len(idxs)):\n            for j in range(i):\n                wi = idxs[i]\n                wj = idxs[j]\n                cooc = binary_X[:, wi].multiply(binary_X[:, wj]).sum()\n                denom = max(float(doc_freq[wj]), 1.0)\n                scores.append(math.log((float(cooc) + 1.0) / denom))\n    return float(np.mean(scores)) if scores else -99.0",
    },
    {
      title: "Weighted quality score and model choice",
      lang: "python",
      file: "src/train_pipeline.py",
      source: "    bench = pd.DataFrame(results)\n    bench['coherence_norm'] = _normalize_series(bench['coherence_proxy'])\n    bench['diversity_norm'] = _normalize_series(bench['topic_diversity'])\n    bench['confidence_norm'] = _normalize_series(bench['avg_topic_confidence'])\n    bench['quality_score'] = (0.60 * bench['coherence_norm'] + 0.25 * bench['diversity_norm'] + 0.15 * bench['confidence_norm']).round(4)\n    bench = bench.sort_values(['quality_score', 'coherence_proxy', 'topic_diversity'], ascending=False).reset_index(drop=True)\n    bench.to_csv(base_dir / 'results' / 'topic_model_benchmark.csv', index=False)\n    best_name = str(bench.iloc[0]['model_name'])",
    },
  ],
  questions: [
    {
      q: "What was your part, and what did your teammates do?",
      a: "We were a team of three (CS6120, Team 116). My primary responsibility was topic modeling: the research, the LDA, NMF and KMeans comparison and the theme label review. Satyam Priyam handled data preparation, preprocessing, the classification experiments and the benchmark outputs; Killol Rajgor handled integration, the notebook and demo workflow, and the report and presentation. Debugging, the verification extension, benchmark decisions and final documentation were shared.",
    },
    {
      q: "Why did NMF win?",
      a: "On the same 21,973 articles with 18 topics, NMF matched KMeans on coherence (both −3.28) but had much more distinct topics (diversity 0.91 vs 0.76). LDA had the most diverse topics (0.98) but was far less coherent (−4.10) and took 19.8 s against 3.6 s for NMF. With weights of 0.60 coherence, 0.25 diversity and 0.15 confidence, NMF scored 0.77, KMeans 0.61 and LDA 0.40.",
    },
    {
      q: "How did you measure coherence?",
      a: "For each topic's top 10 words, every pair gets log((documents containing both + 1) / documents containing the higher-ranked word), computed on a binary version of the training document-term matrix. The score is the mean over all pairs in all topics, so values closer to 0 mean the top words co-occur more. It has the same form as UMass coherence, but it is a project proxy, not C_v or NPMI.",
    },
    {
      q: "How did you choose 18 topics?",
      a: "The repo does not record a search over the topic count. The saved results use 18, the top of the Streamlit app's 8 to 18 slider, and the executed notebook used 12 topics on 11,986 articles, where NMF also won (0.77 vs 0.46 vs 0.40). A sweep over the number of topics with a standard coherence measure is the obvious next step.",
    },
    {
      q: "Why counts for LDA but TF-IDF for NMF and KMeans?",
      a: "LDA is a probabilistic model of word counts, so it gets a CountVectorizer (3,200 features, 1–2 grams, min_df 8, max_df 0.85). NMF factorizes any non-negative matrix, and KMeans clusters vectors, so both share a TfidfVectorizer that down-weights words found everywhere (4,200 features, 1–2 grams, min_df 6, max_df 0.85, sublinear TF). All three use the same stop-word list and random_state 42.",
    },
    {
      q: "How does the app assign a topic to a new article?",
      a: "It normalizes the title plus text (lowercase, no URLs, letters only), transforms it with the saved vectorizer and calls the model's transform to get one weight per topic. It returns the top topic, the topic's keywords that appear in the text, the top 5 topics and the gap between the first and second. The Streamlit app turns score and gap into High (score at least 0.42 and gap at least 0.12), Moderate or Low.",
    },
    {
      q: "How were the topics labeled?",
      a: "Automatically first: for each topic, take the 6 articles with the highest weight, use their 2 most common News Category labels plus the topic's top 4 words, for example Politics / Wellness with health, care, health care, gop. Then I reviewed the labels as part of my role. The Streamlit app maps raw category names to broader display themes such as Public affairs or Health & wellness.",
    },
    {
      q: "How good was the fake/real classifier, and can you trust the number?",
      a: "That was a teammate's part. LinearSVC on TF-IDF (1–2 grams, 9,000 features) was picked from 4 models on validation macro-F1 and scored 97.85% accuracy and 0.978 macro-F1 on 3,300 balanced test articles. But many Kaggle REAL articles carry publisher cues like 'WASHINGTON (Reuters)', so the model can partly learn the source; on FakeNewsNet it got 88.89%, on only 18 test articles.",
    },
    {
      q: "How does fact verification work?",
      a: "It picks claim-like sentences by heuristics (length, verbs like 'said' or 'according to', digits), retrieves the top passages from a local evidence corpus by TF-IDF cosine similarity, and scores each as 0.65 × token overlap + 0.35 × retrieval similarity, with +0.08 toward refuting when negation differs and overlap is above 0.25. REFUTED needs at least 0.42 and a clear lead over support, SUPPORTED needs at least 0.40, otherwise NOT ENOUGH EVIDENCE. It is a lexical baseline, not a trained NLI model.",
    },
    {
      q: "What would you change in the topic modeling?",
      a: "Use a standard coherence measure such as C_v or NPMI and sweep the number of topics instead of fixing it. Put confidence on one scale, since NMF weights are not probabilities, and run several seeds, because every number comes from one run with seed 42. I would also add listicle words such as things, ways and best to the stop list and check topic balance, since one topic holds 5,968 of 21,973 articles.",
    },
  ],
  terms: [
    { term: "NMF", def: "Non-negative matrix factorization: splits the document-term matrix into document-topic and topic-word matrices with no negative values, so each topic is an additive set of words." },
    { term: "LDA", def: "Latent Dirichlet allocation: a probabilistic model where each document is a mixture of topics and each topic is a distribution over words, fit on raw word counts." },
    { term: "KMeans as a topic model", def: "Clusters TF-IDF vectors into k groups; the highest-weight words of each cluster centre act as the topic." },
    { term: "Topic coherence", def: "How often a topic's top words actually appear together in documents; higher means the topic reads as one idea." },
    { term: "Topic diversity", def: "Unique top words divided by all top-word slots across topics; 1.0 means no topic repeats another's words." },
    { term: "Min-max normalization", def: "Rescales a metric so the lowest value becomes 0 and the highest 1, so different metrics can be combined with weights." },
    { term: "TF-IDF", def: "Weights a word by how often it appears in a document, discounted by how many documents contain it." },
    { term: "Macro-F1", def: "The F1 score computed for each class and averaged equally, so a small class counts as much as a large one." },
  ],
};

export default story;
