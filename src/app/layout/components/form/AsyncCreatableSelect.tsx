'use client';

import { useEffect, useState } from 'react';
import { apiRequest } from '@/lib/api/client';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogFooter,
   DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@/components/ui/popover';
import {
   Command,
   CommandEmpty,
   CommandGroup,
   CommandItem,
} from '@/components/ui/command';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Loader2Icon } from 'lucide-react';
import { cn } from '@/lib/utils';

type Option = {
   id: string;
   name: string;
};

export function AsyncCreatableSelect({ endpoint }: { endpoint: string }) {
   const [options, setOptions] = useState<Option[]>([]);
   const [selectedIds, setSelectedIds] = useState<string[]>([]);
   const [loading, setLoading] = useState(true);

   const [isDialogOpen, setIsDialogOpen] = useState(false);
   const [newName, setNewName] = useState('');
   const [saving, setSaving] = useState(false);
   const [error, setError] = useState('');

   useEffect(() => {
      async function fetchOptions() {
         try {
            setLoading(true);
            const data = await apiRequest(endpoint);
            // Make sure all IDs are strings
            const normalized = data.map((opt: Option) => ({
               ...opt,
               id: String(opt.id),
            }));
            setOptions(normalized);
         } catch (err) {
            console.error('Failed to fetch options', err);
         } finally {
            setLoading(false);
         }
      }

      fetchOptions();
   }, [endpoint]);

   async function handleAddNew() {
      if (!newName.trim()) return;
      setSaving(true);
      setError('');

      try {
         const newItem = await apiRequest(endpoint, {
            method: 'POST',
            body: JSON.stringify({ name: newName }),
         });

         if (newItem.status === 207) {
            setError(newItem.error);
         } else {
            const newOption = {
               ...newItem.data,
               id: String(newItem.data.id),
            };

            setOptions((prev) => [...prev, newOption]);
            setSelectedIds((prev) => [...prev, newOption.id]);
            setNewName('');
            setIsDialogOpen(false);
         }
      } catch (err) {
         console.error('Failed to create new item', err);
      } finally {
         setSaving(false);
      }
   }

   const toggleSelection = (id: string) => {
      setSelectedIds((prev) =>
         prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
   };

   if (loading) {
      return <Skeleton className='h-10 w-full rounded-md' />;
   }

   return (
      <>
         <div className='relative w-full'>
            <Popover>
               <PopoverTrigger asChild>
                  <Button
                     variant='outline'
                     role='combobox'
                     className={cn(
                        'w-full justify-between h-10',
                        selectedIds.length === 0 && 'text-muted-foreground'
                     )}
                  >
                     {selectedIds.length > 0
                        ? options
                             .filter((opt) => selectedIds.includes(opt.id))
                             .map((opt) => opt.name)
                             .join(', ')
                        : 'Select options'}
                  </Button>
               </PopoverTrigger>

               <PopoverContent
                  asChild
                  align='start'
                  className='w-full max-h-60 overflow-y-auto p-0'
               >
                  <Command>
                     <CommandEmpty>No items found.</CommandEmpty>
                     <CommandGroup>
                        {options.map((opt) => {
                           const id = String(opt.id);
                           return (
                              <CommandItem
                                 key={id}
                                 onSelect={() => toggleSelection(id)}
                                 className='cursor-pointer gap-2'
                              >
                                 <div
                                    onClick={(e) => {
                                       e.stopPropagation();
                                    }}
                                 >
                                    <Checkbox
                                       checked={selectedIds.includes(id)}
                                       onCheckedChange={() =>
                                          toggleSelection(id)
                                       }
                                    />
                                 </div>
                                 {opt.name}
                              </CommandItem>
                           );
                        })}
                        <CommandItem
                           onSelect={() => setIsDialogOpen(true)}
                           className='text-primary font-semibold'
                        >
                           <Plus className='mr-2 h-4 w-4' />
                           Add new
                        </CommandItem>
                     </CommandGroup>
                  </Command>
               </PopoverContent>
            </Popover>
         </div>

         {/* Add New Dialog */}
         <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>Add New Item</DialogTitle>
               </DialogHeader>
               <form
                  onSubmit={(e) => {
                     e.preventDefault();
                     handleAddNew();
                  }}
               >
                  <div className='space-y-4'>
                     <div className='grid gap-2'>
                        <Label htmlFor='newName'>Name</Label>
                        <Input
                           id='newName'
                           placeholder='Enter name'
                           value={newName}
                           onChange={(e) => setNewName(e.target.value)}
                        />
                     </div>
                     {error && <p className='text-red-500 text-sm'>{error}</p>}
                  </div>
               </form>

               <DialogFooter className='mt-4'>
                  <DialogClose asChild>
                     <Button variant='outline'>Cancel</Button>
                  </DialogClose>
                  <Button
                     onClick={handleAddNew}
                     disabled={saving || !newName.trim()}
                  >
                     {saving ? (
                        <Loader2Icon className='animate-spin' />
                     ) : (
                        'Save'
                     )}
                  </Button>
               </DialogFooter>
            </DialogContent>
         </Dialog>
      </>
   );
}
