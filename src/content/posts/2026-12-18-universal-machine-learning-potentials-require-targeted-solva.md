---
title: "Universal machine-learning potentials require targeted solvation data to match experiment"
date: 2026-12-18
excerpt: "Fine-tuning universal potentials on a combinatorial solution dataset reveals where density functional theory succeeds in liquid phases and where hybrid functionals are required."
category: "Chemistry"
catslug: "chemistry"
source:
  kind: arxiv
  id: "arxiv:2612.26332"
  url: "https://arxiv.org/abs/2612.26332"
  title: "Universal machine-learning potentials for solvation chemistry with r$^2$SCAN accuracy"
  venue: "arXiv preprint"
  published: "2026-12-16"
  authors: "Markus Fasching et al."
  peer_reviewed: false
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-17T16:26:30.571Z"
---

Most chemical transformations of industrial and biological interest occur in the liquid phase, yet computational chemistry has long treated bulk solutions as an expensive afterthought. Simulating molecules in a solvent requires balancing competing physical forces across hundreds or thousands of atoms: transient hydrogen bonds, electrostatic screening by mobile ions, and subtle dispersive attractions. In gas-phase or crystalline modelling, static energy minimisation or modest sampling often suffices. In liquids, however, meaningful physical quantities such as free energies of solvation, excess molar volumes, and reaction rates depend strictly on extensive thermodynamic sampling over long simulation trajectories.

For decades, computational researchers faced an unpalatable trade-off. They could employ empirical force fields that run quickly enough to sample nanoseconds of dynamics but rely on rigid parametric approximations that fail when bonds break or polar environments shift. Alternatively, they could deploy ab initio molecular dynamics based on density functional theory, capturing electronic rearrangements at prohibitive computational cost. The recent arrival of universal machine-learning potentials promised to dissolve this tension by fitting neural networks to massive quantum-mechanical datasets, producing models that infer forces with near-quantum fidelity at classical simulation speeds.

Yet universal machine-learning potentials carry an unstated vulnerability. Because they are typically trained on diverse databases dominated by isolated molecules, clusters, and periodic solids, their reliability in disordered liquid environments remains largely unmapped. When a machine-learning potential encounters a dense electrolyte or a concentrated mixture, errors in many-body coordination can cascade, destabilising simulations or distorting structural properties. Furthermore, when a machine-learning potential fails to reproduce an experimental liquid property, it is often difficult to separate whether the neural network failed to learn the electronic surface or whether the underlying quantum-mechanical method itself provided an inaccurate target.

## Building a combinatorial solvation benchmark

Addressing this ambiguity requires evaluating both the machine-learning representation and the underlying quantum theory against rigorous physical benchmarks. In a preprint that has not yet undergone peer review, Markus Fasching and colleagues examine this problem by evaluating universal machine-learning potentials across a broad spectrum of liquid-phase chemistries, introducing a dedicated benchmark dataset named MAD-SOL.

To establish a consistent baseline, the authors generated MAD-SOL as a combinatorial dataset of realistic solution configurations computed with the r2SCAN meta-generalised gradient approximation functional. The r2SCAN functional represents a modern workhorse in condensed-matter density functional theory, designed to improve the treatment of both covalent bonding and intermediate-range electron correlation without incurring the heavy computational penalty of exact Hartree-Fock exchange. The MAD-SOL library was designed to span chemical complexity rather than narrow chemical space: it incorporates 17 distinct solvents, 78 cations, and 35 anions. This diversity covers classical aqueous electrolytes, organic molecular liquids, and multi-component ionic mixtures.

The researchers used this dataset to benchmark two models based on the Point Edge Transformer (PET) architecture. The first is PET-MAD-1.5, a universal machine-learning potential trained on the broad MAD-1.5 dataset, which shares the r2SCAN level of theory but is not specifically structured around dense solution chemistry. The second is PET-SOL, which takes the base PET-MAD-1.5 model and fine-tunes it directly on the MAD-SOL solution data.

By comparing the performance of the universal baseline and the solvation-adapted model, the study establishes how much liquid-phase accuracy is inherent to the broad pre-trained model and how much must be instilled through domain-specific training configurations.

## The divergence between quantum targets and laboratory reality

The findings reveal a clear dichotomy between the fidelity of the machine-learning fit and the physical veracity of the underlying electronic structure method. On the computational side, incorporating solvation-specific configurations in PET-SOL dramatically improves test-set accuracy over the un-tuned PET-MAD-1.5 baseline. The fine-tuned potential replicates the r2SCAN energy and force surfaces closely enough that long-timescale molecular dynamics simulations driven by PET-SOL act as a direct numerical proxy for r2SCAN itself.

