export type FactionId = 'poetry' | 'history' | 'cinema' | 'starlight' | 'omni';

export interface QuestionItem {
  id: string;
  category: FactionId;
  difficulty: 1 | 2 | 3;
  type: 'text' | 'image';
  imageUrl?: string;
  question: string;
  options: [string, string, string, string] | string[];
  answer: number;
  explanation: string;
}

export interface FactionInfo {
  id: FactionId;
  name: string;
  seal: string;
  color: string;
  glow: string;
  archetype: string;
  passive: string;
  short: string;
}

export interface CharacterInfo {
  id: string;
  faction: FactionId;
  name: string;
  title: string;
  weapon: string;
  ultName: string;
  ultEn: string;
  baseHp: number;
  baseAtk: number;
  primary: string;
  secondary: string;
  dark: string;
  style: string;
  hair: string;
  visor: boolean;
  halo: string;
}
