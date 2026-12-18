import { API } from './api';
import type {
  Job,
  SearchCompanyPayload,
  SearchCompanyResponse,
} from './types';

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

export async function SearchCompany(
  payload: SearchCompanyPayload,
): Promise<SearchCompanyResponse> {
  const res = await API.post<SearchCompanyResponse>(`company`, payload);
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

export async function CnpjResult(): Promise<Job[]> {
  const res = await API.get<Job[]>(`cnpjs/results`);
  return res.data;
}

export async function CnpjResultById(jobId: string): Promise<Job> {
  const res = await API.get<Job>(`cnpjs/results/${jobId}`);
  return res.data;
}

//LIMPAR TABELAS
export async function ClearTable() {
  const res = await API.get(`clear/`);
  return res.data;
}
