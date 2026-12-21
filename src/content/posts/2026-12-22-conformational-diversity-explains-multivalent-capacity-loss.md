---
title: "Conformational diversity explains multivalent capacity loss in poly(1,4-anthraquinone) cathodes"
date: 2026-12-22
excerpt: "Large-scale tight-binding calculations reveal that energetic splits between metal-oxygen bonding motifs restrict multivalent ion insertion in organic battery materials."
category: "Energy"
catslug: "energy"
source:
  kind: arxiv
  id: "arxiv:2612.30459"
  url: "https://arxiv.org/abs/2612.30459"
  title: "Open-Circuit Voltage Profiles of the Organic Cathode Material Poly(1,4-anthraquinone) Induced by Na, Mg, and Ca Binding"
  venue: "arXiv preprint"
  published: "2026-12-18"
  authors: "Laura Femmer et al."
  peer_reviewed: false
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-21T19:45:27.117Z"
---

## Confronting the capacity shortfall in multivalent organic cathodes

Organic electrode materials offer a compelling theoretical alternative to conventional transition-metal oxide cathodes. Built from abundant light elements such as carbon, hydrogen, and oxygen, redox-active polymers eliminate reliance on constrained supply chains of cobalt and nickel. Furthermore, their flexible molecular frameworks and tunable chemical groups make them natural candidates for pairing not only with lithium and sodium, but also with multivalent working ions such as magnesium and calcium. In principle, divalent ions double the charge delivered per inserted metal atom, promising substantial gains in volumetric and gravimetric energy density.

In practice, experiments with multivalent ions in organic batteries repeatedly encounter a stubborn disparity between theory and reality. When cycling poly(1,4-anthraquinone) (P14AQ)—a benchmark conjugated quinone polymer whose carbonyl oxygens act as reversible coordination sites—monovalent sodium typically exhibits reversible redox behaviour matching theoretical expectations. Under magnesium or calcium cycling, however, measured discharge capacities consistently fall far short of the values predicted by complete stoichiometric utilisation of the carbonyl groups. 

Explaining this discrepancy has proven difficult because organic electrodes do not behave like rigid inorganic insertion hosts. In an inorganic crystal, ions insert into well-defined crystallographic vacancies embedded in a static lattice. In contrast, polymeric electrodes such as P14AQ possess rotational degrees of freedom along their polymer backbone. As metal cations bind to adjacent oxygen atoms, the polymer chain twists, puckers, and shifts between distinct conformations. Capturing this structural flexibility computationally requires exploring a staggering combinatorial space of conformers and coordination motifs, a task that has historically outstripped the reach of conventional quantum-chemical methods.

## Mapping twenty-nine thousand conformer configurations

To resolve how chain geometry dictates voltage and capacity, a study by Laura Femmer and colleagues—reported in a preprint that has not yet undergone peer review—applies density functional tight binding (DFTB) calculations to systematically map the thermodynamic landscape of metal insertion into P14AQ. 

Rather than relying on an arbitrary rigid backbone or a single minimised polymer geometry, the researchers modelled a polymer chain composed of 12 repeating anthraquinone units. They identified all 71 unique rotational conformers that this 12-unit chain can adopt. For each of these distinct conformational starting points, the authors carried out systematic stepwise insertions of sodium, magnesium, and calcium atoms across every available oxygen coordination site along the chain. 

This exhaustive mapping yielded more than 29,000 DFTB-optimised molecular structures. By calculating the formation energy of each metalated state, the team constructed convex energy hulls for each metal-polymer system. In battery thermodynamics, the convex hull identifies the lowest-energy states across varying degrees of metal loading. Connecting these ground states provides the sequence of thermodynamically stable phases that a cathode traverses during discharge, enabling the direct calculation of open-circuit voltage (OCV) profiles as a function of state of charge.

The resulting voltage curves capture the primary experimental features observed during the galvanostatic charging and discharging of P14AQ electrodes. For sodium insertion, the calculated open-circuit voltage profile tracks experimental discharge curves closely, reflecting a continuous thermodynamic progression across the full span of available oxygen coordination sites.

