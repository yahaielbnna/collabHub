'use client';
import { useState } from 'react';

import { CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/app/layout/components/form/date';
import { UserSelect } from '@/app/layout/components/form/selectUser';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import {
   BookOpen,
   CircleCheck,
   GitPullRequestDraft,
   Loader2Icon,
} from 'lucide-react';
import { AsyncCreatableSelect } from '@/app/layout/components/form/AsyncCreatableSelect';
import { Textarea } from '@/components/ui/textarea';
import { apiRequest } from '@/lib/api/client';
import { cn } from '@/lib/utils';

export default function Form_() {
   const [form, setForm] = useState({
      name: '',
      owner: '',
      start_date: '',
      end_date: '',
      status: '',
      tools: [],
      describe: '',
   });
   const [saving, setSaving] = useState(false);
   const [error, setError] = useState('');

   const handleChange = (e) => {
      const { name, value } = e.target;
      setForm((prevForm) => ({
         ...prevForm,
         [name]: value,
      }));
   };
   const handleSelectChange = (key: string, value: string) => {
      setForm((prev) => ({
         ...prev,
         [key]: value,
      }));
   };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setSaving(true);
      setError('');
      try {
         const project = await apiRequest('/projects', {
            method: 'POST',
            body: JSON.stringify({
               name: form.name,
               start_date: form.start_date,
               end_date: form.end_date,
               user_id: form.owner,
               status: form.status,
               tools: form.tools,
               describe: form.describe,
            }),
         });

         if (project.status == 207) {
            setError(project.errors);
            console.log(error.name);
         }
      } catch (err) {
         //  setError(err);
         console.warn(err);
      } finally {
         setSaving(false);
      }
   };

   return (
      <>
         <form onSubmit={handleSubmit}>
            <CardContent className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
               {/* Name */}
               <div className='flex flex-col space-y-1.5'>
                  <Label htmlFor='name'>Project Name *</Label>
                  <Input
                     id='name'
                     placeholder='Enter prject name'
                     name='name'
                     value={form.name}
                     onChange={handleChange}
                     className={
                        error.name
                           ? 'border-red-500 focus-visible:ring-red-500'
                           : ''
                     }
                  />
                  {error.name && (
                     <p className='text-sm text-red-500'>{error.name}</p>
                  )}
               </div>

               {/* Select user */}
               <div className='flex flex-col space-y-1.5'>
                  <Label>Owner *</Label>
                  <UserSelect
                     value={form.owner}
                     onChange={(value) => handleSelectChange('owner', value)}
                     className={
                        error.user_id
                           ? 'border-red-500 focus-visible:ring-red-500'
                           : ''
                     }
                  />
                  {error.user_id && (
                     <p className='text-sm text-red-500'>{error.user_id}</p>
                  )}
               </div>

               {/* Start Date */}
               <div className='flex flex-col space-y-1.5'>
                  <Label>Start Date *</Label>
                  <DatePicker
                     value={form.start_date}
                     onChange={(value) =>
                        handleSelectChange('start_date', value)
                     }
                     className={
                        error.start_date
                           ? 'focus-visible:ring-red-500 ring-1 ring-red-500'
                           : ''
                     }
                  />
                  {error.start_date && (
                     <p className='text-sm text-red-500'>{error.start_date}</p>
                  )}
               </div>

               {/* End Date */}
               <div className='flex flex-col space-y-1.5'>
                  <Label>End Date *</Label>
                  <DatePicker
                     value={form.end_date}
                     onChange={(value) => handleSelectChange('end_date', value)}
                     className={
                        error.end_date
                           ? 'focus-visible:ring-red-500 ring-1 ring-red-500'
                           : ''
                     }
                  />
                  {error.end_date && (
                     <p className='text-sm text-red-500'>{error.end_date}</p>
                  )}
               </div>

               {/* Status */}
               <div className='flex flex-col space-y-1.5'>
                  <Label>Status</Label>
                  <Select
                     name='status'
                     value={form.status}
                     onValueChange={(value) =>
                        handleSelectChange('status', value)
                     }
                  >
                     <SelectTrigger
                        className={cn(
                           'w-full',
                           error.status
                              ? 'focus-visible:ring-red-500 ring-1 ring-red-500'
                              : ''
                        )}
                     >
                        <SelectValue placeholder='Select a status' />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value='Not started'>
                           <div className='flex items-center gap-2'>
                              <BookOpen /> Not started
                           </div>
                        </SelectItem>
                        <SelectItem value='In progress'>
                           <div className='flex items-center gap-2'>
                              <GitPullRequestDraft />
                              In progress
                           </div>
                        </SelectItem>
                        <SelectItem value='Close'>
                           <div className='flex items-center gap-2'>
                              <CircleCheck /> Close
                           </div>
                        </SelectItem>
                     </SelectContent>
                  </Select>
                  {error.status && (
                     <p className='text-sm text-red-500'>{error.status}</p>
                  )}
               </div>

               {/* Tool */}
               <div className='flex flex-col space-y-1.5'>
                  <Label>Tools</Label>
                  <AsyncCreatableSelect
                     endpoint='/tools'
                     value={form.tools}
                     onChange={(value) => handleSelectChange('tools', value)}
                  />
               </div>

               {/* Description */}
               <div className='flex flex-col space-y-1.5'>
                  <Label>Description</Label>
                  <Textarea
                     name='describe'
                     value={form.describe}
                     onChange={handleChange}
                  />
               </div>
               {/* {error && <p className='text-red-500 text-sm'>{error}</p>} */}
            </CardContent>

            <CardFooter className='flex justify-start pt-5'>
               <Button type='submit' disabled={saving}>
                  {saving ? <Loader2Icon className='animate-spin' /> : 'Submit'}
               </Button>
            </CardFooter>
         </form>
      </>
   );
}
