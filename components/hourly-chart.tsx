'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

interface HourlyChartProps {
  data: Array<{ hour: string; sales: number; orders: number }>;
}

export function HourlyChart({ data }: HourlyChartProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream smooth-transition card-hover-lift">
      <div>
        <h2 className="text-lg font-semibold text-dark-gray">Hourly Sales 💸</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Revenue throughout the day
        </p>
      </div>

      <div className="mt-6 h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8D5638" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#8D5638" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0ede8" />
            <XAxis
              dataKey="hour"
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
              formatter={(value) => `$${value}`}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#8D5638"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorSales)"
              dot={{ fill: '#8D5638', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
