---
title: "Frontal ripples coordinate mixed-selectivity neurons during sequence working memory"
date: 2026-12-10
excerpt: "Macaque recordings reveal that frontal cortical ripples phasically synchronise mixed-selectivity neurons to bind and reorganise visuospatial sequence elements in working memory."
category: "Neuroscience"
catslug: "neuroscience"
source:
  kind: europepmc
  id: "pmid:43098138"
  url: "https://europepmc.org/article/MED/43098138"
  title: "Frontal ripples cooperate with mixed-selectivity neurons for compositional sequence control"
  venue: "Neuron"
  published: "2026-11-26"
  authors: "Jiang X et al."
  peer_reviewed: true
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-09T23:15:00.168Z"
---

## The combinatorial puzzle of working memory

Flexible behaviour requires the nervous system to hold an ordered series of items in mind, reorganise them when task demands change, and execute them in the correct sequence. In cognitive neuroscience, this capability is known as compositional sequence control. Unlike the static retention of a single sensory cue, handling structured sequences presents a difficult computational challenge: neural circuits must simultaneously track the identity of individual constituents and their exact relationships in space and time. A central question in cortical physiology is how the primate brain solves this problem without suffering representational collisions. If an identical population of neurons represents multiple items, the network must structure its activity so that downstream circuits can distinguish one sequence from another, while still allowing individual elements to be isolated, replaced, or reordered on demand.

Theoretical neuroscience has long suggested that the prefrontal cortex uses two computational strategies to accomplish this. The first is nonlinear mixed selectivity. In associative cortical areas, individual neurons rarely behave as simple feature detectors dedicated to a single variable. Instead, they exhibit diverse, nonlinear responses to combinations of task parameters, such as the identity of an item, its ordinal rank in a list, and the active behavioural rule. By mapping inputs into a high-dimensional representational space, mixed selectivity allows linear downstream readouts to separate complex task states that would otherwise overlap and interfere with one another.

The second postulated strategy is temporal coordination. High-dimensional population codes require precise timing; without structured coordination, asynchronous firing across distributed ensembles can degrade into noise. In subcortical structures, particularly the hippocampus, brief bursts of high-frequency local field potential oscillations—known as ripples—are well documented during spatial trajectory replay and memory consolidation. Yet whether and how high-frequency ripples operate directly within the frontal cortex to support the active, online assembly and compositional manipulation of working memory sequences has remained largely unexplored.

## Frontal ripples aligned with mixed-selectivity populations

A study published in *Neuron* by Jiang and colleagues provides direct electrophysiological evidence that frontal cortical ripples actively support sequence manipulation. The researchers investigated this phenomenon by training two macaque monkeys to perform a visuospatial sequence working memory task. Rather than simply requiring the passive maintenance of visual stimuli, this paradigm demanded flexible assembly and manipulation of distinct sequence constituents, creating a clear behavioural test of compositional control.

By recording local field potentials alongside single-unit spiking activity in the frontal cortex, the investigators identified transient, high-frequency oscillatory bursts corresponding to ripples. Crucially, these frontal ripples did not occur uniformly or at random across the recorded cortical areas. Instead, they preferentially co-occurred with mixed-selectivity neurons that specifically encoded multiple sequence items. Neurons tuned to several constituents of the sequence were far more likely to be active during ripple events than cells displaying narrow, single-variable tuning.

This relationship was functional and quantitative. The researchers found that local ripple rates predicted how strongly these mixed-selectivity neurons contributed to the population-level sequence representations. Where frontal ripple rates were elevated, the resident neural populations carried more robust information about the compositional structure of the sequence. This indicates that frontal ripples are not mere byproducts of general cortical arousal or metabolic fluctuation; rather, they mark the localised microcircuit processes engaged when multi-item representations are formed.

## Phasic synchronisation as a temporal binding window

Representing constituent items within mixed-selectivity populations provides a high-dimensional representational space, but it does not fully explain how those items are bound together into an actionable sequence. Jiang and colleagues found that this binding mechanism is mediated by precise phase coordination between the oscillatory field and single-unit action potentials.

The authors observed co-ripples—synchronous high-frequency ripple oscillations occurring across separate recording sites—along with phasic synchronisation between local spiking activity and the ongoing ripple wave. This rhythmic alignment delineated a clear temporal window within the local cortical circuit. By restricting ensemble firing to specific phases of the ripple oscillation, the network creates a shared timing frame that binds disparate constituent elements into an integrated sequence representation.

Importantly, this dynamic coordination was not limited to short, stereotyped sequences learned by rote. The investigators demonstrated that the same binding mechanism generalised to longer sequences containing additional constituent items. Furthermore, when the behavioural task required sequence reconstruction—demanding that the animals reorganise previously presented constituents into a new order—the coupling between frontal ripples and mixed-selectivity neurons supported the structural transformation. Frontal ripples thus appear to act as an internal coordinating mechanism, generating transient temporal windows that allow mixed-selectivity neural ensembles to flexibly form, maintain, and reorganise working memory sequences.

## Experimental scope and mechanistic boundaries

While these findings clarify how frontal networks handle compositional working memory, several experimental and translational boundaries must be recognised. First, the study was conducted in two macaque monkeys performing highly constrained laboratory tasks. Although non-human primates provide an established model for primate frontal electrophysiology, direct extrapolation to the human brain cannot be taken for granted. Primate frontal cortices differ in scale and structural complexity, and confirming whether analogous frontal ripple dynamics operate during human working memory will require validation in human intracranial recording cohorts.

Second, the experimental paradigm focused exclusively on visuospatial sequence working memory. Although mixed selectivity and oscillatory phase binding are theoretically general computational motifs, the data do not demonstrate whether frontal ripples support sequence processing in other cognitive domains, such as language syntax, auditory sequences, or abstract symbolic reasoning. In humans, linguistic and recursive processing engages specialised left-hemisphere networks that may rely on distinct low-frequency or cross-frequency coupling mechanisms.

Third, the study establishes strong correlational and predictive relationships, but not direct causal necessity. The authors demonstrated that frontal ripples preferentially co-occur with mixed-selectivity neurons, that ripple rates predict sequence representations, and that phase synchronisation delineates binding windows. However, the study does not report causal perturbation experiments, such as real-time, closed-loop disruption or electrical silencing of frontal ripples during sequence execution. Direct causal interventions will be essential to prove that suppressing frontal ripples actively impairs the assembly or reorganisation of working memory sequences.

## Sources

- [Frontal ripples cooperate with mixed-selectivity neurons for compositional sequence control](https://europepmc.org/article/MED/43098138), Jiang X et al., Neuron, 2026-11-26
- [Publisher record (DOI)](https://doi.org/10.1016/j.neuron.2026.10.031)

## The R&D takeaway

For teams developing cognitive brain-computer interfaces and neural decoders, this work demonstrates that high-frequency local field oscillations can provide an informative temporal marker for when multi-item representations are being actively coordinated in frontal cortex. Rather than treating local field potentials solely as low-frequency background signals, R&D planners should test whether gating sequence decoders or adaptive stimulation protocols to frontal ripple events improves the extraction and reconstruction of multi-step cognitive intent.

*The R&D Innovate desk*
