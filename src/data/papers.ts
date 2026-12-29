export interface Paper {
  id: string;
  title: string;
  authors: string[];
  year: string;
  topic: string;
  venue: string;
  doi?: string;
  url?: string;
  pdfUrl?: string;
  summary: string;
  bibtex?: string;
  isEarlyWork?: boolean;
}

// Sorted in reverse chronological order (newest first), with archived 2019 undergrad work last.
export const papers: Paper[] = [
  {
    id: 'polarization-2022',
    title: 'A Simulation-Based Study of Polarization in Social Media',
    authors: ['Aman Singh Thakur', 'Ankita Makker', 'Gauri Chaware', 'Naveen Jafer Nizar'],
    year: 'Dec 2022',
    topic: 'Responsible AI',
    venue: 'Zenodo · Dec 2022',
    doi: '10.5281/zenodo.25519136',
    url: 'https://zenodo.org/records/25519136',
    pdfUrl:
      'https://zenodo.org/records/25519136/files/2022_Simulation_Based_Study_Social_Media_Polarization.pdf?download=1',
    summary:
      'Simulated news cascades across networks of varying homophily, showing how congruency-weighted influence amplifies echo chambers and accelerates partisan convergence.',
    bibtex: `@techreport{thakur2022polarization,
  author      = {Thakur, Aman Singh and Makker, Ankita and Chaware, Gauri and Nizar, Naveen Jafer},
  title       = {A Simulation-Based Study of Polarization in Social Media},
  institution = {University of Massachusetts Amherst},
  year        = {2022},
  month       = dec,
  publisher   = {Zenodo},
  doi         = {10.5281/zenodo.25519136},
  url         = {https://doi.org/10.5281/zenodo.25519136}
}`,
  },
  {
    id: 'explainability-2022',
    title: 'Can You Explain Yourself? Systematic Evaluation of Explainability Methods in NLP',
    authors: ['Ankita Makker', 'Rishika Bharti', 'Rohan Acharya'],
    year: 'May 2022',
    topic: 'Explainability',
    venue: 'Zenodo · UMass CS 696DS',
    doi: '10.5281/zenodo.25516208',
    url: 'https://zenodo.org/records/25516208',
    pdfUrl:
      'https://zenodo.org/records/25516208/files/2022_Can_You_Explain_Yourself_NLP_Explainability.pdf?download=1',
    summary:
      'Comparative study of LIME and gradient attribution via perturbation tests and synthetic tasks with ground-truth token relevance.',
    bibtex: `@techreport{makker2022explainability,
  author      = {Makker, Ankita and Bharti, Rishika and Acharya, Rohan},
  title       = {Can You Explain Yourself? Systematic Evaluation of Explainability Methods in {NLP}},
  institution = {University of Massachusetts Amherst},
  year        = {2022},
  month       = may,
  publisher   = {Zenodo},
  doi         = {10.5281/zenodo.25516208},
  url         = {https://doi.org/10.5281/zenodo.25516208}
}`,
  },
  {
    id: 'alex-2022',
    title: 'AlEx: Algo Explanator',
    authors: ['Ankita Makker', 'Hitesh Golchha', 'Manraj Chalokia', 'Vatsal Batra'],
    year: 'May 2022',
    topic: 'Code Intelligence',
    venue: 'Zenodo · UMass CS 685',
    doi: '10.5281/zenodo.25516278',
    url: 'https://zenodo.org/records/25516278',
    pdfUrl:
      'https://zenodo.org/records/25516278/files/2022_AlEx_Algo_Explanator.pdf?download=1',
    summary:
      'Fine-tuned CodeT5 models to generate intuitive explanations for interview algorithms across Python, C++, and Java (up to 8.105 BLEU vs. 1.079 baseline).',
    bibtex: `@techreport{makker2022alex,
  author      = {Makker, Ankita and Golchha, Hitesh and Chalokia, Manraj and Batra, Vatsal},
  title       = {{AlEx}: Algo Explanator},
  institution = {University of Massachusetts Amherst},
  year        = {2022},
  month       = may,
  publisher   = {Zenodo},
  doi         = {10.5281/zenodo.25516278},
  url         = {https://doi.org/10.5281/zenodo.25516278}
}`,
  },
  {
    id: 'goodlistener-2022',
    title: 'GoodListener: Modeling Emotional Relationship in Multi-Turn Conversations',
    authors: ['Ankita Makker'],
    year: 'May 2022',
    topic: 'Conversational AI',
    venue: 'Zenodo · UMass CS 692F',
    doi: '10.5281/zenodo.25516317',
    url: 'https://zenodo.org/records/25516317',
    pdfUrl:
      'https://zenodo.org/records/25516317/files/2022_GoodListener_Emotional_Multi_Turn_Conversations.pdf?download=1',
    summary:
      'Emotion-conditioned T5 dialogue modeling across multiple turns, raising human-rated empathy from 2.23 to 3.30 and winning 73% of evaluations.',
    bibtex: `@techreport{makker2022goodlistener,
  author      = {Makker, Ankita},
  title       = {{GoodListener}: Modeling Emotional Relationship in Multi-Turn Conversations},
  institution = {University of Massachusetts Amherst},
  year        = {2022},
  month       = may,
  publisher   = {Zenodo},
  doi         = {10.5281/zenodo.25516317},
  url         = {https://doi.org/10.5281/zenodo.25516317}
}`,
  },
  {
    id: 'span-reranking-2021',
    title: 'Span-Based Inter-Passage Similarities for Re-Ranking',
    authors: ['Ankita Makker'],
    year: 'Dec 2021',
    topic: 'Retrieval & Ranking',
    venue: 'Zenodo · UMass CS 646',
    doi: '10.5281/zenodo.25516409',
    url: 'https://zenodo.org/records/25516409',
    pdfUrl:
      'https://zenodo.org/records/25516409/files/2021_Span_Based_Inter_Passage_Reranking.pdf?download=1',
    summary:
      'Combined dual-encoder neural re-ranking with inter-span similarity over BM25 candidates on the TREC Deep Learning Track.',
    bibtex: `@techreport{makker2021spanrerank,
  author      = {Makker, Ankita},
  title       = {Span-Based Inter-Passage Similarities for Re-Ranking},
  institution = {University of Massachusetts Amherst},
  year        = {2021},
  month       = dec,
  publisher   = {Zenodo},
  doi         = {10.5281/zenodo.25516409},
  url         = {https://doi.org/10.5281/zenodo.25516409}
}`,
  },
  {
    id: 'wit-retrieval-2021',
    title: 'Image-Text Retrieval on WIT',
    authors: ['Siddhant Shingi', 'Ankita Makker'],
    year: 'Dec 2021',
    topic: 'Multimodal',
    venue: 'Zenodo · UMass CS 682',
    doi: '10.5281/zenodo.25516335',
    url: 'https://zenodo.org/records/25516335',
    pdfUrl:
      'https://zenodo.org/records/25516335/files/2021_Image_Text_Retrieval_on_WIT.pdf?download=1',
    summary:
      'Evaluated joint-space EfficientNet + XLM-Roberta encoders and Inter-Modal Fusion Networks across 68k Wikipedia image-text pairs.',
    bibtex: `@techreport{shingi2021wit,
  author      = {Shingi, Siddhant and Makker, Ankita},
  title       = {Image-Text Retrieval on {WIT}},
  institution = {University of Massachusetts Amherst},
  year        = {2021},
  month       = dec,
  publisher   = {Zenodo},
  doi         = {10.5281/zenodo.25516335},
  url         = {https://doi.org/10.5281/zenodo.25516335}
}`,
  },
  {
    id: 'nl2sql-2019',
    title: 'Natural language to SQL',
    authors: ['Ankita Makker', 'Gaurav Nayak'],
    year: '2019',
    topic: 'Early Work',
    venue: 'IJARIIT · Vol. 5, Issue 3',
    url: 'https://www.semanticscholar.org/paper/Natural-language-to-SQL-Makker-Nayak/440cf3dbb6d8da49d2b4715d26bbd39e9c453854',
    pdfUrl: 'https://www.ijariit.com/manuscripts/v5i3/V5I3-1525.pdf',
    summary:
      'Pre-LLM Text-to-SQL system using named entity recognition, semantic similarity, and dependency graphs for negation handling.',
    bibtex: `@article{makker2019nl2sql,
  author  = {Makker, Ankita and Nayak, Gaurav},
  title   = {Natural language to {SQL}},
  journal = {IJARIIT},
  volume  = {5},
  number  = {3},
  year    = {2019}
}`,
    isEarlyWork: true,
  },
];
