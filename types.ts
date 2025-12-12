
export type Trimester = '1st' | '2nd' | '3rd';

export interface NutritionMetric {
  metric: string;
  value: string;
  comment: string;
}

export interface AnalysisResult {
  items: NutritionMetric[];
  components: string[];
  safetyStatus: 'Safe' | 'Caution' | 'Unsafe';
  overallAssessment: string;
}

export interface MealInspirationRequest {
  mealType: string;
  craving?: string;
  nutrientFocus?: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  image?: string;
  analysis?: AnalysisResult;
  suggestion?: string;
  trimester: Trimester;
}
