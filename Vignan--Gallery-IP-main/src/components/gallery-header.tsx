import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function GalleryHeader() {
  return (
    <header className="py-4 px-4 md:px-8 sticky top-0 backdrop-blur-sm z-10">
      <div className="container mx-auto flex items-center justify-center gap-4 relative left-4">
        <Image
          src="/VU-Logo.png"
          alt="Vignan University Logo"
          width={40}
          height={40}
        />
        <h1 className="text-2xl font-headline font-bold text-foreground uppercase">
          Vignan Gallery
        </h1>
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <Button asChild variant="ghost" className="text-white hover:bg-white/10">
            <Link href="/login">
              Login
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
