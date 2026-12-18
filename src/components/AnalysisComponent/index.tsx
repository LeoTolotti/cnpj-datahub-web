import { useEffect, useState } from 'react';
import { ArrowLeft, InfoIcon, RefreshCcw } from 'lucide-react';
import { Label } from '../ui/label';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { CnpjResult, CnpjResultById, CnpjUpload } from '@/services/utils';
import type { Job } from '@/services/types';
import { toast } from 'sonner';
import { DataTable } from './data-table';
import { EmpresasPorBairroChart } from './bairro';
import { CapitalSocialChart } from './capital';
import { IdadeEmpresasChart } from './idade';
import { TotalChart } from './total';

function extractCNPJs(csvText: string) {
  const lines = csvText.split('\n');
  return lines
    .slice(1)
    .map((line) => line.split(',')[0].replace(/\D/g, ''))
    .filter((cnpj) => cnpj.length > 0);
}

export function AnalysisComponent() {
  const [data, setData] = useState<Job[]>([]);
  const [jobData, setJobData] = useState<Job | null>(null);

  useEffect(() => {
    loadActive();
  }, []);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const firstColumnValues = extractCNPJs(text);
      SendFile(firstColumnValues);
    };
    reader.readAsText(file);
    event.target.value = '';
    setTimeout(() => {
      loadActive();
    }, 1000);
  }

  async function SendFile(data: string[]) {
    try {
      await CnpjUpload({ cnpjs: data });
      toast.success(`${data.length} CNPJs enviados para análise`);
    } catch {
      toast.error('Erro ao enviar o arquivo');
    }
  }

  async function loadActive() {
    try {
      const result = await CnpjResult();
      if (!result) throw Error;
      setData(result);
    } catch {
      toast.error('Erro na consulta de atividade');
    }
  }
  async function loadActiveById(id: string) {
    try {
      const result = await CnpjResultById(id);
      if (!result) throw Error;
      setJobData(result);
    } catch {
      toast.error('Erro na consulta de atividade');
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {jobData?.results ? (
        <>
          <ArrowLeft onClick={() => setJobData(null)} />
          <TotalChart
            data={{
              total: jobData.results.totalCnpj,
              count: jobData.results.totalUploadCnpj,
            }}
          />
          <EmpresasPorBairroChart data={jobData.results.bairros} />
          <CapitalSocialChart data={jobData.results.capitalSocial} />
          <IdadeEmpresasChart data={jobData.results.idadeEmpresas} />
        </>
      ) : (
        <>
              <div className="w-full flex flex-row justify-between">
            <Label htmlFor="file">Arquivo CNPJ</Label>

            <Tooltip>
              <TooltipTrigger>
                <InfoIcon />
              </TooltipTrigger>
              <TooltipContent>
                <p>Garanta que o CNPJ seja a primeira coluna do arquivo!</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <label className="block w-full border rounded p-2 text-gray-500 cursor-pointer text-sm">
            Selecione um arquivo .CSV
            <input
              id="file"
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <div className="flex items-center justify-end mt-4">
              <RefreshCcw
                className="cursor-pointer"
                onClick={() => loadActive()}
              />
            </div>
            <DataTable data={data} loadActiveById={loadActiveById} />
          </div>
        </>
      )}
    </div>
  );
}
