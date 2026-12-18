import { Button } from '../ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

import { SelectCity } from './selectCity';
import { SelectState } from './selectState';
import { SelectCnae } from './selectCnae';
import { SearchCompany } from '@/services/utils';
import type { DataTableProps } from '.';
import type { SearchQuery } from '@/services/types';

export function SearchForm({ setData }: DataTableProps) {
  const [loading, setLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  async function onFinish(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const query: SearchQuery = {};

    formData.forEach((value, key) => {
      const current = query[key];
      if (current) {
        query[key] = Array.isArray(current)
          ? [...current, value.toString()]
          : [current, value.toString()];
      } else {
        query[key] = value.toString();
      }
    });

    try {
      const response = await SearchCompany({
        data: query,
      });
      setData({ search: query, data: response });
    } catch (error) {
      setData(null);
      console.error('Erro ao buscar empresa:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onFinish}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-row gap-6">
          <div className="grid gap-3 w-2/4">
            <Label htmlFor="razaoSocial">Razão Social</Label>
            <Input
              id="razaoSocial"
              name="razaoSocial"
              placeholder="Digite a razão social..."
            />
          </div>
          <div className="grid gap-3 w-2/4">
            <Label htmlFor="cnpj">CNPJ</Label>
            <Input id="cnpj" name="cnpj" placeholder="Digite o CNPJ..." />
          </div>
        </div>
        <div className="flex flex-row gap-6">
          <div className="grid gap-3 w-2/6">
            <SelectCnae />
          </div>
          <div className="grid gap-3 w-2/6">
            <SelectCity />
          </div>

          <div className="grid gap-3 w-2/6">
            <SelectState />
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-fit"
        >
          {showAdvanced
            ? 'Esconder filtros avançados'
            : 'Mostrar filtros avançados'}
        </Button>

        {/* AVANÇADOS */}
        {showAdvanced && (
          <div className="flex flex-col gap-6 border p-4 rounded-md bg-muted/20">
            <div className="grid gap-3">
              <Label htmlFor="cep">CEP</Label>
              <Input id="cep" name="cep" placeholder="Digite o CEP..." />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="nomeFantasia">Nome Fantasia</Label>
              <Input
                id="nomeFantasia"
                name="nomeFantasia"
                placeholder="Digite o nome fantasia..."
              />
            </div>

            <div className="grid gap-3">
              <Label>Data de Abertura</Label>
              <div className="flex gap-2">
                <Input type="date" name="dataAberturaInicio" />
                <Input type="date" name="dataAberturaFim" />
              </div>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="porte">Porte da Empresa</Label>
              <Select name="porte">
                <SelectTrigger id="porte">
                  <SelectValue placeholder="Selecione o porte" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MEI">MEI</SelectItem>
                  <SelectItem value="EPP">EPP</SelectItem>
                  <SelectItem value="MEDIO">Médio</SelectItem>
                  <SelectItem value="GRANDE">Grande</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="naturezaJuridica">Natureza Jurídica</Label>
              <Input
                id="naturezaJuridica"
                name="naturezaJuridica"
                placeholder="Digite a natureza jurídica..."
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="matrizFilial">Tipo</Label>
              <Select name="matrizFilial">
                <SelectTrigger id="matrizFilial">
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MATRIZ">Matriz</SelectItem>
                  <SelectItem value="FILIAL">Filial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* BOTÃO SUBMIT */}
        <div className="flex flex-col gap-3">
          <Button
            variant="default"
            type="submit"
            className="bg-[#646cff] flex justify-center items-center"
            disabled={loading}
          >
            {loading ? (
              <span className="loader w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              'Pesquisar'
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
