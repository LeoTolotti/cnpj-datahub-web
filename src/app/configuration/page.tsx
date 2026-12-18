import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  ClearTable,
  DownloadFiles,
  ImportFiles as ImportFilesService,
} from '@/services/utils';
import { pathRoutes } from '../routes/paths';
import { TextSearch } from 'lucide-react';
import { toast } from 'sonner';

export default function ConfigurationPage() {
  const [loading, setLoading] = useState(false);

  async function handleDownloadFiles() {
    setLoading(true);
    try {
      await DownloadFiles();
      toast.success('Arquivos baixados');
    } catch {
      toast.error('Erro ao baixar arquivos');
    } finally {
      setLoading(false);
    }
  }

  async function handleImportFiles(file?: string) {
    setLoading(true);
    try {
      await ImportFilesService(file);
      toast.success('Arquivos importados');
    } catch {
      toast.error('Erro ao importar arquivos');
    } finally {
      setLoading(false);
    }
  }

  async function clearTableDB() {
    setLoading(true);
    try {
      await ClearTable();
      toast.success('Tabelas limpas');
    } catch {
      toast.error('Erro ao limpar as tabelas');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col p-10">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <Link to={pathRoutes.home}>
          <TextSearch className="!size-5" />
          <span className="text-base font-semibold">CNPJ Datahub</span>
        </Link>
        <div className="w-2/6 flex flex-col  gap-2">
          <Button
            onClick={handleDownloadFiles}
            variant="default"
            className="bg-[#646cff] flex justify-center items-center"
            disabled={loading}
          >
            {loading ? (
              <span className="loader w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              'Download'
            )}
          </Button>
          {[
            '',
            'paises',
            'municipios',
            'naturezas',
            'qualificacoes',
            'cnaes',
            'motivos',
            'empresas',
            'simples',
            'socios',
            'estabelecimentos',
          ].map((i) => {
            return (
              <Button
                onClick={() => handleImportFiles(i)}
                variant="default"
                className="bg-[#646cff] flex justify-center items-center"
                disabled={loading}
              >
                {loading ? (
                  <span className="loader w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  `Import ${i}`
                )}
              </Button>
            );
          })}
          <Button
            onClick={clearTableDB}
            variant="default"
            className="bg-[#646cff] flex justify-center items-center"
            disabled={loading}
          >
            {loading ? (
              <span className="loader w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              'LIMPAR TABELA ESTABELECIMENTO'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
