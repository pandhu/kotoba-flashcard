import { Progress } from '../types';

const STORAGE_KEY = 'jk_flash_progress';
const SESSION_SIZE_KEY = 'jk_session_size';
const COMPLETED_KEY = 'jk_completed_ids';

export const loadProgress = (): Progress => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn('Failed to load progress from localStorage', e);
  }
  return {
    currentIndex: 0,
    knownIds: [],
    retryQueue: [],
    completedIds: [],
  };
};

export const saveProgress = (progress: Progress): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.warn('Failed to save progress to localStorage', e);
  }
};

export const getCompletedIds = (): number[] => {
  try {
    const stored = localStorage.getItem(COMPLETED_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn('Failed to load completed IDs from localStorage', e);
  }
  return [];
};

export const saveCompletedIds = (completedIds: number[]): void => {
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(completedIds));
  } catch (e) {
    console.warn('Failed to save completed IDs to localStorage', e);
  }
};

export const addCompletedIds = (newCompletedIds: number[]): void => {
  const existing = getCompletedIds();
  const combined = [...new Set([...existing, ...newCompletedIds])];
  saveCompletedIds(combined);
};

export const getSessionSize = (): number => {
  try {
    const stored = localStorage.getItem(SESSION_SIZE_KEY);
    if (stored) {
      return parseInt(stored, 10);
    }
  } catch (e) {
    console.warn('Failed to load session size from localStorage', e);
  }
  return 10; // Default to 10 cards per session
};

export const saveSessionSize = (size: number): void => {
  try {
    localStorage.setItem(SESSION_SIZE_KEY, size.toString());
  } catch (e) {
    console.warn('Failed to save session size to localStorage', e);
  }
};

