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
import { SearchCity } from '@/services/utils';
import { capitalizeWords } from '@/utils';

type City = {
  codigo: string; // código do município
  descricao: string; // nome do município
};

export function SelectCity() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [data, setData] = useState<City[]>([]);
  const [selected, setSelected] = useState<City[]>([]);

  useEffect(() => {
    if (query.length > 2) {
      searchCity(query);
    }
  }, [query]);

  async function searchCity(q: string) {
    try {
      const result = await SearchCity(q);
      const formatted = result.map((i: City) => ({
        codigo: i.codigo,
        descricao: capitalizeWords(i.descricao),
      }));
      setData(formatted);
    } catch {
      setData([]);
    }
  }

  const toggleSelect = (city: City) => {
    setSelected((prev) => {
      if (prev.find((c) => c.codigo === city.codigo)) {
        // se já estiver selecionada, remove
        return prev.filter((c) => c.codigo !== city.codigo);
      }
      // senão adiciona
      return [...prev, city];
    });
  };

  return (
    <div className="grid gap-3">
      <label className="text-sm font-medium">Municípios</label>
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
                : 'Selecione um Município'}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[400px] p-0">
          <Command>
            <CommandInput
              placeholder="Buscar Município..."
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
                    className="truncate"
                  >
                    <span className="truncate"> {i.descricao}</span>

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
        name="cities"
        value={selected.map((c) => c.codigo).join(',')}
      />
    </div>
  );
}
