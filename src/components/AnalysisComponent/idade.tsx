import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import {
  ChartContainer,
  ChartLegendContent,
  ChartTooltipContent,
} from '../ui/chart';

export function IdadeEmpresasChart({ data }: { data: Record<string, number> }) {
  const chartData = Object.entries(data).map(([faixa, total]) => ({
    faixa,
    total,
  }));

  const chartConfig = {
    total: { label: 'Empresas', color: '#06b6d4' },
  };

  return (
    <ChartContainer config={chartConfig} className="w-full h-[400px]">
      <BarChart data={chartData}>
        <XAxis dataKey="faixa" />
        <YAxis />
        <Tooltip content={<ChartTooltipContent />} />
        <Legend content={<ChartLegendContent />} />
        <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
