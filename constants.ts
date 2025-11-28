import { RiskItem, RiskRating, RiskRegister } from './types';

export const RISK_MATRIX_COLORS: Record<string, string> = {
  [RiskRating.LOW]: 'bg-green-500',
  [RiskRating.MODERATE]: 'bg-yellow-400',
  [RiskRating.HIGH]: 'bg-orange-500',
  [RiskRating.EXTREME]: 'bg-red-600',
};

// 5x5 Matrix Logic
// Rows: Likelihood (5=Almost Certain, 1=Rare)
// Cols: Consequence (1=Insignificant, 5=Extreme)
export const MATRIX_DEFINITIONS: Record<number, Record<number, RiskRating>> = {
  5: { 1: RiskRating.MODERATE, 2: RiskRating.HIGH, 3: RiskRating.EXTREME, 4: RiskRating.EXTREME, 5: RiskRating.EXTREME },
  4: { 1: RiskRating.MODERATE, 2: RiskRating.MODERATE, 3: RiskRating.HIGH, 4: RiskRating.EXTREME, 5: RiskRating.EXTREME },
  3: { 1: RiskRating.LOW, 2: RiskRating.MODERATE, 3: RiskRating.HIGH, 4: RiskRating.EXTREME, 5: RiskRating.EXTREME },
  2: { 1: RiskRating.LOW, 2: RiskRating.LOW, 3: RiskRating.MODERATE, 4: RiskRating.HIGH, 5: RiskRating.EXTREME },
  1: { 1: RiskRating.LOW, 2: RiskRating.LOW, 3: RiskRating.MODERATE, 4: RiskRating.HIGH, 5: RiskRating.HIGH },
};

export const LIKELIHOOD_LABELS = {
  5: 'Almost Certain',
  4: 'Likely',
  3: 'Possible',
  2: 'Unlikely',
  1: 'Rare'
};

export const CONSEQUENCE_LABELS = {
  1: 'Insignificant',
  2: 'Minor',
  3: 'Moderate',
  4: 'Major',
  5: 'Extreme'
};

const MOCK_RISKS_1: RiskItem[] = [
  {
    id: "R-01",
    name: "System Inadequacy",
    description: "Legacy systems across VBA leads to inefficient processes.",
    causes: "Functionality limitations, lack of investment.",
    consequences: "Failure to deliver legislative obligations.",
    controls: "Manual standard operating procedures.",
    treatments: "Look into ways to improve this system.",
    likelihood: 5,
    consequence: 4,
    rating: RiskRating.EXTREME,
    strategicObjectives: "Regulatory system change",
    custodian: "Chief Operations Operations",
    status: 'Non-Compliant'
  },
  {
    id: "R-07",
    name: "Workforce Capability",
    description: "Inability to recruit and retain necessary skills.",
    causes: "Budget constraints, lack of workforce planning.",
    consequences: "Delays to regulatory work program.",
    controls: "Continued engagement surveys.",
    treatments: "Develop strong EVP, Professional development.",
    likelihood: 5,
    consequence: 3,
    rating: RiskRating.EXTREME,
    strategicObjectives: "Provide safe workplace",
    custodian: "Chief People Officer",
    status: 'Partial'
  },
  {
    id: "R-12",
    name: "Misuse of Power",
    description: "Staff use regulatory power inappropriately.",
    causes: "Staff offered bribes, undeclared conflicts.",
    consequences: "Reputational damage, legal action.",
    controls: "Fraud and Corruption Control Policy.",
    treatments: "Regular fraud awareness training.",
    likelihood: 3,
    consequence: 3,
    rating: RiskRating.MODERATE,
    strategicObjectives: "Hold practitioners to account",
    custodian: "Chief Operations Officer",
    status: 'Compliant'
  },
   {
    id: "R-14",
    name: "Financial Loss",
    description: "Fraud or corruption event resulting in financial loss.",
    causes: "Inadequate procedures, absence of finance staff.",
    consequences: "Loss of funds, increased scrutiny.",
    controls: "Corporate control of F&C.",
    treatments: "Experienced staff in integrity functions.",
    likelihood: 3,
    consequence: 3,
    rating: RiskRating.MODERATE,
    strategicObjectives: "Hold practitioners to account",
    custodian: "CFO",
    status: 'Compliant'
  }
];

export const MOCK_REGISTERS: RiskRegister[] = [
  {
    id: 'REG-001',
    name: 'Corporate Risk Review 2024',
    date: '2024-05-15',
    risks: MOCK_RISKS_1
  },
  {
    id: 'REG-002',
    name: 'IT Security Audit Q3',
    date: '2024-08-20',
    risks: []
  }
];