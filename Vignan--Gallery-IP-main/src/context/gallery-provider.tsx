'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { GalleryYear, Section, ContentItem } from '@/lib/gallery';

interface GalleryContextType {
  years: GalleryYear[];
  sectionsByYear: { [year: number]: Section[] };
  contentItems: ContentItem[];
  addYear: (year: number) => void;
  addSection: (year: number, section: Omit<Section, 'id'>) => void;
  addItem: (item: Omit<ContentItem, 'id' | 'slug' | 'imageUrl' | 'imageHint'> & {imageFile?: File}) => void;
  deleteYear: (year: number) => void;
  deleteSection: (year: number, sectionId: string) => void;
  deleteItem: (itemId: string) => void;
  hasMounted: boolean;
}

const GalleryContext = createContext<GalleryContextType | undefined>(undefined);

const getFromStorage = <T,>(key: string, fallback: T): T => {
    if (typeof window === 'undefined') {
        return fallback;
    }
    const stored = localStorage.getItem(key);
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (e) {
            console.error(`Error parsing localStorage key "${key}":`, e);
            return fallback;
        }
    }
    return fallback;
};


export function GalleryProvider({ children }: { children: ReactNode }) {
  const [years, setYears] = useState<GalleryYear[]>(() => 
    getFromStorage('gallery_years', [])
  );
  
  const [sectionsByYear, setSectionsByYear] = useState<{ [year: number]: Section[] }>(() => 
    getFromStorage('gallery_sections', {})
  );

  const [contentItems, setContentItems] = useState<ContentItem[]>(() =>
    getFromStorage('gallery_items', [])
  );
  
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);
  
  useEffect(() => {
    if (hasMounted) {
        localStorage.setItem('gallery_years', JSON.stringify(years));
    }
  }, [years, hasMounted]);
  
  useEffect(() => {
    if (hasMounted) {
        localStorage.setItem('gallery_sections', JSON.stringify(sectionsByYear));
    }
  }, [sectionsByYear, hasMounted]);
  
  useEffect(() => {
    if (hasMounted) {
        localStorage.setItem('gallery_items', JSON.stringify(contentItems));
    }
  }, [contentItems, hasMounted]);


  const addYear = (year: number) => {
    if (!years.some(y => y.year === year)) {
      const newYears = [...years, { year }].sort((a, b) => b.year - a.year);
      setYears(newYears);
      setSectionsByYear(prev => {
        if (!prev[year]) {
          return { ...prev, [year]: [] };
        }
        return prev;
      });
    }
  };

  const addSection = (year: number, section: { name: string, iconName: string }) => {
    const newSection: Section = { 
        ...section, 
        id: section.name.toLowerCase().replace(/\s+/g, '-'),
    };
    setSectionsByYear(prev => {
      const yearSections = prev[year] || [];
      if (!yearSections.some(s => s.id === newSection.id)) {
        return { ...prev, [year]: [...yearSections, newSection] };
      }
      return prev;
    });
  };

  const addItem = (item: Omit<ContentItem, 'id' | 'slug' | 'imageUrl' | 'imageHint'> & {imageFile?: File}) => {
    const baseSlug = item.title.toLowerCase().replace(/\s+/g, '-');
    const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newSlug = `${baseSlug}-${uniqueSuffix}`;
    
    const processAndAddItem = (imageUrl: string) => {
      const newItem: ContentItem = {
        ...item,
        id: `${item.year}-${item.sectionId}-${newSlug}`,
        slug: newSlug,
        imageUrl,
        imageHint: 'custom item',
        description: item.description || '',
        details: item.details || '',
      };
      setContentItems(prev => [...prev, newItem]);
    };

    if (item.imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          processAndAddItem(reader.result as string);
        }
      };
      reader.readAsDataURL(item.imageFile);
    } else {
      processAndAddItem('https://picsum.photos/seed/newitem/600/400');
    }
  };

  const deleteYear = (yearToDelete: number) => {
    setYears(prev => prev.filter(y => y.year !== yearToDelete));
    setSectionsByYear(prev => {
      const newSections = { ...prev };
      delete newSections[yearToDelete];
      return newSections;
    });
    setContentItems(prev => prev.filter(item => item.year !== yearToDelete));
  };

  const deleteSection = (year: number, sectionIdToDelete: string) => {
    setSectionsByYear(prev => ({
      ...prev,
      [year]: prev[year]?.filter(s => s.id !== sectionIdToDelete) || [],
    }));
    setContentItems(prev => prev.filter(item => !(item.year === year && item.sectionId === sectionIdToDelete)));
  };

  const deleteItem = (itemId: string) => {
    setContentItems(prev => prev.filter(item => item.id !== itemId));
  };

  const value = { years, sectionsByYear, contentItems, addYear, addSection, addItem, deleteYear, deleteSection, deleteItem, hasMounted };

  return (
    <GalleryContext.Provider value={value}>
      {children}
    </GalleryContext.Provider>
  );
}

export function useGallery() {
  const context = useContext(GalleryContext);
  if (context === undefined) {
    throw new Error('useGallery must be used within a GalleryProvider');
  }
  return context;
}
