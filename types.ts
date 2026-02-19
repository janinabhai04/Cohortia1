
export type Niche = 'Microbiology' | 'Biochemistry' | 'Biophysics' | 'Molecular Biology' | 'Developmental Biology' | 'Genetics' | 'Ecological Sciences' | 'Neuroscience';

export interface User {
  orcid: string;
  name: string;
  email: string;
  instEmail?: string;
  password?: string;
  credits: number;
  hoursSaved: number;
}

export interface Comment {
  id: string;
  author: string;
  authorName: string;
  text: string;
  time: number;
  isSolution: boolean;
}

export interface Protocol {
  id: string;
  subject: string;
  niche: Niche;
  organism: string;
  cellLine: string;
  level: number;
  body: string;
  author: string;
  authorName: string;
  date: number;
  status: 'Failed' | 'Resolved' | 'Flagged';
  comments: Comment[];
  reports: string[]; 
  attachmentName: string;
  attachmentData: string; 
  isGhost: boolean;
  isBounty?: boolean;
  bountyReward?: string;
  bountyIncentive?: string;
}

export enum AppView {
  DASHBOARD = 'dashboard',
  LEDGER = 'ledger',
  VAULT = 'vault',
  RANKINGS = 'rankings',
  BOUNTIES = 'bounties',
  CREATE_LOG = 'create_log',
  CREATE_BOUNTY = 'create_bounty',
  DETAIL = 'detail'
}
