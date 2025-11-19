import { GameResult, MenuItem, GameSettings } from './types';

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const getRandomItem = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

export const saveToLocalStorage = (key: string, data: any): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }
};

export const loadFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window !== 'undefined') {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
      return defaultValue;
    }
  }
  return defaultValue;
};

export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const playSound = (frequency: number, duration: number): void => {
  if (typeof window === 'undefined') return;

  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  } catch (error) {
    console.error('Failed to play sound:', error);
  }
};

export const playCelebrationSound = (): void => {
  const notes = [523, 659, 784, 1047]; // C, E, G, C (higher)
  notes.forEach((note, index) => {
    setTimeout(() => playSound(note, 200), index * 150);
  });
};

export const playTickSound = (): void => {
  playSound(800, 50);
};

export const calculateStats = (history: GameResult[]): {
  totalGames: number;
  menuFrequency: Map<string, number>;
  mostPopular: string | null;
} => {
  const totalGames = history.length;
  const menuFrequency = new Map<string, number>();

  history.forEach((result) => {
    const count = menuFrequency.get(result.selectedMenu) || 0;
    menuFrequency.set(result.selectedMenu, count + 1);
  });

  let mostPopular: string | null = null;
  let maxCount = 0;

  menuFrequency.forEach((count, menu) => {
    if (count > maxCount) {
      maxCount = count;
      mostPopular = menu;
    }
  });

  return {
    totalGames,
    menuFrequency,
    mostPopular,
  };
};

// 현재 계절 가져오기
export const getCurrentSeason = (): 'spring' | 'summer' | 'fall' | 'winter' => {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'fall';
  return 'winter';
};

// 메뉴 필터링
export const filterMenus = (
  menus: MenuItem[],
  settings: GameSettings,
  history: GameResult[]
): MenuItem[] => {
  let filtered = [...menus];

  // 블랙리스트 필터 (최근 N일 내 선택된 메뉴 제외)
  if (settings.blacklistDays && settings.blacklistDays > 0) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - settings.blacklistDays);

    const blacklistedMenus = new Set(
      history
        .filter(result => new Date(result.date) > cutoffDate)
        .map(result => result.selectedMenu)
    );

    filtered = filtered.filter(menu => !blacklistedMenus.has(menu.name));
  }

  // 가격 필터
  if (settings.priceFilter && settings.priceFilter !== 'all') {
    filtered = filtered.filter(menu => menu.price === settings.priceFilter);
  }

  // 거리 필터
  if (settings.distanceFilter && settings.distanceFilter !== 'all') {
    filtered = filtered.filter(menu => menu.distance === settings.distanceFilter);
  }

  // 배달 전용 필터
  if (settings.deliveryOnly) {
    filtered = filtered.filter(menu => menu.delivery === true);
  }

  // 계절 테마 필터
  if (settings.seasonTheme) {
    const currentSeason = getCurrentSeason();
    filtered = filtered.filter(menu =>
      menu.season === 'all' || menu.season === currentSeason
    );
  }

  // 날씨 테마 필터 (현재는 수동 설정, 실제 날씨 API 연동 가능)
  if (settings.weatherTheme) {
    // 임시로 계절 기반으로 날씨 추정
    const season = getCurrentSeason();
    let weatherType: 'sunny' | 'rainy' | 'cold' | 'hot' | 'all' = 'all';

    if (season === 'summer') weatherType = 'hot';
    else if (season === 'winter') weatherType = 'cold';

    filtered = filtered.filter(menu =>
      menu.weather === 'all' || menu.weather === weatherType
    );
  }

  return filtered;
};

// 클립보드에 텍스트 복사
export const copyToClipboard = async (text: string): Promise<boolean> => {
  if (typeof window === 'undefined') return false;

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};

// 이미지 다운로드
export const downloadImage = (canvas: HTMLCanvasElement, filename: string): void => {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
};
