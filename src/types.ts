export type CategoryId = 'lifestyle' | 'rpg' | 'esports' | 'indie' | 'casino';

export interface Category {
  id: CategoryId;
  title: string;
  shortDescription: string;
  iconName: string;
  accentColor: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  category: CategoryId;
  content: string[];
  imageUrl?: string;
  publishedDate: string;
}

export interface GamingSetupItem {
  id: string;
  name: string;
  type: 'hardware' | 'furniture' | 'software';
  description: string;
  rating: number;
}
