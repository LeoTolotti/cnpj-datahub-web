import { IconChevronDown, IconLayoutColumns } from '@tabler/icons-react';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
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
import { ArrowDown } from 'lucide-react';
import { SearchCompany } from '@/services/utils';
import { columnsTable } from './columnTable';
import type { DataTableProps } from '.';
import { exportToCSV } from '@/utils';
import { useEffect, useState } from 'react';
import { DialogCompany } from '../Dialogs/DialogCompany';
import type { Estabelecimento } from '@/services/types';

export function DataTable({ data, setData }: DataTableProps) {
  const [openModal, serOpenModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState<Estabelecimento | null>(null);

  const tableData = data?.data?.data || [];
  const table = useReactTable({
    data: tableData,
    columns: columnsTable,
    getRowId: (row) => row.cnpj.toString(),
    getCoreRowModel: getCoreRowModel(),
  });

  async function loadPage(cursor?: string) {
    if (!data) return;

    const response = await SearchCompany({
      data: { ...data.search },
      cursorId: cursor,
    });

    setData((prev) => ({
      data: {
        data: cursor
          ? [...(prev?.data.data || []), ...response.data]
          : response.data,
        hasNextPage: response.hasNextPage,
        nextCursor: response.nextCursor,
      },
      search: data.search,
    }));
  }

  function handleRowClick(rowData: Estabelecimento) {
    serOpenModal(true); // abre o modal
    setSelectedRow(rowData); // armazena dados da linha clicada
  }

  useEffect(() => {
    if (!openModal) setSelectedRow(null);
  }, [openModal]);

  if (tableData.length === 0) return;

  return (
    <div className="w-full flex-col justify-start gap-6">
      <div className="flex items-center justify-end mb-4 gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <IconLayoutColumns />
              <span className="hidden lg:inline">Customize Columns</span>
              <span className="lg:hidden">Columns</span>
              <IconChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {table
              .getAllColumns()
              .filter(
                (col) =>
                  typeof col.accessorFn !== 'undefined' && col.getCanHide(),
              )
              .map((col) => (
                <DropdownMenuCheckboxItem
                  key={col.id}
                  className="capitalize"
                  checked={col.getIsVisible()}
                  onCheckedChange={(v) => col.toggleVisibility(!!v)}
                >
                  {col.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button
          variant="outline"
          size="sm"
          onClick={() => exportToCSV(data, 'empresas.csv')}
        >
          Exportar CSV
        </Button>
      </div>

      {/* Tabela */}
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted sticky top-0 z-10">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                onClick={() => handleRowClick(row.original)}
                className="cursor-pointer"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {data?.data?.hasNextPage && (
        <div className="flex items-center justify-end mt-4">
          <ArrowDown
            className="cursor-pointer"
            onClick={() => loadPage(data.data.nextCursor)}
          />
        </div>
      )}
      {openModal && (
        <DialogCompany
          open={openModal}
          setOpen={serOpenModal}
          data={selectedRow}
        />
      )}
    </div>
  );
}
