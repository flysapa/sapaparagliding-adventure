
export type AdventureType = 'Paragliding' | 'Paramotor' | 'Training' | 'Trekking' | 'High-Adrenaline' | 'Trek & Fly';

export interface ItineraryItem {
  time: string;
  activity: string;
  activity_vi: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  image: string;
  alt: string;
  content: string;
}

export interface Experience {
  id: string;
  slug: string;
  name: string;
  name_vi: string;
  location: string;
  location_vi: string;
  city: string;
  city_vi: string;
  price: number;
  currency: string;
  type: AdventureType;
  type_vi: string;
  shortHighlight: string;
  shortHighlight_vi: string;
  description: string;
  description_vi: string;
  highlights: string[];
  highlights_vi: string[];
  duration: string;
  duration_vi: string;
  image: string;
  gallery?: string[];
  featured?: boolean;
  included: string[];
  included_vi: string[];
  excluded: string[];
  excluded_vi: string[];
  requirements: string[];
  requirements_vi: string[];
  safety: string[];
  safety_vi: string[];
  operator: string;
  
  takeOffZone?: string;
  takeOffZone_vi?: string;
  landingZone?: string;
  landingZone_vi?: string;
  maxAltitude?: string;
  maxAltitude_vi?: string;
  weatherDependency?: 'Low' | 'Medium' | 'High';
  weatherDependency_vi?: string;
  itinerary?: ItineraryItem[];
  suitableFor?: string[];
  suitableFor_vi?: string[];
  whatToBring?: string[];
  whatToBring_vi?: string[];
  technicalDetails?: string;
  addOns?: { name: string; name_vi: string; price: number; description?: string; description_vi?: string }[];
  transportationHighlight?: string;
  transportationHighlight_vi?: string;

  difficulty?: string;
  difficulty_vi?: string;
  groupSize?: string;
  groupSize_vi?: string;
  distance?: string;

  order?: number;
}

export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
  name_vi: string;
  description: string;
  description_vi: string;
  meta_title: string;
  meta_title_vi: string;
  meta_description: string;
  meta_description_vi: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  language: 'en' | 'vi';
  title: string;
  category_id: string;
  excerpt: string;
  content: string;
  sections?: BlogSection[];
  featured_image: string;
  featured_image_alt: string;
  meta_title: string;
  meta_description: string;
  publish_date: string;
  author: string;
  status: 'published' | 'draft';
  related_experience_slugs?: string[];
}

export interface Review {
  id: string;
  user: string;
  title: string;
  title_vi: string;
  rating: number;
  comment: string;
  comment_vi: string;
  date: string;
}
