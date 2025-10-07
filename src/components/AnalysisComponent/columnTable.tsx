import type { ColumnDef } from '@tanstack/react-table';
import type { Job } from '@/services/types';
import { Badge } from '../ui/badge';

export const columnsTable: ColumnDef<Job>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    cell: ({ row }) => <span>{row.original.id || '-'}</span>,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const statusMap: Record<string, { label: string; color: string }> = {
        pending: { label: 'Pendente', color: 'bg-gray-100 text-gray-800' },
        processing: {
          label: 'Em Processamento',
          color: 'bg-blue-100 text-blue-800',
        },
        finished: { label: 'Finalizado', color: 'bg-green-100 text-green-800' },
        failed: { label: 'Falhou', color: 'bg-red-100 text-red-800' },
      };

      const status = statusMap[row.original.status] || {
        label: 'Desconhecido',
        color: 'bg-gray-100 text-gray-800',
      };

      return (
        <Badge className={`${status.color} px-2 py-1 rounded`}>
          {status.label}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'createdAt',
    header: 'Data da Criação',
    cell: ({ row }) =>
      new Date(row.original.createdAt).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
  },
  {
    accessorKey: 'finishedAt',
    header: 'Data da Finalização',
    cell: ({ row }) =>
      row.original.finishedAt
        ? new Date(row.original.finishedAt).toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        : '-',
  },
  {
    accessorKey: 'results',
    header: 'Resultados',
    cell: ({ row }) =>
      row.original.results ? (
        <pre className="whitespace-pre-wrap text-sm">
          {JSON.stringify(row.original.results, null, 2)}
        </pre>
      ) : (
        '-'
      ),
  },
];
