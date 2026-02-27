export type AnalysisType =
  | "full-stock-breakdown"
  | "financial-statement-deep-dive"
  | "valuation-assessment"
  | "industry-competitive-analysis"
  | "risk-scenario-mapping"
  | "technical-structure-evaluation"
  | "complete-stock-analysis";

export interface AnalysisPrompt {
  id: AnalysisType;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  color: string;
  prompt: string;
  fields: PromptField[];
}

export interface PromptField {
  id: string;
  label: string;
  placeholder: string;
  type: "text" | "textarea";
  required: boolean;
}

export interface Analysis {
  id: string;
  type: AnalysisType;
  title: string;
  ticker: string;
  inputs: Record<string, string>;
  result: string;
  createdAt: string;
}

export interface AnalysisRequest {
  type: AnalysisType;
  ticker: string;
  inputs: Record<string, string>;
}

export interface AIConfig {
  provider: "openai" | "anthropic";
  model: string;
}
