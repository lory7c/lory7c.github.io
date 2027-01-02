---
permalink: /
title: ""
excerpt: ""
author_profile: true
published: false
redirect_from:
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

Hi, I am Zhe Yu (俞哲) from Hangzhou, China. I am a Research Assistant at the **Hong Kong University of Science and Technology (Guangzhou)**, advised by **[Prof. Chengwei Qin](https://qcwthu.github.io/)**. Until January 2027, I was a Research Intern at **[Zhejiang University](https://ifrc-zju.github.io/)** ([IFRC Lab](https://ifrc-zju.github.io/)), where I worked on trustworthy language models with **[Prof. Meng Han](https://scholar.google.com/citations?user=TnCrl1cAAAAJ&hl=en)** and Dr. Wenpeng Xing. I am currently pursuing my B.Eng. in Artificial Intelligence at the Communication University of Zhejiang (CUZ). During my undergraduate studies, I also spent time as a Visiting Student at **Westlake University** (supervised by Dr. Ziyang Zhang) and the **University of Malaya**.

> 📢 **Seeking Opportunities:** I am looking for **Fall 2027 PhD** and **industry internship** opportunities. Please feel free to drop me an [email](mailto:zyu@zju-if.com) if you are interested!

<p class="cv-links">
  <span aria-hidden="true">📄</span>
  <strong><span aria-disabled="true">CV (English)</span> <span class="cv-links__separator">|</span> <span aria-disabled="true">中文简历</span></strong>
</p>

<section class="research-hero" aria-labelledby="research-vision-title">
  <p class="research-hero__eyebrow">Research vision</p>
  <h1 id="research-vision-title">From latent knowledge to reliable action, memory, and verifiable trust.</h1>
  <p>My research focuses on trustworthy language models and agentic AI systems. I study how models internally represent knowledge, evidence provenance, conflict, and risk; why these signals often fail to guide generation, tool use, and long-term memory; and how white-box monitoring and system-level safeguards can improve their reliability. I also develop verifiable mechanisms for model ownership and deployment, connecting internal reliability with external accountability.</p>
</section>

<span class='anchor' id='research-agenda'></span>

# 🔬 Research Agenda

Trustworthy agents must not only represent provenance, conflict, and risk internally. These signals should reliably inform what agents say, do, remember, reuse, and learn, while the resulting models and artifacts remain externally verifiable.

<div class="research-path" aria-label="Research progression">
  <article class="research-stage">
    <span class="research-stage__number">01</span>
    <h2>Internal representation</h2>
    <p>Understand how models encode knowledge, retrieved evidence, source provenance, conflict, and hallucination risk through white-box monitoring and hidden-state analysis.</p>
  </article>
  <article class="research-stage">
    <span class="research-stage__number">02</span>
    <h2>Action and memory</h2>
    <p>Study why decodable safety signals fail to guide generation, tool use, and memory updates, and turn monitoring into reliable system safeguards.</p>
  </article>
  <article class="research-stage">
    <span class="research-stage__number">03</span>
    <h2>Verifiable trust</h2>
    <p>Build accountable deployment mechanisms for models and artifacts through information-flow control, fingerprinting, blockchain, and privacy-preserving verification.</p>
  </article>
</div>

My longer-term goal is to understand **environment–verifier–memory co-evolution in lifelong agents**: how tasks, evaluation, memory, and oversight should adapt together as agents act, learn, and update over time.

<span class='anchor' id='research-papers'></span>

# 📚 Research Papers

<div class="paper-grid">

<div class="paper-card">
<a class="paper-thumb paper-thumb--image" href="/files/fides.pdf" aria-label="Open the FIDES paper PDF"><img src="/images/fides-framework.png" alt="FIDES framework for faithful inference under retrieval-memory conflict" width="1218" height="540" loading="lazy" decoding="async"></a>
<div class="paper-content">
<div class="paper-title"><a href="/files/fides.pdf">FIDES: Faithful Inference via Deep Evidence Signals for Retrieval-Memory Conflict in RAG</a></div>
<div class="paper-authors"><strong>Zhe Yu*</strong>, Wenpeng Xing*, Tiancheng Zhao, Mohan Li, Changting Lin, Meng Han</div>
<div class="paper-desc">Reveals token-level conflict concentration in retrieval-memory conflict and proposes a training-free decoder that fuses three complementary internal signals for per-token selective intervention.</div>
<div class="paper-meta">
<span class="paper-badge accepted">Accepted at EMNLP 2026</span>
<span class="paper-links"><a href="/files/fides.pdf">[PDF]</a></span>
</div>
</div>
</div>

<div class="paper-card">
<a class="paper-thumb paper-thumb--image" href="/files/composition_collapse.pdf" aria-label="Open the Composition Collapse paper PDF"><img src="/images/composition-collapse-framework.png" alt="Composition Collapse double-gate protocol for atomic stability and compositional reasoning" width="1736" height="980" loading="lazy" decoding="async"></a>
<div class="paper-content">
<div class="paper-title"><a href="https://arxiv.org/abs/2605.26789">Composition Collapse: Stable Factual Knowledge Does Not Imply Compositional Reasoning</a></div>
<div class="paper-authors"><strong>Zhe Yu*</strong>, Wenpeng Xing*, Yunzhao Wei, Hongzhi Wang, Xuyang Teng, Meng Han</div>
<div class="paper-desc">Introduces a double-gate protocol that separates atomic knowledge stability from compositional reasoning, revealing post-training recipes can diverge by >40 pp in composition failure at matched atoms.</div>
<div class="paper-meta">
<span class="paper-badge accepted">Accepted at EMNLP 2026</span>
<span class="paper-links"><a href="/files/composition_collapse.pdf">[PDF]</a> <a href="https://arxiv.org/abs/2605.26789">[arXiv]</a></span>
</div>
</div>
</div>

<div class="paper-card">
<a class="paper-thumb paper-thumb--image" href="/files/decodable_but_unresolved.pdf?v=20261119" aria-label="Open the Decodable but Unresolved paper PDF"><img src="/images/whose-thoughts-framework.png" alt="Decodable but Unresolved framework: CoT-Swap input, internal dissociation, behavioral outcome, and mechanistic repair" width="1076" height="518" loading="lazy" decoding="async"></a>
<div class="paper-content">
<div class="paper-title"><a href="/files/decodable_but_unresolved.pdf?v=20261119">Decodable but Unresolved: Chain-of-Thought Conflicts in Reasoning Models</a></div>
<div class="paper-authors"><strong>Zhe Yu</strong>, Wenpeng Xing, Ruiqi Zhang, Meng Han</div>
<div class="paper-desc">Exposes a structural source-override vulnerability in reasoning-tuned models: when the assistant-side &lt;think&gt; block contains a CoT for a different question, models answer the wrong question in the majority of cases.</div>
<div class="paper-meta">
<span class="paper-badge under-review">Under review at NeurIPS 2026</span>
<span class="paper-links"><a href="/files/decodable_but_unresolved.pdf?v=20261119">[PDF]</a></span>
</div>
</div>
</div>

<div class="paper-card">
<a class="paper-thumb paper-thumb--image" href="/files/plait_arxiv.pdf?v=20261119" aria-label="Open the PLAIT paper PDF"><img src="/images/plait-framework.png" alt="PLAIT parent-preserving response, claim, and span audit planning framework" width="1092" height="534" loading="lazy" decoding="async"></a>
<div class="paper-content">
<div class="paper-title"><a href="/files/plait_arxiv.pdf?v=20261119">PLAIT: From Hallucination Scores to Parent-Preserving Audit Plans</a></div>
<div class="paper-authors"><strong>Zhe Yu</strong>, Yunzhao Wei, Wenpeng Xing, Wenjie Luo, Zaobo He, Quan Chen, Meng Han</div>
<div class="paper-desc">PLAIT converts hallucination scores into parent-preserving response–claim–span audit plans, using whole-plan learning and exact budgeted optimization to capture more unsupported content per review minute.</div>
<div class="paper-meta">
<span class="paper-badge under-review">Under review at AAAI 2027</span>
<span class="paper-links"><a href="/files/plait_arxiv.pdf?v=20261119">[PDF]</a></span>
</div>
</div>
</div>

<div class="paper-card">
<a class="paper-thumb paper-thumb--image" href="/files/disfcr.pdf" aria-label="Open the DISF paper PDF"><img src="/images/disf-architecture.png" alt="DISF dual-path architecture for hallucination detection" width="1224" height="600" loading="lazy" decoding="async"></a>
<div class="paper-content">
<div class="paper-title"><a href="/files/disfcr.pdf">DISF: Detecting Hallucinations in Retrieval-Augmented Generation via Dual-path Internal State Forcing Framework</a></div>
<div class="paper-authors"><strong>Zhe Yu*</strong>, Wenpeng Xing*, Wenjie Luo, Weize Xu, Lingtong Huang, Yourong Chen, Changting Lin, Meng Han</div>
<div class="paper-desc">A dual-path internal-state forcing framework that detects hallucinations in RAG by leveraging white-box activation signals.</div>
<div class="paper-meta">
<span class="paper-badge under-review">Submitted to ACL 2027</span>
<span class="paper-links"><a href="/files/disfcr.pdf">[PDF]</a></span>
</div>
</div>
</div>

</div>
</div>

</div>

<span class='anchor' id='education'></span>

# Experience & Education

- <img class="institution-mark-inline" src="/images/institutions/hkust-gz.png" alt="" aria-hidden="true" width="500" height="133"> *May 2026 - Present*, **Hong Kong University of Science and Technology (Guangzhou)**, Guangzhou, China
  - Research Assistant, advised by **[Prof. Chengwei Qin](https://qcwthu.github.io/)**
- <img class="institution-mark-inline" src="/images/institutions/zhejiang-university.png" alt="" aria-hidden="true" width="826" height="238"> *Nov 2025 - Jan 2027*, **[Zhejiang University](https://ifrc-zju.github.io/)** ([IFRC Lab](https://ifrc-zju.github.io/)), Hangzhou, China
  - Research Intern, supervised by **[Prof. Meng Han](https://scholar.google.com/citations?user=TnCrl1cAAAAJ&hl=en)** and Dr. Wenpeng Xing
  - Part of the Guangdong Provincial Key R&D Program "Multimodal LLM Safety System Research and Application"
  - Part of the National Key R&D Program (Young Scientist Project) "Novel Trust System Based on Blockchain"
- <img class="institution-mark-inline" src="/images/institutions/university-of-malaya.png" alt="" aria-hidden="true" width="180" height="56"> *Jan 2025 - Feb 2025*, **University of Malaya**, Kuala Lumpur, Malaysia
  - Visiting Student
- <img class="institution-mark-inline" src="/images/institutions/westlake-university.png" alt="" aria-hidden="true" width="500" height="149"> *Mar 2024 - Sep 2024*, **Westlake University**, Hangzhou, China
  - Visiting Student, Optical Laboratory, supervised by Dr. Ziyang Zhang. Worked on dual all-fiber interferometer systems for orthogonal salinity/temperature detection (published in *Optics Communications*). This early cross-disciplinary research grounded my experimental rigor and shaped my approach to extracting and interpreting internal signals — a methodology central to my current work on LLM mechanistic interpretability and white-box auditing.
- <img class="institution-mark-inline" src="/images/institutions/communication-university-of-zhejiang.png" alt="" aria-hidden="true" width="500" height="85"> *2023 - Expected 2027*, **Communication University of Zhejiang**, Hangzhou, China
  - B.Eng. in Artificial Intelligence, supervised by Dr. Hao Zeng

<span class='anchor' id='patents'></span>

# 📜 Patents

- **Zhe Yu**, Wenpeng Xing, Meng Han. *A hallucination detection method based on dual-path internal state forcing logic for retrieval-augmented generation in large language models.* Pending Patent Application No. 202610260408X (Under Review).
- Meng Han, **Zhe Yu**, Jiayan Hu, Rongchang Li, Wenpeng Xing, Jingyi Yu, Zhen Hong, et al. *A post-processing method, system, device, and medium for hallucination detection in large language models based on adaptive order statistics aggregation.* Chinese Patent Application No. 2026107898102, filed Jun 3, 2026. (Pending)
- **Zhe Yu**, Jiayan Hu, Jingyi Yu, Weihang Yu, Wenpeng Xing, Jing Xiong, Yourong Chen, Zhen Hong, et al. *A hallucination detection method, system, and device for large language models based on multi-dimensional heterogeneous feature fusion.* Chinese Patent Application No. 2026107899270, filed Jun 3, 2026. (Pending)
