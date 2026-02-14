
export enum AppTab {
  HOME = 'home',
  GENERATE = 'generate',
  PROFILE = 'profile',
  EDITOR = 'editor',
  DETAILS = 'details',
  TEMPLATES = 'templates',
  PUBLISH_SUCCESS = 'publish_success',
  AI_CHAT = 'ai_chat'
}

export interface SeatPos {
  id: number;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  label?: string;
}

export interface GameDNA {
  coreMechanism: string;
  roundType: string;
  winCondition: string;
  winValue: number;
  interactionType: string;
}

export interface GameRNA {
  pointName: string;
  basePoints: number;
  critChance: number;
  critMultiplier: number;
  specialRules: string[]; // ['combo', 'counter', 'tiebreaker']
  blindBox: {
    enabled: boolean;
    name: string;
    threshold: number;
    rewards: string[];
  };
  redPacket: {
    enabled: boolean;
    name: string;
    onlineTrigger: number;
    drops: string[];
  };
  pkMode: {
    enabled: boolean;
    name: string;
    trigger: string;
    audienceSupport: boolean;
  };
}

export interface GameProtein {
  themeId: string;
  customPrompt: string;
  name: string;
  description: string;
  seats: SeatPos[];
  seatLayoutType: 'grid' | 'circle' | 'ferris_wheel' | 'custom';
  visuals: {
    background: string;
    buttonColor: string;
    accentColor: string;
  };
}

export interface RemixRecord {
  id: string;
  name: string;
  creator: string;
  description: string;
}

export interface GameConfig {
  id: string;
  creatorId: string;
  creatorName: string;
  stats: {
    playCount: number;
    remixCount: number;
    revenue: number;
    rating: number;
  };
  dna: GameDNA;
  rna: GameRNA;
  protein: GameProtein;
  isTemplate?: boolean;
  remixHistory?: RemixRecord[];
}
