import type { Cnae, Estabelecimento, Job, LogActivityParams } from '@/services/types';

// Everything here is fictional: generated names, numbers and addresses used
// only by the demo mode. CNPJs are random and checked for nothing.

function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const random = seededRandom(42);
const pick = <T,>(items: T[]) => items[Math.floor(random() * items.length)];
const digits = (length: number) =>
  Array.from({ length }, () => Math.floor(random() * 10)).join('');

export const cities = [
  { codigo: '7107', descricao: 'SAO PAULO', uf: 'SP' },
  { codigo: '6001', descricao: 'RIO DE JANEIRO', uf: 'RJ' },
  { codigo: '4123', descricao: 'BELO HORIZONTE', uf: 'MG' },
  { codigo: '7535', descricao: 'CURITIBA', uf: 'PR' },
  { codigo: '8801', descricao: 'PORTO ALEGRE', uf: 'RS' },
  { codigo: '8105', descricao: 'FLORIANOPOLIS', uf: 'SC' },
];

export const cnaes: Cnae[] = [
  { codigo: '6201501', descricao: 'DESENVOLVIMENTO DE PROGRAMAS DE COMPUTADOR SOB ENCOMENDA' },
  { codigo: '6204000', descricao: 'CONSULTORIA EM TECNOLOGIA DA INFORMACAO' },
  { codigo: '4712100', descricao: 'COMERCIO VAREJISTA DE MERCADORIAS EM GERAL' },
  { codigo: '5611201', descricao: 'RESTAURANTES E SIMILARES' },
  { codigo: '1091102', descricao: 'FABRICACAO DE PRODUTOS DE PADARIA' },
  { codigo: '1412601', descricao: 'CONFECCAO DE PECAS DE VESTUARIO' },
  { codigo: '6920601', descricao: 'ATIVIDADES DE CONTABILIDADE' },
  { codigo: '8599604', descricao: 'TREINAMENTO EM DESENVOLVIMENTO PROFISSIONAL' },
];

const neighbourhoods = ['CENTRO', 'JARDIM AMERICA', 'VILA NOVA', 'BELA VISTA', 'SANTA CRUZ', 'BOA VISTA'];
const streets = ['DAS FLORES', 'SAO JOAO', 'DOS ANDRADAS', 'XV DE NOVEMBRO', 'SETE DE SETEMBRO'];
const prefixes = ['AURORA', 'HORIZONTE', 'PRIMAVERA', 'ATLAS', 'NOVA ERA', 'ESTRELA', 'MONTE AZUL', 'RIO CLARO'];
const kinds = ['TECNOLOGIA', 'SOLUCOES', 'COMERCIO', 'ALIMENTOS', 'CONFECCOES', 'SERVICOS'];
const sizes = ['MEI', 'EPP', 'MEDIO', 'GRANDE'];
const statuses = [2, 2, 2, 2, 3, 4, 8];

function makeCompany(index: number): Estabelecimento {
  const city = pick(cities);
  const cnae = pick(cnaes);
  const cnpjBasico = digits(8);
  const matrizFilial = random() < 0.8 ? 1 : 2;
  const cnpj = `${cnpjBasico}${matrizFilial === 1 ? '0001' : '0002'}${digits(2)}`;
  const name = `${pick(prefixes)} ${pick(kinds)}`;
  const year = 1995 + Math.floor(random() * 30);
  const opened = `${year}-${String(1 + Math.floor(random() * 12)).padStart(2, '0')}-15`;

  return {
    cnpj,
    cnpjBasico,
    matrizFilial,
    nomeFantasia: name,
    situacaoCadastral: pick(statuses),
    dataSituacao: opened,
    motivoSituacao: '00',
    nomeCidadeExterior: '',
    pais: { codigo: '105', descricao: 'BRASIL' },
    paisCode: '105',
    dataInicioAtividade: opened,
    cnaePrincipal: cnae.codigo,
    cnaeSecundaria: pick(cnaes).codigo,
    tipoLogradouro: 'RUA',
    enderecoLogradouro: pick(streets),
    numero: String(10 + Math.floor(random() * 2000)),
    complemento: '',
    bairro: pick(neighbourhoods),
    cep: digits(8),
    uf: city.uf,
    municipio: { codigo: city.codigo, descricao: city.descricao },
    municipioCode: city.codigo,
    ddd1: '11',
    telefone1: digits(8),
    ddd2: '',
    telefone2: '',
    dddFax: '',
    telefoneFax: '',
    email: `contato${index}@exemplo.com.br`,
    situacaoEspecial: '',
    dataSituacaoEspecial: null,
    empresa: {
      cnpjBasico,
      razaoSocial: `${name} LTDA`,
      naturezaJuridica: '2062',
      qualificacaoResp: '49',
      capitalSocial: Math.round(random() * 2_000_000),
      porte: pick(sizes),
      enteFederativo: '',
      naturezaJuridicaRel: { codigo: '2062', descricao: 'SOCIEDADE EMPRESARIA LIMITADA' },
      qualificacaoRespRel: { codigo: '49', descricao: 'SOCIO-ADMINISTRADOR' },
      socios: [
        {
          id: `s-${index}`,
          cnpjBasico,
          identificador: 2,
          nomeSocio: `SOCIO DEMONSTRACAO ${index}`,
          cnpjCpf: '***000000**',
          qualificacao: '49',
          dataEntrada: opened,
          pais: '105',
          representanteLegal: '',
          nomeRepresentante: '',
          qualificacaoRep: '',
          faixaEtaria: '4',
        },
      ],
      simples: {
        cnpjBasico,
        opcaoSimples: random() < 0.6,
        dataOpcao: opened,
        exclusaoSimples: null,
        opcaoMEI: false,
        dataOpcaoMEI: null,
        exclusaoMEI: null,
      },
    },
  };
}

