import { SearchCompany } from '@/services/utils';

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

export async function exportToCSV(data: any, fileName = `tabela.csv`) {
  if (!data && data.search) return;
  try {
    const response = await SearchCompany({
      data: data.search,
      pageSize: 200000,
    });
    const rows = response?.data;
    if (!rows || rows.length === 0) return;

    const headers = Object.keys(rows[0]);
    const csvRows = [];
    csvRows.push(headers.join(','));
    for (const row of rows) {
      const values = headers.map((h) => `"${row[h] ?? ''}"`);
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
