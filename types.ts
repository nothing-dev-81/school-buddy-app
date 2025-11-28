
export enum DayOfWeek {
  Monday = 'Monday',
  Tuesday = 'Tuesday',
  Wednesday = 'Wednesday',
  Thursday = 'Thursday',
  Friday = 'Friday',
  Saturday = 'Saturday',
  Sunday = 'Sunday'
}

export interface Subject {
  id: string;
  name: string;
  time: string; // e.g., "08:00"
  duration: number; // minutes
  requiredItems: string[]; // e.g., ["Textbook", "Notebook", "Calculator"]
}

export interface DailySchedule {
  day: DayOfWeek;
  subjects: Subject[];
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  type: 'HOMEWORK' | 'PREP' | 'OTHER';
  relatedSubjectId?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  lastModified: number;
}

export interface DailyContent {
  quote: string;
  hack: string;
  quiz: {
    question: string;
    options: string[];
    answer: string;
  };
}

export enum ChatMode {
  STUDY = 'STUDY', // "Hỏi bài" - Strict, academic, guiding
  FRIEND = 'FRIEND' // "Tâm sự" - Empathetic, casual
}

export enum Language {
  EN = 'en',
  VI = 'vi'
}

export enum ThemeColor {
  Indigo = 'indigo',
  Emerald = 'emerald',
  Rose = 'rose',
  Amber = 'amber',
  Sky = 'sky'
}

export enum AppFont {
  Inter = 'Inter',
  RobotoSlab = 'Roboto Slab',
  ComicNeue = 'Comic Neue'
}