export const companies: Estabelecimento[] = Array.from({ length: 150 }, (_, i) =>
  makeCompany(i + 1),
);

/** Aggregates a set of companies the same way the real analysis job does. */
export function analyse(selected: Estabelecimento[]): Job['results'] {
  const count = (key: (c: Estabelecimento) => string) =>
    selected.reduce<Record<string, number>>((acc, company) => {
      const value = key(company);
      acc[value] = (acc[value] ?? 0) + 1;
      return acc;
    }, {});

  const capitalRange = (value: number | null) => {
    if (!value || value < 100_000) return 'Até 100 mil';
    if (value < 500_000) return '100 a 500 mil';
    if (value < 1_000_000) return '500 mil a 1 mi';
    return 'Acima de 1 mi';
  };
  const ageRange = (opened: string) => {
    const age = new Date().getFullYear() - new Date(opened).getFullYear();
    if (age < 5) return 'Até 5 anos';
    if (age < 10) return '5 a 10 anos';
    if (age < 20) return '10 a 20 anos';
    return 'Mais de 20 anos';
  };

  return {
    totalCnpj: companies.length,
    totalUploadCnpj: selected.length,
    bairros: count((c) => c.bairro),
    capitalSocial: count((c) => capitalRange(c.empresa.capitalSocial)),
    idadeEmpresas: count((c) => ageRange(c.dataInicioAtividade)),
  };
}

const now = Date.now();
const hoursAgo = (hours: number) => new Date(now - hours * 3_600_000);

export const jobs: Job[] = [
  {
    id: 'job-demo-1',
    status: 'finished',
    createdAt: hoursAgo(26),
    finishedAt: hoursAgo(25.9),
    results: analyse(companies.slice(0, 40)),
  },
  {
    id: 'job-demo-2',
    status: 'finished',
    createdAt: hoursAgo(3),
    finishedAt: hoursAgo(2.9),
    results: analyse(companies.slice(40, 110)),
  },
];

export const activityLogs: LogActivityParams[] = [
  { id: 'log-1', type: 'import', message: 'Base de CNPJs importada', endpoint: '/import', createdAt: hoursAgo(48), user: { email: 'demo@exemplo.com', name: 'Demo' } },
  { id: 'log-2', type: 'info', message: 'Análise de CNPJs concluída', endpoint: '/cnpjs/upload', createdAt: hoursAgo(25), user: { email: 'demo@exemplo.com', name: 'Demo' } },
  { id: 'log-3', type: 'update', message: 'Tabela de municípios atualizada', endpoint: '/import/municipios', createdAt: hoursAgo(6), user: { email: 'demo@exemplo.com', name: 'Demo' } },
  { id: 'log-4', type: 'error', message: 'Arquivo de entrada sem a coluna CNPJ', endpoint: '/cnpjs/upload', stackTrace: 'ValidationError: missing column "cnpj"', createdAt: hoursAgo(2), user: { email: 'demo@exemplo.com', name: 'Demo' } },
];
