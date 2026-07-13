export interface SlideData {
  id: number;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  categoryEn?: string;
  categoryAr?: string;
  bgImage?: string;
}

export type Language = 'en' | 'ar';
