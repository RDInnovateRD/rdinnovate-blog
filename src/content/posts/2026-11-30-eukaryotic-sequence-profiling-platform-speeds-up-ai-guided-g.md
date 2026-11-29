---
title: "Eukaryotic sequence profiling platform speeds up AI-guided genome editor design"
date: 2026-11-30
excerpt: "A yeast-based sequence-activity profiling platform reduces screening noise up to 95-fold, enabling AI models to rapidly design genome editors with higher accuracy."
category: "Bio"
catslug: "bio"
source:
  kind: europepmc
  id: "pmid:43098935"
  url: "https://europepmc.org/article/MED/43098935"
  title: "EvoSeq: A Eukaryotic Sequence-Function Profiling Platform for AI-Guided Engineering of Genome-Editing Enzymes"
  venue: "Advanced science (Weinheim, Baden-Wurttemberg, Germany)"
  published: "2026-11-26"
  authors: "Shen J et al."
  peer_reviewed: true
generated:
  provider: gemini
  model: "gemini-3.6-flash"
  at: "2026-11-29T16:52:33.421Z"
---

## The data bottleneck in AI-driven enzyme engineering

Artificial intelligence models trained to design or refine genome-editing enzymes depend entirely on the quality and scale of their training datasets. While generative algorithms and structural prediction tools can propose thousands of mutated enzyme sequence variants in a matter of hours, testing those candidates experimentally remains the primary bottleneck in protein engineering pipelines. To train or fine-tune machine-learning models effectively, bio-engineers require large, highly normalised datasets that accurately map small changes in amino-acid sequences to changes in biological activity and selectivity.

Historically, high-throughput enzyme screening has relied heavily on bacterial host systems, such as Escherichia coli, because they are easy to manipulate and grow rapidly at scale. However, bacterial cells differ fundamentally from eukaryotic organisms in their intracellular environments, protein-folding machinery, and genomic organisation. As a result, candidate genome editors screened in bacteria often exhibit high background noise, non-representative activity profiles, or cellular toxicity that does not correlate with their performance in eukaryotic cells. 

Conversely, conducting sequence-activity profiling directly in eukaryotic host systems has traditionally been slow and labor-intensive. Conventional eukaryotic screening workflows typically require performing separate functional assays for each individual enzyme variant, or rely on multi-step workflows where variant identification and activity testing are physically decoupled. Without a high-throughput method to directly link an enzyme's precise sequence to its functional performance inside a eukaryotic cell, generating the clean, rich datasets required for AI-guided design has remained an elusive goal for bio-engineering laboratories.

## Coupling eukaryotic variant libraries to sequencing readouts

To address this screening barrier, a high-throughput platform named Evolution by Sequencing (EvoSeq) has been developed to execute sequence-activity profiling directly within a eukaryotic yeast system. The architecture relies on physical genetic coupling, wherein each candidate enzyme variant is expressed alongside a designated reporter sequence inside the yeast cell. When the candidate base editor or nuclease acts upon the reporter site, it leaves a specific sequence mark. Because the variant sequence and the resulting reporter sequence edit reside together within the same genetic cassette or cell, both can be read out simultaneously in a single step using high-throughput next-generation sequencing.

This unified readout mechanism eliminates the need to isolate and assay individual enzyme variants in separate culture wells. More importantly, conducting the screen within a yeast host dramatically improves signal quality compared to traditional bacterial assays. The platform reduces non-specific background noise by up to 95-fold relative to bacterial screening systems. By suppressing background noise, subtle variations in catalytic efficiency, cleavage kinetics, or target binding between closely related amino-acid mutations can be reliably resolved, supplying AI models with precise activity metrics.

To accommodate larger, more complex molecular tools that resist standard reporter vectors, the system incorporates an intron-embedded homologous-recombination recording strategy. This configuration inserts the recording circuit into an intron within the target sequence, enabling direct sequence-activity profiling for large nucleases such as CasY7, a member of the Cas12i enzyme family. By embedding the functional assay into the genomic context of the host, the platform handles larger enzyme architectures without disrupting host cell viability or plasmid stability.

