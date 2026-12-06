---
title: "Rapid kinetic model predicts room-temperature survival of metastable inorganic crystals"
date: 2026-12-07
excerpt: "Combining thermodynamic driving force with a rapid kinetic energy calculation predicts metastable polymorph retention with 99 per cent accuracy in about one minute per material pair."
category: "Chemistry"
catslug: "chemistry"
source:
  kind: arxiv
  id: "arxiv:2612.04795"
  url: "https://arxiv.org/abs/2612.04795"
  title: "A reaction-rate criterion for the retention of metastable inorganic polymorphs"
  venue: "arXiv preprint"
  published: "2026-12-03"
  authors: "Haiwen Dai, Kedar Hippalgaonkar"
  peer_reviewed: false
generated:
  provider: gemini
  model: "gemini-3.6-flash"
  at: "2026-12-06T21:45:35.957Z"
---

## The kinetics gap in materials discovery

High-throughput computational screening routinely identifies thousands of hypothetical inorganic materials with desirable electronic, optical, or catalytic properties. Many of these candidate materials are metastable polymorphs—crystalline structures that possess higher internal energy than the ground-state phase at room temperature and ambient pressure. In conventional material discovery pipelines, the standard criterion for deciding whether a theoretical metastable material can physically exist under ambient conditions is its thermodynamic energy above the stable reference phase. If this thermodynamic energy difference is small, researchers typically assume the material can be synthesized and stored without collapsing into a lower-energy structure.

That underlying assumption is frequently incorrect. Thermodynamic energy metrics alone correctly predict whether a metastable polymorph will survive at ambient conditions only about 65 per cent of the time. The reason for this limited accuracy lies in the complete omission of transition kinetics. A metastable crystal does not automatically decay into its lower-energy counterpart simply because a thermodynamically favoured state exists; it must traverse a physical transformation route. If the activation energy barrier along every available decay path is sufficiently high, the metastable phase can remain stable indefinitely at room temperature. Conversely, a candidate phase with minimal thermodynamic energy above the ambient phase can decay almost instantaneously if a low-barrier transformation path is accessible.

Bridging this gap requires evaluating the kinetics of structural decay. However, standard electronic-structure algorithms for computing phase-transformation barriers—such as explicit transition-path sampling or nudged-elastic-band simulations—are far too computationally demanding to apply across large-scale databases. As a consequence, computational materials pipelines regularly spend synthesis resources on compounds that decompose immediately, or inadvertently discard viable metastable phases whose initial thermodynamic energies appear unpromising.

The methodology evaluated here addresses this issue by combining kinetic and thermodynamic variables within a unified analytical network. The details of this model appear in a paper published as a preprint that has not yet undergone formal peer review.

## Mapping decay pathways via reorganization energy

To evaluate whether a metastable polymorph will persist under ambient conditions, the new framework constructs a polymorph decay network. This computational network maps potential transformation pathways from a starting metastable polymorph to candidate alternative phases, isolating the specific decay channel that presents the lowest physical barrier to transformation.

The model evaluates two primary metrics for every decay channel: the thermodynamic driving force, designated as X, and the kinetic reorganization energy, designated as Y. The thermodynamic driving force X corresponds to the net energy difference between the initial metastable structure and the lower-energy product phase. The kinetic reorganization energy Y measures the energy required to distort atomic bonds and alter crystal geometry from the initial lattice layout into the target structure.

Calculating Y across diverse inorganic compounds without relying on intensive first-principles barrier calculations requires a lightweight physical approximation. The framework uses a combined model based on bond-valence relations and Harrison bond-energy theory to calculate Y rapidly from structural parameters. Once X and Y are established for a decay channel, the model uses Marcus reaction-rate kinetics to determine the net rate of phase transformation over the energy barrier.

By establishing a net reaction rate threshold that corresponds to a one-day operational lifetime under ambient conditions, the authors established an analytical boundary in the two-dimensional plane formed by X and Y. The critical kinetic reorganization energy required to ensure retention is defined by an explicit mathematical expression where Y_crit equals one quarter of the square of the sum of the square root of y_0 and the square root of the quantity y_0 plus four times X divided by c. Empirical fitting yields parameter values of y_0 equal to 0.457 electron-volts per atom and c equal to 0.174. If a candidate polymorph's calculated reorganization energy Y lies above this critical line for a given driving force X, the phase is classified as retainable under ambient conditions.

## Benchmark performance and operational boundaries

The framework was benchmarked against a curated dataset of 100 literature-reported metastable polymorphs, comprising 55 phases known to be retainable at ambient conditions and 45 phases that cannot be retained. 

When evaluated using traditional thermodynamic energy thresholds alone, the classification accuracy matched historical norms at approximately 65 per cent. Applying the single analytical boundary in the combined X and Y plane increased classification accuracy to 99 per cent, successfully categorising 99 out of the 100 benchmark polymorphs. The boundary correctly differentiated room-temperature retainable structures from non-retainable phases across varied crystal structures. In addition, when hypothetical phases known to be dynamically unstable were evaluated through the decay network, all were placed squarely on the unretainable side of the boundary, agreeing with physical expectations.

A key operational feature of this method is its execution speed. Rather than expending heavy compute hours or days per material pair to run explicit barrier calculations, the bond-valence and Harrison bond-energy formulation computes ambient retainability in approximately one minute per polymorph pair.

However, several clear boundaries define the scope and current limits of this approach. First, the methodology evaluates whether a metastable crystal lattice will remain stable once formed; it does not evaluate whether accessible synthetic routes exist to construct the material initially. Second, the analytical decision boundary was parameterised specifically against a one-day lifetime threshold under ambient conditions. Designing materials for long-term multi-year deployment or for high-temperature applications would require shifting the underlying reaction-rate criteria and re-fitting the boundary constants. Third, while the model achieved 99 per cent accuracy across the 100 literature cases, broader validation across complex multi-element formulations and non-crystalline solids remains necessary to confirm its general applicability.

## Sources

- [A reaction-rate criterion for the retention of metastable inorganic polymorphs](https://arxiv.org/abs/2612.04795), Haiwen Dai, Kedar Hippalgaonkar, arXiv preprint, not yet peer reviewed, 2026-12-03

## The R&D takeaway

For teams funding or managing computational materials discovery, this methodology offers a rapid filter to eliminate non-retainable candidate materials early in the screening process. Incorporating kinetic reorganization estimates alongside thermodynamic energy metrics enables R&D programs to filter out short-lived metastable phases in minutes, preventing wasted computational and experimental efforts. R&D leaders should integrate these combined kinetic-thermodynamic boundaries into initial candidate screening before committing high-performance computing resources to explicit transition-path calculations or committing laboratory teams to physical synthesis.

*The R&D Innovate desk*
