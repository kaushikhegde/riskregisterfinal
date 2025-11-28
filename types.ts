export enum RiskRating {
  LOW = 'Low',
  MODERATE = 'Moderate',
  HIGH = 'High',
  EXTREME = 'Extreme'
}

export interface RiskItem {
  id: string;
  name: string;
  description: string;
  causes: string;
  consequences: string;
  controls: string;
  treatments: string;
  likelihood: number; // 1-5
  consequence: number; // 1-5
  rating: RiskRating;
  strategicObjectives: string;
  custodian: string;
  status?: 'Compliant' | 'Non-Compliant' | 'Partial' | 'In Progress';
}

export interface RiskRegister {
  id: string;
  name: string;
  date: string;
  risks: RiskItem[];
}

export interface HeatmapCell {
  likelihood: number;
  consequence: number;
  riskIds: string[];
  level: RiskRating;
}

export interface StatMetric {
  label: string;
  value: number;
  trend?: string;
  color: string;
}