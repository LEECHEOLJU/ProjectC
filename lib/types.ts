export interface MenuItem {
  id: string;
  name: string;
  category?: string;
  emoji?: string;
  price?: 'low' | 'medium' | 'high';
  distance?: 'near' | 'medium' | 'far';
  delivery?: boolean;
  season?: 'spring' | 'summer' | 'fall' | 'winter' | 'all';
  weather?: 'sunny' | 'rainy' | 'cold' | 'hot' | 'all';
}

export interface GameSettings {
  blacklistDays?: number; // 최근 N일 내 선택된 메뉴 제외
  priceFilter?: 'low' | 'medium' | 'high' | 'all';
  distanceFilter?: 'near' | 'medium' | 'far' | 'all';
  deliveryOnly?: boolean;
  seasonTheme?: boolean;
  weatherTheme?: boolean;
  luckyNumber?: boolean; // 행운의 번호 뽑기
}

export interface GameState {
  step: 'setup' | 'playing' | 'lucky-number' | 'result';
  gameMode: 'normal' | 'tournament'; // 게임 모드
  participants: number;
  menus: MenuItem[];
  selectedMenu: MenuItem | null;
  luckyPerson?: number | null; // 행운의 번호
  history: GameResult[];
  settings: GameSettings;
}

export interface GameResult {
  date: string;
  selectedMenu: string;
  participants: number;
  menus: string[];
  luckyPerson?: number;
  gameMode?: string;
}

export type AnimationType = 'roulette' | 'slot' | 'card' | 'tournament';
