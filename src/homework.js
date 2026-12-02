import {downloadMarkedHomeworkPdf} from './marked-report.js';

export const HOMEWORK_SECTIONS = [
  {
    id: 'homework-core',
    label: 'Shared SL + HL core',
    marks: 40,
    questions: [
      {
        id: 'hw-genome-ratio', type: 'number', marks: 1,
        prompt: '1(a) Calculate the human-to-yeast 1C genome-size ratio. Give 3 significant figures.',
        fields: [{label: 'Human ÷ yeast (×)', answer: 266.7, tolerance: 0.2, marks: 1}],
        dataTable: {caption: 'Genome-size and reported gene-count data', headers: ['Organism', 'Organisation', '1C genome size (Mbp)', 'Reported protein-coding genes'], rows: [['*Saccharomyces cerevisiae*', 'Budding yeast', '12', '6,021'], ['*Arabidopsis thaliana*', 'Thale cress', '135', '27,549'], ['*Drosophila melanogaster*', 'Fruit fly', '140', '13,986'], ['*Homo sapiens*', 'Human', '3,200', '19,890'], ['*Paris japonica*', 'Japanese canopy plant', '149,000', 'Not reported'], ['*Amoeba proteus*', 'Amoeba', '290,000', 'Not reported']]},
        figure: {src: 'assets/homework/genome-plant.jpg', alt: 'Flowering plant photograph shown with the genome-size dataset', caption: 'Plant photograph accompanying the dataset. Use the tabulated values for quantitative comparisons.'},
        explanation: '3,200 ÷ 12 = 266.7, so the human haploid genome is about 267 times the yeast value.',
      },
      {
        id: 'hw-gene-percentage', type: 'number', marks: 2,
        prompt: '1(b) By what percentage is the Arabidopsis gene count greater than the human count? Use the human count as the denominator.',
        fields: [{label: 'Percentage increase (%)', answer: 38.5, tolerance: 0.2, marks: 2}],
        explanation: '[(27,549 − 19,890) ÷ 19,890] × 100 = 38.5%. The denominator is the human gene count.',
      },
      {
        id: 'hw-genome-plot', type: 'plot', marks: 4,
        prompt: '1(c) Place the four reported organisms on the supplied log-x / linear-y graph. Click once for each organism in the listed order; place its point as accurately as you can.',
        figure: {src: 'assets/homework/genome-size-plot-template.jpg', alt: 'Blank graph with logarithmic 1C genome-size x-axis and linear protein-coding gene-count y-axis', caption: 'Use the log x-axis for genome size (Mbp) and the linear y-axis for reported protein-coding genes.'},
        dataTable: {caption: 'Organism data to plot', headers: ['Organism', '1C genome size (Mbp)', 'Reported protein-coding genes'], rows: [['Budding yeast', '12', '6,021'], ['Arabidopsis', '135', '27,549'], ['Fruit fly', '140', '13,986'], ['Human', '3,200', '19,890']]},
        graph: {
          bounds: {left: 0.075, right: 0.969, top: 0.059, bottom: 0.914},
          x: {min: 10, max: 10000, scale: 'log'}, y: {min: 0, max: 30000, scale: 'linear'},
          toleranceX: 0.035, toleranceY: 0.045,
          points: [
            {label: 'Budding yeast', x: 12, y: 6021},
            {label: 'Arabidopsis', x: 135, y: 27549},
            {label: 'Fruit fly', x: 140, y: 13986},
            {label: 'Human', x: 3200, y: 19890},
          ],
        },
        explanation: 'Expected points: yeast (12, 6,021); Arabidopsis (135, 27,549); Drosophila (140, 13,986); human (3,200, 19,890). The two plant/fly x-values are close on the logarithmic scale.',
      },
      {
        id: 'hw-complexity-evaluate', type: 'criteria', marks: 4,
        prompt: '1(d) Select the four evidence-based statements that belong in a strong evaluation of “a larger genome indicates a more complex organism.”',
        options: [
          {text: 'The general claim is not supported by these data.', correct: true},
          {text: 'Arabidopsis has a much smaller genome than humans but about 38.5% more reported genes in these snapshots.', correct: true},
          {text: 'Genome size can include repeats, introns and transposable elements, so DNA amount is not a direct measure of complexity.', correct: true},
          {text: 'Drosophila and Arabidopsis have similar genome sizes but different reported gene counts.', correct: true},
          {text: 'Humans are 23.7 times more complex because their genome is 23.7 times larger.', correct: false},
          {text: 'The values prove that gene-count annotations never change between releases.', correct: false},
        ],
        explanation: 'The comparison rejects a simple genome-size rule. A strong answer uses numerical contrasts and qualifies the dataset: genome size includes non-coding/repeated DNA, and gene counts are release-specific.',
      },
      {
        id: 'hw-not-reported', type: 'choice', marks: 1,
        prompt: '1(e) A gene count is marked “not reported.” Which interpretation is scientifically justified?',
        options: [
          {text: 'The organism has zero protein-coding genes.', correct: false},
          {text: 'No supported count is supplied here; it is not evidence of zero, and genome size cannot supply the missing count.', correct: true},
          {text: 'Estimate the count by multiplying genome size by the human gene density.', correct: false},
        ],
        explanation: '“Not reported” means that this source does not provide a supported value. It must not be changed to zero or estimated from DNA amount.',
      },
      {
        id: 'hw-sequencing-plot', type: 'plot', marks: 4,
        prompt: '2(a) Plot the four sequencing-cost estimates on the supplied graph. Place points in date order; the site connects consecutive points automatically to show the required line.',
        figure: {src: 'assets/homework/sequencing-cost-plot-template.jpg', alt: 'Blank graph with year x-axis and logarithmic estimated cost-per-genome y-axis', caption: 'The y-axis is logarithmic; points are joined in chronological order after placement.'},
        dataTable: {caption: 'Sequencing-cost estimates to plot', headers: ['Date', 'Platform period', 'Estimated cost per genome (US$)'], rows: [['2001-09-30', 'Sanger', '$95,263,071.92'], ['2007-10-31', 'Sanger', '$7,147,571.39'], ['2008-01-31', 'Second generation', '$3,063,819.99'], ['2022-05-31', 'Second generation', '$524.62']]},
        graph: {
          bounds: {left: 0.134, right: 0.991, top: 0.059, bottom: 0.902},
          x: {min: 2001, max: 2022, scale: 'linear'}, y: {min: 100, max: 100000000, scale: 'log'},
          toleranceX: 0.04, toleranceY: 0.055,
          connectPoints: true,
          points: [
            {label: 'Sep 2001', x: 2001.75, y: 95263071.92},
            {label: 'Oct 2007', x: 2007.83, y: 7147571.39},
            {label: 'Jan 2008', x: 2008.08, y: 3063819.99},
            {label: 'May 2022', x: 2022.42, y: 524.62},
          ],
        },
        explanation: 'Place the observations in date order. The four estimates are approximately $95.3 million, $7.15 million, $3.06 million and $525; the vertical axis is logarithmic.',
      },
      {
        id: 'hw-cost-calculations', type: 'number', marks: 3,
        prompt: '2(b) From September 2001 to May 2022, calculate the fold decrease and percentage reduction.',
        fields: [
          {label: 'Fold decrease (to 2 significant figures)', answer: 181583.3, tolerance: 5000, marks: 2},
          {label: 'Percentage reduction (%)', answer: 99.99945, tolerance: 0.002, marks: 1},
        ],
        explanation: '95,263,071.92 ÷ 524.62468 ≈ 1.8 × 10⁵-fold. Percentage reduction = [(95,263,071.92 − 524.62468) ÷ 95,263,071.92] × 100 ≈ 99.999%.',
      },
      {
        id: 'hw-cost-transition', type: 'criteria', marks: 2,
        prompt: '2(c) Select the two statements that interpret the change around January 2008 carefully.',
        options: [
          {text: 'The estimated cost falls sharply around the reported shift from Sanger-based to second-generation sequencing.', correct: true},
          {text: 'The timing is consistent with a technology-related contribution, but timing alone does not prove that technology caused every cost change.', correct: true},
          {text: 'The plotted association proves that platform change was the only cause of the entire decline.', correct: false},
          {text: 'There was no meaningful change in the estimates near 2008.', correct: false},
        ],
        explanation: 'The timing supports an association with the platform transition, but workflow, scale and accounting can also affect reported estimates.',
      },
      {
        id: 'hw-cost-limitations', type: 'criteria', marks: 2,
        prompt: '2(d) Select two valid reasons not to treat these values as an all-in price for every sequencing project.',
        options: [
          {text: 'The estimate models a 3,000 Mb human-sized genome and uses platform-specific coverage assumptions.', correct: true},
          {text: 'Post-2008 estimates reflect re-sequencing against a reference; downstream analysis and other non-production costs are excluded.', correct: true},
          {text: 'The benchmark is a guaranteed retail price for every species and laboratory.', correct: false},
          {text: 'All platforms use identical coverage and accounting assumptions.', correct: false},
        ],
        explanation: 'The benchmark has a defined genome size, changing coverage assumptions, a reference-based resequencing context after 2008 and excluded downstream costs.',
      },
      {
        id: 'hw-sequencing-application', type: 'choice', marks: 1,
        prompt: '2(e) Which is an application made more feasible by lower sequencing costs?',
        options: [
          {text: 'Comparative genomics and phylogenomics', correct: true},
          {text: 'Directly measuring an organism’s body mass from its genome length', correct: false},
          {text: 'Guaranteeing a medical outcome for every patient', correct: false},
        ],
        explanation: 'Examples include comparative genomics/phylogenomics, pathogen outbreak tracing, evolutionary research and potential precision medicine.',
      },
      {
        id: 'hw-fusion-hypothesis', type: 'choice', marks: 2,
        prompt: '3(a) Which statement gives the chromosome-2 fusion hypothesis and one specific prediction?',
        dataTable: {caption: 'Chromosome-2 observations', headers: ['Observation', 'Location / pattern'], rows: [['Corresponding banding regions', 'Chimpanzee chromosomes 12 and 13 align in order along human chromosome 2.'], ['Internal telomeric repeats', 'Inverted telomere-like repeats occur at human 2q13.'], ['Centromere evidence', 'Human chromosome 2 has one active centromere and a vestigial centromere remnant at 2q21.']]},
        figure: {src: 'assets/homework/chromosome-2-fusion.png', alt: 'Diagram showing chimpanzee chromosomes 12 and 13 and the predicted fusion structure in human chromosome 2', caption: 'Use the positions of banding, internal telomere repeats and the inactive centromere remnant to test the hypothesis.'},
        options: [
          {text: 'Human chromosome 2 arose by end-to-end fusion of two ancestral chromosomes; matching band order or internal telomeric repeats are predicted.', correct: true},
          {text: 'Human chromosome 2 formed by loss of all telomeres; no internal repeat sequence is predicted.', correct: false},
          {text: 'Chromosome count alone specifies the exact rearrangement mechanism.', correct: false},
        ],
        explanation: 'The hypothesis proposes fusion in the human lineage of chromosomes corresponding to chimpanzee chromosomes 12 and 13. It predicts specific structural evidence, including internal telomeric repeats.',
      },
      {
        id: 'hw-fusion-evidence', type: 'match', marks: 3,
        prompt: '3(b) Match each observation to how it supports the fusion hypothesis.',
        pairs: [
          {term: 'Matching G-band order', answer: 'Two ancestral chromosome patterns align in order along human chromosome 2.'},
          {term: 'Internal telomeric repeats at 2q13', answer: 'Telomere-like sequences occur internally where chromosome ends could have joined.'},
          {term: 'Vestigial centromere at 2q21', answer: 'A remnant is consistent with one ancestral centromere becoming inactive after fusion.'},
        ],
        explanation: 'The combined observations occur at predicted positions and provide convergent structural evidence for an ancestral end-to-end fusion.',
      },
      {
        id: 'hw-fusion-evaluation', type: 'criteria', marks: 2,
        prompt: '3(c) Select both scientifically cautious evaluations.',
        options: [
          {text: 'Chromosome count is consistent with fusion, but count alone does not identify the mechanism; other rearrangements can change chromosome number.', correct: true},
          {text: 'The combined position-specific observations provide strong evidence, but scientific hypotheses remain testable and revisable.', correct: true},
          {text: 'Different chromosome counts prove the precise fusion mechanism beyond any further testing.', correct: false},
        ],
        explanation: 'A chromosome-count difference is a clue, not a mechanism. Several independent observations at predicted positions provide stronger support while remaining open to testing.',
      },
      {
        id: 'hw-karyogram', type: 'criteria', marks: 2,
        prompt: '3(d) Select the two essential parts of preparing and arranging a karyogram.',
        options: [
          {text: 'Prepare and photograph a clear mitotic metaphase spread with condensed, non-overlapping chromosomes; stain to reveal bands.', correct: true},
          {text: 'Pair homologues by length, centromere position and banding pattern.', correct: true},
          {text: 'Arrange chromosomes only by colour, without comparing shape or banding.', correct: false},
        ],
        explanation: 'A clear stained metaphase spread is imaged, then homologues are paired using multiple features, including length, centromere position and banding.',
      },
      {
        id: 'hw-binomial', type: 'choice', marks: 1,
        prompt: '4(a) Which pair correctly gives Romer’s tree frog’s full and abbreviated scientific names?',
        options: [
          {text: '*Liuixalus romeri*; *L. romeri*', correct: true},
          {text: '*liuixalus Romeri*; *l. Romeri*', correct: false},
          {text: '*Liuixalus romeri*; *Liuixalus R.*', correct: false},
        ],
        explanation: 'The genus begins with a capital, the specific epithet is lowercase, and both are italicized. After first use, the genus can be abbreviated to its initial.',
      },
      {
        id: 'hw-biological-species', type: 'choice', marks: 2,
        prompt: '4(b) Which statement best expresses the biological species concept?',
        options: [
          {text: 'A species consists of natural populations that actually or potentially interbreed and produce viable, fertile offspring; reproductive isolation limits gene flow with other groups.', correct: true},
          {text: 'A species is any set of organisms that look identical in one photograph.', correct: false},
          {text: 'A species is determined only by having the same genome size.', correct: false},
        ],
        explanation: 'The criterion is interbreeding that produces viable, fertile offspring, with reproductive isolation limiting gene flow between groups.',
      },
      {
        id: 'hw-morphology', type: 'choice', marks: 1,
        prompt: '4(c) In one species, males and females naturally differ in appearance. Which term explains why morphology alone could mislead identification?',
        figure: {src: 'assets/homework/frog-specimen-b.jpg', alt: 'Romer’s tree frog photographed on a leaf', caption: 'A frog photograph illustrates visible morphology; age, sex, plasticity and convergent form can affect identification.'},
        options: [
          {text: 'Sexual dimorphism', correct: true},
          {text: 'Cryptic species', correct: false},
          {text: 'Polyploidy', correct: false},
        ],
        explanation: 'Sexual dimorphism means males and females of one species differ in form or appearance. Other morphology-related cautions include cryptic species, plasticity and convergence.',
      },
      {
        id: 'hw-speciation', type: 'choice', marks: 1,
        prompt: '4(d) Which sequence best describes how reduced gene flow can contribute to speciation?',
        options: [
          {text: 'A barrier reduces gene flow → differences accumulate across generations → reproductive isolation may evolve.', correct: true},
          {text: 'A single visible difference immediately prevents every future mating.', correct: false},
          {text: 'Gene flow increases → all populations become reproductively isolated.', correct: false},
        ],
        explanation: 'Reduced gene flow allows populations to diverge over generations; reproductive isolation may eventually arise.',
      },
      {
        id: 'hw-snp-reasoning', type: 'criteria', marks: 2,
        prompt: '4(e) A diploid chromatogram has overlapping G and A peaks at one site. Select both justified conclusions.',
        figure: {src: 'assets/homework/sanger-double-peak.png', alt: 'Sanger chromatogram with overlapping peaks at one sequence position', caption: 'A double peak can inform one sample’s genotype; population frequency needs population-level data.'},
        options: [
          {text: 'The sample may be heterozygous at that nucleotide site.', correct: true},
          {text: 'One chromatogram cannot establish that the variant reaches a population frequency of at least 1%.', correct: true},
          {text: 'The double peak proves the variant is present in at least 1% of the population.', correct: false},
        ],
        explanation: 'Overlapping peaks can be consistent with two alleles in one diploid sample. The ≥1% SNP convention is a population-frequency property and requires population data.',
      },
    ],
  },
  {
    id: 'homework-hl',
    label: 'HL-only extension',
    marks: 19,
    questions: [
      {
        id: 'hw-prokaryote-concepts', type: 'criteria', marks: 2,
        prompt: '5(a) Select both reasons that complicate species and ancestry models for prokaryotes.',
        options: [
          {text: 'A reproductive species concept is difficult to apply to organisms reproducing only by binary fission.', correct: true},
          {text: 'Horizontal gene transfer links lineages, so gene history need not form one strictly branching tree.', correct: true},
          {text: 'Prokaryotes have no DNA and cannot evolve.', correct: false},
        ],
        explanation: 'Asexual reproduction does not use interbreeding as the defining boundary, and horizontal transfer creates cross-links between lineages.',
      },
      {
        id: 'hw-mule-chromosomes', type: 'number', marks: 1,
        prompt: '5(b)(i) A horse gamete contributes 32 chromosomes and a donkey gamete contributes 31. How many chromosomes does the mule receive?',
        figure: {src: 'assets/homework/mule-photo.png', alt: 'Mule photographed outdoors', caption: 'Horse and donkey gametes contribute different chromosome numbers to the hybrid.'},
        fields: [{label: 'Mule chromosome number', answer: 63, tolerance: 0, marks: 1}],
        explanation: '32 + 31 = 63 chromosomes in the mule.',
      },
      {
        id: 'hw-mule-meiosis', type: 'criteria', marks: 2,
        prompt: '5(b)(ii) Select the two best explanations for reduced mule fertility.',
        options: [
          {text: 'Mismatched chromosome sets do not form stable homologous pairs during meiosis.', correct: true},
          {text: 'Disrupted pairing and segregation reduce the chance of balanced, viable gametes.', correct: true},
          {text: 'An odd chromosome count always prevents mitosis in every organism.', correct: false},
        ],
        explanation: 'Mismatched chromosomes can disrupt synapsis and segregation in meiosis, reducing balanced gamete production; odd number alone is not a complete mechanism.',
      },
      {
        id: 'hw-dichotomous-key', type: 'match', marks: 4,
        prompt: '6(a) Use observable features to identify the two frog species. Match each clue to the species that fits it.',
        dataTable: {caption: 'Observable traits provided for the two species', headers: ['Species', 'Observable traits'], rows: [['*Liuixalus romeri*', 'Dark X-shaped dorsal mark; adult snout–vent length below 2.5 cm; disc-shaped toe pads.'], ['*Amolops hongkongensis*', 'Granular olive skin; adults exceed 4 cm; tadpoles have an abdominal suction disc.']]},
        figures: [
          {src: 'assets/homework/frog-specimen-a.jpg', alt: 'Romer’s tree frog photographed on a leaf', caption: 'Romer’s tree frog'},
          {src: 'assets/homework/amolops-specimen.jpg', alt: 'Hong Kong cascade frog photographed on rocky ground', caption: 'Hong Kong cascade frog'},
        ],
        pairs: [
          {term: 'Dark X-shaped dorsal mark; adult below 2.5 cm', answer: '*Liuixalus romeri*'},
          {term: 'Disc-shaped toe pads', answer: '*Liuixalus romeri*'},
          {term: 'Granular olive skin; adult above 4 cm', answer: '*Amolops hongkongensis*'},
          {term: 'Tadpole with an abdominal suction disc', answer: '*Amolops hongkongensis*'},
        ],
        explanation: 'A usable key uses paired, observable and contrasting traits. Each pair of clues here is associated with the diagnostic features provided for the two species.',
      },
      {
        id: 'hw-key-inconclusive', type: 'criteria', marks: 2,
        prompt: '6(b) A damaged juvenile does not fit the key and adult size cannot be measured. Select both appropriate next steps.',
        options: [
          {text: 'Report the identification as inconclusive; do not force a species name.', correct: true},
          {text: 'Seek reliable additional traits, another diagnostic method/reference, or revise and test the key.', correct: true},
          {text: 'Guess the species from location alone and report it as certain.', correct: false},
        ],
        explanation: 'Report “inconclusive” when traits do not support an identification. Add reliable juvenile traits, consult another reference or improve and test the key.',
      },
      {
        id: 'hw-edna-ratio', type: 'number', marks: 2,
        prompt: '7(a) In the mock-community table, herring mtDNA is 27.36% and Chinook salmon mtDNA is 0.50%. How many times greater is the herring proportion?',
        dataTable: {caption: 'Mock-community template proportions', headers: ['Species', 'Proportion from gDNA', 'Proportion from mtDNA'], rows: [['*Clupea pallasii* (herring)', '7.56%', '27.36%'], ['*Oncorhynchus tshawytscha* (Chinook salmon)', '7.56%', '0.50%']]},
        fields: [{label: 'Ratio (×)', answer: 54.72, tolerance: 0.08, marks: 2}],
        explanation: '27.36% ÷ 0.50% = 54.72, or about 54.7 times. These are template proportions, not field abundance estimates.',
      },
      {
        id: 'hw-edna-template-interpretation', type: 'criteria', marks: 2,
        prompt: '7(b) Both species have 7.56% gDNA, but their mtDNA proportions differ. Select both supported interpretations.',
        options: [
          {text: 'Marker-template representation can differ from total genomic-DNA representation.', correct: true},
          {text: 'The table cannot be used to estimate field population abundance.', correct: true},
          {text: 'Identical gDNA percentages guarantee identical barcode read proportions in every survey.', correct: false},
        ],
        explanation: 'Mitochondrial and genomic template proportions can differ. The mock-community table is not a set of field sequence reads and cannot estimate field abundance.',
      },
      {
        id: 'hw-edna-evidence', type: 'criteria', marks: 4,
        prompt: '7(c) A validated barcode matches the Indo-Pacific humpback dolphin in a Hong Kong water sample. Select the four best evidence-based statements.',
        figure: {src: 'assets/homework/dolphin-photo.jpg', alt: 'Indo-Pacific humpback dolphin photograph included in the supplied worksheet', caption: 'An eDNA barcode can support detection without direct observation of an animal.'},
        options: [
          {text: 'Dolphin DNA was present in or near the sampled water.', correct: true},
          {text: 'The result does not pinpoint the animal’s exact location because DNA can move or persist after shedding.', correct: true},
          {text: 'The result alone does not establish the number of dolphins or their abundance.', correct: true},
          {text: 'A useful validation step is a negative control, positive control, replicate sample, reference check or independent marker.', correct: true},
          {text: 'The match proves a dolphin was physically at the exact collection point at that moment.', correct: false},
          {text: 'The number of barcode reads directly gives the population size.', correct: false},
        ],
        explanation: 'A validated match supports presence of the DNA in or near the sample. Transport, degradation, shedding, primer bias and reference limits prevent direct inference of exact location or abundance; controls and replication help validate the result.',
      },
    ],
  },
];

