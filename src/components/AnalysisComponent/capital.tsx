import { PieChart, Pie, Tooltip, Legend, Cell } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegendContent,
} from '../ui/chart';

export function CapitalSocialChart({ data }: { data: Record<string, number> }) {
  const chartData = Object.entries(data).map(([faixa, total]) => ({
    faixa,
    total,
  }));

  const chartConfig = {
    total: { label: 'Empresas', color: '#ffffff' },
  };

  const colors = [
    '#10b981',
    '#3b82f6',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6',
    '#06b6d4',
  ];

  return (
    <ChartContainer config={chartConfig} className="w-full h-[400px]">
      <PieChart>
        <Pie
          data={chartData}
          dataKey="total"
          nameKey="faixa"
          label
          outerRadius={130}
        >
          {chartData.map((_, index) => (
            <Cell key={index} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltipContent />} />
        <Legend content={<ChartLegendContent className="text-white" />} />
      </PieChart>
    </ChartContainer>
  );
}
