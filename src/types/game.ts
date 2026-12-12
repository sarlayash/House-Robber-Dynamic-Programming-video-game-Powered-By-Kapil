export type ThemeMode = 'light' | 'dark';

export type AppView = 'play' | 'levels' | 'certificate';

export type LootTier = 'coins' | 'cash' | 'gold';

export interface PlacementInsight {
  conceptTitle: string;
  recurrence: string;
  interviewTakeaway: string;
  companyPatterns: string;
  complexityNote: string;
}

export interface GameLevel {
  id: number;
  name: string;
  neighborhood: string;
  houses: number[];
  xpReward: number;
  difficulty: 'Warmup' | 'Intermediate' | 'Tactical' | 'Advanced' | 'Master';
  streetHint: string;
  placementInsight: PlacementInsight;
}

export interface DPStep {
  index: number;
  houseValue: number;
  skipValue: number;
  robValue: number;
  bestAtIndex: number;
  decision: 'ROB' | 'SKIP';
}

export interface DPSolution {
  maxLoot: number;
  optimalIndices: number[];
  dpSteps: DPStep[];
}

export interface LevelCompletionRecord {
  levelId: number;
  bestLoot: number;
  xpEarned: number;
  completedAtIso: string;
  completedAtFormatted: string;
  selectedIndices: number[];
}

export interface LearnerProfile {
  name: string;
  completedLevels: Record<number, LevelCompletionRecord>;
  currentLevelId: number;
  totalXp: number;
  createdAtIso: string;
}
