const story = {
  slug: "movement-classifier",
  kind: "project",
  title: "Movement classifier from phone sensors",
  summary:
    "Classifies six activities from raw phone sensor windows with a 1D-CNN, served as ONNX at 0.714 ms p99, with a calibrated drift check.",
  role: "Solo project",
  period: "Nov 2026",
  links: [{ label: "GitHub", href: "https://github.com/byteKumar/movement-classifier" }],
  stack: ["Python", "PyTorch", "scikit-learn", "ONNX Runtime", "FastAPI", "SciPy", "MLflow", "k6"],
  pitch:
    "I built a classifier that tells six activities apart (walking, walking upstairs, walking downstairs, sitting, standing, lying) from raw smartphone accelerometer and gyroscope signals, using the UCI HAPT dataset split by person so the test subjects are never seen in training. I compared a 1D-CNN in PyTorch against gradient boosting on 99 hand-crafted features, and the CNN did not win: 0.9324 vs 0.9479 macro-F1 on 9 unseen people. I exported the CNN to ONNX and served it with FastAPI at 0.449 ms p50 and 0.714 ms p99 per window on one worker, and it held 500 req/s under a 50 ms p99 rule. My first drift check raised false alarms on 47 of 200 clean batches, so I recalibrated it on held-out training subjects; it now catches 6 of 6 synthetic sensor faults with 0 of 200 false alarms.",
  numbers: [
    {
      value: "0.9324 vs 0.9479",
      label: "macro-F1 on 9 unseen test subjects, CNN vs gradient boosting baseline (5 seeds). The CNN did not beat the baseline.",
    },
    { value: "0.449 / 0.714 ms", label: "p50 / p99 for a single-window request, ONNX Runtime on one uvicorn worker (Apple M3)" },
    { value: "500 req/s", label: "highest load step with p99 under 50 ms, 0 failed requests and 0 dropped iterations" },
    {
      value: "0 of 200",
      label: "false alarms on clean test batches after recalibrating the drift check (first version: 47 of 200), with 6 of 6 faults caught",
    },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "I wanted to classify human movement from raw phone sensor signals and serve the model as a monitored API, with every number measured on people the model had never seen.",
        "The project answers three questions. Does a CNN on raw windows beat a gradient boosting model on hand-crafted features when tested on new people? Can the model be served fast on one CPU worker? Can the service tell a broken sensor apart from a new person?",
        "The data is UCI HAPT: 30 subjects, 6 raw channels at 50 Hz (accelerometer x/y/z in g, gyroscope x/y/z in rad/s). The dataset is licensed for non-commercial use, so it is downloaded and checksum-verified, not stored in the repo.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "There are two models scored by the same metrics code, one exported model behind a FastAPI service, and a monitor inside the service.",
      ],
      steps: [
        "Read the raw recordings and cut each labeled activity segment into 128-sample windows (2.56 s) with 50% overlap. A window never crosses a label boundary, and postural transitions are dropped. That gives 10,411 windows.",
        "Split by subject: the dataset's own 9 test subjects, 4 validation subjects (drawn once with seed 0, then frozen) and 17 training subjects. That is 5,928 / 1,487 / 2,996 windows.",
        "Baseline: 99 features per window. For each of 8 channels (6 axes plus accelerometer and gyroscope magnitude): mean, std, min, max, energy, dominant frequency and power in 6 FFT bands, plus 3 accelerometer axis correlations. A HistGradientBoostingClassifier uses 86 boosting rounds, picked on the validation subjects.",
        "CNN: 3 blocks of Conv1d, BatchNorm and ReLU (max pooling after the first two), then global average pooling, dropout and a linear layer. 32,550 parameters. Trained with Adam, batch 64, up to 60 epochs, early stopping on validation macro-F1 with patience 10, keeping the best-epoch weights.",
        "Augmentation during training: a random 3D rotation of up to 30 degrees, applied the same way to accelerometer and gyroscope, plus a ±10% gain per channel.",
        "Every training and evaluation run is logged to MLflow, with the machine info.",
        "The seed-0 CNN is exported to ONNX and checked against PyTorch on all 2,996 test windows.",
        "FastAPI and ONNX Runtime serve POST /predict: 1 to 256 windows of 128 x 6 raw values. Each window gets a label and class probabilities, plus a model version (the first 12 hex characters of the ONNX file's SHA-256). Bad shapes, NaN or non-JSON bodies get a 422; more than 256 windows get a 413.",
        "The monitor keeps request and window counts, predicted-class counts, and running per-channel mean, std, min and max (Welford-style merge, no samples stored). GET /metrics returns these. GET /drift runs the calibrated check on the last 256 windows. A JSON summary line is logged every 10,000 windows.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "Split by subject, not by window",
          body: "Windows overlap by 50% and one person's movements look alike, so a random window split leaks. Tests check that no subject, recording or overlapping window is shared across splits, and a second test shows the overlap check does catch a random window split. The cost: only 17 subjects to train on and 4 for early stopping, so validation macro-F1 moved between 0.91 and 0.96 from one epoch to the next.",
        },
        {
          title: "Decide without the test set, with the rule committed first",
          body: "Augmentation was adopted by cross-validation over the 21 non-test subjects, with the rule committed before the run (commit 9fe5e74): adopt only if the mean held-out macro-F1 is higher and it wins on at least 3 of 5 folds. The drift fix was adopted on validation subjects before its test stage could run (commit 8f78d6a). The cost is more runs, and since the augmentation idea came from a test error (subject 10), the CNN's test score is slightly test-informed. I say so in the results.",
        },
        {
          title: "Normalization stored inside the model",
          body: "The training set's per-channel mean and std are buffers in the network and part of the ONNX graph. Clients send raw sensor values, and there is no separate preprocessing step to drift out of sync. The cost: retraining changes the model file even if only the statistics change.",
        },
        {
          title: "Drift threshold calibrated on new people",
          body: "A KS p-value against 5,928 reference windows flags any new person as drift. The calibrated check compares each batch's KS distances to 5,000 clean batches from training subjects held out of the reference. The cost: it ignores normal differences between people, so it may miss a small real fault, and I did not measure the smallest fault it detects.",
        },
        {
          title: "Parse JSON by hand, one ONNX thread per call",
          body: "A batch of 32 windows is 24,576 numbers, and per-element pydantic validation would cost more than the model, so the API parses with json and NumPy. ONNX Runtime runs with 1 thread per call inside FastAPI's thread pool; it releases the GIL, so concurrent requests can use several cores.",
        },
        {
          title: "Served model fixed in advance",
          body: "The served model is the seed-0 CNN, chosen in scripts/evaluate.py before the run, not the best seed. Its test macro-F1 is 0.9229, below the 5-seed mean of 0.9324.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "Model quality: 5 seeds (0 to 4) on the fixed split, reported as mean ± sample std. I also ran leave-subjects-out cross-validation over all 30 subjects: 5 folds of 6 subjects, 5 seeds per fold for the CNN. The test subjects were scored only after every choice was made. The CNN trained on MPS (Apple M3 GPU); the baseline and ONNX Runtime ran on CPU.",
        "Serving: k6 v2.4.0 against 1 uvicorn worker on 127.0.0.1, with k6 on the same machine. The plan in bench/run_bench.sh was written before the first run: 60 s latency runs with one client sending back to back, then a rate ladder of single-window requests from 250 to 4,000 req/s, 60 s per step. A step passes if p99 is under 50 ms with no failed requests and no dropped iterations, and the ladder stops at the first failure. Request bodies are real test-subject windows.",
        "Tests: 69 tests, all passing on the M3. GitHub Actions (ubuntu-latest, Python 3.12, CPU-only PyTorch) runs pyflakes, downloads the real HAPT data so the leakage tests run on actual recordings, and runs 67 tests with 0 skipped. Two are deselected by marker: the MPS-vs-CPU check needs an Apple GPU, and the real-model API test needs trained artifacts that are not in git. The job fails if any selected test is skipped.",
      ],
      table: {
        head: ["Measurement", "Result"],
        rows: [
          ["Test macro-F1, gradient boosting (5 seeds)", "0.9479 ± 0.0000 (no randomness without subsampling)"],
          ["Test macro-F1, 1D-CNN (5 seeds)", "0.9324 ± 0.0207 (per seed: 0.9229, 0.9095, 0.9217, 0.9482, 0.9594)"],
          ["Leave-subjects-out CV macro-F1, CNN / baseline", "0.9353 ± 0.0268 / 0.9391 ± 0.0295"],
          ["Sitting / standing F1, CNN vs baseline", "0.798 / 0.851 vs 0.900 / 0.913"],
          ["ONNX vs PyTorch CPU, max logit difference (2,996 windows)", "2.384e-06, same predicted class on 100%"],
          ["Model size", "151,572 bytes (0.152 MB), 32,550 parameters"],
          ["1 window, one client", "1,928.0 req/s, p50 0.449 ms, p99 0.714 ms"],
          ["32 windows, one client", "119.4 req/s, p50 7.079 ms, p99 12.604 ms"],
          ["Rate 500 req/s, 1 window", "p50 0.954 ms, p99 5.970 ms, 0 failed, 0 dropped (highest pass)"],
          ["Rate 1,000 req/s, 1 window", "p99 45.670 ms but 83 dropped iterations (fail)"],
          ["Drift, clean test batches: first check / calibrated", "47 of 200 / 0 of 200 alarms"],
          ["Drift, each of 6 synthetic faults", "200 of 200 batches flagged by both checks"],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "The CNN did not beat the baseline",
          body: "On test it scored 0.9324 vs 0.9479 macro-F1, and in cross-validation 0.9353 vs 0.9391. The CV gap is 0.004, well inside the fold-to-fold spread. The two models fail differently: the CNN is better on the walking classes (F1 0.982, 0.976, 0.987 vs 0.976, 0.950, 0.948) and much weaker on sitting (0.798 vs 0.900). I report the baseline as the better scorer instead of hiding it.",
        },
        {
          title: "The first CNN looked good on validation and failed on one test subject",
          body: "Without augmentation, seed 0 reached validation macro-F1 0.9640 but test macro-F1 0.9197. Most test errors came from subject 10: 46 of 160 static windows were predicted as a walking class, because that person's phone orientation while lying down differs from most training subjects. Changing the model because of a test result is test-set tuning, so I judged augmentation by CV on the non-test subjects instead. It beat no augmentation on 4 of 5 folds (+0.0154 mean), and subject 10 went from 64.1% accuracy to 80.9% (mean of 5 seeds).",
        },
        {
          title: "The first drift check fired on new people",
          body: "It tested 12 window-summary features with KS p-values at alpha 0.01 with a Bonferroni correction. It flagged 200 of 200 clean validation batches and 47 of 200 clean test batches. A p-value against about 6,000 reference windows is tiny for any real difference, and different people are a real difference: it answered 'is this the same 17 people?', not 'is the sensor broken?'. The calibrated version builds a null from held-out training subjects, alarms at a min-p of 8.0e-4, and fires on 0.92% of its own null batches.",
        },
        {
          title: "Every synthetic fault fired on every batch",
          body: "Noise at 0.1x and 0.5x channel std, accelerometer gain x1.1 and x1.5, and acc_z or gyro_y reading 0 were all caught on 200 of 200 batches. That sounds good, but it means I do not know the smallest fault the check can detect. Only synthetic shifts were tested, not real sensor faults.",
        },
        {
          title: "Sitting vs standing is the hardest pair",
          body: "The CNN predicted 27.4% of sitting windows as standing (696 of 2,540 over 5 seeds); the baseline did this on 12.8% (65 windows). Rotation augmentation is capped at 30 degrees because large rotations would erase the gravity direction that separates sitting, standing and lying.",
        },
        {
          title: "Load-test results were noisier than expected",
          body: "The 1,000 req/s step failed on 83 dropped iterations even though p99 was 45.67 ms. k6 ran on the same laptop, so part of that failure may come from the load generator, and I did not rerun it. p99 at 250 req/s (29.851 ms) was higher than at 500 req/s (5.970 ms), so one 60 s run gives a noisy tail. A batch of 32 costs about 16 times a single window because the JSON body is 528 KB; I did not try a binary format.",
        },
      ],
    },
  ],
  code: [
    {
      title: "Augmentation: one rotation for both sensors, plus gain jitter",
      lang: "python",
      file: "movement/cnn.py",
      source:
        "def augment(xb: torch.Tensor, cfg: TrainConfig, gen: torch.Generator) -> torch.Tensor:\n    \"\"\"Simulate a phone worn at a different angle / with different sensor gain.\n\n    The accelerometer and gyroscope sit on the same board, so both get the\n    same rotation. Rotation angles are kept small: large ones would erase\n    the gravity direction that tells sitting, standing and lying apart.\n    \"\"\"\n    if cfg.rotate_deg > 0:\n        R = random_rotations(len(xb), cfg.rotate_deg, gen)  # (B, 3, 3)\n        acc = xb[:, :, 0:3] @ R.transpose(1, 2)\n        gyro = xb[:, :, 3:6] @ R.transpose(1, 2)\n        xb = torch.cat([acc, gyro], dim=2)\n    if cfg.gain_jitter > 0:\n        g = 1 + (torch.rand(len(xb), 1, xb.shape[2], generator=gen) * 2 - 1) * cfg.gain_jitter\n        xb = xb * g\n    return xb",
    },
    {
      title: "Calibrated drift check: empirical p-values against a null of new people",
      lang: "python",
      file: "movement/drift.py",
      source:
        "    def check_summary(self, S: np.ndarray) -> dict:\n        d = ks_distances(self.ref_sorted, S)\n        p = (1 + self._at_least(d[None, :])[0]) / (len(self.null_sorted) + 1)\n        worst = int(p.argmin())\n        return {\n            \"drift\": bool(p.min() <= self.threshold),\n            \"n_windows\": int(len(S)),\n            \"threshold\": self.threshold,\n            \"min_p\": float(p[worst]),\n            \"worst_feature\": FEATURES[worst],\n            \"worst_ks_d\": float(d[worst]),\n            \"drifted_features\": [FEATURES[j] for j in np.where(p <= self.threshold)[0]],\n        }",
    },
  ],
  questions: [
    {
      q: "Why did you split by subject instead of randomly?",
      a: "Windows overlap by 50%, so with a random split a test window shares half its samples with a training window, and one person's movements look alike anyway. I used the dataset's own 9 test subjects, 4 validation subjects and 17 training subjects. Tests check that no subject, recording or overlapping window crosses the split, and another test confirms the overlap check catches a random window split, so it cannot pass vacuously.",
    },
    {
      q: "Your CNN lost to gradient boosting. How do you explain that?",
      a: "The baseline scored 0.9479 macro-F1 on test vs 0.9324 for the CNN, and 0.9391 vs 0.9353 in leave-subjects-out CV. The CV gap of 0.004 is well inside the fold-to-fold spread, so the honest reading is that they are close and the baseline is slightly ahead. They fail differently: the CNN is better on the three walking classes and much weaker on sitting (F1 0.798 vs 0.900). With only 17 training subjects, early stopping on 4 validation subjects is also noisy.",
    },
    {
      q: "How did you pick augmentation without tuning on the test set?",
      a: "The idea came from test errors on subject 10, so I moved the decision to cross-validation on the 21 non-test subjects: 5 folds, 3 seeds per config. The rule was committed before the run: adopt only if the mean held-out macro-F1 is higher and it wins on at least 3 of 5 folds. Augmentation won on 4 of 5 folds (+0.0154 mean). I still note that the CNN's test score is slightly test-informed and keep the non-augmented result (0.9197) in the record.",
    },
    {
      q: "Walk me through the drift check. Why did the first version fail?",
      a: "Each window is summarized by the mean and std of each channel (12 numbers), because the 128 samples inside a window are correlated and KS assumes independent draws. The first version used KS p-values with Bonferroni at alpha 0.01 and flagged 47 of 200 clean test batches, because any new person is a statistically real difference from about 6,000 reference windows. The fix calibrates on a null: 200 times, 4 of the 17 training subjects are held out and 25 batches drawn from them, giving 5,000 clean batches. A batch alarms if its smallest per-feature empirical p-value is at or below 8.0e-4, the null's 1% quantile.",
    },
    {
      q: "Why put normalization inside the model?",
      a: "The training set's per-channel mean and std are registered buffers, so they are part of the ONNX graph. Clients send raw sensor values, and there is no separate preprocessing step that could drift out of sync with the model. A test checks that normalization is inside the ONNX graph. The downside is that retraining changes the model file even if only the statistics change.",
    },
    {
      q: "How do you know the ONNX export is correct?",
      a: "I compared ONNX Runtime with PyTorch on all 2,996 test windows. The max logit difference was 2.384e-06 against PyTorch on CPU and 2.861e-06 against MPS, and the predicted class matched on 100% of windows. Tests also check batch sizes 1, 7, 32 and 300 against a 1e-4 tolerance, and another test sends real test windows through the API and compares with PyTorch.",
    },
    {
      q: "How did you load test it, and why did 1,000 req/s fail with p99 under 50 ms?",
      a: "I used k6 against one uvicorn worker, with the pass rule written before the first run: p99 under 50 ms, no failed requests and no dropped iterations. At 1,000 req/s p99 was 45.67 ms, but k6 dropped 83 iterations, so the step failed and 500 req/s is the reported result. k6 ran on the same laptop and competed for CPU, so part of the failure may be the load generator; I did not rerun it.",
    },
    {
      q: "Why parse the request JSON by hand instead of using pydantic models?",
      a: "A batch of 32 windows is 24,576 floats, and per-element validation in nested pydantic models would cost more than running the model. I parse with json and convert to a NumPy array, then check shape, batch size and finite values, returning 422 or 413 with a clear message. Even so, a batch of 32 costs about 16 times a single window because the JSON body is 528 KB.",
    },
    {
      q: "Which classes are hardest and why?",
      a: "Sitting vs standing, for both models. The CNN predicted 27.4% of sitting windows as standing (696 of 2,540 over 5 seeds) vs 12.8% for the baseline. The gravity direction is what tells sitting, standing and lying apart, which is why I capped rotation augmentation at 30 degrees: larger rotations would erase it.",
    },
    {
      q: "What would you do next?",
      a: "From the limitations I recorded: measure the smallest fault the drift check can detect, since every synthetic shift fired on every batch, and test real sensor faults. Rerun the load test with k6 on a separate machine and more than one run per step. Try a binary request format, since JSON makes a batch of 32 cost about 16 times a single window.",
    },
  ],
  terms: [
    { term: "Macro-F1", def: "The F1 score computed per class and then averaged, so each of the six classes counts equally." },
    {
      term: "Leave-subjects-out CV",
      def: "Cross-validation where each fold holds out whole people, here 5 folds of 6 subjects, so no person is in both training and evaluation.",
    },
    {
      term: "Kolmogorov-Smirnov (KS) test",
      def: "Compares two samples by the largest gap D between their empirical distribution functions.",
    },
    {
      term: "Bonferroni correction",
      def: "Divides alpha by the number of tests (here 12 features) to limit false alarms when testing many things at once.",
    },
    {
      term: "Min-p",
      def: "Taking the smallest p-value across features and comparing it to a threshold set from the same quantity on null data, which handles correlated features without Bonferroni.",
    },
    { term: "ONNX", def: "A portable model format; ONNX Runtime runs the exported graph without PyTorch." },
    {
      term: "Welford's method",
      def: "A way to update a running mean and variance batch by batch without storing the samples.",
    },
    {
      term: "Dropped iterations (k6)",
      def: "Requests the constant-arrival-rate executor scheduled but could not start on time because no virtual user was free.",
    },
  ],
};

export default story;
