import { PlaceHolderImages } from './placeholder-images';

// TYPES
export interface GalleryYear {
  year: number;
}

export interface Section {
  id: string;
  name: string;
  iconName: string;
}

export interface ContentItem {
  id: string;
  slug: string;
  year: number;
  sectionId: string;
  title: string;
  description?: string;
  imageUrl: string;
  imageHint: string;
  details?: string;
}

// MOCK DATA
const getImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return {
        url: img?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400',
        hint: img?.imageHint || 'placeholder'
    }
}

export const mockData: ContentItem[] = [];

export const sectionsByYear: { [year: number]: Section[] } = {};
