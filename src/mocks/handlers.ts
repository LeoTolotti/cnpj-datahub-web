import { delay, http, HttpResponse } from 'msw';
import type { Estabelecimento, Job, SearchCompanyPayload } from '@/services/types';
import { activityLogs, analyse, cities, cnaes, companies, jobs } from './data';

// Matches /demo-api on any base path (local dev or GitHub Pages)
export const DEMO_API = '*/demo-api';
const PAGE_SIZE = 20;

const asList = (value?: string | string[]) =>
  value === undefined || value === '' ? [] : Array.isArray(value) ? value : [value];

const normalise = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();

export function filterCompanies(query: SearchCompanyPayload['data']) {
  const text = (key: string) => asList(query[key])[0]?.trim();
  const razaoSocial = text('razaoSocial');
  const nomeFantasia = text('nomeFantasia');
  const cnpj = text('cnpj')?.replace(/\D/g, '');
  const uf = text('uf');
  const porte = text('porte');
  const matrizFilial = text('matrizFilial');
  const cityCodes = asList(query.cities);
  const cnaeCodes = asList(query.cnaes);

  return companies.filter(
    (c: Estabelecimento) =>
      (!razaoSocial || normalise(c.empresa.razaoSocial).includes(normalise(razaoSocial))) &&
      (!nomeFantasia || normalise(c.nomeFantasia).includes(normalise(nomeFantasia))) &&
      (!cnpj || c.cnpj.includes(cnpj)) &&
      (!uf || c.uf === uf) &&
      (!porte || c.empresa.porte === porte) &&
      (!matrizFilial || (matrizFilial === 'MATRIZ' ? c.matrizFilial === 1 : c.matrizFilial === 2)) &&
      (cityCodes.length === 0 || cityCodes.includes(c.municipioCode)) &&
      (cnaeCodes.length === 0 || cnaeCodes.includes(c.cnaePrincipal)),
  );
}

export const handlers = [
  // Any email and password work in the demo
  http.post(`${DEMO_API}/login`, async ({ request }) => {
    const { email } = (await request.json()) as { email: string };
    await delay(300);
    return HttpResponse.json({ token: 'demo-token', user: { name: email.split('@')[0] } });
  }),
  http.post(`${DEMO_API}/register`, () => HttpResponse.json({ ok: true })),
  http.post(`${DEMO_API}/forgot`, () => HttpResponse.json({ ok: true })),

  http.get(`${DEMO_API}/city/:query`, ({ params }) => {
    const query = normalise(String(params.query));
    return HttpResponse.json(cities.filter((c) => c.descricao.includes(query)));
  }),
  http.get(`${DEMO_API}/cnae/:query`, ({ params }) => {
    const query = normalise(String(params.query));
    return HttpResponse.json(
      cnaes.filter((c) => c.descricao.includes(query) || c.codigo.startsWith(query)),
    );
  }),
  http.post(`${DEMO_API}/cnaes`, async ({ request }) => {
    const codes = (await request.json()) as string[];
    return HttpResponse.json(cnaes.filter((c) => codes.includes(c.codigo)));
  }),

  http.post(`${DEMO_API}/company`, async ({ request }) => {
    const payload = (await request.json()) as SearchCompanyPayload;
    await delay(400);
    const results = filterCompanies(payload.data);
    const pageSize = payload.pageSize ?? PAGE_SIZE;
    const start = payload.cursorId
      ? results.findIndex((c) => c.cnpj === payload.cursorId) + 1
      : 0;
    const page = results.slice(start, start + pageSize);
    const hasNextPage = start + pageSize < results.length;
    return HttpResponse.json({
      data: page,
      hasNextPage,
      nextCursor: hasNextPage ? page[page.length - 1].cnpj : undefined,
    });
  }),
  http.get(`${DEMO_API}/company/:cnpj`, ({ params }) => {
    const company = companies.find((c) => c.cnpj === params.cnpj);
    return company
      ? HttpResponse.json(company)
      : HttpResponse.json({ error: 'Not found' }, { status: 404 });
  }),

  http.get(`${DEMO_API}/activitylogs`, () => HttpResponse.json(activityLogs)),

  http.post(`${DEMO_API}/cnpjs/upload`, async ({ request }) => {
    const { cnpjs } = (await request.json()) as { cnpjs: string[] };
    // Match uploaded CNPJs; if none are in the demo base, analyse a sample
    const matched = companies.filter((c) => cnpjs.includes(c.cnpj));
    const selected = matched.length > 0 ? matched : companies.slice(0, Math.min(cnpjs.length, companies.length));
    const job: Job = {
      id: `job-demo-${jobs.length + 1}`,
      status: 'finished',
      createdAt: new Date(),
      finishedAt: new Date(),
      results: analyse(selected),
    };
    jobs.unshift(job);
    return HttpResponse.json({ jobId: job.id });
  }),
  http.get(`${DEMO_API}/cnpjs/results`, () => HttpResponse.json(jobs)),
  http.get(`${DEMO_API}/cnpjs/results/:id`, ({ params }) => {
    const job = jobs.find((j) => j.id === params.id);
    return job
      ? HttpResponse.json(job)
      : HttpResponse.json({ error: 'Not found' }, { status: 404 });
  }),

  // Admin actions are no-ops in the demo
  http.get(`${DEMO_API}/download`, () => HttpResponse.json({ ok: true })),
  http.get(`${DEMO_API}/import/:file`, () => HttpResponse.json({ ok: true })),
  http.get(`${DEMO_API}/clear/`, () => HttpResponse.json({ ok: true })),
];
