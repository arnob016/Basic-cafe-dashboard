import { TrendingUp, TrendingDown } from 'lucide-react';

interface KpiCardsProps {
  data: {
    totalSales: number;
    totalOrders: number;
    avgOrderValue: number;
    peakHour: string;
    topCategory: string;
  };
  salesTrend: 'up ⬆️' | 'down ⬇️';
  salesChangePercent: string;
}

export function KpiCards({
  data,
  salesTrend,
  salesChangePercent,
}: KpiCardsProps) {
  const cards = [
    {
      label: 'Total Sales 💼',
      value: `$${data.totalSales.toFixed(2)}`,
      subValue: `+${salesChangePercent}%`,
      trend: salesTrend,
      color: 'from-coffee-brown to-latte-beige',
      textColor: 'text-white',
    },
    {
      label: 'Orders Today',
      value: data.totalOrders,
      subValue: '+13 vs yesterday',
      trend: 'up',
      color: 'from-emerald-50 to-teal-50',
      textColor: 'text-dark-gray',
    },
    {
      label: 'Avg Order Value',
      value: `$${data.avgOrderValue.toFixed(2)}`,
      subValue: 'Good performance',
      trend: 'up',
      color: 'from-amber-50 to-orange-50',
      textColor: 'text-dark-gray',
    },
    {
      label: 'Peak Hour',
      value: data.peakHour,
      subValue: '72 orders',
      trend: null,
      color: 'from-slate-50 to-stone-50',
      textColor: 'text-dark-gray',
    },
    {
      label: 'Top Category',
      value: data.topCategory,
      subValue: '42% of sales',
      trend: 'up',
      color: 'from-rose-50 to-pink-50',
      textColor: 'text-dark-gray',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`bg-gradient-to-br ${card.color} rounded-2xl p-5 shadow-sm hover:shadow-lg smooth-transition border border-white/50 card-hover-lift animate-slide-up-bounce`}
          style={{ animationDelay: `${idx * 50}ms` }}
        >
          <p className={`text-xs font-medium uppercase tracking-wider opacity-75 ${card.textColor}`}>
            {card.label}
          </p>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <p
                className={`text-2xl md:text-3xl font-bold ${card.textColor} line-clamp-2`}
              >
                {card.value}
              </p>
            </div>
            {card.trend && (
              <div className="flex-shrink-0">
                {card.trend === 'up' ? (
                  <TrendingUp
                    className={`w-5 h-5 ${card.textColor} animate-bounce-subtle`}
                    strokeWidth={2.5}
                  />
                ) : (
                  <TrendingDown
                    className={`w-5 h-5 ${card.textColor}`}
                    strokeWidth={2.5}
                  />
                )}
              </div>
            )}
          </div>
          <p className={`text-xs mt-3 opacity-70 ${card.textColor}`}>
            {card.subValue}
          </p>
        </div>
      ))}
    </div>
  );
}
