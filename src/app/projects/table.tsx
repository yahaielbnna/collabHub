'use client';

import React, { useEffect, useState } from 'react';

import {
   ColumnDef,
   ColumnFiltersState,
   flexRender,
   getCoreRowModel,
   getFilteredRowModel,
   getPaginationRowModel,
   getSortedRowModel,
   SortingState,
   useReactTable,
   VisibilityState,
} from '@tanstack/react-table';
import { MoreHorizontal, Plus, ArrowLeft, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';

import { apiRequest } from '@/lib/api/client';
import Link from 'next/link';

export type Project = {
   id: string;
   name: string;
   status: string;
   start_date: string;
   end_date: string;
   user_id: number;
   owner: object;
};
// console.log(table.getSelectedRowModel().rows);

export const columns: ColumnDef<Project>[] = [
   {
      id: 'select',
      header: ({ table }) => (
         <Checkbox
            checked={
               table.getIsAllPageRowsSelected() ||
               (table.getIsSomePageRowsSelected() && 'indeterminate')
            }
            onCheckedChange={(value) =>
               table.toggleAllPageRowsSelected(!!value)
            }
            aria-label='Select all'
         />
      ),
      cell: ({ row }) => (
         <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label='Select row'
         />
      ),
      enableSorting: false,
      enableHiding: false,
   },
   {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
         <div className='capitalize'>{row.getValue('name')}</div>
      ),
   },
   {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
         <div className='capitalize'>{row.getValue('status')}</div>
      ),
   },
   {
      accessorKey: 'start_date',
      header: 'Start date',
      cell: ({ row }) => (
         <div className='capitalize'>{row.getValue('start_date')}</div>
      ),
   },
   {
      accessorKey: 'end_date',
      header: 'End date',
      cell: ({ row }) => (
         <div className='capitalize'>{row.getValue('end_date')}</div>
      ),
   },
   {
      id: 'actions',
      enableHiding: false,
      cell: ({ row }) => {
         const project = row.original;

         return (
            <DropdownMenu>
               <DropdownMenuTrigger asChild>
                  <Button variant='ghost' className='h-8 w-8 p-0'>
                     <span className='sr-only'>Open menu</span>
                     <MoreHorizontal />
                  </Button>
               </DropdownMenuTrigger>
               <DropdownMenuContent align='end'>
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem
                     onClick={() => navigator.clipboard.writeText(project.id)}
                  >
                     Copy project ID
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>View customer</DropdownMenuItem>
                  <DropdownMenuItem>View project details</DropdownMenuItem>
               </DropdownMenuContent>
            </DropdownMenu>
         );
      },
   },
];

export function Table_() {
   const [data, setData] = React.useState<Project[]>([]);
   const [loading, setLoading] = useState(true);

   const [sorting, setSorting] = React.useState<SortingState>([]);
   const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
      []
   );
   const [columnVisibility, setColumnVisibility] =
      React.useState<VisibilityState>({});
   const [rowSelection, setRowSelection] = React.useState({});

   useEffect(() => {
      async function fetchPayments() {
         try {
            setLoading(true);
            const response = await apiRequest('/projects');
            setData(response);
         } catch (error) {
            console.error('Failed to fetch payments', error);
         } finally {
            setLoading(false);
         }
      }

      fetchPayments();
   }, []);
   const table = useReactTable({
      data,
      columns,
      onSortingChange: setSorting,
      onColumnFiltersChange: setColumnFilters,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      onColumnVisibilityChange: setColumnVisibility,
      onRowSelectionChange: setRowSelection,
      state: {
         sorting,
         columnFilters,
         columnVisibility,
         rowSelection,
      },
   });

   if (loading) {
      return (
         <div className='w-full'>
            <div className='flex items-center justify-end py-4'>
               <div className='flex gap-3'>
                  <Skeleton className='w-20 h-11' />
               </div>
            </div>
            <div className='flex flex-col gap-1'>
               <Skeleton className='w-full h-11 rounded-b-none' />
               <Skeleton className='w-full h-11 rounded-none' />
               <Skeleton className='w-full h-11 rounded-none' />
               <Skeleton className='w-full h-11 rounded-t-none' />
            </div>
         </div>
      );
   }

   return (
      <>
         <div className='w-full'>
            <div className='flex items-center justify-end py-4'>
               <div className='flex gap-3'>
                  <Link href={'projects/create'}>
                     <Button>
                        <Plus /> Add
                     </Button>
                  </Link>
               </div>
            </div>
            <div className='overflow-hidden rounded-md border'>
               <Table>
                  <TableHeader>
                     {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                           {headerGroup.headers.map((header) => {
                              return (
                                 <TableHead key={header.id}>
                                    {header.isPlaceholder
                                       ? null
                                       : flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                         )}
                                 </TableHead>
                              );
                           })}
                        </TableRow>
                     ))}
                  </TableHeader>
                  <TableBody>
                     {table.getRowModel()?.rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                           <TableRow
                              key={row.id}
                              data-state={row.getIsSelected() && 'selected'}
                           >
                              {row.getVisibleCells().map((cell) => (
                                 <TableCell key={cell.id}>
                                    {flexRender(
                                       cell.column.columnDef.cell,
                                       cell.getContext()
                                    )}
                                 </TableCell>
                              ))}
                           </TableRow>
                        ))
                     ) : (
                        <TableRow>
                           <TableCell
                              colSpan={columns.length}
                              className='h-24 text-center'
                           >
                              No results.
                           </TableCell>
                        </TableRow>
                     )}
                  </TableBody>
               </Table>
            </div>
            <div className='flex items-center justify-end space-x-2 py-4'>
               <div className='text-muted-foreground flex-1 text-sm'>
                  {table.getFilteredSelectedRowModel().rows.length} of{' '}
                  {table.getFilteredRowModel().rows.length} row(s) selected.
               </div>
               <div className='space-x-2'>
                  <Button
                     variant='outline'
                     size='sm'
                     onClick={() => table.previousPage()}
                     disabled={!table.getCanPreviousPage()}
                  >
                     <ArrowLeft />
                  </Button>
                  <Button
                     variant='outline'
                     size='sm'
                     onClick={() => table.nextPage()}
                     disabled={!table.getCanNextPage()}
                  >
                     <ArrowRight />
                  </Button>
               </div>
            </div>
         </div>
      </>
   );
}
