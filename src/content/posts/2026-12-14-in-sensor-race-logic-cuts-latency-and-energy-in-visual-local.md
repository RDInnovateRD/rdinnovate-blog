---
title: "In-sensor race logic cuts latency and energy in visual localization"
date: 2026-12-14
excerpt: "Encoding pixel values as temporal arrival times enables digital image sensors to track visual features directly on chip, bypassing standard multi-bit digitization bottlenecks."
category: "Compute & AI"
catslug: "compute-ai"
source:
  kind: arxiv
  id: "arxiv:2612.14425"
  url: "https://arxiv.org/abs/2612.14425"
  title: "SEAL: A Single-Event Architecture for In-Sensor Visual Localization"
  venue: "arXiv; published in In Proceedings of the 52nd Annual International Symposium on Computer Architecture (ISCA '25), Tokyo, Japan, June 2025, pp. 1659-1674"
  published: "2026-12-09"
  authors: "Ryan Hou et al."
  peer_reviewed: true
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-13T23:37:11.037Z"
---

The standard approach to machine vision assumes that images must first be converted into dense multi-bit digital arrays before any feature extraction can begin. In conventional visual-inertial odometry pipelines, each pixel photodiode accumulates charge, which an array of high-speed converters digitises into eight-bit or ten-bit binary values. These bulky rectangular matrices are then streamed over high-bandwidth physical interfaces to an external central processing unit or graphics accelerator. For autonomous platforms such as aerial drones, robotic vehicles, and wearable spatial tracking hardware, this data movement creates a stubborn bottleneck. Pushing millions of uncompressed pixels per second across off-chip buses consumes substantial power and introduces processing delays, only for the downstream algorithms to discard the vast majority of those pixels after identifying a modest collection of salient corners and feature points.

Moving computation into or directly adjacent to the sensor array is a well-known ambition, but practical implementations have struggled against severe hardware constraints. Integrating conventional binary arithmetic circuits alongside pixels rapidly exhausts the available silicon area and thermal envelope of the sensor die. Building custom mixed-signal or analogue processing elements often introduces calibration drift, noise vulnerability, and incompatibility with standard semiconductor manufacturing flows. The underlying friction lies in the choice of representation: traditional multi-bit binary encoding requires parallel data paths, multi-wire busses, and clocked register switching, all of which scale poorly when tightly integrated into the tight geometry of an image sensor.

## Encoding pixel values in time rather than bits

A peer-reviewed study presented at the International Symposium on Computer Architecture (ISCA 2025) demonstrates an alternative method: shifting from binary representation to delay-based temporal codes right at the pixel array. The proposed architecture, termed SEAL (Single-Event Architecture for In-Sensor Localization), reorganises the entire processing chain between the pixel array and the host-processor interface around the principles of race logic. 

In race logic architectures, numerical magnitudes are not expressed as multi-bit binary words across parallel conductors. Instead, values are encoded in the relative arrival time or delay of a single digital voltage transition. By adhering strictly to a single-wire-per-variable and single-event-per-wire operating policy, the circuit performs arithmetic by observing which signal transition arrives first or measuring the time interval between edges. A single edge transition across a single wire carries the necessary dynamic range, drastically reducing the physical wiring footprint, parasitic capacitance, and dynamic switching energy that typically burden on-sensor digital circuitry.

SEAL applies this concept across a structured two-stage pipeline. First, the pixel array interfaces with analog-to-time converters that map accumulated light levels into discrete temporal delay profiles. Rather than passing these signals to conventional digitisation stages, a co-designed temporal processor operates directly on the time-encoded waveforms. This stage extracts preliminary spatial and temporal relationships while the data remains in the time domain. 

Second, the output of the temporal processor feeds into a custom, heavily quantized frontend processor. This frontend unit completes the early stages of spatial localization by identifying keypoint candidates and tracking their displacement across successive image intervals. Because the frontend relies on aggressive quantization tailored to the underlying temporal features, its computational logic remains compact enough to reside directly within the sensor architecture. Crucially, the entire digital implementation relies on standard, off-the-shelf CMOS standard cells and automated electronic design automation tools, avoiding the manufacturing complexity of custom analog processing blocks or exotic device physics.

