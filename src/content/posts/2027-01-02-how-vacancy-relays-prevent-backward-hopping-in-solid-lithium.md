---
title: "How vacancy relays prevent backward hopping in solid lithium electrolytes"
date: 2027-01-02
excerpt: "Simulations show that immediate neighbour refilling cuts backward lithium hops by half, explaining how rare ion strings drive bulk conductivity in glassy electrolytes."
category: "Energy"
catslug: "energy"
source:
  kind: arxiv
  id: "arxiv:2612.49376"
  url: "https://arxiv.org/abs/2612.49376"
  title: "Vacancy relays suppress backward hopping in ion-conducting glasses"
  venue: "arXiv preprint"
  published: "2026-12-30"
  authors: "Zhimin Chen, James A. Dawson"
  peer_reviewed: false
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2027-01-01T18:04:16.097Z"
---

Solid-state lithium batteries promise significant improvements in energy density and operational safety over devices that rely on flammable liquid organic electrolytes. Realising those gains, however, depends heavily on finding solid electrolytes with high ionic conductivity at room temperature. In disordered inorganic materials, such as glassy thiophosphates, lithium ions do not move along continuous open channels. Instead, they hop between metastable coordination sites across an energetic landscape shaped by the surrounding glass network. A chronic bottleneck in these disordered conductors is backward hopping: an ion hops into an adjacent empty site only to immediately jump straight back into the position it just left. When backward jumps dominate, local atomic motion remains vigorous, but macroscopic net displacement stalls, suppressing the effective diffusion of charge carriers.

Whether backward hopping is an inescapable consequence of a frozen, static energy landscape or a dynamic process governed by how nearby ions respond has long been difficult to resolve. If static structural disorder dictates the process, an ion returns because the departing site represents a deep potential well surrounded by high energy barriers. If dynamic collective relaxation governs it, an ion returns primarily because the vacated space remains empty and available to receive it. In a preprint that has not yet undergone peer review, computational researchers Zhimin Chen and James A. Dawson present evidence that dynamic neighbour responses, rather than static energy barriers alone, dictate whether a hop becomes a net advance or a wasted oscillation.

## The puzzle of backward motion

To separate static structural influences from dynamic cooperative effects, the researchers conducted repeated molecular simulations across three distinct glassy lithium electrolytes, initiating trajectories from identical atomic coordinates. By beginning multiple runs from the exact same starting configuration, the underlying static structural landscape—the positions of the glass-forming network atoms and the initial distribution of potential energy wells—remained held constant. Any divergence in how ions moved after leaving their initial positions could therefore be attributed directly to dynamic fluctuations and the specific behaviour of surrounding ions.

The resulting data demonstrated that static disorder by itself cannot account for backward hopping. In the simulations, an ion was roughly half as likely to jump back into its vacated site if an adjacent neighbouring ion stepped in to refill that site immediately after the departure. When evaluating the exact same ion departing from the exact same structural site, having a neighbour refill the vacated position lowered the return probability by approximately 24 percentage points. Conversely, when the simulation protocol artificially prevented neighbouring ions from refilling the site, the probability of the original ion jumping backward rose to match the high return rates observed for permanently vacant sites. This contrast confirms that backward hopping is not merely an immutable trap created by the static glass architecture; it is strongly moderated by whether neighbouring carriers act in concert to block the retreat.

## Mechanics of the vacancy relay

The simulations revealed that this refilling behaviour is tightly localised. When a site is refilled, the incoming particle is almost invariably an immediate nearest neighbour. This creates a sequential "vacancy relay" through the disordered glass. As an initial lithium ion jumps forward into a void, it leaves behind an empty coordination site. A neighbouring ion then jumps into that newly created vacancy, simultaneously suppressing the original ion's backward jump and creating a fresh vacancy at its own prior location. 

This chain reaction propagates vacancies along multi-ion pathways, forming transient "strings" of coordinated ion hops. Rather than individual particles undergoing independent random walks through a rigid matrix, ionic transport in these glasses operates through cooperative bursts. The vacancy behaves as a mobile quasiparticle that passes from site to site, drawing a sequence of ions forward in its wake.

