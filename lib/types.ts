export interface MenuItem {
  id: string;
  name: string;
  category?: string;
  emoji?: string;
}

export interface GameState {
  step: 'setup' | 'playing' | 'result';
  participants: number;
  menus: MenuItem[];
  selectedMenu: MenuItem | null;
  history: GameResult[];
}

export interface GameResult {
  date: string;
  selectedMenu: string;
  participants: number;
  menus: string[];
}

export type AnimationType = 'roulette' | 'slot' | 'wheel' | 'card';
