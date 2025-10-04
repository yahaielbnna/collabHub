// app/not-found.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Ghost } from 'lucide-react';

export default function NotFound() {
   return (
      <div className='flex h-screen flex-col items-center justify-center space-y-6 px-4 text-center'>
         <Ghost className='h-12 w-12 text-muted-foreground' />
         <h1 className='text-3xl font-bold tracking-tight'>
            404 - Page Not Found
         </h1>
         <p className='text-muted-foreground max-w-md'>
            Oops! The page you're looking for doesn't exist or has been moved.
         </p>
         <Button asChild variant='outline'>
            <Link href='/dashboard'>Back to Home</Link>
         </Button>
      </div>
   );
}
