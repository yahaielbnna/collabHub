import {
   Select,
   SelectTrigger,
   SelectContent,
   SelectItem,
   SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/lib/api/client';
import { cn } from '@/lib/utils';

type User = {
   id: string;
   name: string;
   profile?: {
      avatar: string;
   };
};

interface Props {
   value: string;
   onChange: (value: string) => void;
   className: string;
}

export function UserSelect({ value, onChange, className }: Props) {
   const [users, setUsers] = useState<User[]>([]);
   const [loading, setLoading] = useState(true);

   const selectedUser = users.find((user) => user.id == value);

   useEffect(() => {
      async function fetchUsers() {
         try {
            setLoading(true);
            const data = await apiRequest('/users');
            setUsers(data);
         } catch (error) {
            console.error('Failed to fetch users', error);
         } finally {
            setLoading(false);
         }
      }

      fetchUsers();
   }, []);

   if (loading) {
      return <Skeleton className='h-10 w-full rounded-md' />;
   }

   return (
      <Select onValueChange={onChange} value={value}>
         <SelectTrigger
            className={cn(
               'w-full h-10 px-3 border border-input bg-background rounded-md flex items-center justify-between',
               className
            )}
         >
            {selectedUser ? (
               <div className='flex items-center gap-2 truncate'>
                  <Avatar className='h-6 w-6'>
                     <AvatarImage
                        src={selectedUser.profile?.avatar}
                        alt={selectedUser.name}
                     />
                     <AvatarFallback>{selectedUser.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className='truncate'>{selectedUser.name}</span>
               </div>
            ) : (
               <span className='text-muted-foreground'>Select a user</span>
            )}
         </SelectTrigger>

         <SelectContent>
            {users.length === 0 ? (
               <div className='px-3 py-2 text-sm text-muted-foreground'>
                  No users found.
               </div>
            ) : (
               users.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                     <div className='flex items-center gap-2'>
                        <Avatar className='h-6 w-6'>
                           <AvatarImage
                              src={user.profile?.avatar}
                              alt={user.name}
                           />
                           <AvatarFallback>{user.name[0]}</AvatarFallback>
                        </Avatar>
                        <span>{user.name}</span>
                     </div>
                  </SelectItem>
               ))
            )}
         </SelectContent>
      </Select>
   );
}
