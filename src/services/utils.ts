import { API } from './api';

export async function SearchCity(query: string) {
  const res = await API.get(`city/${query}`);
  return res.data;
}

export async function SearchCnae(query: string) {
  const res = await API.get(`cnae/${query}`);
  return res.data;
}

export async function SearchCnaes(query: string[]) {
  const res = await API.post(`cnaes`, query);
  return res.data;
}

export async function SearchCompany(payload: Record<string, any>) {
  const res = await API.post(`company`, payload);
  return res.data;
}

export async function SearchCompanyByCnpj({ cnpj }: { cnpj: string }) {
  const res = await API.get(`company/${cnpj}`);
  return res.data;
}

export async function SearchActivityLogs() {
  const res = await API.get(`activitylogs`);
  return res.data;
}

export async function ImportFiles(file?: string) {
  const res = await API.get(`import/${file}`);
  return res.data;
}

export async function DownloadFiles() {
  const res = await API.get(`download`);
  return res.data;
}

export async function CnpjUpload(payload: { cnpjs: string[] }) {
  const res = await API.post(`cnpjs/upload`, payload);
  return res.data;
}

export async function CnpjResult() {
  const res = await API.get(`cnpjs/results`);
  return res.data;
}

export async function CnpjResultById(jobId: string) {
  const res = await API.get(`cnpjs/results/${jobId}`);
  return res.data;
}

//LIMPAR TABELAS
export async function ClearTable() {
  const res = await API.get(`clear/`);
  return res.data;
}
