'use client';

import { useState } from 'react';

import { format } from 'date-fns';

import { Calendar } from '@/components/ui/calendar';
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

import { CalendarIcon } from 'lucide-react';

export function DatePicker() {
   const [date, setDate] = useState<Date | undefined>();
   return (
      <Popover>
         <PopoverTrigger asChild>
            <Button
               variant={'outline'}
               className={`w-full justify-start text-left font-normal ${
                  !date ? 'text-muted-foreground' : ''
               }`}
            >
               <CalendarIcon className='mr-2 h-4 w-4' />
               {date ? format(date, 'd/M/Y') : <span>Select a date</span>}
            </Button>
         </PopoverTrigger>
         <PopoverContent className='w-auto p-0'>
            <Calendar
               mode='single'
               selected={date}
               onSelect={setDate}
               initialFocus
            />
         </PopoverContent>
      </Popover>
   );
}
