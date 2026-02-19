
export const NICHES = [
  'Microbiology', 'Biochemistry', 'Biophysics', 
  'Molecular Biology', 'Developmental Biology', 
  'Genetics', 'Ecological Sciences', 'Neuroscience'
] as const;

export const LEVEL_MAP = {
  1: { credits: 5, hours: 2 },
  2: { credits: 15, hours: 8 },
  3: { credits: 40, hours: 24 },
  4: { credits: 80, hours: 60 },
  5: { credits: 150, hours: 150 }
} as const;

export const BOUNTIES = [
  {
    id: 'b1',
    title: 'Optimizing PCR from Humic Soil',
    description: 'Seeking a protocol to remove PCR inhibitors without 3-step column purification. Needs to work for high-clay content.',
    reward: '500 CRD',
    incentive: 'Recommendation Letter (Level 5)',
    type: 'Incentivized'
  },
  {
    id: 'b2',
    title: 'Recipe Swap: Chemically Defined Media for S. coelicolor',
    description: 'Need a recipe that ensures consistent secondary metabolite production without using yeast extract.',
    reward: '150 CRD',
    incentive: 'Coffee Card (Global)',
    type: 'Standard'
  }
];
