---
title: "Microphysical modelling reveals sulfur allotropes as the primary seeds of Venusian clouds"
date: 2026-12-12
excerpt: "A one-dimensional microphysics model calculates that 90% of Venus' clouds form around sulfur cores, resolving a decades-old puzzle from the Pioneer Venus probe."
category: "Physics & Space"
catslug: "physics-space"
source:
  kind: arxiv
  id: "arxiv:2612.16500"
  url: "https://arxiv.org/abs/2612.16500"
  title: "Origin of Venus' Clouds Investigated with a Cloud Microphysics Model"
  venue: "arXiv; published in The Planetary Science Journal, 7:270 (20pp), 2026 December"
  published: "2026-12-10"
  authors: "Hiroki Karyu et al."
  peer_reviewed: true
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-12T01:25:02.542Z"
---

Explaining the persistent, planet-spanning shroud of Venus has long posed a stubborn microphysical puzzle. While remote sensing and entry probes have established that the Venusian atmosphere is dominated by a dense, highly reflective cloud deck composed predominantly of micrometre-sized droplets of aqueous sulfuric acid, the pathway by which these particles form remains unresolved. In atmospheric physics, transforming gas-phase molecules into nanometre-scale clusters and subsequently into massive cloud decks requires overcoming significant thermodynamic nucleation barriers. For decades, atmospheric models of Venus have sidestepped this foundational problem by inserting predefined nucleation rates—essentially tuning the rate of particle birth by hand to match observational data rather than deriving it from underlying thermodynamic properties.

This reliance on assumed inputs has left major uncertainties in how Venusian clouds interact with radiative transfer, chemical cycles, and planetary-scale atmospheric dynamics. Without an unconstrained microphysical description of how aerosols nucleate, atmospheric scientists could neither establish which chemical species drive cloud production nor confirm how stable the cloud decks are against shifting thermal and chemical conditions. 

## Deriving aerosol birth from homogeneous theory

In cloud microphysics, gas-phase molecules can transition to condensed phases along two primary pathways: homogeneous nucleation, where identical vapor molecules spontaneously coalesce into stable liquid or solid embryos against surface energy penalties, and heterogeneous nucleation, where existing foreign surfaces—such as dust or preexisting aerosols—lower the free energy barrier to condensation.

To determine how the Venusian cloud deck initiates naturally, a one-dimensional cloud microphysics model has been constructed to simulate these processes directly. Rather than imposing empirical, predefined nucleation rates, the framework derives nucleation kinetics dynamically from homogeneous nucleation theory. The model incorporates three potential primary sources of condensation nuclei present in the Venusian atmospheric column: octasulfur (S8) vapour, sulfuric acid vapour, and incoming meteoric smoke particles descending from the upper atmosphere.

By allowing these three reservoirs to compete under local pressure, temperature, and chemical conditions, the model tracks how initial nanometre-scale seeds form, interact, and coagulate into the micrometre-sized droplets observed in the middle and upper cloud decks. The simulation demonstrates that calculating nucleation rates directly from fundamental thermodynamic principles generates sufficient aerosol numbers to sustain the observed Venusian cloud structure, removing the necessity of artificial mathematical tuning.

## Octasulfur cores and cloud structure

The model results overturn the conventional assumption that sulfuric acid directly drives its own initial condensation across the Venusian atmosphere. Instead, approximately 90% of the simulated cloud particles trace their origin back to the homogeneous nucleation of sulfur allotrope particles, specifically S8 vapour. 

Under the physical conditions modelled in the cloud-forming layers, sulfur allotropes nucleate spontaneously into solid nanometre-scale crystalline cores. Once these S8 seeds are present in the atmospheric column, they act as heterogeneous condensation sites. Sulfuric acid vapour subsequently condenses onto these solid sulfur cores, forming liquid droplets of aqueous sulfuric acid solution surrounding an inner sulfur nucleus.

The contribution from other prospective seed sources proves comparatively minor. Particles derived from the lower haze layer account for roughly the remaining 10% of cloud formation. Meanwhile, the direct homogeneous nucleation of sulfuric acid vapour contributes minimally to the total aerosol population, suppressed by high thermodynamic barriers relative to sulfur condensation.

The central role of sulfur allotropes is further demonstrated through sensitivity tests. When sulfur allotropes are removed from the microphysical model, the overall cloud opacity drops by approximately 40%. Without sulfur-driven nucleation, the vertical aerosol distribution and density profiles diverge sharply from empirical observations. Furthermore, the model demonstrates that sulfur allotropes can nucleate directly within the cloud layer itself. This endogenous production offers a coherent physical explanation for the anomalous crystalline particles recorded decades ago by the Pioneer Venus Large Probe, which passed through the cloud deck but encountered particulate behaviours that pure liquid sulfuric acid droplets could not explain.

## Model boundaries and experimental limits

While these findings establish a viable physical mechanism for Venusian cloud formation, the model carries explicit boundaries and highlights substantial gaps in experimental physical chemistry. 

First, the simulation is one-dimensional, resolving microphysical transport and growth strictly along a vertical atmospheric column. It does not account for multidimensional dynamical processes, such as lateral wind shear, planetary-scale Hadley circulation, localized thermal convection, or the transport of trace chemical species between the day and night sides of the planet. These dynamical processes could dilute local vapour concentrations, disrupt nucleation zones, or alter residence times of nanometre-scale seeds in ways that a 1D column model cannot evaluate.

Second, the model depends on the physical properties of sulfur allotropes under conditions representative of the middle Venusian atmosphere. Because elemental sulfur displays complex allotropic chemistry across varying temperatures and pressures, certain critical thermophysical parameters remain poorly constrained by experimental data. In particular, the saturation vapour pressure of S8 and the wetting contact angle between liquid sulfuric acid and solid S8 surfaces have not been measured with sufficient precision across the relevant temperature regimes. 

Because the nucleation rates derived from classical nucleation theory vary exponentially with surface energy and saturation ratios, uncertainties in these two laboratory parameters directly translate into uncertainties in the precise altitude layers where sulfur nucleates and the rate at which sulfuric acid coats the solid cores. The simulation demonstrates what is physically possible and microphysically dominant under existing theoretical estimates, but it does not represent an absolute empirical proof of core-shell droplet composition. Confirming the model's predictions will require dedicated laboratory measurements to provide refined chemical baselines alongside targeted spectroscopic observations from upcoming spacecraft missions.

## Sources

- [Origin of Venus' Clouds Investigated with a Cloud Microphysics Model](https://arxiv.org/abs/2612.16500), Hiroki Karyu et al., arXiv; published in The Planetary Science Journal, 7:270 (20pp), 2026 December, 2026-12-10
- [Publisher record (DOI)](https://doi.org/10.3847/PSJ/aebc75)

## The R&D takeaway

For research organisations modelling complex planetary or industrial aerosol systems, replacing parameterized, empirical nucleation rates with first-principles microphysics is essential to reveal which trace chemical species truly govern bulk phenomena. Atmospheric modeling teams should revisit legacy assumptions regarding homogenous self-nucleation and test for multi-step, core-shell condensation pathways. Furthermore, R&D planners supporting future planetary science missions should allocate pre-mission funding toward fundamental laboratory physics, specifically measuring the saturation vapour pressures of sulfur allotropes and the contact angles of acidic solutions on solid sulfur substrates to anchor next-generation simulations.

*The R&D Innovate desk*
