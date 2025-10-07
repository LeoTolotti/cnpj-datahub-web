import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { SearchCnae } from '@/services/utils';
import { capitalizeWords } from '@/utils';
import type { Cnae } from '@/services/types';

export function SelectCnae() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [data, setData] = useState<Cnae[]>([]);
  const [selected, setSelected] = useState<Cnae[]>([]);

  useEffect(() => {
    if (query.length > 2) {
      searchCnae(query);
    }
  }, [query]);

  async function searchCnae(q: string) {
    try {
      const result = await SearchCnae(q);
      const formatted = result.map((i: Cnae) => ({
        codigo: i.codigo,
        descricao: capitalizeWords(i.descricao),
      }));
      setData(formatted);
    } catch {
      setData([]);
    }
  }

  const toggleSelect = (cnae: Cnae) => {
    setSelected((prev) => {
      if (prev.find((c) => c.codigo === cnae.codigo)) {
        return prev.filter((c) => c.codigo !== cnae.codigo);
      }
      return [...prev, cnae];
    });
  };

  return (
    <div className="grid gap-3">
      <label className="text-sm font-medium">CNAE</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className="w-full justify-between truncate"
          >
            <span className="truncate">
              {selected.length > 0
                ? selected.map((c) => c.descricao).join(', ')
                : 'Selecione um CNAE'}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[400px] p-0">
          <Command>
            <CommandInput
              placeholder="Buscar CNAE..."
              value={query}
              onValueChange={setQuery}
            />
            <CommandList>
              <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
              <CommandGroup>
                {data.map((i) => (
                  <CommandItem
                    key={i.codigo}
                    value={`${i.descricao} ${i.codigo}`}
                    onSelect={() => toggleSelect(i)}
                    className="truncate" // <-- truncar texto longo
                  >
                    <span className="truncate">
                      {i.codigo}-{i.descricao}
                    </span>
                    {selected.find((c) => c.codigo === i.codigo) && (
                      <span className="ml-auto text-xs text-green-500">✔</span>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <input
        type="hidden"
        name="cnaes"
        value={selected.map((c) => c.codigo).join(',')}
      />
    </div>
  );
}