## System-level latency and tracking accuracy

To evaluate how this temporal processing pipeline performs within an operational navigation framework, the researchers tested SEAL through a combination of analog and digital circuit simulations, field-programmable gate array (FPGA) prototyping, and end-to-end system analysis. In this setup, the in-sensor hardware handles the initial front-end tasks of keypoint detection and tracking, while the downstream state estimation and trajectory optimization tasks of visual-inertial odometry (VIO) remain on an external host processor.

When evaluated against traditional software-based front-end baselines running entirely on a host processor, SEAL reduced the latency of keypoint detection and tracking by a factor of 16 to 61 times. By filtering out uninformative image regions inside the sensor and emitting only tracked keypoint data, the architecture avoids the latency incurred by transferring full image frames across the sensor-processor interface. Furthermore, compared to a standard digital pixel sensor lacking integrated processing capability, the SEAL architecture achieved a sevenfold reduction in overall energy consumption.

The system was also evaluated on the EuRoC benchmark dataset, which measures trajectory estimation accuracy across realistic robotic flight sequences. Preserving spatial fidelity is a frequent concern when applying aggressive quantization and delay-based logic to spatial coordinates. When SEAL was coupled with the HybVIO odometry framework, the average root mean square absolute trajectory error actually decreased by 1.0 centimetre compared to the baseline software implementation. When paired with the VINS-Mono algorithm, the trajectory error increased by 0.3 centimetres. 

These trajectory figures show that the heavy quantization and temporal encoding used in SEAL do not catastrophically degrade the host system's navigation accuracy. The small variance—a marginal improvement in one algorithm and a negligible penalty in another—indicates that the sparse feature descriptions generated by the delay-based frontend retain sufficient geometric detail to constrain drift over continuous multi-frame trajectories.

## Boundary conditions and hardware maturity

While these performance gains are notable, the boundaries of what this architecture demonstrates must be kept in clear perspective. First, SEAL does not execute an entire visual-inertial odometry pipeline inside the sensor. The compute-intensive backend tasks—such as pose graph optimization, marginalisation, and fusion with inertial measurement unit data—still depend on a conventional host computing unit. SEAL is strictly an in-sensor front-end accelerator designed to cull data volume and accelerate early feature tracking before cross-chip transmission occurs.

Second, the reported trajectory results and energy metrics rely on a blend of circuit-level simulations and FPGA prototyping rather than an integrated physical silicon tape-out. While using standard CMOS cells and existing design automation tools lowers the barrier to fabrication, physical implementation within an active pixel array involves practical layout challenges, including thermal dissipation across the sensor die, noise coupling between digital switching elements and photodiode wells, and fill-factor trade-offs. 

Finally, the current evaluation focuses specifically on visual-inertial odometry using established datasets. It does not address how delay-based front-end processing behaves under severe illumination extremes, rapid optical blur, or complex dynamic environments where visual keypoints become unstable. Determining whether single-event temporal representations can be generalised to broader machine vision tasks, such as semantic segmentation or object identification, will require separate architectural exploration.

## Sources

- [SEAL: A Single-Event Architecture for In-Sensor Visual Localization](https://arxiv.org/abs/2612.14425), Ryan Hou et al., arXiv; published in In Proceedings of the 52nd Annual International Symposium on Computer Architecture (ISCA '25), Tokyo, Japan, June 2025, pp. 1659-1674, 2026-12-09
- [Publisher record (DOI)](https://doi.org/10.1145/3695053.3731034)

## The R&D takeaway

For teams developing edge vision architectures and autonomous robotics platforms, this work demonstrates that the sensor-to-processor bandwidth bottleneck can be relieved without resorting to exotic analog materials or heavy on-sensor binary compute. Engineering leaders should evaluate whether delay-based or race-logic representations can be applied to early-stage feature extraction pipelines, enabling off-the-shelf CMOS sensor designs to filter data at the point of capture. Strategic investments should focus on co-designing converter stages with temporal logic to minimise downstream bus activity before committing to more expensive host processors.

*The R&D Innovate desk*
