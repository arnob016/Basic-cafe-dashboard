'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface OrderTypeChartProps {
  data: Array<{ type: string; value: number; count: number }>;
}

export function OrderTypeChart({ data }: OrderTypeChartProps) {
  const COLORS = ['#8D5638', '#CABA9C', '#D4AF9D'];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream h-full flex flex-col">
      <div>
        <h2 className="text-lg font-semibold text-dark-gray">Order Types 🍵</h2>
        <p className="text-sm text-muted-foreground mt-1">Distribution today </p>
      </div>

      <div className="mt-6 flex-1 flex items-center justify-center">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}%`} />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value, entry) => `${entry.payload.type} (${entry.payload.count})`}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
