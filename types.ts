export enum StrengthLevel {
  WEAK = "Weak",
  MEDIUM = "Medium",
  STRONG = "Strong"
}

export interface AnalysisResult {
  strength: StrengthLevel;
  explanation: string;
  suggestions: string[];
  score: number; // 0-100 for visual meter
}

export interface PasswordCriteria {
  length: boolean;
  uppercase: boolean;
  lowercase: boolean;
  number: boolean;
  special: boolean;
}