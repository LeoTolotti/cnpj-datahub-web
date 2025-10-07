import { SearchActivityLogs } from '@/services/utils';
import { RefreshCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { DataTable } from './data-table';
import type { LogActivityParams } from '@/services/types';

export function ActivityComponent() {
  const [data, setData] = useState<LogActivityParams[]>([]);

  useEffect(() => {
    loadActive();
  }, []);

  async function loadActive() {
    try {
      const result = await SearchActivityLogs();
      if (!result) throw Error;
      setData(result);
    } catch (error) {
      toast.error('Erro na consulta de atividade');
    }
  }

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="flex items-center justify-end mt-4">
        <RefreshCcw className="cursor-pointer" onClick={() => loadActive()} />
      </div>
      <DataTable data={data} />
    </div>
  );
}
