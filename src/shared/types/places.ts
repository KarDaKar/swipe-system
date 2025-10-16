export interface IPlace {
  title: string;
  id: number;
  address: string;
  photos: string[];
  description: string;
  favoritesCount: number;
  type: PlaceType;
  time?: number;
  peoplePhotos?: string[];
  socials: {
    telegram?: string;
    instagram?: string;
    website?: string;
    phone?: string;
  };
  isFavorite?: boolean;
}

export interface ISocial {
  telegram?: string;
  instagram?: string;
  website?: string;
  phone?: string;
}

export type PlaceType = 'breakfast' | 'sport' | 'restaurant' | 'events';
export type SocialType = 'telegram' | 'instagram' | 'website' | 'phone';
