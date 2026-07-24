export interface SlideContent {
  image: string;
  caption: string;
  detail: string;
}

export interface Episode {
  id: number;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  progressPercent: number;
  year: string;
  thumbnail: string;
  bgImage: string;
  quote: string;
  matchScore: string;
  ageRating: string;
  quality: string;
  slides: SlideContent[];
  familyNote?: string;
  videoUrl?: string;
}

export interface HeroData {
  label: string;
  title: string;
  badgeMatch: string;
  year: string;
  ageRating: string;
  seasons: string;
  quality: string;
  description: string;
  bgImage: string;
  fatherPortrait: string;
  birthDate: string;
  birthPlace: string;
  biography: string;
  stats: { label: string; value: string }[];
}

export interface MemoryPhoto {
  id: string;
  title: string;
  year: string;
  location: string;
  imageUrl: string;
  category: string;
  description: string;
  likes: number;
}

export interface FatherQuote {
  id: string;
  quote: string;
  context: string;
  year: string;
}

export interface Wish {
  id: string;
  senderName: string;
  relation: string;
  message: string;
  date: string;
}
