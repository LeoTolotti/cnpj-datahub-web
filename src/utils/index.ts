import { SearchCompany } from '@/services/utils';
import type { Estabelecimento } from '@/services/types';
import type { DataEstabelecimento } from '@/app/dashboard/page';

// Optional geocoding fields some API responses include
type CompanyRow = Estabelecimento & {
  geo?: {
    cep?: string;
    latitude?: number;
    longitude?: number;
    fonte?: string;
    precisao?: string;
    updatedAt?: string;
  };
};

export function getInitials(fullName: string): string {
  return fullName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

export function capitalizeWords(str: string): string {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function formatCNPJ(cnpj: string): string {
  if (!cnpj) return '';
  const value = String(cnpj).replace(/\D/g, '');
  if (value.length !== 14) return value;
  return value.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    '$1.$2.$3/$4-$5',
  );
}

export function getDate() {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0'); // mês começa em 0
  const year = String(today.getFullYear()).slice(-2); // pega só os 2 últimos dígitos do ano
  return `${day}-${month}-${year}`;
}

// Flatten específico para a sua estrutura
function flattenCompanyRow(row: CompanyRow) {
  return {
    cnpj: row.cnpj,
    cnpjBasico: row.cnpjBasico,
    matrizFilial: row.matrizFilial,
    nomeFantasia: row.nomeFantasia,
    situacaoCadastral: row.situacaoCadastral,
    dataSituacao: row.dataSituacao,
    motivoSituacao: row.motivoSituacao,
    nomeCidadeExterior: row.nomeCidadeExterior,
    paisCode: row.paisCode,
    dataInicioAtividade: row.dataInicioAtividade,
    cnaePrincipal: row.cnaePrincipal,
    cnaeSecundaria: row.cnaeSecundaria,
    tipoLogradouro: row.tipoLogradouro,
    enderecoLogradouro: row.enderecoLogradouro,
    numero: row.numero,
    complemento: row.complemento,
    bairro: row.bairro,
    cep: row.cep,
    uf: row.uf,
    municipioCode: row.municipioCode,
    ddd1: row.ddd1,
    telefone1: row.telefone1,
    ddd2: row.ddd2,
    telefone2: row.telefone2,
    dddFax: row.dddFax,
    telefoneFax: row.telefoneFax,
    email: row.email,
    situacaoEspecial: row.situacaoEspecial,
    dataSituacaoEspecial: row.dataSituacaoEspecial,
    empresa_cnpjBasico: row.empresa?.cnpjBasico ?? '',
    empresa_razaoSocial: row.empresa?.razaoSocial ?? '',
    empresa_naturezaJuridica: row.empresa?.naturezaJuridica ?? '',
    empresa_qualificacaoResp: row.empresa?.qualificacaoResp ?? '',
    empresa_capitalSocial: row.empresa?.capitalSocial ?? '',
    empresa_porte: row.empresa?.porte ?? '',
    empresa_enteFederativo: row.empresa?.enteFederativo ?? '',
    municipio_codigo: row.municipio?.codigo ?? '',
    municipio_descricao: row.municipio?.descricao ?? '',
    geo_cep: row.geo?.cep ?? '',
    geo_latitude: row.geo?.latitude ?? '',
    geo_longitude: row.geo?.longitude ?? '',
    geo_fonte: row.geo?.fonte ?? '',
    geo_precisao: row.geo?.precisao ?? '',
    geo_updatedAt: row.geo?.updatedAt ?? '',
  };
}

export async function exportToCSV(
  data: DataEstabelecimento,
  fileName = `tabela.csv`,
) {
  if (!data?.search) return;
  try {
    const response = await SearchCompany({
      data: data.search,
      pageSize: 200000,
    });

    const rows = response?.data;
    if (!rows || rows.length === 0) return;

    const flattenedRows = rows.map(flattenCompanyRow);

    // Pegando todas as colunas na ordem exata
    const headers = Object.keys(flattenedRows[0]);

    const csvRows = [];
    csvRows.push(headers.join(','));

    for (const row of flattenedRows) {
      const values = headers.map((h) => {
        const val = row[h as keyof typeof row];
        if (val === null || val === undefined) return '""';
        return `"${String(val).replace(/"/g, '""')}"`; // escape aspas
      });
      csvRows.push(values.join(','));
    }

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.href = url;
    a.download = `${getDate()}-${fileName}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (error) {
    console.error('Erro ao buscar empresa:', error);
  }
}
