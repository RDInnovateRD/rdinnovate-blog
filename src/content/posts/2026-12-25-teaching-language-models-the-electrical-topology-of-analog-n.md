---
title: "Teaching language models the electrical topology of analog netlists"
date: 2026-12-25
excerpt: "Contrastive training on native SPICE netlists enables language models to distinguish cosmetic line edits from fatal wiring errors without requiring dedicated graph neural networks."
category: "Compute & AI"
catslug: "compute-ai"
source:
  kind: arxiv
  id: "arxiv:2612.38761"
  url: "https://arxiv.org/abs/2612.38761"
  title: "AnaGlyph: Contrastive Representation Learning for a Topology-Aware LLM on Analog Circuit Netlists"
  venue: "arXiv preprint"
  published: "2026-12-23"
  authors: "Mohsen Ahmadzadeh, Jiaqi Wang, Georges Gielen"
  peer_reviewed: false
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-24T18:29:43.389Z"
---

Treating an electrical circuit as an ordinary sequence of words leads standard language models into an immediate structural trap. In digital circuit design, electronic design automation tools benefit from rigid, hierarchical abstractions such as logic gates and register-transfer level descriptions. Analog circuits enjoy no such luxury. An analog circuit relies entirely on continuous physical behaviour, exact connectivity, component roles, and sensitive feedback paths. The standard description of such a circuit is a netlist written for simulation engines like SPICE, which lists components and their terminal connections line by line.

To an autoregressive transformer, a SPICE netlist looks like raw text. The model assigns numerical tokens to transistor identifiers, resistor values, and node names, then calculates attention across those tokens sequentially. However, the electrical meaning of a netlist does not reside in the order of its lines or the names chosen for its nodes. Shuffling the lines of a netlist or renaming a transistor changes almost every token in the sequence while leaving the actual circuit completely unchanged. Conversely, altering two characters to create a short circuit, an open connection, a polarised pin swap, or an unintended device mutation leaves the token sequence nearly identical while entirely destroying the circuit's function.

Standard large language models struggle to manage this contradiction. In a recent preprint that has not yet been peer reviewed, researchers introduce AnaGlyph, an approach designed to overcome this representation mismatch by teaching a language model to recognise circuit topology directly within native SPICE text.

## The syntax trap of circuit text

The core difficulty in applying generative artificial intelligence to analog electronic design automation stems from how circuit data is created, formatted, and stored. Unlike open-source software repositories that provide billions of lines of uniform, publicly accessible code, analog netlist datasets are small, fragmented, and frequently proprietary. Furthermore, different commercial simulation engines and foundries use differing SPICE dialects and tool flows, preventing easy standardisation.

When engineering teams attempt to fine-tune standard decoders on these datasets, the models latch onto textual syntax rather than circuit semantics. Under standard supervised fine-tuning, the training loss treats every token discrepancy equally. If a training prompt asks the model to evaluate two netlists, a model trained purely on text will judge two identical circuits with scrambled line orders as fundamentally dissimilar, while treating a catastrophic pin swap as a near-perfect match.

This disconnect undermines several high-value design automation workflows. Engineering teams require automated assistance for generating netlists from high-level specifications, documenting legacy designs, retrieving existing circuit sub-blocks from internal repositories, correcting syntax or wiring faults, and supporting sizing-oriented exploration. When the underlying model cannot reliably evaluate whether two descriptions represent the same underlying schematic, automated retrieval and generation degrade rapidly into generating plausible-looking but non-functional netlists.

## Aligning representations through topological contrast

AnaGlyph addresses this limitation by adapting a Qwen3-14B decoder using a combination of topology contrastive learning, netlist-text alignment, and response-only language modelling. Rather than converting netlists into complex, external graph structures that cannot be natively parsed by large language models, the technique operates directly on native SPICE netlists.

