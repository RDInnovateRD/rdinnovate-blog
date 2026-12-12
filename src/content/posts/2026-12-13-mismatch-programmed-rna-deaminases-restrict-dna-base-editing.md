---
title: "Mismatch-programmed RNA deaminases restrict DNA base editing to single target nucleotides"
date: 2026-12-13
excerpt: "Repurposing ADAR enzymes within CRISPR DNA-RNA hybrids enables base editing with up to 160-fold less bystander modification than conventional TadA editors."
category: "Bio"
catslug: "bio"
source:
  kind: europepmc
  id: "pmid:43155168"
  url: "https://europepmc.org/article/MED/43155168"
  title: "Mismatch-programmed ADARs enable precision adenine and cytosine DNA base editing"
  venue: "Nature biotechnology"
  published: "2026-12-08"
  authors: "Li J et al."
  peer_reviewed: true
generated:
  provider: gemini
  model: "gemini-3.8-flash"
  at: "2026-12-12T16:42:47.473Z"
---

Most monogenic diseases stem from single-nucleotide transitions, yet repairing them with base editing often introduces errors of its own. Conventional base editors pair a catalytically impaired CRISPR-Cas enzyme with a deaminase domain—typically derived from the bacterial enzyme TadA for adenine base editors or APOBEC-family deaminases for cytosine base editors. While these molecular assemblies can convert target nucleotides without introducing double-strand DNA breaks, their catalytic domains operate across a window of several nucleotides. When multiple target bases reside within this catalytic span, the enzyme frequently deaminates non-target neighbours. This phenomenon, known as bystander editing, can introduce unintended missense or nonsense mutations, alter regulatory motifs, or generate aberrant splice variants, complicating therapeutic development and raising regulatory hurdles.

Narrowing this editing window has long challenged protein engineers. Restricting the mobility or catalytic reach of the deaminase often sharply reduces on-target conversion rates. Researchers have explored engineered deaminase variants with smaller activity windows, modified Cas architectures, or altered linker lengths, but distinguishing a single diseased nucleotide from identical neighbouring bases spaced only one or two positions away remains a stubborn barrier in precision genomic medicine.

## Repurposing RNA deaminases for mismatch-directed chemistry

A study published in *Nature Biotechnology* introduces an alternative architecture that shifts selectivity from spatial restriction to biochemical requirement. Instead of relying on conventional DNA deaminases, the authors repurposed adenosine deaminases acting on RNA (ADARs). In natural biological contexts, ADAR enzymes modify adenosine residues in double-stranded RNA substrates, converting adenosine to inosine, which cellular machinery interprets as guanosine. Crucially, the catalytic behaviour of ADAR enzymes depends closely on local structural and base-pairing context within the double-stranded duplex.

The authors reasoned that this sensitivity could be harnessed within the DNA-RNA hybrid structure formed when a CRISPR guide RNA anneals to its target genomic DNA strand. They identified an ADAR homolog capable of operating on DNA deamination within these CRISPR-induced heteroduplexes. By fusing this ADAR domain to a Cas9 nickase and pairing the complex with an engineered mismatch-programming RNA (mpRNA), they created a mismatch-programmed adenine base editor (MP-ABE).

The central operational principle of the MP-ABE system is its dependence on a deliberate, engineered mismatch. Rather than designing a guide RNA that is fully complementary across the target sequence, the mpRNA is engineered to generate an artificial adenine-cytosine (A-C) mismatch precisely at the intended target nucleotide. The ADAR homolog preferentially targets and deaminates the adenine trapped within this pre-programmed structural irregularity. Because neighbouring adenines remain properly base-paired with complementary bases on the mpRNA, they do not present the structural configuration required for efficient deamination by the enzyme. As a result, bystander adenines sitting within the same binding region escape modification.

## Target efficiency and therapeutic validation

Initial iterations of mismatch-dependent deamination can suffer from sluggish kinetics, as modifying foreign substrates within a hybrid duplex is an unnatural activity for an RNA deaminase. To overcome this limitation, the study combined structure-guided protein engineering of the ADAR domain with iterative sequence and structural optimisation of the mismatch-programming RNA. 

