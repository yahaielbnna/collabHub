'use client';

import {
   BadgeCheck,
   Bell,
   ChevronsUpDown,
   CreditCard,
   LogOut,
} from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuGroup,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
   SidebarMenu,
   SidebarMenuButton,
   SidebarMenuItem,
   useSidebar,
} from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';

import { useEffect, useState } from 'react';
import { getUserData } from '@/lib/api/user';
type User = {
   id: string;
   name: string;
   email: string;
   profile?: {
      avatar: string;
   };
};
export function NavUser() {
   const { isMobile } = useSidebar();

   const [user, setUser] = useState<User>();

   useEffect(() => {
      async function fetchUser() {
         const data = await getUserData();

         setUser(data);
      }
      fetchUser();
   }, []);

   if (!user)
      return (
         <Skeleton className='bg-muted/50 w-full h-12 aspect-video rounded-md' />
      );

   return (
      <SidebarMenu>
         <SidebarMenuItem>
            <DropdownMenu>
               <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                     size='lg'
                     className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
                  >
                     <Avatar className='h-8 w-8 rounded-lg'>
                        {user.profile?.avatar ? (
                           <AvatarImage
                              src={user.profile?.avatar}
                              alt={user.name}
                           />
                        ) : (
                           <AvatarFallback className='rounded-lg'>
                              {user.name[0]}
                           </AvatarFallback>
                        )}
                     </Avatar>
                     <div className='grid flex-1 text-left text-sm leading-tight'>
                        <span className='truncate font-medium'>
                           {user.name}
                        </span>
                        <span className='truncate text-xs'>{user.email}</span>
                     </div>
                     <ChevronsUpDown className='ml-auto size-4' />
                  </SidebarMenuButton>
               </DropdownMenuTrigger>
               <DropdownMenuContent
                  className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg'
                  side={isMobile ? 'bottom' : 'right'}
                  align='end'
                  sideOffset={4}
               >
                  <DropdownMenuLabel className='p-0 font-normal'>
                     <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
                        <Avatar className='h-8 w-8 rounded-lg'>
                           <AvatarImage
                              src={user.profile?.avatar}
                              alt={user.name}
                           />
                           <AvatarFallback className='rounded-lg'>
                              {user.name[0]}
                           </AvatarFallback>
                        </Avatar>
                        <div className='grid flex-1 text-left text-sm leading-tight'>
                           <span className='truncate font-medium'>
                              {user.name}
                           </span>
                           <span className='truncate text-xs'>
                              {user.email}
                           </span>
                        </div>
                     </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {/* <DropdownMenuGroup>
                     <DropdownMenuItem>
                        <Sparkles />
                        Upgrade to Pro
                     </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator /> */}
                  <DropdownMenuGroup>
                     <DropdownMenuItem>
                        <BadgeCheck />
                        Account
                     </DropdownMenuItem>
                     <DropdownMenuItem>
                        <CreditCard />
                        Billing
                     </DropdownMenuItem>
                     <DropdownMenuItem>
                        <Bell />
                        Notifications
                     </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                     <LogOut />
                     Log out
                  </DropdownMenuItem>
               </DropdownMenuContent>
            </DropdownMenu>
         </SidebarMenuItem>
      </SidebarMenu>
   );
}