The central mechanism relies on structured contrastive learning. The training process explicitly forces the model's internal representation space to mirror electrical topology rather than textual formatting. To build the necessary supervision signal, the researchers constructed a curated dataset by starting with 1,045 base circuit records. They systematically expanded these records through procedural transformations into approximately 58,000 contrastive views and 8,000 paired text artefacts.

These contrastive views are split into two categories: topology-preserving variations and topology-breaking corruptions. Topology-preserving views apply benign edits, such as shuffling the order of component statements or renaming devices and internal nets. Electrically, these netlists remain identical. Topology-breaking views introduce precise, small-scale physical flaws, including open connections, short circuits, swapped polarised terminals, and mutated device types.

During training, the contrastive objective pulls the representations of topology-preserving netlists together, ensuring that cosmetic textual alterations map to nearly identical points in the model's feature space. Simultaneously, the objective actively repels unrelated circuits as well as variants carrying topology-breaking errors. By combining this contrastive objective with netlist-text alignment and response-only supervised fine-tuning, the model learns to associate descriptive natural-language engineering intent with the genuine functional connectivity of the underlying circuit.

## Empirical gains across retrieval and generation

The impact of enforcing topological awareness is evident across multiple benchmarking tasks when compared against a baseline model trained with response-only supervised fine-tuning.

In evaluating whether two distinct text representations describe the same underlying circuit, AnaGlyph improved the topology-equivalence F1 score from 10.8% under baseline fine-tuning to 62.9%. This substantial leap demonstrates that contrastive pre-training successfully suppresses the model's baseline sensitivity to superficial formatting changes while heightening its sensitivity to real electrical connectivity. Similarly, on intent retrieval, where a model must identify the correct netlist corresponding to a functional natural-language query, the top-one retrieval rate (R@1) rose from 12.4% to 35.8%.

For technical comprehension and design assistance, evaluated via a netlist question-answering benchmark (NetlistQA), the architecture increased reliable accuracy from 65.9% to 83.7%. When tested against independently authored questions that were not part of the automated generation pipeline, reliable accuracy reached 79.2%, compared to 64.6% for the baseline. In a targeted evaluation examining legal functional modifications, the model achieved 21 correct pair rankings out of 24 trials.

Direct circuit generation also showed marked progress. Under matched functional verification across 16 circuit families included in the training distribution, the proportion of generated netlists that passed verification on the first attempt (pass@1) climbed from 40.3% for standard supervised fine-tuning to 57.8% with AnaGlyph.

These numbers demonstrate clear architectural progress, but they also delineate what the system cannot yet do. A generation pass rate of 57.8% means that more than four out of every ten generated circuits fail electrical verification, even within familiar circuit families. Generating a functional SPICE netlist represents only an early milestone in analog engineering; it does not solve physical layout synthesis, parasitic extraction, thermal sensitivity, process corner verification, or component sizing against strict silicon performance budgets. Furthermore, the evaluation remains bounded by the 16 circuit families present in the training set and the specific Qwen3-14B backbone.

## Sources

- [AnaGlyph: Contrastive Representation Learning for a Topology-Aware LLM on Analog Circuit Netlists](https://arxiv.org/abs/2612.38761), Mohsen Ahmadzadeh, Jiaqi Wang, Georges Gielen, arXiv preprint, not yet peer reviewed, 2026-12-23
- [Publisher record (DOI)](https://doi.org/10.1109/TCAD.2026.3765885)

## The R&D takeaway

For engineering leaders evaluating language models in physical and hardware engineering domains, this work shows that expanding text datasets or scaling model size cannot substitute for structurally grounded loss functions. When domain meaning is governed by non-sequential relationships, such as electrical topologies or mechanical joints, fine-tuning pipelines must incorporate contrastive objectives that explicitly penalise syntactically minor but functionally fatal errors. R&D roadmaps targeting engineering automation should prioritise data synthesis pipelines that generate systematic invariant and failure pairs over simple text-scraping initiatives.

*The R&D Innovate desk*
