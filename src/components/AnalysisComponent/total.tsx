import { PieChart, Pie, Tooltip, Legend, Cell } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegendContent,
} from '../ui/chart';

export function TotalChart({ data }: { data: any }) {
  //TODO
  const { count, total = 100 } = data;
  console.log({ count });
  console.log({ total });
  const chartData = [
    { name: 'Selecionadas', value: count },
    { name: 'Restante', value: total - count },
  ];

  const colors = ['#3b82f6', '#e5e7eb']; // azul para selecionadas, cinza para o resto

  const chartConfig = {
    Selecionadas: { label: 'Selecionadas', color: colors[0] },
    Restante: { label: 'Restante', color: colors[1] },
  };

  return (
    <ChartContainer config={chartConfig} className="w-full h-[300px]">
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          label={(entry) =>
            `${entry.name}: ${((entry.value / total) * 100).toFixed(1)}%`
          }
          outerRadius={100}
        >
          {chartData.map((_, index) => (
            <Cell key={index} fill={colors[index]} />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltipContent />} />
        <Legend content={<ChartLegendContent />} />
      </PieChart>
    </ChartContainer>
  );
}
