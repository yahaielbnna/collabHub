import { Layout } from '@/app/layout/main';
export default function dashboard() {
   const breadcrumb = [
      {
         title: 'CollabHub',
         href: '#',
      },
   ];
   return (
      <Layout breadcrumb={breadcrumb} current='Dashbaord'>
         <div className='grid auto-rows-min gap-4 md:grid-cols-3'>
            <div className='bg-muted/50 aspect-video rounded-xl' />
            <div className='bg-muted/50 aspect-video rounded-xl' />
            <div className='bg-muted/50 aspect-video rounded-xl' />
         </div>
         <div className='bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min' />
      </Layout>
   );
}
