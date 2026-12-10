export type PeriodType = '2024/2025' | '2025/2026';

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  period: PeriodType;
  category: string;
  tagline?: string;
  description: string;
  fullDescription: string;
  coverImage: string;
  galleryImages: string[];
  objectives: string[];
  highlights: string[];
  insights?: string[];
  date: string;
  isFeatured?: boolean;
  themeColor: 'indigo' | 'cyan' | 'purple' | 'amber' | 'emerald' | 'rose';
  stats?: { label: string; value: string }[];
  coOrg?: {
    name: string;
    description: string;
    collaborationTitle: string;
  };
}

export interface GalleryPhoto {
  id: string;
  title: string;
  period: PeriodType;
  category: string;
  imageUrl: string;
  caption: string;
  aspect?: 'wide' | 'square' | 'tall';
}

export interface TimelineMilestone {
  id: string;
  period: PeriodType;
  year: string;
  stepNumber: string;
  title: string;
  category: string;
  summary: string;
  badgeColor: string;
  isHighlight?: boolean;
}

export interface ImpactStat {
  id: string;
  value: string;
  numValue?: number;
  suffix?: string;
  label: string;
  description: string;
  iconName: string;
}
