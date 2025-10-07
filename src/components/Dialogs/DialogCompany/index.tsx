import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Cnae, Estabelecimento } from '@/services/types';
import { SearchCnaes, SearchCompanyByCnpj } from '@/services/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { StatusBadge } from '@/components/BadgeSituacao';
import { capitalizeWords, formatCNPJ } from '@/utils';

interface DialogCompanyProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  data: { cnpj: string } | null;
}

export function DialogCompany({ open, setOpen, data }: DialogCompanyProps) {
  const [company, setCompany] = useState<Estabelecimento | null>(null);
  const [cnaes, setCnaes] = useState<
    { codigo: string; descricao: string }[] | null
  >(null);

  useEffect(() => {
    if (!data?.cnpj) return;

    const fetchCompany = async () => {
      try {
        const response = await SearchCompanyByCnpj({ cnpj: data.cnpj });
        setCompany(response);
      } catch (error) {
        console.error('Erro ao buscar empresa:', error);
        setCompany(null);
        setOpen(false);
      }
    };

    fetchCompany();
  }, [data, setOpen]);

  useEffect(() => {
    if (!company) return;

    const cnaesList: string[] = [];

    if (company.cnaePrincipal) {
      cnaesList.push(company.cnaePrincipal);
    }

    if (company.cnaeSecundaria) {
      cnaesList.push(...company.cnaeSecundaria.split(',').filter(Boolean));
    }

    if (cnaesList.length > 0) {
      searchCnaes(cnaesList);
    }
  }, [company]);

  async function searchCnaes(q: string[]) {
    try {
      const result = await SearchCnaes(q);
      const formatted = result.map((i: Cnae) => ({
        codigo: i.codigo,
        descricao: capitalizeWords(i.descricao),
      }));
      setCnaes(formatted);
    } catch {
      setCnaes([]);
    }
  }

  if (!company) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Carregando...</DialogTitle>
            <DialogDescription>
              Buscando informações da empresa...
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-6xl max-h-[90vh] p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle>{company.nomeFantasia}</DialogTitle>
          <DialogDescription>
            CNPJ: {company.cnpj} - {company.municipio?.descricao}, {company.uf}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[75vh] p-4">
          {/* Dados Básicos */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Dados da Empresa</h3>
              <p>
                <strong>Razão Social:</strong> {company.empresa?.razaoSocial}
              </p>
              <p>
                <strong>CNPJ:</strong> {formatCNPJ(company.cnpj)}
              </p>
              <p>
                <strong>Matriz/Filial:</strong>{' '}
                {company.matrizFilial === 1 ? 'Matriz' : 'Filial'}
              </p>
              <p>
                <strong>Situação:</strong>{' '}
                {StatusBadge({ situacao: company.situacaoCadastral })}
              </p>
              <p>
                <strong>Data de Início:</strong>{' '}
                {new Date(company.dataInicioAtividade).toLocaleDateString()}
              </p>
              <p>
                <strong>Capital Social:</strong> R${' '}
                {company.empresa?.capitalSocial?.toLocaleString()}
              </p>
              <p>
                <strong>Porte:</strong> {company.empresa?.porte}
              </p>
              <p>
                <strong>Natureza Jurídica:</strong>{' '}
                {company.empresa?.naturezaJuridicaRel?.descricao}
              </p>
              <p>
                <strong>Responsável:</strong>{' '}
                {company.empresa?.qualificacaoRespRel?.descricao}
              </p>
            </CardContent>
          </Card>

          <Separator />

          {/* Endereço */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Endereço</h3>
              <p>
                {company.tipoLogradouro} {company.enderecoLogradouro},{' '}
                {company.numero}{' '}
                {company.complemento && `- ${company.complemento}`}
              </p>
              <p>
                {company.bairro} - CEP: {company.cep}
              </p>
              <p>
                {company.municipio?.descricao}/{company.uf} -{' '}
                {company.pais?.descricao}
              </p>
            </CardContent>
          </Card>

          <Separator />

          {/* Contatos */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Contatos</h3>
              <p>
                <strong>Telefone 1:</strong> ({company.ddd1}){' '}
                {company.telefone1}
              </p>
              {company.telefone2 && (
                <p>
                  <strong>Telefone 2:</strong> ({company.ddd2}){' '}
                  {company.telefone2}
                </p>
              )}
              {company.telefoneFax && (
                <p>
                  <strong>Fax:</strong> ({company.dddFax}) {company.telefoneFax}
                </p>
              )}
              <p>
                <strong>Email:</strong> {company.email}
              </p>
            </CardContent>
          </Card>

          <Separator />

          {/* CNAE */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Atividades Econômicas</h3>
              {cnaes && (
                <div className=" flex flex-col">
                  <div className="flex flex-col">
                    <strong>CNAE Principal:</strong>
                    <p className="text-sm">
                      {cnaes?.find((c) => c.codigo === company.cnaePrincipal)
                        ?.descricao || '-'}
                    </p>
                  </div>
                  <div className="flex flex-col">
                    <strong>CNAE Secundária:</strong>
                    {company.cnaeSecundaria?.split(',').map((codigo) => {
                      const descricao =
                        cnaes?.find((c) => c.codigo === codigo)?.descricao ||
                        '-';
                      return (
                        <p key={codigo} className="text-sm">
                          {descricao}
                        </p>
                      );
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Separator />

          {/* Sócios */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Sócios</h3>
              <ul className="space-y-2">
                {company.empresa?.socios?.map((socio: any) => (
                  <li key={socio.id} className="border-b pb-2">
                    <p>
                      <strong>Nome:</strong> {socio.nomeSocio}
                    </p>
                    <p>
                      <strong>Documento:</strong> {socio.cnpjCpf}
                    </p>
                    <p>
                      <strong>Qualificação:</strong> {socio.qualificacao}
                    </p>
                    <p>
                      <strong>Entrada:</strong>{' '}
                      {new Date(socio.dataEntrada).toLocaleDateString()}
                    </p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Separator />

          {/* Simples */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Opção Simples/MEI</h3>
              <p>
                <strong>Simples:</strong>{' '}
                {company.empresa?.simples?.opcaoSimples ? 'Sim' : 'Não'}
              </p>
              <p>
                <strong>MEI:</strong>{' '}
                {company.empresa?.simples?.opcaoMEI ? 'Sim' : 'Não'}
              </p>
            </CardContent>
          </Card>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
