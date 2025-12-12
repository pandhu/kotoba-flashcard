export interface Flashcard {
  id: number;
  kanji: string;
  kana: string;
  meaning: string;
  n_level: number;
  jap_sentence: string;
  eng_sentence: string;
  image_url?: string;
}

export interface Progress {
  currentIndex: number;
  knownIds: number[];
  retryQueue: number[];
  completedIds: number[]; // Cards that have been completed (swiped right once in a finished session)
}

