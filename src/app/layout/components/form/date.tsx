'use client';

import { format, parse } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
   value: string;
   onChange: (value: string) => void;
   className?: string;
}

export function DatePicker({ value, onChange, className }: Props) {
   const parsedDate = value ? parse(value, 'd/M/y', new Date()) : undefined;

   const handleSelect = (selectedDate?: Date) => {
      if (selectedDate) {
         const formatted = format(selectedDate, 'd/M/y');
         onChange(formatted);
      }
   };

   return (
      <Popover>
         <PopoverTrigger asChild>
            <Button
               variant='outline'
               className={cn(
                  'w-full justify-start text-left font-normal border',
                  !parsedDate && 'text-muted-foreground',
                  className // apply error styles directly to the Button here
               )}
            >
               <CalendarIcon className='mr-2 h-4 w-4' />
               {parsedDate ? (
                  format(parsedDate, 'd/M/y')
               ) : (
                  <span>Select a date</span>
               )}
            </Button>
         </PopoverTrigger>
         <PopoverContent className='w-auto p-0'>
            <Calendar
               mode='single'
               selected={parsedDate}
               onSelect={handleSelect}
               initialFocus
            />
         </PopoverContent>
      </Popover>
   );
}
