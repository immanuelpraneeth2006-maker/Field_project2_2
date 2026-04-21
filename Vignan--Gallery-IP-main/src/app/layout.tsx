import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { GalleryProvider } from '@/context/gallery-provider';
import { AddButton } from '@/components/add-button';

export const metadata: Metadata = {
  title: 'Vignan Gallery',
  description: 'A gallery of events and activities at Vignan University.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased text-foreground min-h-screen">
        <GalleryProvider>
          {children}
          <AddButton />
        </GalleryProvider>
        <Toaster />
      </body>
    </html>
  );
}
