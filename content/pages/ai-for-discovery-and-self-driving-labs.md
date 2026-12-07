---
title: AI & Machine Learning for Chemistry
# papers: titles exactly as in content/publications.yaml, shown as cards under the text
papers:
  - "Can Language Models Build Molecules in Three Dimensions?"
  - "Fast Organic Crystal Structure Prediction with Unit Cell Flow Matching"
  - "Grand Canonical Generators"
  - "How Molecular Generative Models Organize Molecular Identity"
  - "Self-Referencing Embedded Strings (SELFIES): A 100% robust molecular string representation"
  - "Automatic chemical design using a data-driven continuous representation of molecules"
  - "Inverse molecular design using machine learning: Generative models for matter engineering"
---

![AI and machine learning for chemistry](/images/research/ai.webp)

We develop machine-learning methods that represent molecules and materials, predict their properties and propose new ones. The aim is to shorten the path from a target property to a molecule or material that can be made and tested.

**Representing molecules.** A model can only learn what its representation can express. The group introduced automatic chemical design from a continuous representation of molecules, in which a neural network maps molecules to points in a space where optimization is possible. We then introduced SELFIES, a molecular string in which every string is a valid molecule, and Group SELFIES, which builds molecules from chemically meaningful fragments.

**Generating and optimizing.** We build methods that search chemical space for molecules with chosen properties: genetic algorithms guided by deep neural networks, the STONED algorithm for fast exploration without training, and Gryffin, a Bayesian optimizer for categorical variables informed by physical intuition. Current work includes generative models for molecules and crystals, language models that build molecules in three dimensions, flow matching for organic crystal structure prediction, and grand canonical generators.

**Learning physics and chemistry from data.** We train machine-learned interatomic potentials and study foundational potentials for molecules and materials, and we use statistical inference to recover chemical reaction networks from measurements.

These methods run inside our [self-driving laboratories](/basic-content-page/self-driving-lab) and [El Agente](https://elagente.ca/), where a model's proposal is made and measured.

###### [PUBLICATION LIST](/publications?area=ai-for-discovery-and-self-driving-labs)
