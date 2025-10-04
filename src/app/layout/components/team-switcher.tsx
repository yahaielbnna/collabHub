'use client';

import * as React from 'react';
import { SidebarMenu, SidebarMenuItem } from '@/components/ui/sidebar';
import { HeartHandshake } from 'lucide-react';

export function TeamSwitcher() {
   return (
      <SidebarMenu>
         <SidebarMenuItem>
            <div className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground flex items-center gap-2 mt-2'>
               <div className='bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg'>
                  <HeartHandshake className='size-6' />
               </div>
               <div className='grid flex-1 text-left text-sm leading-tight'>
                  <span className='truncate font-medium'>CollabHub</span>
                  <span className='truncate text-xs'>Dashboard</span>
               </div>
            </div>
         </SidebarMenuItem>
      </SidebarMenu>
   );
}
