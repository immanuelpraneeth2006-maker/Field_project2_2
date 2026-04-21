'use client';

import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { useGallery } from "@/context/gallery-provider";
import { GalleryHeader } from "@/components/gallery-header";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileQuestion, Trash2 } from "lucide-react";
import * as allIcons from "lucide-react";
import "../page.css"
import { DeleteConfirmationDialog } from "@/components/delete-confirmation-dialog";

export default function YearPage() {
  const params = useParams();
  const year = parseInt(params.year as string, 10);

  return (
    <div className="flex flex-col min-h-screen root-app">
      <GalleryHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="p-8">
            <div className="mb-8">
                <Button asChild variant="ghost" className="text-base text-white hover:bg-white/10 hover:scale-105 transition-transform">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Years
                    </Link>
                </Button>
            </div>
            <Suspense fallback={<SectionsSkeleton />}>
              <SectionsView year={year} />
            </Suspense>
        </div>
      </main>
    </div>
  );
}

function SectionsView({ year }: { year: number }) {
  const { sectionsByYear, deleteSection, hasMounted } = useGallery();

  if (!hasMounted) {
    return <SectionsSkeleton />;
  }

  const sections = sectionsByYear[year] || [];

  if (sections.length === 0) {
    return (
        <div className="text-center py-20">
          <h3 className="text-xl font-headline text-foreground">No sections in {year} yet.</h3>
          <p className="text-muted-foreground mt-2">
            Click the '+' button to add a new section.
          </p>
        </div>
      );
  }

  return (
    <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold font-headline mb-8 text-center text-foreground">Explore {year}</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {sections.map((section) => {
            const Icon = (allIcons as any)[section.iconName] || FileQuestion;
            return (
            <div key={section.id} className="relative group">
              <Button
                  asChild
                  variant="ghost"
                  className="h-28 w-full flex-col gap-2 text-base bg-transparent hover:bg-black/40"
              >
                  <Link href={`/${year}/${section.id}`}>
                  <Icon className="w-12 h-12" />
                  <span>{section.name}</span>
                  </Link>
              </Button>
              <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <DeleteConfirmationDialog onConfirm={() => deleteSection(year, section.id)} itemName={`the section "${section.name}"`}>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                          <Trash2 className="h-4 w-4" />
                      </Button>
                  </DeleteConfirmationDialog>
              </div>
            </div>
            );
        })}
        </div>
    </div>
  );
}


function SectionsSkeleton() {
  return (
    <div className="max-w-3xl mx-auto">
        <div className="h-10 w-48 bg-muted rounded-md animate-pulse mx-auto mb-8" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-28 bg-muted rounded-md animate-pulse" />
          ))}
        </div>
    </div>
  );
}
