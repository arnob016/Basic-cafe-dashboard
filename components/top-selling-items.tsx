import Image from 'next/image';

interface TopSellingItemsProps {
  items: Array<{
    id: number;
    name: string;
    category: string;
    sold: number;
    revenue: number;
    image: string;
  }>;
}

export function TopSellingItems({ items }: TopSellingItemsProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream smooth-transition">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-dark-gray">Best-Selling Items Today</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Check out the hot items today 🔥☕
        </p>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-cream/50 smooth-transition border border-transparent hover:border-coffee-brown/30 cursor-pointer animate-slide-up-bounce"
            style={{ animationDelay: `${idx * 75}ms` }}
          >
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-lg bg-cream overflow-hidden flex items-center justify-center smooth-transition hover:shadow-md">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-dark-gray">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.category}</p>
            </div>

            <div className="flex-shrink-0 text-right">
              <p className="text-sm font-semibold text-dark-gray">{item.sold} sold</p>
              <p className="text-sm text-coffee-brown font-bold">${item.revenue}</p>
            </div>

            {idx === 0 && (
              <div className="flex-shrink-0">
                <span className="inline-block bg-coffee-brown text-white text-xs font-bold px-3 py-1 rounded-full animate-scale-in-bounce">
                  #1
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
