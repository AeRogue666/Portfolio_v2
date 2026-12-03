import type { Locale } from "./i18n";
import type { ResponsiveImage } from "./media";

export interface Service {
  slug: string;
  created_at: string;
  updated_at?: string;
  date?: string;
  previewUrl?: string;
  image?: ResponsiveImage;
  tags?: string[];
  tag?: string;
  highlighted: boolean;
  translations: Record<Locale, ServiceTranslation>;
  translationKey: string;
}

export interface ServiceTranslation {
  title: string;
  shortDescription?: string;
  description?: Array<{
    title?: string;
    content?: string;
    children?: Array<{
      title?: string;
      content?: string;
    }>;
  }>;
  feed_title?: string;
  feed_summary?: string;
  accessible_name: string;
  packages?: Array<{
    title?: string;
    children?: Array<{
      title?: string;
      description?: string;
      price?: string;
      ttc?: boolean;
      features?: string[];
    }>;
  }>;
}

export interface ServiceResolved extends ServiceTranslation {
  slug: string;
  created_at: string;
  updated_at?: string;
  date?: string;
  previewUrl?: string;
  image?: ResponsiveImage;
  tag?: string;
  tags?: string[];
  highlighted: boolean;
  translationKey: string;
}

export interface ServiceResponse {
  total: number;
  items: ServiceResolved[];
}
