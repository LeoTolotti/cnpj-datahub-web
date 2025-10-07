import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

export function SelectState() {
  return (
    <div className="grid gap-3">
      <Label htmlFor="uf">UF</Label>
      <Select name="uf">
        <SelectTrigger id="uf">
          <SelectValue placeholder="Selecione a UF" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="AC">AC</SelectItem>
          <SelectItem value="AL">AL</SelectItem>
          <SelectItem value="AP">AP</SelectItem>
          <SelectItem value="AM">AM</SelectItem>
          <SelectItem value="BA">BA</SelectItem>
          <SelectItem value="CE">CE</SelectItem>
          <SelectItem value="DF">DF</SelectItem>
          <SelectItem value="ES">ES</SelectItem>
          <SelectItem value="GO">GO</SelectItem>
          <SelectItem value="MA">MA</SelectItem>
          <SelectItem value="MT">MT</SelectItem>
          <SelectItem value="MS">MS</SelectItem>
          <SelectItem value="MG">MG</SelectItem>
          <SelectItem value="PA">PA</SelectItem>
          <SelectItem value="PB">PB</SelectItem>
          <SelectItem value="PR">PR</SelectItem>
          <SelectItem value="PE">PE</SelectItem>
          <SelectItem value="PI">PI</SelectItem>
          <SelectItem value="RJ">RJ</SelectItem>
          <SelectItem value="RN">RN</SelectItem>
          <SelectItem value="RS">RS</SelectItem>
          <SelectItem value="RO">RO</SelectItem>
          <SelectItem value="RR">RR</SelectItem>
          <SelectItem value="SC">SC</SelectItem>
          <SelectItem value="SP">SP</SelectItem>
          <SelectItem value="SE">SE</SelectItem>
          <SelectItem value="TO">TO</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
