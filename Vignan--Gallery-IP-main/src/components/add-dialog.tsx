'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGallery } from '@/context/gallery-provider';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const yearSchema = z.object({
  year: z.coerce.number().min(2000).max(2100),
});

const sectionSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  iconName: z.string().min(3, 'Icon name must be at least 3 characters'),
});

const itemSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    image: z.any().optional(),
});


type AddDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: 'year' | 'section' | 'item';
  pathParts: string[];
};

export function AddDialog({ open, onOpenChange, mode, pathParts }: AddDialogProps) {
  const { addYear, addSection, addItem } = useGallery();

  const currentYear = pathParts[0] ? parseInt(pathParts[0], 10) : undefined;
  const currentSectionId = pathParts[1];

  const resolver = mode === 'year' ? zodResolver(yearSchema) : mode === 'section' ? zodResolver(sectionSchema) : zodResolver(itemSchema);
  const form = useForm<any>({ 
    resolver,
    defaultValues: {
      year: new Date().getFullYear(),
      name: '',
      iconName: '',
      title: '',
      image: undefined
    }
  });

  const onSubmit = (data: any) => {
    if (mode === 'year') {
      addYear(data.year);
    } else if (mode === 'section' && currentYear) {
      addSection(currentYear, { name: data.name, iconName: data.iconName });
    } else if (mode === 'item' && currentYear && currentSectionId) {
        addItem({
            year: currentYear,
            sectionId: currentSectionId,
            title: data.title,
            imageFile: data.image?.[0],
        });
    }
    onOpenChange(false);
    form.reset();
  };

  const renderFormFields = () => {
    if (mode === 'year') {
      return (
        <FormField
          control={form.control}
          name="year"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Year</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 2025" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }
    if (mode === 'section') {
      return (
        <>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Section Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Workshops" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="iconName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Icon Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Beaker (from lucide-react)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </>
      );
    }
    if (mode === 'item') {
        return (
            <>
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Title</FormLabel>
                            <FormControl><Input placeholder="e.g., Annual Tech Fest" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="image"
                    render={({ field: { onChange, value, ...rest } }) => (
                        <FormItem>
                            <FormLabel>Image</FormLabel>
                            <FormControl>
                                <Input type="file" accept="image/*" onChange={(e) => onChange(e.target.files)} {...rest} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </>
        )
    }
    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a new {mode}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {renderFormFields()}
            <DialogFooter>
              <Button type="submit">Add {mode}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
