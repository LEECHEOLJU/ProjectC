import { GameResult } from './types';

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
