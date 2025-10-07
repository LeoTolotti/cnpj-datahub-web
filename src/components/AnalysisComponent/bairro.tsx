'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegendContent,
} from '../ui/chart';

export function EmpresasPorBairroChart({
  data,
}: {
  data: Record<string, number>;
}) {
  console.log(data);
  const chartData = Object.entries(data)
    .map(([bairro, total]) => ({ bairro, total }))
    .sort((a, b) => b.total - a.total) // ordena do maior para o menor
    .slice(0, 10); // mostra só os 10 principais

  const chartConfig = {
    total: {
      label: 'Empresas',
      color: '#06b6d4',
    },
  };

  return (
    <ChartContainer config={chartConfig} className="w-full h-[400px]">
      <BarChart data={chartData} layout="vertical">
        <XAxis type="number" />
        <YAxis dataKey="bairro" type="category" width={100} />
        <Tooltip content={<ChartTooltipContent />} />
        <Legend content={<ChartLegendContent />} />
        <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
