export type ResearchDepth = "quick" | "standard" | "academic";
export interface ResearchRequest { topic: string; depth?: ResearchDepth; context?: string; }
export interface ResearchResult {
  topic: string; english: string; bangla: string;
  sources: Array<{ title: string; url: string; snippet?: string }>;
  generatedAt: string;
}
export const API_PATHS = { health: "/api/health", research: "/api/research" } as const;
