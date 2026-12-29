export interface Milestone {
  year: string;
  label: string;
  place: string;
  note: string;
  isCurrent?: boolean;
  isMinor?: boolean;
  isHighlighted?: boolean;
}

export const milestones: Milestone[] = [
  {
    year: '2018',
    label: 'DS Intern (6 mo)',
    place: 'Engati',
    note: 'Chatbot platforms & NLP',
    isMinor: true,
  },
  {
    year: '2019',
    label: 'Early AI Paper',
    place: 'IIITDM Jabalpur',
    note: 'Gold Medal (9.2) · Text-to-SQL',
  },
  {
    year: '2019–20',
    label: 'Data Scientist',
    place: 'Engati',
    note: 'NLP Jira triage & routing',
  },
  {
    year: '2020–21',
    label: 'AI for Social Good',
    place: 'Wadhwani AI × Google',
    note: 'Agri & infant care ML',
    isHighlighted: true,
  },
  {
    year: '2021–23',
    label: 'Grad Research',
    place: 'UMass Amherst',
    note: 'MS CS (4.0) · 6 Zenodo papers',
  },
  {
    year: '2022–25',
    label: 'Intern → MTS',
    place: 'Salesforce',
    note: 'Gateways & trust guardrails',
  },
  {
    year: '2025–Now',
    label: 'SMTS',
    place: 'Salesforce',
    note: 'Self-evolving agents & context',
    isCurrent: true,
  },
];
