import type { Estabelecimento } from '@/services/types';
import type { ColumnDef } from '@tanstack/react-table';
import { formatCNPJ } from '@/utils';
import { StatusBadge } from '../BadgeSituacao';

export const columnsTable: ColumnDef<Estabelecimento>[] = [
  {
    accessorKey: 'cnpj',
    header: 'CNPJ',
    cell: ({ row }) => formatCNPJ(row.original.cnpj),
  },
  {
    accessorKey: 'nomeFantasia',
    header: 'Nome Fantasia',
    cell: ({ row }) => <span>{row.original.nomeFantasia || '-'}</span>,
  },
  {
    accessorFn: (row) => row.empresa?.razaoSocial,
    header: 'Razão Social',
    cell: ({ row }) => <span>{row.original.empresa.razaoSocial}</span>,
  },

  { accessorKey: 'cnaePrincipal', header: 'CNAE Principal' },
  { accessorKey: 'cnaeSecundaria', header: 'CNAE Secundária' },
  {
    accessorKey: 'situacaoCadastral',
    header: 'Situação',
    cell: ({ row }) => {
      return StatusBadge({ situacao: row.original.situacaoCadastral });
    },
  },
  {
    accessorKey: 'telefone1',
    header: 'Telefone',
    cell: ({ row }) => `${row.original.ddd1} ${row.original.telefone1}`,
  },
  { accessorKey: 'email', header: 'Email' },
  {
    accessorKey: 'enderecoLogradouro',
    header: 'Endereço',
    cell: ({ row }) =>
      `${row.original.tipoLogradouro} ${row.original.enderecoLogradouro}, ${row.original.numero} ${row.original.complemento} - ${row.original.bairro}`,
  },
  { accessorKey: 'municipio.descricao', header: 'Município' },
  { accessorKey: 'uf', header: 'UF' },

  // {
  //   id: 'actions',
  //   header: 'Ações',
  //   cell: ({ row }) => (
  //     <button
  //       onClick={() => toast(`Selecionado ${row.original.nomeFantasia}`)}
  //       className="text-blue-500 underline"
  //     >
  //       Ver
  //     </button>
  //   ),
  // },
];
