'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AddDialog } from './add-dialog';

export function AddButton() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const pathname = usePathname();

  let addMode: 'year' | 'section' | 'item' | null = null;
  const pathParts = pathname.split('/').filter(p => p);

  if (pathname === '/') {
    addMode = 'year';
  } else if (pathParts.length === 1 && /^\d{4}$/.test(pathParts[0])) {
    addMode = 'section';
  } else if (pathParts.length === 2) {
    addMode = 'item';
  }

  if (!addMode) {
    return null;
  }

  return (
    <>
      <Button
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-lg z-50"
        size="icon"
        onClick={() => setDialogOpen(true)}
      >
        <Plus className="h-8 w-8" />
        <span className="sr-only">Add new content</span>
      </Button>
      <AddDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={addMode}
        pathParts={pathParts}
      />
    </>
  );
}
