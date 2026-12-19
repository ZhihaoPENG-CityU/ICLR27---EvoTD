# EvoTD

**Decoupled Memory Evolution for Specialty Triage and Diagnostic Inference**

[Project website](https://zhihaopeng-cityu.github.io/ICLR27---EvoTD/) · [Architecture diagram (PDF)](assets/framework.pdf) · [Benchmark results](https://zhihaopeng-cityu.github.io/ICLR27---EvoTD/#results)

EvoTD learns specialty routing rules and diagnostic notes separately. A selected specialty guides the answer, while diagnostic notes stay out of the router.

![EvoTD architecture](assets/framework.png)

With structured prompts and thinking disabled, EvoTD improved answer accuracy over direct prompting by 7.1 percentage points on NEJMQA and 6.1 on MMLU-Pro Health. These are paired gains averaged across three seeds with DeepSeek-v4-Flash. The experiments evaluate medical question answering. EvoTD is not intended for clinical use.

## Website

This repository contains the static project page. Open `index.html` locally or serve the repository root with any static server. No build step or external dependencies are required.

The default benchmark view uses Table 3 of the manuscript. Other settings in `site.js` use Table 1. The diagram comes from Figure 2. The manuscript is under review at ICLR 2027.
