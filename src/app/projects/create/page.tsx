import { Layout } from '../../layout/main';

import {
   Card,
   CardContent,
   CardHeader,
   CardTitle,
   CardFooter,
} from '@/components/ui/card';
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
import { BookOpen, CircleCheck, GitPullRequestDraft } from 'lucide-react';
import { AsyncCreatableSelect } from '@/app/layout/components/form/AsyncCreatableSelect';
import { Textarea } from '@/components/ui/textarea';

export default function Projects() {
   const breadcrumb = [
      {
         title: 'CollabHub',
         href: '#',
      },
      {
         title: 'Dashboard',
         href: '/dashboard',
      },
      {
         title: 'Projects',
         href: '/projects',
      },
   ];

   return (
      <Layout breadcrumb={breadcrumb} current='Create Project'>
         <Card className='max-w-full'>
            <CardHeader>
               <CardTitle>Create Project</CardTitle>
            </CardHeader>

            <CardContent>
               <form className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                  {/* Name */}
                  <div className='flex flex-col space-y-1.5'>
                     <Label htmlFor='name'>First Name</Label>
                     <Input id='name' placeholder='Enter your first name' />
                  </div>

                  {/* Select user */}
                  <div className='flex flex-col space-y-1.5'>
                     <Label>Owner</Label>
                     <UserSelect />
                  </div>

                  {/* Start Date */}
                  <div className='flex flex-col space-y-1.5'>
                     <Label>Start Date</Label>
                     <DatePicker />
                  </div>

                  {/* End Date */}
                  <div className='flex flex-col space-y-1.5'>
                     <Label>End Date</Label>
                     <DatePicker />
                  </div>

                  {/* Status */}
                  <div className='flex flex-col space-y-1.5'>
                     <Label>Status</Label>
                     <Select>
                        <SelectTrigger className='w-full'>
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
                  </div>

                  {/* Tool */}
                  <div className='flex flex-col space-y-1.5'>
                     <Label>Tools</Label>
                     <AsyncCreatableSelect endpoint='/tools' />
                  </div>

                  {/* Description */}
                  <div className='flex flex-col space-y-1.5'>
                     <Label>Description</Label>
                     <Textarea />
                  </div>
               </form>
            </CardContent>

            <CardFooter className='flex justify-start'>
               <Button type='submit'>Submit</Button>
            </CardFooter>
         </Card>
      </Layout>
   );
}
