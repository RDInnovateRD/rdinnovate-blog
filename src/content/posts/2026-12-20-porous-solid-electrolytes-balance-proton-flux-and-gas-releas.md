---
title: "Porous solid electrolytes balance proton flux and gas release in captured carbon reduction"
date: 2026-12-20
excerpt: "A modular porous solid electrolyte interface manages proton delivery and gas clearing in bicarbonate electroreduction, reaching 90% Faradaic efficiency for carbon monoxide."
category: "Climate & Environment"
catslug: "climate-environment"
source:
  kind: europepmc
  id: "pmid:43058137"
  url: "https://europepmc.org/article/MED/43058137"
  title: "A porous solid electrolyte interface enables efficient electroreduction of captured carbon to CO"
  venue: "Nature communications"
  published: "2026-10-22"
  authors: "Gong S et al."
  peer_reviewed: true
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-19T13:56:55.994Z"
---

Capturing carbon dioxide from industrial flue streams or ambient air is only half the battle. In conventional carbon capture and utilisation pathways, the captured carbon is bound into an alkaline or basic liquid solution, typically as dissolved bicarbonate or carbonate salts. Releasing that carbon dioxide so it can be chemically transformed or sequestered requires large amounts of thermal energy to heat the solution, boil off water, and drive off pure carbon dioxide gas. The freed gas must then be dried, compressed, and transported to conversion facilities, an energy penalty that severely undermines the net carbon economics of the entire flow sheet.

Direct electrochemical conversion of dissolved carbon capture media offers a seductive alternative: feeding the captured (bi)carbonate liquid straight into an electrolyser to generate valuable chemical feedstocks like carbon monoxide, bypassing the thermal desorption and compression steps entirely. Yet proton exchange membrane (PEM) electrolysers struggle profoundly with this chemistry. The strongly acidic environment near the cathode membrane should, in theory, supply the protons required to decompose bicarbonate into in situ carbon dioxide gas. In practice, however, those same protons readily scavenge electrons to generate hydrogen gas instead, precipitating severe parasitic hydrogen evolution, poor carbon utilisation, and ballooning power consumption.

## The transport bottleneck at the acidic cathode

In a standard acidic PEM electrolyser, hydronium ions traverse the cation exchange membrane toward the cathode under the influence of the electric field. When dissolved bicarbonate is introduced at the cathode, two competing reactions instantly clash. The desired route is a two-step sequence: protons react chemically with bicarbonate ions to liberate dissolved carbon dioxide locally, and the cathode catalyst immediately reduces that fresh carbon dioxide into carbon monoxide. 

The competing route is direct proton reduction to hydrogen. Because the reduction of protons to hydrogen is kinetically fast and thermodynamically favoured across many metallic electrocatalysts, protons crossing a naked membrane tend to be reduced directly at the catalyst interface before they can chemically liberate carbon dioxide from the surrounding bicarbonate flux. 

This dynamic generates a second, physical failure mode: gas congestion. The intense co-evolution of hydrogen, alongside rapid local liberation of carbon dioxide, produces high volumes of gaseous bubbles directly against the catalyst layer. These bubbles adhere to active sites, block liquid mass transport of incoming bicarbonate, and starve the local catalytic environment. The result is low carbon utilisation, poor product selectivity, and an escalating cell voltage that drives the electrical energy requirement to unsustainable levels.

## Regulating protons and clearing gas with a porous interlayer

To resolve this conflict between proton availability and product selectivity, a modular PEM-porous solid electrolyte (PSE) reactor architecture introduces an engineered porous solid electrolyte layer directly at the interface. Rather than permitting uncontrolled proton delivery straight onto the cathode catalyst, the porous solid electrolyte acts as a spatial buffer and transport regulator.

The mechanistic role of this layer was tracked using an optically transparent flow cell paired with in situ visual inspection. This diagnostic setup revealed how the porous solid electrolyte alters the local microenvironment across three distinct transport processes. 

First, the solid electrolyte framework regulates the local proton flux. By moderating the rate and spatial distribution of protons reaching the cathode boundary, it suppresses the local concentration of free protons that would otherwise drive rampant, uncontrolled hydrogen evolution. 

Second, the porous structure facilitates the conversion of bicarbonate into carbon dioxide within its pore network and guides the generated carbon dioxide efficiently toward the catalytic cathode surface. Instead of flashing into microbubbles that immediately detach or blanket catalytic facets, the liberated carbon dioxide maintains intimate contact with the reaction zone.

