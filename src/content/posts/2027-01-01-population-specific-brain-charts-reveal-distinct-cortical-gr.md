---
title: "Population-specific brain charts reveal distinct cortical growth trajectories"
date: 2027-01-01
excerpt: "Lifespan neuroimaging across 43,037 Chinese participants shows association and visual cortices develop on different timelines than in Western cohorts, altering clinical baselines."
category: "Neuroscience"
catslug: "neuroscience"
source:
  kind: europepmc
  id: "pmid:43224076"
  url: "https://europepmc.org/article/MED/43224076"
  title: "Population-specific brain charts reveal differences between Chinese and predominantly white participants from Europe, North America and Oceania"
  venue: "Nature human behaviour"
  published: "2026-12-21"
  authors: "Sun L et al."
  peer_reviewed: true
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-31T19:49:48.043Z"
---

Clinical medicine has long relied on reference growth charts to track physical development, allowing paediatricians to plot a child’s height and weight against an established population percentile. In recent years, neuroscientists have applied the same normative modelling logic to structural brain imaging. By compiling tens of thousands of magnetic resonance scans across the human lifespan, researchers have generated reference curves that map how brain volume, cortical thickness, and tissue compartments expand and decline from infancy to old age. The underlying assumption has often been that, at the macro-structural level, healthy brain development follows a broadly universal trajectory across human populations.

That assumption introduces substantial blind spots when reference databases draw disproportionately from narrow demographic groups. Current lifespan brain charts have been constructed primarily from participants across Europe, North America, and Oceania who are predominantly white. Non-Western cohorts, and Asian populations in particular, have been heavily underrepresented in these normative models. When clinical researchers evaluate whether a patient’s cortical volume deviates from expected norms—either as an early marker of neurodevelopmental conditions or as a sign of neurodegenerative disease—they risk benchmarking against an inappropriate baseline. 

A study published in Nature Human Behaviour by Sun and colleagues addresses this geographic and demographic imbalance by introducing population-specific lifespan brain charts for the Chinese population, based on Phase 1 of the Chinese Lifespan Brain Mapping Consortium. By benchmarking these data directly against existing international cohorts, the study demonstrates that normative neurodevelopmental trajectories diverge in specific cortical systems, altering how typical variation and pathology are detected.

## Mapping lifespan trajectories across populations

Constructing reliable normative curves requires immense statistical power and extensive age coverage. The researchers compiled structural neuroimaging records from 43,037 participants in China, spanning ages from 0 to 100 years across 384 scanning sites. From these records, the team established lifespan normative trajectories for 296 structural brain phenotypes, covering cortical and subcortical structures.

To evaluate whether population-specific baselines were necessary, the authors compared these trajectories against an aggregated reference cohort of 56,339 predominantly white participants from Europe, North America, and Oceania, covering the same age span across 174 imaging sites. The scale of both datasets allowed the team to track nonlinear morphological changes across every decade of life, establishing how standard percentiles of brain structure shift from early childhood development through mid-life stabilisation and late-life senescence.

The cross-cohort comparison demonstrated that structural brain trajectories are not uniform across populations. Instead, the normative models revealed distinct regional timing differences between the Chinese cohort and the predominantly white Western cohort.

## Cortical divergence in timing and regional growth

The morphological differences identified between the two populations were not distributed randomly across the cortex. Instead, they concentrated within specific functional networks. The Chinese cohort exhibited prolonged development of association cortices alongside accelerated growth of the primary visual cortex compared to the European, North American, and Oceanian participants.

Association cortices—which integrate information from multiple sensory modalities and support higher-order functions such as executive control, language, and abstract reasoning—typically undergo protracted maturation compared to primary sensory regions. In the Chinese lifespan charts, this developmental window is extended even further than in the Western reference cohort. Structural expansion in these regions continues over a longer developmental timeframe before plateauing and entering age-related decline.

Conversely, the primary visual cortex, which is responsible for the early processing of visual stimuli, showed an accelerated developmental trajectory in the Chinese population relative to the comparison group. These regional differences indicate that population-level structural divergence does not reflect a uniform scaling factor, such as overall cranial volume or average body stature. Instead, it reflects differential timing in how specific neural circuits mature across the human lifespan.

## Benchmark accuracy and clinical sensitivity

These trajectory differences translate directly into diagnostic utility. When the researchers tested the predictive performance of the models, the Chinese-specific charts performed substantially better at predicting typical brain phenotypes in Chinese individuals than the Western-derived charts. 

The practical risk of applying an unrepresentative normative model is twofold. In healthy individuals, an inaccurate baseline can classify normal physiological variation as abnormal, generating false positives. In clinical populations, an mismatched reference baseline can mask genuine morphological changes, obscuring early disease markers. 

Sun and colleagues evaluated this effect by testing both models on Chinese clinical cohorts. The Chinese-specific charts proved superior at detecting pathological deviations from normative benchmarks. By calibrating the reference curves to the population from which the patients were drawn, the models achieved higher sensitivity to structural anomalies associated with clinical disorders. Using population-matched normative models removed the baseline offset caused by cohort-level timing differences, allowing true pathological signals to stand out against background variance.

## Boundaries and unaddressed variables

While the findings establish that normative brain charts cannot be applied universally without loss of accuracy, the study leaves critical questions open regarding the underlying mechanisms. Structural neuroimaging captures macro-scale anatomy, such as regional grey matter volume and cortical geometry, but it cannot explain why developmental timelines differ. The observed divergences between Chinese and Western cohorts could arise from a complex interplay of genetic backgrounds, environmental exposures, educational systems, linguistic processing demands, lifestyle factors, or socio-economic variables. The dataset identifies the phenotypic divergence, but it does not isolate its causes.

Furthermore, integrating neuroimaging data across hundreds of collection centres introduces technical challenges. The Chinese cohort drew from 384 sites, while the comparison cohort spanned 174 sites. While multi-site aggregation is essential to assemble tens of thousands of scans across a century-wide age distribution, differences in scanner hardware, magnetic field strengths, and acquisition protocols require sophisticated statistical harmonisation. The study establishes robust trajectory differences across these massive multi-site datasets, but fine-grained comparisons between individual imaging centres remain constrained by baseline protocol variation.

Finally, while the paper validates improved sensitivity in detecting pathological deviations in Chinese clinical cohorts, it does not demonstrate that these population-specific charts directly improve patient health outcomes in clinical practice. Translating increased statistical sensitivity into clinical decision tools requires prospective validation, including testing whether earlier detection of structural anomalies alters patient management or therapeutic response.

## Sources

- [Population-specific brain charts reveal differences between Chinese and predominantly white participants from Europe, North America and Oceania](https://europepmc.org/article/MED/43224076), Sun L et al., Nature human behaviour, 2026-12-21
- [Publisher record (DOI)](https://doi.org/10.1038/s41562-026-02581-7)

## The R&D takeaway

Teams building neuroimaging analytics, machine-learning diagnostic models, or quantitative biomarker pipelines must retire the assumption that structural brain trajectories derived from Western cohorts are globally representative. Clinical research programs deploying brain charting tools in international clinical trials or multi-regional device trials should incorporate population-specific normative baselines to avoid systematic bias in safety and efficacy endpoints. R&D leaders should direct infrastructure investments toward expanding diverse, representative neuroimaging consortia that capture geographic and demographic variance before locking down diagnostic algorithms for global deployment.

*The R&D Innovate desk*
