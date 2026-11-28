export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'home'
  | 'discover'
  | 'studio'
  | 'mentor'
  | 'archive'
  | 'folio';

export type AtmosphereMode = 'warm' | 'candlelit' | 'nocturne';

export type PrivacyState = 'Private Draft' | 'Shared with Mentor' | 'Ready for Review';

export interface Manuscript {
  id: string;
  title: string;
  genre: string;
  folioId: string;
  folioName: string;
  dateLabel: string;
  updatedLabel: string;
  status: 'draft' | 'published';
  privacy: PrivacyState;
  progressPercent?: number;
  draftVersion: string;
  reflectionCount: number;
  image?: string;
  imageCaption?: string;
  pullQuote?: string;
  pullQuoteSource?: string;
  paragraphs: string[];
  highlightedPhrase?: string;
  craftNoteTitle?: string;
  craftNoteBody?: string;
  reads?: number;
  highlights?: number;
  issueLabel?: string;
  seasonLabel?: string;
}

export interface CuratedStory {
  id: string;
  title: string;
  author: string;
  authorRole?: string;
  authorInitials?: string;
  category: string;
  readTime: string;
  excerpt: string;
  fullText: string[];
  image: string;
  badge?: string;
  highlightsCount?: number;
  bookmarked: boolean;
  isFeatured?: boolean;
}

export interface FolioCollection {
  id: string;
  name: string;
  description: string;
  essayCount: number;
  updatedLabel: string;
  icon: 'folder_special' | 'auto_stories' | 'book_2';
  accent: 'primary' | 'secondary';
}

export interface VoiceAuthor {
  id: string;
  name: string;
  discipline: string;
  bio: string;
  avatar: string;
  following: boolean;
}

export interface MentorAnalysis {
  resonanceLabel: string;
  voiceAssessment: string;
  targetPhrase: string;
  suggestedPhrase: string;
  tuningRationale: string;
  sensoryTitle: string;
  sensorySubtitle: string;
  sensoryPrompt: string;
  sensorySeeds: string[];
  metaphorTitle: string;
  metaphorSubtitle: string;
  metaphorQuestion: string;
  marginaliaPrompts: { prompt: string; effect: string }[];
}

export interface AuthorProfile {
  name: string;
  role: string;
  location: string;
  bio: string;
  avatar: string;
  daysOfPractice: number;
  wordsCrafted: number;
  anthologiesCount: number;
  pacing: 'Reflective' | 'Lyrical' | 'Concise';
  critiqueTone: 'Socratic' | 'Gentle' | 'Direct';
  atmosphere: AtmosphereMode;
  fontSize: 'standard' | 'generous';
}