export const HOMEWORK_TOTAL = HOMEWORK_SECTIONS.reduce((sum, section) => sum + section.marks, 0);

export function scoreHomeworkQuestion(question, response) {
  if (question.type === 'choice') {
    return question.options[response.selected?.[0]]?.correct ? question.marks : 0;
  }
  if (question.type === 'criteria') {
    const selected = response.selected ?? [];
    const earned = selected.reduce((sum, index) => sum + (question.options[index]?.correct ? 1 : -1), 0);
    return Math.max(0, Math.min(question.marks, earned));
  }
  if (question.type === 'match') {
    return question.pairs.reduce((sum, pair, index) => sum + (response.values?.[index] === pair.answer ? 1 : 0), 0);
  }
  if (question.type === 'number') {
    return question.fields.reduce((sum, field, index) => {
      const value = parseHomeworkNumber(response.values?.[index]);
      return sum + (Number.isFinite(value) && Math.abs(value - field.answer) <= field.tolerance ? field.marks : 0);
    }, 0);
  }
  if (question.type === 'plot') {
    return question.graph.points.reduce((sum, point, index) => {
      const placed = response.points?.[index];
      if (!placed) return sum;
      const expected = graphPoint(question.graph, point);
      return sum + (Math.abs(placed.x - expected.x) <= question.graph.toleranceX && Math.abs(placed.y - expected.y) <= question.graph.toleranceY ? 1 : 0);
    }, 0);
  }
  return 0;
}

