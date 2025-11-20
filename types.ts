export type Language = 'en' | 'zh' | 'ja';

export interface LocalizedText {
  en: string;
  zh?: string;
  ja?: string;
  [key: string]: string | undefined;
}

export interface StandStats {
  power: string; // A-E
  speed: string; // A-E
  range: string; // A-E
  durability: string; // A-E
  precision: string; // A-E
  potential: string; // A-E
}

export interface StandAbility {
  name: LocalizedText;
  description: LocalizedText;
}

export interface StandData {
  userJojoName: LocalizedText;
  standName: LocalizedText;
  standStats: StandStats;
  abilities: StandAbility[];
  catchphrase: LocalizedText;
  description: string; // Visual description used for generation prompt consistency
}

export interface GenerationResult {
  imageUrl: string;
  standData: StandData;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  GENERATING_ART = 'GENERATING_ART',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}
