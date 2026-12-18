export type Socio = {
  id: string;
  cnpjBasico: string;
  identificador: number;
  nomeSocio: string;
  cnpjCpf: string;
  qualificacao: string;
  dataEntrada: string; // ou Date se você parsear
  pais: string;
  representanteLegal: string;
  nomeRepresentante: string;
  qualificacaoRep: string;
  faixaEtaria: string;
};

export type Simples = {
  cnpjBasico: string;
  opcaoSimples: boolean;
  dataOpcao: string | null; // pode ser string ISO ou null
  exclusaoSimples: string | null;
  opcaoMEI: boolean;
  dataOpcaoMEI: string | null;
  exclusaoMEI: string | null;
};

export type QualificacaoRespRel = {
  codigo: string;
  descricao: string;
};

export type NaturezaJuridicaRel = {
  codigo: string;
  descricao: string;
};

export type Empresa = {
  cnpjBasico: string;
  razaoSocial: string;
  naturezaJuridica: string;
  qualificacaoResp: string;
  capitalSocial: number | null;
  porte: string;
  enteFederativo: string;
  socios?: Socio[];
  simples?: Simples;
  qualificacaoRespRel?: QualificacaoRespRel;
  naturezaJuridicaRel?: NaturezaJuridicaRel;
};

export type Estabelecimento = {
  cnpj: string;
  cnpjBasico: string;
  matrizFilial: number;
  nomeFantasia: string;
  situacaoCadastral: number;
  dataSituacao: string; // ou Date, se for convertido
  motivoSituacao: string;
  nomeCidadeExterior: string;
  pais: { codigo: string; descricao: string };
  paisCode: string;
  dataInicioAtividade: string; // ou Date
  cnaePrincipal: string;
  cnaeSecundaria: string;
  tipoLogradouro: string;
  enderecoLogradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cep: string;
  uf: string;
  municipio: { codigo: string; descricao: string };
  municipioCode: string;
  ddd1: string;
  telefone1: string;
  ddd2: string;
  telefone2: string;
  dddFax: string;
  telefoneFax: string;
  email: string;
  situacaoEspecial: string;
  dataSituacaoEspecial: string | null; // ou Date | null
  empresa: Empresa;
};

export type ActivityType = 'error' | 'info' | 'import' | 'update';

export type LogActivityParams = {
  id: string;
  userId?: string;
  endpoint?: string;
  message: string;
  stackTrace?: string;
  type: ActivityType;
  user?: {
    email: string;
    name: string;
  };
  createdAt: Date;
};

export type Cnae = {
  codigo: string;
  descricao: string;
};

export type JobResults = {
  totalCnpj: number;
  totalUploadCnpj: number;
  bairros: Record<string, number>;
  capitalSocial: Record<string, number>;
  idadeEmpresas: Record<string, number>;
};

export type Job = {
  id: string;
  status: 'pending' | 'processing' | 'finished' | 'failed';
  createdAt: Date;
  finishedAt?: Date;
  results?: JobResults;
};

/** Form fields sent to the search; repeated fields become arrays. */
export type SearchQuery = Record<string, string | string[]>;

export type SearchCompanyPayload = {
  data: SearchQuery;
  cursorId?: string;
  pageSize?: number;
};

export type SearchCompanyResponse = {
  data: Estabelecimento[];
  hasNextPage?: boolean;
  nextCursor?: string;
};