export function parseHomeworkNumber(value) {
  const normalized = String(value ?? '').replace(/[,$%\s]/g, '').replace(/[×x]/g, '');
  return normalized.trim() === '' ? Number.NaN : Number(normalized);
}

function fraction(value, axis) {
  if (axis.scale === 'log') return (Math.log10(value) - Math.log10(axis.min)) / (Math.log10(axis.max) - Math.log10(axis.min));
  return (value - axis.min) / (axis.max - axis.min);
}

export function graphPoint(graph, point) {
  const b = graph.bounds;
  return {
    x: b.left + fraction(point.x, graph.x) * (b.right - b.left),
    y: b.bottom - fraction(point.y, graph.y) * (b.bottom - b.top),
  };
}

export function initHomework() {
  const dialog = document.querySelector('#homework-dialog');
  const launcher = document.querySelector('#homework-launcher');
  const closeButton = document.querySelector('#homework-close');
  const infoToggle = document.querySelector('#homework-info-toggle');
  const infoPanel = document.querySelector('#homework-dialog-info');
  const sectionsHost = document.querySelector('#homework-sections');
  const finishButton = document.querySelector('#homework-finish');
  const summary = document.querySelector('#homework-summary');
  const scoreLabel = document.querySelector('#homework-score');
  const scoreTotal = document.querySelector('#homework-score-total');
  const meter = document.querySelector('#homework-meter-fill');
  const progress = document.querySelector('#homework-progress');
  if (!dialog || !launcher || !closeButton || !infoToggle || !infoPanel || !sectionsHost) return;

  const responses = new Map();
  const awarded = new Map();
  scoreTotal.textContent = String(HOMEWORK_TOTAL);

  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  function addFormattedText(element, value) {
    const chunks = String(value).split(/\*([^*]+)\*/g);
    chunks.forEach((chunk, index) => {
      if (index % 2) element.append(create('em', '', chunk));
      else if (chunk) element.append(document.createTextNode(chunk));
    });
  }

  function addFigure(parent, figure) {
    const fig = create('figure', 'homework-figure');
    const image = create('img');
    image.src = figure.src;
    image.alt = figure.alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    const caption = create('figcaption', '', figure.caption);
    fig.append(image, caption);
    parent.append(fig);
  }

  function addDataTable(parent, data) {
    const region = create('div', 'homework-data-table-scroll');
    region.tabIndex = 0;
    region.setAttribute('role', 'region');
    region.setAttribute('aria-label', data.caption);
    const table = create('table', 'homework-data-table');
    const caption = create('caption', '', data.caption);
    const head = create('thead');
    const headRow = create('tr');
    data.headers.forEach(label => {
      const cell = create('th');
      addFormattedText(cell, label);
      headRow.append(cell);
    });
    head.append(headRow);
    const body = create('tbody');
    data.rows.forEach(row => {
      const tr = create('tr');
      row.forEach(value => {
        const cell = create('td');
        addFormattedText(cell, value);
        tr.append(cell);
      });
      body.append(tr);
    });
    table.append(caption, head, body);
    region.append(table);
    parent.append(region);
  }

  function refreshScore() {
    const totalAwarded = [...awarded.values()].reduce((sum, marks) => sum + marks, 0);
    const checked = awarded.size;
    scoreLabel.textContent = String(totalAwarded);
    meter.style.width = `${checked ? totalAwarded / HOMEWORK_TOTAL * 100 : 0}%`;
    progress.textContent = `${checked} of ${HOMEWORK_SECTIONS.flatMap(section => section.questions).length} responses checked`;
  }

  function createQuestion(question, index) {
    const article = create('article', 'homework-question');
    article.dataset.homeworkId = question.id;
    const head = create('div', 'homework-question-heading');
    const typeLabel = question.type === 'plot' ? 'DATA PLOT' : question.type === 'number' ? 'CALCULATION' : question.type === 'match' ? 'MATCHING' : question.type === 'criteria' ? 'SELECT ALL THAT APPLY' : 'CHOOSE ONE';
    const eyebrow = create('span', 'eyebrow', `${String(index + 1).padStart(2, '0')} · ${typeLabel}`);
    const marks = create('span', 'homework-marks', `${question.marks} ${question.marks === 1 ? 'mark' : 'marks'}`);
    head.append(eyebrow, marks);
    const prompt = create('h3', 'homework-prompt', question.prompt);
    article.append(head, prompt);
    if (question.dataTable) addDataTable(article, question.dataTable);
    if (question.figure && question.type !== 'plot') addFigure(article, question.figure);
    if (question.figures) {
      const figureRow = create('div', 'homework-figure-row');
      question.figures.forEach(figure => addFigure(figureRow, figure));
      article.append(figureRow);
    }

    const response = {};
    const controls = [];
    if (question.type === 'choice' || question.type === 'criteria') {
      response.selected = [];
      const group = create('fieldset', `homework-options ${question.type === 'criteria' ? 'is-multiple' : ''}`);
      const legend = create('legend', 'visually-hidden', question.type === 'criteria' ? 'Select all correct statements' : 'Select one answer');
      group.append(legend);
      question.options.forEach((option, optionIndex) => {
        const label = create('label', 'homework-option');
        const input = create('input');
        input.type = question.type === 'criteria' ? 'checkbox' : 'radio';
        input.name = question.id;
        input.value = String(optionIndex);
        input.addEventListener('change', () => {
          response.selected = question.type === 'criteria'
            ? [...group.querySelectorAll('input:checked')].map(item => Number(item.value))
            : [optionIndex];
        });
        const copy = create('span');
        addFormattedText(copy, option.text);
        label.append(input, copy);
        group.append(label);
        controls.push(input);
      });
      article.append(group);
    }
    if (question.type === 'match') {
      response.values = [];
      const wrap = create('div', 'homework-match-list');
      const answers = [...new Set(question.pairs.map(pair => pair.answer))];
      question.pairs.forEach((pair, pairIndex) => {
        const row = create('label', 'homework-match-row');
        const term = create('span', '', pair.term);
        const select = create('select');
        select.setAttribute('aria-label', `Match for ${pair.term}`);
        const placeholder = create('option', '', 'Choose a match…');
        placeholder.value = '';
        select.append(placeholder);
        answers.forEach(answer => {
          const option = create('option', '', answer.replaceAll('*', ''));
          option.value = answer;
          if (answer.startsWith('*')) option.textContent = answer.slice(1, answer.indexOf('*', 1)) + ' ' + answer.slice(answer.indexOf('*', 1) + 1);
          select.append(option);
        });
        select.addEventListener('change', () => { response.values[pairIndex] = select.value; });
        row.append(term, select);
        wrap.append(row);
        controls.push(select);
      });
      article.append(wrap);
    }
    if (question.type === 'number') {
      response.values = [];
      const wrap = create('div', 'homework-number-list');
      question.fields.forEach((field, fieldIndex) => {
        const label = create('label', 'homework-number-row');
        const text = create('span', '', field.label);
        const input = create('input');
        input.type = 'text';
        input.inputMode = 'decimal';
        input.autocomplete = 'off';
        input.setAttribute('aria-label', field.label);
        input.placeholder = 'Enter value';
        input.addEventListener('input', () => { response.values[fieldIndex] = input.value; });
        label.append(text, input);
        wrap.append(label);
        controls.push(input);
      });
      article.append(wrap);
    }
    if (question.type === 'plot') {
      response.points = [];
      const instructions = create('p', 'homework-plot-instructions', `Next point: ${question.graph.points[0].label}. Select a point on the graph; points are entered in the order listed.`);
      const stage = create('div', 'homework-plot-stage');
      const image = create('img', 'homework-plot-image');
      image.src = question.figure.src;
      image.alt = question.figure.alt;
      image.loading = 'lazy';
      const markerLayer = create('div', 'homework-plot-markers');
      markerLayer.setAttribute('aria-hidden', 'true');
      let connector = null;
      if (question.graph.connectPoints) {
        const svgNamespace = 'http://www.w3.org/2000/svg';
        const connectorSvg = document.createElementNS(svgNamespace, 'svg');
        connectorSvg.setAttribute('viewBox', '0 0 1 1');
        connectorSvg.setAttribute('preserveAspectRatio', 'none');
        connectorSvg.setAttribute('class', 'homework-plot-connector');
        connectorSvg.setAttribute('aria-hidden', 'true');
        connector = document.createElementNS(svgNamespace, 'polyline');
        connector.setAttribute('fill', 'none');
        connector.setAttribute('stroke', '#b86743');
        connector.setAttribute('stroke-width', '3');
        connector.setAttribute('stroke-linecap', 'round');
        connector.setAttribute('stroke-linejoin', 'round');
        connector.setAttribute('vector-effect', 'non-scaling-stroke');
        connectorSvg.append(connector);
        markerLayer.append(connectorSvg);
      }
      stage.append(image, markerLayer);
      stage.addEventListener('click', event => {
        if (event.target.closest('.homework-plot-marker')) return;
        if (response.points.length >= question.graph.points.length || responses.has(question.id)) return;
        const rect = image.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const b = question.graph.bounds;
        if (x < b.left || x > b.right || y < b.top || y > b.bottom) return;
        const pointIndex = response.points.length;
        response.points.push({x, y});
        if (connector) connector.setAttribute('points', response.points.map(point => `${point.x},${point.y}`).join(' '));
        const marker = create('span', 'homework-plot-marker', String(pointIndex + 1));
        marker.style.left = `${Math.min(98, Math.max(2, x * 100))}%`;
        marker.style.top = `${Math.min(98, Math.max(2, y * 100))}%`;
        marker.title = question.graph.points[pointIndex].label;
        markerLayer.append(marker);
        undo.disabled = false;
        const next = question.graph.points[response.points.length];
        instructions.textContent = next ? `Next point: ${next.label}. Select its position on the graph.` : 'All points placed. Check your plot to see your marks.';
      });
      const caption = create('p', 'homework-plot-caption', question.figure.caption);
      const undo = create('button', 'homework-plot-undo', 'Undo last point');
      undo.type = 'button';
      undo.disabled = true;
      undo.addEventListener('click', () => {
        if (!response.points.length || responses.has(question.id)) return;
        response.points.pop();
        markerLayer.lastElementChild?.remove();
        if (connector) connector.setAttribute('points', response.points.map(point => `${point.x},${point.y}`).join(' '));
        undo.disabled = response.points.length === 0;
        const next = question.graph.points[response.points.length];
        instructions.textContent = `Next point: ${next.label}. Select its position on the graph.`;
      });
      controls.push(undo);
      article.append(instructions, stage, undo, caption);
    }

    const controlsRow = create('div', 'homework-question-actions');
    const check = create('button', 'homework-check', 'Check response');
    check.type = 'button';
    check.addEventListener('click', () => {
      if (responses.has(question.id)) return;
      if (question.type === 'plot' && response.points.length !== question.graph.points.length) {
        article.querySelector('.homework-feedback').textContent = `Place all ${question.graph.points.length} points before checking.`;
        return;
      }
      if (question.type === 'match' && response.values.length !== question.pairs.length) {
        article.querySelector('.homework-feedback').textContent = 'Choose a match in every row before checking.';
        return;
      }
      if (question.type === 'choice' && response.selected.length !== 1) {
        article.querySelector('.homework-feedback').textContent = 'Choose one answer before checking.';
        return;
      }
      if (question.type === 'criteria' && response.selected.length === 0) {
        article.querySelector('.homework-feedback').textContent = 'Select the statements you consider correct before checking.';
        return;
      }
      if (question.type === 'number' && response.values.filter(value => String(value ?? '').trim()).length !== question.fields.length) {
        article.querySelector('.homework-feedback').textContent = 'Complete each calculation field before checking.';
        return;
      }
      const earned = scoreHomeworkQuestion(question, response);
      responses.set(question.id, {...response});
      awarded.set(question.id, earned);
      controls.forEach(control => { control.disabled = true; });
      check.disabled = true;
      check.textContent = 'Response checked';
      article.classList.add(earned === question.marks ? 'is-all-correct' : 'is-reviewed');
      const feedback = article.querySelector('.homework-feedback');
      feedback.textContent = `${earned === question.marks ? 'Correct.' : 'Checked.'} ${earned} / ${question.marks} marks. ${question.explanation}`;
      feedback.classList.add(earned === question.marks ? 'is-correct' : 'is-review');
      const marks = article.querySelector('.homework-marks');
      marks.textContent = `${earned} / ${question.marks} marks`;
      refreshScore();
    });
    controlsRow.append(check);
    const feedback = create('p', 'homework-feedback');
    feedback.setAttribute('aria-live', 'polite');
    article.append(controlsRow, feedback);
    return article;
  }

  function render() {
    sectionsHost.replaceChildren();
    HOMEWORK_SECTIONS.forEach(section => {
      const sectionEl = create('section', 'homework-section');
      sectionEl.setAttribute('aria-labelledby', `${section.id}-title`);
      const heading = create('div', 'homework-section-heading');
      const title = create('h2', '', section.label);
      title.id = `${section.id}-title`;
      heading.append(title, create('span', 'homework-section-marks', `${section.marks} marks`));
      sectionEl.append(heading);
      section.questions.forEach((question, index) => sectionEl.append(createQuestion(question, index)));
      sectionsHost.append(sectionEl);
    });
  }

  function reset() {
    responses.clear();
    awarded.clear();
    if (summary) {
      summary.hidden = true;
      summary.replaceChildren();
    }
    finishButton.disabled = false;
    render();
    refreshScore();
  }

  launcher.addEventListener('click', () => {
    if (!responses.size) reset();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  });
  infoToggle.addEventListener('click', () => {
    const expanded = infoPanel.hidden;
    infoPanel.hidden = !expanded;
    infoToggle.setAttribute('aria-expanded', String(expanded));
    infoToggle.setAttribute('aria-label', `${expanded ? 'Hide' : 'Show'} homework information`);
    infoToggle.querySelector('.homework-info-toggle-label').textContent = `${expanded ? 'Hide' : 'Show'} homework information`;
    infoToggle.querySelector('.homework-info-toggle-icon').textContent = expanded ? '－' : '＋';
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  finishButton?.addEventListener('click', () => {
    const earned = [...awarded.values()].reduce((sum, value) => sum + value, 0);
    const outstanding = HOMEWORK_SECTIONS.flatMap(section => section.questions).length - responses.size;
    summary.replaceChildren();
    const title = create('h3', '', 'Homework marked');
    const score = create('p', '', `${earned} / ${HOMEWORK_TOTAL} marks earned across the full assignment.`);
    const detail = create('p', '', outstanding ? `${outstanding} response${outstanding === 1 ? ' was' : 's were'} left unchecked and count as zero in this result.` : 'Every question was checked. Review the explanations above to revisit any missed criteria.');
    const restart = create('button', 'homework-restart', 'Start this homework again');
    restart.type = 'button';
    restart.addEventListener('click', () => {
      reset();
      document.querySelector('.homework-dialog-content').scrollTo({top: 0, behavior: 'smooth'});
    });
    const actions = create('div', 'homework-summary-actions');
    const download = create('button', 'homework-download', 'Download marked PDF');
    download.type = 'button';
    download.addEventListener('click', () => downloadMarkedHomeworkPdf({
      sections: HOMEWORK_SECTIONS,
      responses,
      awarded,
      total: HOMEWORK_TOTAL,
    }));
    actions.append(restart, download);
    summary.append(title, score, detail, actions);
    summary.hidden = false;
    finishButton.disabled = true;
    summary.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  });
  dialog.addEventListener('close', () => { launcher.focus({preventScroll: true}); });
  render();
  refreshScore();
}