These engineering efforts yielded substantial improvements in editing activity. When evaluated across 73 endogenous genomic loci in HEK293T cells, the optimised MP-ABE platform achieved editing efficiencies reaching up to 32.9%. While peak editing values across broad locus panels remain lower than those typically reported for highly evolved, unrestricted TadA variants, the platform displayed high target discrimination. When benchmarked directly against conventional TadA-based adenine base editors, MP-ABE delivered up to a 160-fold improvement in the ratio of target-to-bystander editing accuracy.

The authors examined whether this discrimination could resolve clinically relevant genetic lesions where bystander bases undermine standard editing approaches. They tested MP-ABE on pathogenic variants responsible for Hurler syndrome—a severe lysosomal storage disorder caused by mutations in alpha-L-iduronidase—as well as splice-site mutations in the tumour suppressor gene TP53. In both disease contexts, MP-ABE corrected the pathogenic mutations while avoiding unwanted deamination of proximal adenines. The correction successfully restored functional gene expression.

Furthermore, genome-wide and transcriptome-wide profiling confirmed that this high selectivity was not accompanied by pervasive off-target modifications. Standard base editors, particularly those carrying hyperactive deaminases, are known to induce guide-independent deamination across both genomic DNA and cellular RNA transcripts. In contrast, MP-ABE demonstrated minimal off-target activity across both the genome and the transcriptome, suggesting that the requirement for an engineered mismatch duplex prevents widespread opportunistic deamination at unintentional binding sites.

## Cytidine conversion and existing boundary conditions

To establish whether the mismatch-programming principle could be expanded beyond adenine deamination, the researchers applied rational mutagenesis to the ADAR catalytic domain. By re-engineering the active site, they generated a complementary mismatch-programmed cytosine base editor capable of catalysing cytidine deamination within targeted mismatches.

This cytosine editor represents a functional proof-of-concept, but its performance also highlights the primary technical bottleneck of the system: catalytic potency. At endogenous genomic targets, the mismatch-programmed cytosine base editor achieved editing efficiencies of only up to 3%. While this confirms that mismatch programming is not restricted to adenine chemistry, a 3% modification rate remains far below the threshold necessary for most therapeutic or industrial applications.

Even for the adenine platform, where editing reaches up to 32.9%, several operational constraints require attention. The editing frequency remains highly locus-dependent, varying across the 73 tested endogenous sites. The system's reliance on specific base-pairing geometries means that target sequence context and the thermodynamic stability of the mpRNA-DNA hybrid inevitably influence conversion rates. Furthermore, the platform has so far been evaluated primarily in HEK293T cells in vitro. Transitioning the system to primary cells, stem cells, or in vivo tissue models will require extensive delivery optimisation, particularly given that the Cas9 nickase-ADAR fusion protein must be effectively packaged alongside structured mpRNAs.

Questions also remain regarding how mismatch-directed base editors interact with endogenous DNA repair pathways across different cell cycle states. In dividing cells, mismatch repair mechanisms may recognise the engineered mpRNA-DNA heteroduplex or the resulting deaminated intermediate and resolve the site before stable editing can be established, potentially contributing to the variability observed between different genomic loci.

## Sources

- [Mismatch-programmed ADARs enable precision adenine and cytosine DNA base editing](https://europepmc.org/article/MED/43155168), Li J et al., Nature biotechnology, 2026-12-08
- [Publisher record (DOI)](https://doi.org/10.1038/s41587-026-03367-y)

## The R&D takeaway

For teams designing base-editing therapies for diseases with dense, bystander-rich sequence windows, mismatch-programmed ADARs offer an architectural alternative that prioritises single-nucleotide accuracy over raw catalytic power. However, R&D planners should treat current mismatch-programmed variants as early-stage precision platforms rather than drop-in replacements for TadA or APOBEC systems, recognising that 3% cytosine editing and moderate adenine efficiencies will require substantial protein directed evolution and delivery optimisation before they can support therapeutic pipelines.

*The R&D Innovate desk*
