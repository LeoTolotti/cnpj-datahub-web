import type { ActivityType, LogActivityParams } from '@/services/types';
import type { ColumnDef } from '@tanstack/react-table';
import { Badge } from '../ui/badge';

export const columnsTable: ColumnDef<LogActivityParams>[] = [
  {
    accessorKey: 'userId',
    header: 'Usuário',
    cell: ({ row }) => {
      const user = row.original.user;

      if (!user) {
        return <span>-</span>;
      }

      return (
        <div className="flex flex-col gap-1">
          <Badge variant="outline" className="w-fit">
            {user.name || '-'}
          </Badge>
          <span className="text-sm text-gray-500">{user.email || '-'}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'endpoint',
    header: 'Endpoint',
    cell: ({ row }) => <span>{row.original.endpoint || '-'}</span>,
  },
  {
    accessorKey: 'message',
    header: 'Mensagem',
    cell: ({ row }) => <span>{row.original.message}</span>,
  },
  {
    accessorKey: 'stackTrace',
    header: 'Stack Trace',
    cell: ({ row }) => (
      <pre className="whitespace-pre-wrap">
        {row.original.stackTrace || '-'}
      </pre>
    ),
  },
  {
    accessorKey: 'type',
    header: 'Tipo',
    cell: ({ row }) => {
      const typeMap: Record<ActivityType, { label: string; color: string }> = {
        error: { label: 'Erro', color: 'text-red-600' },
        info: { label: 'Informação', color: 'text-blue-600' },
        import: { label: 'Importação', color: 'text-green-600' },
        update: { label: 'Atualização', color: 'text-yellow-600' },
      };
      const type = typeMap[row.original.type] || {
        label: 'Desconhecido',
        color: 'text-gray-600',
      };
      return <span className={type.color}>{type.label}</span>;
    },
  },
  {
    accessorKey: 'createdAt',
    header: 'Data',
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
];