Third, the visual analysis confirmed that the physical configuration of the porous interface limits destructive bubble accumulation. Gas bubbles that do coalesce are managed and channelled away through the porous network rather than forming an insulating layer over the electrode face. By decoupling proton conduction from unmediated liquid-catalyst contact, the assembly maintains an open pathway for both ionic transport and gaseous product clearing.

## Selectivity, throughput, and energy metrics

The operational metrics demonstrated by the PEM-PSE configuration show marked improvements over conventional acidic (bi)carbonate electrolysers. At a moderate current density of 200 mA cm⁻², the reactor achieved a Faradaic efficiency of 90% for carbon monoxide production. Simultaneously, the reactor attained a carbon efficiency of 84%, indicating that the vast majority of carbon delivered to the reactive boundary was converted into the desired product rather than being lost to parasitic fluid transport or leaving as unreacted carrier salts.

Operating at this 200 mA cm⁻² threshold, the system registered a total energy consumption of approximately 26.0 gigajoules per tonne of produced carbon monoxide (~26.0 GJ t⁻¹ CO). Bypassing thermal desorption while restraining operating cell voltages is essential if electrochemical conversion is to compete with downstream thermochemical reduction loops that rely on pure, pre-separated carbon dioxide feedstocks.

The architecture also sustained operational capacity at elevated reaction rates, which are required to keep physical balance-of-plant footprints within industrial constraints. The PEM-PSE cell operated stably up to a maximum current density of 800 mA cm⁻². At this upper operational boundary, the cell reached a carbon monoxide production rate of approximately 8.0 millimoles per hour per square centimetre (~8.0 mmol h⁻¹ cm⁻²), demonstrating that the porous solid electrolyte interface does not induce an unacceptable mass-transport bottleneck at intensified electrical loads.

## Industrial boundaries and unproven durability

While these transport characteristics solve key electrokinetic dilemmas of direct bicarbonate conversion, the technology remains at the cell-level proof-of-concept stage. The data demonstrate high selectivity and favourable instantaneous energy metrics in controlled laboratory flow cells, but long-term industrial viability faces unaddressed engineering Hurdles.

Foremost among these is operational longevity. Porous solid electrolytes in electrochemical carbon systems are notoriously susceptible to local salt precipitation. As bicarbonate ions undergo local acid-base neutralisation to yield carbon dioxide, local pH shifts across the boundary layer can drive the formation of insoluble carbonate precipitates inside the delicate pore structure of the solid electrolyte. Over extended running campaigns, crystallisation inside these pores would inevitably degrade ionic conductivity, occlude gas flow pathways, and cause structural delamination of the modular interface. The reported metrics capture performance under active operation, but they do not prove resilience over thousands of hours of uninterrupted cycling.

Furthermore, real-world carbon capture liquids rarely contain pristine, pure bicarbonate solutions. Capture fluids derived from point sources contain dissolved oxygen, nitrogen oxides, sulfur species, and trace heavy metals, while air-capture media contain counter-ions such as potassium or sodium at fluctuating ionic strengths. How the porous solid electrolyte interface manages cross-diffusion of unwanted cations, counter-ion balance, and chemical fouling under authentic capture-solvent streams remains unaddressed. Finally, scaling up modular plate-and-frame architectures from single laboratory cells operating on centimetre-scale footprints to multi-megawatt cell stacks introduces hydrodynamic manifold distribution disparities and thermal gradients that cannot be predicted from benchtop cells.

## Sources

- [A porous solid electrolyte interface enables efficient electroreduction of captured carbon to CO](https://europepmc.org/article/MED/43058137), Gong S et al., Nature communications, 2026-10-22
- [Publisher record (DOI)](https://doi.org/10.1038/s41467-026-78954-3)

## The R&D takeaway

For research leaders and engineering teams working on carbon capture and utilisation, this work shows that poor carbon efficiency in acidic electrolysers is fundamentally an interfacial transport problem rather than an inherent catalytic limitation. Integrating porous solid electrolytes to physically govern proton delivery and gas venting provides a viable engineering path for electrolysing captured bicarbonate directly. However, development roadmaps should focus immediate effort on long-term interface stability, verifying whether these porous interlayers can resist pore clogging and salt deposition under authentic industrial capture solutions over continuous operational lifetimes.

*The R&D Innovate desk*
