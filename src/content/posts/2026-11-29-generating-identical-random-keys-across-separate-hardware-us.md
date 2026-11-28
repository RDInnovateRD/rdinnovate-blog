---
title: "Generating identical random keys across separate hardware using cosmic-ray muon arrival patterns"
date: 2026-11-29
excerpt: "A synchronisable physical true random number generator leverages atmospheric muon detections to align identical random-bit segments between separated devices."
category: "Physics & Space"
catslug: "physics-space"
source:
  kind: arxiv
  id: "arxiv:2611.33863"
  url: "https://arxiv.org/abs/2611.33863"
  title: "MuSTRNG: A Muon-Based Synchronizable True Random Number Generation System"
  venue: "arXiv preprint"
  published: "2026-11-25"
  authors: "Bohang Zou et al."
  peer_reviewed: false
generated:
  provider: gemini
  model: "gemini-3.6-flash"
  at: "2026-11-28T21:44:09.125Z"
---

## Harnessing natural radiation for shared entropy

In secure communications, establishing identical, unguessable random bitstreams across physically separated hardware nodes typically requires either transmitting cryptographic keys across a network or pre-distributing secret seeds. Physical true random number generators rely on stochastic physical phenomena, such as thermal noise or quantum fluctuations, to produce non-deterministic numbers. However, because these microscopic fluctuations occur independently inside each distinct piece of hardware, two separate physical generators will naturally produce completely different random sequences. Achieving synchronised true randomness across two separate devices without exchanging key material across a communications link remains a persistent challenge in hardware security design.

Cosmic-ray muons offer a potential physical mechanism to resolve this challenge by acting as an external, naturally occurring source of shared stochastic events. High-energy particles continually interact with the upper atmosphere, producing cascades of secondary particles, including energetic muons, that travel down to ground level. Because a single high-energy muon can penetrate solid matter and traverse substantial physical distances along a straight trajectory, the exact same particle can pass through multiple spatially separated detectors. When both devices register the arrival of that specific individual muon, they record corresponding physical detection events. By converting these shared physical measurements into bit sequences, separate hardware units can independently derive matching random-bit segments.

A system implementing this concept, designated MuSTRNG (Muon-Based Synchronisable True Random Number Generation System), has been developed and evaluated to test the feasibility of synchronised physical random-bit generation. The research detailing this system has been published as a preprint and has not yet been peer reviewed. The primary operational challenge in executing this approach lies in identifying true coincidental muon strikes from the background of unrelated particle interactions, noise, and geometric mismatches that inevitably affect independent detectors.

## Filtering particle tracks across identical detectors

When two spatially separated devices both possess direction-tracking hardware—a setup referred to as Tracking--Tracking synchronisation—the system employs a multi-tiered filtering mechanism to clean the event data. Not every particle recorded by one detector will hit the second detector, and independent clocks across the units will inevitably exhibit small timing variations. To isolate only those muons that pass through both sensors, MuSTRNG applies a three-stage screening pipeline.

The first stage is track-based screening. Using particle-tracking detectors, the system reconstructs the directional trajectory of each incoming muon passing through the first device. It then calculates whether that reconstructed track intersects the physical detector area of the second unit. Any recorded event whose calculated trajectory falls outside the detector area of the partner device is removed from the dataset.

The second stage is angle-based screening. Reconstructed directional vectors are partitioned into defined angular bins. By comparing the arrival angles recorded by both devices, the system aligns the event sequences from each detector and removes inconsistent directional pairs. This step ensures that unrelated particles arriving at similar times from different directions do not corrupt the aligned bit sequence.

The third stage is timestamp-based screening. The system compares the higher-order bits of the arrival timestamps recorded by each device. This higher-order timestamp comparison suppresses residual mismatches caused by timing jitter or spurious noise.

In experimental evaluations using a prototype comprising two tracking-capable devices, this three-stage filtering process proved effective. When generating 15-bit random segments from identified common muon events, the Tracking--Tracking setup reduced the ratio of invalid (mismatched) events between the two devices to 0.28 per cent.

## Operating with asymmetrical hardware configurations

While equipping both hardware nodes with direction-reconstructing tracking detectors yields high spatial accuracy, real-world deployment scenarios may involve asymmetrical hardware configurations. A remote or resource-constrained device may lack the spatial sensors, physical detector area, or processing capacity required to reconstruct multi-point particle tracks, operating instead as a simple, non-tracking detector that logs event timestamps.

To accommodate these scenarios, MuSTRNG incorporates a secondary operational mode called Tracking--Nontracking synchronisation. In this architecture, spatial tracking and trajectory projection are executed exclusively by the tracking-capable device. The system first applies track-based screening at the tracking device to filter out incoming muons whose trajectories do not point toward the non-tracking unit's known physical location. Following this initial geometric check, the system performs timestamp-based screening between the two devices to align the event series and eliminate residual mismatches.

To evaluate the viability of this asymmetrical mode, the experimental dataset obtained from the prototype setup was reprocessed without using the track-reconstruction information from one of the two devices. Despite the reduced directional information, the Tracking--Nontracking pipeline successfully aligned the event sequences. When constructing 5-bit random segments, the asymmetrical setup maintained an invalid-event ratio of 0.30 per cent.

## Statistical validation and physical constraints

To confirm that the generated bit sequences meet the standards required for cryptographic and computational applications, the random numbers produced by MuSTRNG were subjected to statistical validation using the National Institute of Standards and Technology Special Publication 800-22 (NIST SP 800-22) test suite. The bit sequences generated under the Tracking--Tracking configuration yielded generally favourable results across the applicable tests in the suite, verifying that atmospheric muon arrivals deliver sufficient entropy for true random number generation.

However, the technology remains at an early experimental stage, and several physical and operational limits must be considered when evaluating its potential path toward commercial deployment:

First, output segment length is directly constrained by the availability of spatial tracking data. While a fully tracking-capable pairing achieved 15-bit random segments per synchronised event, removing tracking capabilities from one node forced the segment length down to 5 bits to maintain low error rates.

Second, the system is fundamentally dependent on the natural flux density of atmospheric cosmic-ray muons. Because muon arrival rates at ground level are fixed by atmospheric physics, the generation throughput of matching random bits depends directly on the physical surface area of the detectors and the geometric overlap between them.

Third, the screening process reduces but does not completely eliminate event mismatches. With invalid-event ratios standing at 0.28 per cent for 15-bit segments in tracking mode and 0.30 per cent for 5-bit segments in non-tracking mode, the raw generated bitstreams contain minor discrepancies that would require downstream error-reconciliation protocols before being used for secure communication systems.

Finally, testing to date has been confined to a hardware prototype featuring two tracking devices under controlled evaluation. Transitioning from this proof-of-concept configuration to practical field deployment will require further work on compact detector hardware, real-time edge processing, and robust clock alignment across distant physical locations.

## Sources

- [MuSTRNG: A Muon-Based Synchronizable True Random Number Generation System](https://arxiv.org/abs/2611.33863), Bohang Zou et al., arXiv preprint, not yet peer reviewed, 2026-11-25

## The R&D takeaway

R&D leaders evaluating hardware-level entropy sources should weigh the structural trade-offs between physical detector complexity and usable bit yield per event. While cosmic-ray muons provide a naturally shared entropy source across separated hardware, deployment requires co-designing physical detection geometry alongside multi-stage filtering algorithms. Engineering teams planning distributed secure communications infrastructure must incorporate downstream error-correction layers into system specifications to resolve the small residual mismatch ratios inherent in physical particle screening.

*The R&D Innovate desk*
