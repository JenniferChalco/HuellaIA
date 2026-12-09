// Tipos para los resultados de coincidencia visual con IA

import { PetReport } from './report';

export interface PetMatchResult {
  report: PetReport;
  score: number; // 0 a 100
  reasons: string[];
  matchedByAi: boolean;
}