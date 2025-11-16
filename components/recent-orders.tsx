interface RecentOrdersProps {
  orders: Array<{
    id: string;
    time: string;
    items: string;
    method: string;
    amount: number;
  }>;
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  const paymentMethodColor = (method: string) => {
    switch (method) {
      case 'Card':
        return 'bg-blue-50 text-blue-700';
      case 'Cash':
        return 'bg-green-50 text-green-700';
      case 'Mobile':
        return 'bg-purple-50 text-purple-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-dark-gray">Recent Orders</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Latest transactions from : Today
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-cream">
              <th className="text-left py-3 px-4 font-semibold text-dark-gray">
                Order ID
              </th>
              <th className="text-left py-3 px-4 font-semibold text-dark-gray">
                Time
              </th>
              <th className="text-left py-3 px-4 font-semibold text-dark-gray">
                Items
              </th>
              <th className="text-left py-3 px-4 font-semibold text-dark-gray">
                Payment
              </th>
              <th className="text-right py-3 px-4 font-semibold text-dark-gray">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, idx) => (
              <tr
                key={idx}
                className="border-b border-cream hover:bg-cream/30 transition-colors duration-200"
              >
                <td className="py-4 px-4 font-medium text-dark-gray">
                  {order.id}
                </td>
                <td className="py-4 px-4 text-muted-foreground">{order.time}</td>
                <td className="py-4 px-4 text-muted-foreground text-xs">
                  {order.items}
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${paymentMethodColor(
                      order.method
                    )}`}
                  >
                    {order.method}
                  </span>
                </td>
                <td className="py-4 px-4 text-right font-semibold text-dark-gray">
                  ${order.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