This proxy capability allowed the authors to run extensive simulations across a demanding suite of liquid properties that would be computationally intractable with direct ab initio molecular dynamics. The evaluation spanned pair correlation functions, excess molar volumes, the solvation and hydration structures of 31 monatomic ions, 1-molar electrolyte solutions, pure molecular liquids, deep eutectic solvents, and the autoionisation equilibrium of water.

The universal model, PET-MAD-1.5, performed respectably without any prior solvation tuning. Across many systems, its predictions were qualitatively correct. More significantly, the universal potential was generally closer in energy and force outputs to its quantum target, r2SCAN, than the r2SCAN target was to laboratory measurements. This demonstrates that modern equivariant and invariant machine-learning architectures do not suffer catastrophic failure when deployed outside their immediate training domain; rather, they learn the underlying potential energy surface with substantial fidelity.

However, the simulations also exposed where the r2SCAN functional itself breaks down when applied to liquids. On one hand, r2SCAN successfully reproduces the hydration structures of monatomic ions and correctly mirrors their periodic trends across the periodic table. When augmented with empirical D3 dispersion corrections, the functional also yields accurate bulk densities and viscosities for organic molecular liquids, confirming that dispersion interactions remain the primary missing ingredient in pure meta-GGA descriptions of van der Waals fluids.

On the other hand, r2SCAN falters on subtle electronic rearrangements. Most notably, it significantly underestimates the autoionisation constant of liquid water (pKw), an equilibrium governed by rare proton-transfer events and delicate solvent reorganisation. Because PET-SOL faithfully mirrors r2SCAN, it too underestimates this constant when trained solely on r2SCAN data. To overcome this limitation, the authors demonstrated that fine-tuning the potential on reference configurations computed with a hybrid functional—which includes exact exchange—brings the predicted pKw into close agreement with experimental values.

## Theoretical scope and engineering constraints

These outcomes clarify what machine-learning potentials can and cannot deliver for liquid-phase chemistry. The primary bottleneck in simulating realistic solutions is no longer the capacity of neural architectures to interpolate complex, multi-body potential energy surfaces. The PET architecture demonstrates sufficient expressiveness to track complex ionic coordination shells and dense eutectic solvent networks without structural breakdown.

Instead, the limiting factor is the electronic structure method selected to generate the training labels. The finding that PET-MAD-1.5 tracks r2SCAN more closely than r2SCAN tracks experiment underscores an uncomfortable reality for high-throughput computational pipelines: fitting a machine-learning model to thousands of density functional calculations will simply reproduce the systematic biases of that functional at scale. If a semi-local functional over-delocalises electrons or miscalculates proton-transfer barriers, no amount of standard training data will eliminate those errors.

Furthermore, while fine-tuning on higher-level methods such as hybrid functionals rescues specific properties like water autoionisation, it introduces practical engineering hurdles. Calculating hybrid functional reference points for dense, disordered liquid supercells containing dozens or hundreds of atoms requires substantial high-performance computing resources. The MAD-SOL strategy demonstrates that fine-tuning requires only a carefully curated, relatively small subset of high-level calculations rather than an entirely new universal database. Nevertheless, assembling those reference snapshots requires prior knowledge of which chemical mechanisms—such as charge transfer or bond cleaving—will expose the flaws of the base functional.

It must also be emphasised that this investigation is currently described in a preprint that has not yet been subjected to independent peer review. The reported errors across deep eutectic solvents, electrolyte viscosities, and ionic pair correlation functions require independent validation across broader chemical classes, including heterogeneous solid-liquid interfaces and non-equilibrium transport regimes, before these potentials can be embedded in fully automated industrial design workflows.

## Sources

- [Universal machine-learning potentials for solvation chemistry with r$^2$SCAN accuracy](https://arxiv.org/abs/2612.26332), Markus Fasching et al., arXiv preprint, not yet peer reviewed, 2026-12-16

## The R&D takeaway

Organisations deploying machine-learning potentials for wet chemistry should treat universal models as capable geometric foundations rather than turn-key predictors of liquid thermodynamics. R&D leaders should budget computational resources for targeted, domain-specific fine-tuning datasets, focusing high-level quantum calculations specifically on electronic properties, such as proton transfer or dielectric response, that semi-local functionals consistently misrepresent. Model validation protocols must benchmark against physical solution observables rather than statistical loss metrics against flawed reference baselines.

*The R&D Innovate desk*