Crucially, these coordinated events are concentrated within a very small portion of the overall carrier population. The study found that fewer than 5 per cent of all lithium ions belong to these dynamic strings at any given moment. Yet, despite being a distinct minority, these string-associated ions exert an outsized influence on overall transport: they account for approximately two-fifths of the squared collective displacement across the simulated electrolytes. In effect, the vast majority of ions remain trapped in futile, uncorrelated local vibrations and reciprocal hops, while a tiny, mobile elite participating in vacancy relays drives the bulk of the material's macroscopic mass transport.

## Geometric cancellation and cooling effects

While strings of coordinated hops generate significant atomic motion, not all string movement leads to successful macroscopic transport. The spatial geometry of the vacancy relay dictates whether collective hopping translates into useful electrical current. 

When a vacancy relay travels along an open chain, the directional displacements of the participating ions add together constructively. This produces substantial net displacement across the electrolyte. However, when the relay forms a closed loop, the sequence of hops folds back upon itself. In a closed loop, each ion simply moves into the position vacated by another member of the same circuit, and the net spatial displacement of the entire group cancels out completely. Closed-loop strings expend thermal energy and generate rapid local site exchanges, but they contribute nothing to net ion conduction across the cell.

This geometric distinction becomes especially critical when considering the temperature dependence of ionic conductivity. Focusing on the glassy electrolyte Li6PS5Cl, a prominent thiophosphate composition, the authors tracked how string geometry evolves during cooling. At elevated temperatures, closed loops are exceedingly rare, accounting for less than 1 per cent of all string members. As the material cools, however, the proportion of string participants trapped in closed loops rises dramatically, reaching roughly 30 per cent. 

This structural shift directly affects the relationship between tracer diffusion and electrical conductivity, quantified by the Haven ratio. The Haven ratio reflects the degree of correlation between the diffusion of individual tagged tracer ions and the collective charge transport driven by an electric field. Based on the growing prevalence of closed-loop strings upon cooling, the researchers predict that the Haven ratio of glassy Li6PS5Cl will rise significantly, moving from approximately 0.8 at higher temperatures up to roughly 1.2 as the material is cooled. 

## Theoretical scope and engineering boundaries

These findings clarify a fundamental question in solid-state ionics, but the boundaries of the investigation must be kept in view. The study relies entirely on classical molecular dynamics modelling rather than direct laboratory synthesis or physical device testing. While tracking identical atomic coordinates across repeated simulation runs offers a clean method to isolate dynamic correlation from static disorder, physical glasses in practical batteries contain microstructural heterogeneity, thermal histories, and chemical impurities that are not fully captured in idealised simulation boxes. 

Furthermore, the work examines three specific lithium-conducting glass compositions, with detailed loop statistics reported specifically for Li6PS5Cl. Although the vacancy relay mechanism is presented as a general phenomenon across disordered solids, the precise transition temperatures, string lengths, and Haven ratio shifts will inevitably vary with chemical composition and network connectivity. 

From an engineering perspective, establishing that vacancy relays dominate bulk diffusion does not immediately yield a manufacturing protocol. In practical solid-state cells, overall cell impedance is frequently dominated not by bulk solid electrolyte conductivity, but by mechanical degradation at grain boundaries, contact loss at lithium-metal interfaces, and resistive reaction products formed within the composite cathode. Unlocking high performance in real cells requires matching bulk transport properties with chemical and mechanical stability across all active interfaces.

## Sources

- [Vacancy relays suppress backward hopping in ion-conducting glasses](https://arxiv.org/abs/2612.49376), Zhimin Chen, James A. Dawson, arXiv preprint, not yet peer reviewed, 2026-12-30

## The R&D takeaway

For teams developing solid electrolytes, this work indicates that optimising static lattice channels and single-ion activation energies is insufficient to maximise conductivity. Materials discovery workflows should evaluate dynamic collective motion, specifically screening for glass compositions that suppress closed-loop vacancy relays in favour of open-chain propagation across operating temperature windows. Investment should focus on computational screening tools and advanced impedance diagnostics that directly quantify cooperative carrier correlations rather than treating ion diffusion as independent random hops.

*The R&D Innovate desk*
