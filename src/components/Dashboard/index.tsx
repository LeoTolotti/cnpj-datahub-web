import type { DataEstabelecimento } from '@/app/dashboard/page';
import { DataTable } from '@/components/Dashboard/data-table';
import { SearchForm } from '@/components/Dashboard/search-form';

export interface DataTableProps {
  setData: React.Dispatch<React.SetStateAction<DataEstabelecimento>>;
  data: DataEstabelecimento;
}

export function DashboardComponent({ setData, data }: DataTableProps) {
  return (
    <div className="flex flex-col gap-4">
      <SearchForm setData={setData} data={data} />
      <DataTable setData={setData} data={data} />
    </div>
  );
}
