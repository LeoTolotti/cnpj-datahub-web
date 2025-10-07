// components/StatusBadge.tsx
import { Badge } from '@/components/ui/badge';

type SituacaoType = 2 | 3 | 4 | 8 | number;

const situacaoMap: Record<
  SituacaoType,
  { label: string; bgColor: string; textColor: string }
> = {
  2: {
    label: 'ATIVA',
    bgColor: 'bg-green-100',
    textColor: 'text-green-800',
  },
  3: {
    label: 'SUSPENSA',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-800',
  },
  4: {
    label: 'INAPTA',
    bgColor: 'bg-red-100',
    textColor: 'text-red-800',
  },
  8: {
    label: 'BAIXADA',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-800',
  },
};

export function StatusBadge({ situacao }: { situacao: SituacaoType }) {
  const status = situacaoMap[situacao] || {
    label: 'DESCONHECIDA',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-800',
  };

  return (
    <Badge
      variant="default"
      className={`${status.bgColor} ${status.textColor} px-2 py-1 rounded`}
    >
      {status.label}
    </Badge>
  );
}
