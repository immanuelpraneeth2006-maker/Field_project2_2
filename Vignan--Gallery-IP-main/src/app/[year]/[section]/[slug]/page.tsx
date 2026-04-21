'use client';
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useGallery } from "@/context/gallery-provider";
import { GalleryHeader } from "@/components/gallery-header";
import { Button } from "@/components/ui/button";
import "../../../page.css";
import { DeleteConfirmationDialog } from "@/components/delete-confirmation-dialog";

export default function DetailPage() {
  const params = useParams();
  const router = useRouter();
  const { contentItems, deleteItem } = useGallery();

  const slug = params.slug;
  const item = contentItems.find(item => item.slug === slug);

  if (!item) {
    return (
      <div className="flex flex-col min-h-screen root-app">
        <GalleryHeader />
        <main className="flex-1 container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-headline text-white mt-20">Item not found.</h1>
          <Button asChild variant="ghost" className="mt-4 text-white hover:bg-white/10">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Home
            </Link>
          </Button>
        </main>
      </div>
    );
  }

  const handleDelete = () => {
    if (item) {
        deleteItem(item.id);
        router.back();
    }
  };

  return (
    <div className="flex flex-col min-h-screen root-app">
      <GalleryHeader />
      <main className="flex-1 container mx-auto px-4 py-8 flex items-center justify-center max-w-2xl">
        <div className="p-4 md:p-8 relative w-full">
            <div className="absolute top-24 left-8 z-10">
                <Button asChild variant="ghost" className="text-base text-white hover:bg-white/10 hover:scale-105 transition-transform">
                    <Link href={`/${item.year}/${item.sectionId}`}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Gallery
                    </Link>
                </Button>
            </div>
            
            <article className="mx-auto">
                <div className="aspect-video w-full overflow-hidden rounded-lg shadow-lg relative group">
                    <Image
                        src={item.imageUrl}
                        alt={item.title}
                        data-ai-hint={item.imageHint}
                        width={600}
                        height={338}
                        className="object-cover w-full h-full"
                        priority
                    />
                     <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <DeleteConfirmationDialog onConfirm={handleDelete} itemName={`the item "${item.title}"`}>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive bg-background/50 hover:bg-destructive/20 rounded-full">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </DeleteConfirmationDialog>
                    </div>
                </div>
            </article>
        </div>
      </main>
    </div>
  );
}