## Why bonding motif segregation caps usable capacity

The central finding of the study emerges when examining the contrasting behaviours of magnesium and calcium. Unlike sodium, which coordinates relatively easily across a broad continuum of geometries, divalent magnesium and calcium impose much higher electrostatic demands. To satisfy their divalent charge, these cations pull adjacent carbonyl oxygens into tightly bound, specific coordination geometries.

The 29,000-structure dataset reveals that this strict coordination requirement causes an energetic separation between distinct metal-oxygen bonding motifs. Instead of a smooth distribution of formation energies as metal content increases, the configurations split into isolated energetic tiers. One group of bonding arrangements is thermodynamically accessible at typical operating potentials, while alternative bonding motifs require substantially higher formation energies.

Because of this energetic gap, the convex hull flattens or steps up sharply before every carbonyl site can be occupied. The thermodynamically accessible insertion path terminates early, leaving a large fraction of the theoretical oxygen sites unused under standard operating windows. This energetic segregation directly accounts for the lower capacities observed experimentally when cycling P14AQ against magnesium and calcium electrolytes. 

The calculations also account for the observed voltage behaviours of these multivalent systems. For calcium, the calculated higher-voltage plateau matches laboratory measurements. For magnesium, the predicted plateau displays a slight voltage shift relative to experimental data, but nevertheless reproduces the characteristic step-like thermodynamic limitation seen in physical cells.

The authors also analysed the influence of finite-temperature thermodynamic effects by calculating entropic contributions. They found that finite temperature exerts only a minor influence on the overall shape of the open-circuit voltage profiles. Vibrational entropy accounts for the largest fraction of the thermal correction, whereas electronic entropy contributions are essentially negligible across the relevant temperature range. The capacity limits are therefore dictated primarily by the underlying zero-Kelvin electronic bonding energetics between the multivalent cations and the flexible polymer backbone.

## Methodological bounds and translational gaps

While the study clarifies the microscopic origin of multivalent capacity loss in P14AQ, development teams should note the structural boundaries of the simulation. The model treats an isolated 12-unit polymer chain in a vacuum-like calculation framework, omitting inter-chain packing and morphology effects found in solid, cross-linked, or amorphous bulk electrodes. In physical battery cathodes, interactions between neighbouring polymer strands and binder additives can alter torsional freedom, potentially shifting the relative stability of individual conformers.

Furthermore, the thermodynamic convex hull reveals which insertion states are energetically stable at equilibrium; it does not simulate the kinetic barriers of ion transport or desolvation. Divalent cations such as magnesium and calcium possess exceptionally high charge densities, leading to tight solvation shells in liquid electrolytes. In an operating battery, the overpotentials associated with stripping solvent molecules at the cathode interface and diffusing cations through the polymer bulk can choke capacity well before thermodynamic exhaustion occurs. 

Finally, although DFTB provides the computational speed necessary to optimise tens of thousands of structures, it remains an approximate semi-empirical method. The slight discrepancy observed in the magnesium voltage plateau highlights the need for targeted higher-level electronic structure benchmarks. Nevertheless, the work demonstrates that explicitly incorporating conformational diversity into computational screening is essential if researchers hope to understand and predict the true electrochemical envelopes of flexible organic materials.

## Sources

- [Open-Circuit Voltage Profiles of the Organic Cathode Material Poly(1,4-anthraquinone) Induced by Na, Mg, and Ca Binding](https://arxiv.org/abs/2612.30459), Laura Femmer et al., arXiv preprint, not yet peer reviewed, 2026-12-18

## The R&D takeaway

For teams designing organic cathodes for multivalent battery chemistries, screening candidates solely by theoretical stoichiometric capacity or single-conformer binding energies is an unreliable strategy. R&D programmes should allocate computational resources to map multi-conformer energy landscapes and identify bonding motif splits before committing to expensive polymer synthesis. Chemical design efforts must focus on engineering polymer backbones that prevent energetic divergence between intermediate coordination motifs, ensuring that all redox centres remain thermodynamically accessible within standard voltage windows.

*The R&D Innovate desk*
