export interface WorkArea {
  title: string;
  description: string;
}

export const salesforceWork: WorkArea[] = [
  {
    title: 'Self-Evolving Knowledge Agents',
    description:
      'Designing feedback-driven, auto-learning agent systems that distill expensive multi-step reasoning and image understanding back into the knowledge layer, making subsequent retrieval passes faster and lower-cost.',
  },
  {
    title: 'Context Engineering & Memory Curation',
    description:
      'Building context assembly and memory curation pipelines that keep multi-step, tool-using enterprise agents grounded and accurate across complex workflows.',
  },
  {
    title: 'Low-Latency Retrieval',
    description:
      'Distributed ingestion, parsing, and hierarchical search pipelines grounding real-time AI systems.',
  },
  {
    title: 'LLM Gateways, Efficiency & Guardrails',
    description:
      'High-throughput model serving tuned for availability, tail latency, routing, and compute cost, paired with prompt-injection defense, auth-scoped data protection, and entity deduplication.',
  },
];

export interface PriorRole {
  company: string;
  title: string;
  period: string;
  location: string;
  description: string;
  tags?: string[];
  link?: { label: string; url: string };
}

export const priorRoles: PriorRole[] = [
  {
    company: 'Wadhwani AI × Google',
    title: 'Software Product Engineer (ML)',
    period: '2020 – 2021',
    location: 'Mumbai, India',
    description:
      'Focused on AI for social good, building ML platforms and automated CI/CD/CT pipelines (Kubeflow, Kale, Weights & Biases, Argo Workflows) used by data scientists and end users, supporting pesticide detection for farmers in India and infant incubation image processing and modeling.',
    tags: ['AI for Social Good', 'Computer Vision', 'MLOps'],
  },
  {
    company: 'Engati Chatbot Platforms',
    title: 'Data Scientist (Full-Time) · Prior Intern (6 mos, 2018)',
    period: '2019 – 2020',
    location: 'India',
    description:
      'Returned full-time after a 6-month internship in 2018. Built an automated NLP triage system for Jira that classified work items via topic modeling and entity detection, clustered duplicate bugs, surfaced new feature requests, routed issues to developers with related history, and escalated priority as duplicate requests accumulated.',
    tags: ['NLP', 'Topic Classification', 'Entity Detection'],
    link: {
      label: 'Blog: BERT for Sentiment Analysis of Chatbot Conversations (Coviam Engineering, 2019)',
      url: 'https://engati.medium.com/bert-for-sentiment-analysis-of-chatbot-conversations-fbfdc392d68a',
    },
  },
];

export const education = [
  {
    school: 'University of Massachusetts Amherst',
    degree: 'MS in Computer Science, Concentration in Data Science',
    meta: 'GPA 4.0 · 2021–2023',
  },
  {
    school: 'PDPM IIITDM Jabalpur',
    degree: 'B.Tech in Computer Science & Engineering',
    meta: "GPA 9.2 · University Topper · Chairperson's Gold Medal",
  },
];

export const focusLines = [
  {
    label: 'Distributed Systems & MLOps',
    text: 'Ray, Spark, Docker, Kubernetes, Argo Workflows, Kubeflow, CI/CD/CT, AWS',
  },
  {
    label: 'AI & Agentic Systems',
    text: 'Self-Evolving Agents, Context Engineering, Memory Curation, Multi-Agent Orchestration, Multimodal RAG & Image Understanding, BM25 Search, LLM Gateways, Evaluation & Explainability',
  },
  {
    label: 'Frameworks & Databases',
    text: 'PyTorch, TensorFlow, HuggingFace, spaCy, Milvus, Elasticsearch, Solr, PostgreSQL, Redis, MySQL, MongoDB',
  },
  {
    label: 'Languages & Security',
    text: 'Python, Java, C/C++, Flask, Spring Boot, OAuth 2.0 / JWT, PII Masking, Vault & Secrets',
  },
];
