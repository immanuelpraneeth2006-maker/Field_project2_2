'use client';

import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { useGallery } from "@/context/gallery-provider";
import { ContentItem } from "@/lib/gallery";
import { GalleryHeader } from "@/components/gallery-header";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2 } from "lucide-react";
import "../../page.css";
import { DeleteConfirmationDialog } from "@/components/delete-confirmation-dialog";

import {
  Card,
} from "@/components/ui/card";

export default function SectionPage() {
  const params = useParams();
  const year = parseInt(params.year as string, 10);
  const sectionId = params.section as string;

  return (
    <div className="flex flex-col min-h-screen root-app">
      <GalleryHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="p-8">
            <div className="mb-8">
                <Button asChild variant="ghost" className="text-base text-white hover:bg-white/10 hover:scale-105 transition-transform">
                    <Link href={`/${year}`}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Sections
                    </Link>
                </Button>
            </div>
            <Suspense fallback={<ContentGridSkeleton />}>
              <ContentGridView year={year} sectionId={sectionId} />
            </Suspense>
        </div>
      </main>
    </div>
  );
}

function ContentGridView({ year, sectionId }: { year: number, sectionId: string }) {
  const { contentItems, sectionsByYear, deleteItem, hasMounted } = useGallery();
  
  if (!hasMounted) {
    return <ContentGridSkeleton />;
  }
  
  const currentItems = contentItems.filter(item => item.year === year && item.sectionId === sectionId);
  const sections = sectionsByYear[year] || [];
  const section = sections.find(s => s.id === sectionId);


  if (currentItems.length === 0) {
    return (
        <div className="text-center py-20 bg-transparent rounded-lg">
          <h3 className="text-xl font-headline text-foreground">No items in this section yet.</h3>
          <p className="text-muted-foreground mt-2">
            Click the '+' button to add a new item.
          </p>
        </div>
      );
  }

  const isGamesSection = sectionId === 'games';
  const gridClasses = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8";

  return (
    <div>
        <h1 className="text-3xl font-bold font-headline mb-8 text-center text-foreground">{section?.name || 'Gallery'} in {year}</h1>
        <div className={gridClasses}>
            {currentItems.map((item) => (
                <div key={item.id} className="relative group">
                  {isGamesSection ? 
                  <GamesContentCard item={item} /> : 
                  <ContentCard item={item} />}
                  <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DeleteConfirmationDialog onConfirm={() => deleteItem(item.id)} itemName={`the item "${item.title}"`}>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive bg-background/50 hover:bg-destructive/20 rounded-full">
                              <Trash2 className="h-4 w-4" />
                          </Button>
                      </DeleteConfirmationDialog>
                  </div>
              </div>
            ))}
        </div>
    </div>
  );
}


function GamesContentCard({ item }: { item: ContentItem }) {
    return (
      <Link href={`/${item.year}/${item.sectionId}/${item.slug}`} className="block group">
        <div className="flex flex-col gap-4 items-center text-center">
            <Card className="overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-1.5 duration-300 bg-transparent border-0 rounded-2xl w-full shadow-lg hover:shadow-accent/20">
                <div className="aspect-[3/4] overflow-hidden">
                    <Image
                    src={item.imageUrl}
                    alt={item.title}
                    data-ai-hint={item.imageHint}
                    width={400}
                    height={533}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
            </Card>
            <h3 className="font-headline text-base uppercase tracking-wider font-semibold text-center w-full text-foreground group-hover:text-accent">
              {item.title}
            </h3>
        </div>
      </Link>
    );
  }

function ContentCard({ item }: { item: ContentItem }) {
  return (
    <Link href={`/${item.year}/${item.sectionId}/${item.slug}`} className="block group">
        <div className="flex flex-col gap-3 items-center text-center">
            <Card className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 duration-300 bg-transparent border-0 rounded-2xl w-full">
                <div className="aspect-square overflow-hidden">
                    <Image
                    src={item.imageUrl}
                    alt={item.title}
                    data-ai-hint={item.imageHint}
                    width={400}
                    height={400}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                    />
                </div>
            </Card>
            <h3 className="font-headline text-lg uppercase tracking-wider text-foreground group-hover:text-accent truncate w-full">
                {item.title}
            </h3>
        </div>
    </Link>
  );
}


function ContentGridSkeleton() {
    return (
      <div>
        <div className="h-10 w-64 bg-muted rounded-md animate-pulse mx-auto mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-square bg-muted rounded-lg animate-pulse" />
            ))}
        </div>
      </div>
    );
}
