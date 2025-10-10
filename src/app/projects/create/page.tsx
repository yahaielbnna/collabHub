'use client';
import { Layout } from '../../layout/main';

import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import Form_ from './form';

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

            <Form_ />
         </Card>
      </Layout>
   );
}