## Base editor optimisation and active learning validation

The practical utility of the platform was evaluated across two core applications: improving the therapeutic properties of adenine base editors and enhancing active-learning algorithms for nuclease design. 

In the base editor trials, candidate libraries were screened in yeast to identify variants capable of maximizing target nucleotide conversion while minimizing unwanted off-target editing. To determine whether performance gains identified in yeast would hold true in human cells, top-performing candidates were selected, synthesized as messenger RNA, packaged into lipid nanoparticles, and delivered into human liver-derived HepG2 cells. 

When tested at the human beta-globin (HBG) target locus, the top-performing adenine base editor variants demonstrated a 1.4-fold increase in on-target editing efficiency compared to standard baseline editors. Concurrently, when evaluated at the off-target PCSK9 locus, these same variants demonstrated a three-fold reduction in off-target editing events. Achieving higher on-target conversion while significantly cutting off-target activity addresses a major clinical hurdle, as unintended off-target edits present severe safety risks in therapeutic gene editing applications.

Beyond single-enzyme optimization, the platform was used as an experimental benchmark to power active learning loops in AI-guided design. When designing variants of the Cas12i nuclease CasY7, machine-learning models were trained on initial rounds of EvoSeq profiling data to predict candidate mutational windows. When tested experimentally, the model-nominated mutational windows yielded a higher hit rate of functionally active, high-performing enzyme variants compared to traditional manual selection guided by structural intuition or standard rational design rules.

## Translational limits and system scale

While the system establishes a scalable method for generating normalized eukaryotic datasets, several structural and translational limitations must be taken into account when evaluating its operational readiness.

First, although yeast is a eukaryotic organism that avoids many of the systemic artifacts of bacterial screens, it remains a single-celled proxy. The intracellular environment of yeast differs from human primary cells, stem cells, or crop plant tissues in terms of nuclear transport, chromatin structure, post-translational modification pathways, and optimal operating temperatures. While performance in yeast correlated well with mammalian cell lines in the HepG2 lipid-nanoparticle validation, yeast-based screening cannot completely replace secondary testing in target mammalian or plant tissues.

Second, the platform measures intrinsic enzymatic activity and sequence specificity within a controlled intracellular host, but it cannot evaluate downstream delivery and pharmacodynamics. Issues such as lipid-nanoparticle encapsulation stability, cellular entry efficiency in primary tissue types, immune evasion, and long-term toxicity are beyond the scope of a yeast sequence-activity screen and must be addressed in subsequent translational pipelines.

Finally, the reported improvements in editing efficiency and specificity were demonstrated on specific target loci, including HBG and PCSK9 for base editors, alongside targeted mutational windows for CasY7. Genome editing efficiency is strongly influenced by local chromatin structure, guide RNA structure, and surrounding DNA sequence context. Broadening the generalisability of AI models trained on this data will require expansive, multi-locus profiling across varied genomic landscapes to ensure predictive accuracy holds across diverse target sites.

## Sources

- [EvoSeq: A Eukaryotic Sequence-Function Profiling Platform for AI-Guided Engineering of Genome-Editing Enzymes](https://europepmc.org/article/MED/43098935), Shen J et al., Advanced science (Weinheim, Baden-Wurttemberg, Germany), 2026-11-26
- [Publisher record (DOI)](https://doi.org/10.1002/advs.78685)

## The R&D takeaway

Integrating pooled, low-noise eukaryotic profiling platforms like EvoSeq into early-stage enzyme engineering workflows allows research teams to build high-quality, normalized datasets tailored for artificial intelligence model training. By replacing noisy bacterial assays and single-variant eukaryotic testing with unified next-generation sequencing readouts, bio-engineering programs can dramatically increase the hit rate of machine-learning predictions. R&D leaders should deploy these yeast-based high-throughput screening loops early in candidate discovery, using them to rapidly refine AI design models before committing resources to downstream mammalian cell validation and vector delivery optimization.

*The R&D Innovate desk*
