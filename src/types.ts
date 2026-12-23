export type PatternPhase =
  | 'ingestion'
  | 'knowledge'
  | 'generation'
  | 'governance';

export interface AnalyticalSectionContent {
  summary: string;
  items?: string[];
}

export interface ProsConsContent {
  pros: string[];
  cons: string[];
}

export interface DesignPattern {
  id: string;
  number: number;
  name: string;
  shortDesc: string;
  phase: PatternPhase;
  phaseLabel: string;
  sections: {
    overview: AnalyticalSectionContent;
    problem: AnalyticalSectionContent;
    architecture: AnalyticalSectionContent;
    dataFlow: AnalyticalSectionContent;
    tradeoffs: ProsConsContent;
    implementation: AnalyticalSectionContent;
    evaluation: AnalyticalSectionContent;
    relations: AnalyticalSectionContent;
    example: AnalyticalSectionContent;
  };
}

export interface FlowNode {
  id: string;
  title: string;
  subtitle: string;
  kind: 'actor' | 'pattern' | 'orchestrator';
  patternId?: string;
}

export interface PhaseOption {
  id: 'all' | PatternPhase;
  label: string;
}
