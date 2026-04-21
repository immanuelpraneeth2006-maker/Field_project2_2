'use client';

import Link from "next/link";
import { Suspense } from "react";
import { GalleryHeader } from "@/components/gallery-header";
import { Button } from "@/components/ui/button";
import { ChevronRight, Trash2 } from "lucide-react";
import "./page.css";
import { useGallery } from "@/context/gallery-provider";
import { DeleteConfirmationDialog } from "@/components/delete-confirmation-dialog";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen root-app">
      <GalleryHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="p-8 max-w-lg mx-auto">
          <Suspense fallback={<YearsSkeleton />}>
            <YearsView />
          </Suspense>
        </div>
      </main>
    </div>
  );
}

function YearsView() {
  const { years, deleteYear, hasMounted } = useGallery();

  if (!hasMounted) {
    return <YearsSkeleton />;
  }

  if (!years.length) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-headline">No content available yet.</h2>
        <p className="text-muted-foreground mt-2">
          Click the '+' button to add a year.
        </p>
      </div>
    );
  }

  return (
    <div>
        <div className="flex flex-col gap-4">
            {years.map(({ year }) => (
                <div key={year} className="group flex items-center gap-2">
                    <Button asChild variant="default" className="h-16 justify-between text-xl flex-1" size="lg">
                        <Link href={`/${year}`}>
                            <span>{year}</span>
                            <ChevronRight className="h-6 w-6" />
                        </Link>
                    </Button>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <DeleteConfirmationDialog onConfirm={() => deleteYear(year)} itemName={`the year ${year}`}>
                            <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                                <Trash2 className="h-5 w-5" />
                            </Button>
                        </DeleteConfirmationDialog>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
}

function YearsSkeleton() {
  return (
    <div>
        <div className="h-10 w-48 bg-muted rounded-md animate-pulse mx-auto mb-8" />
        <div className="flex flex-col gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-muted rounded-md animate-pulse" />
          ))}
        </div>
    </div>
  );
}
