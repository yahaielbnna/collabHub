import { Layout } from '../layout/main';
import { Table_ } from './table';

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
   ];

   return (
      <Layout breadcrumb={breadcrumb} current='Projects'>
         <Table_ />
      </Layout>
   );
}
