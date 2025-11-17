'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';

export default function RecentOrdersPage() {
  const { currentBranchData, updateRecentOrders, deleteRecentOrder, addRecentOrder } = useCafeData();
  const [orders, setOrders] = useState(currentBranchData.recentOrders);
  const [showAdd, setShowAdd] = useState(false);
  const [newOrder, setNewOrder] = useState({
    id: '',
    time: '',
    items: '',
    method: 'Card',
    amount: 0,
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (index: number, field: string, value: string | number) => {
    const numValue = field === 'amount' ? parseFloat(value.toString()) : value;
    const newOrders = [...orders];
    newOrders[index] = {
      ...newOrders[index],
      [field]: isNaN(numValue as any) ? value : numValue,
    };
    setOrders(newOrders);
  };

  const handleAddOrder = () => {
    if (newOrder.id && newOrder.items) {
      const order = {
        id: newOrder.id,
        time: newOrder.time || new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        items: newOrder.items,
        method: newOrder.method,
        amount: newOrder.amount,
      };
      addRecentOrder(order);
      setNewOrder({
        id: '',
        time: '',
        items: '',
        method: 'Card',
        amount: 0,
      });
      setShowAdd(false);
    }
  };

  const handleDelete = (id: string) => {
    deleteRecentOrder(id);
  };

  const handleSave = () => {
    updateRecentOrders(orders);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-dark-gray">Recent Orders</h1>
          <p className="text-muted-foreground mt-2">
            Manage order history and details
          </p>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-coffee-brown hover:bg-coffee-brown/90 gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Order
        </Button>
      </div>

      {showAdd && (
        <Card className="border-coffee-brown bg-cream/30">
          <CardHeader>
            <CardTitle>Add New Order</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Order ID
                </label>
                <input
                  type="text"
                  value={newOrder.id}
                  onChange={(e) =>
                    setNewOrder((prev) => ({ ...prev, id: e.target.value }))
                  }
                  placeholder="e.g., #OD-2850"
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Time
                </label>
                <input
                  type="text"
                  value={newOrder.time}
                  onChange={(e) =>
                    setNewOrder((prev) => ({ ...prev, time: e.target.value }))
                  }
                  placeholder="e.g., 11:42 AM"
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Items
                </label>
                <input
                  type="text"
                  value={newOrder.items}
                  onChange={(e) =>
                    setNewOrder((prev) => ({ ...prev, items: e.target.value }))
                  }
                  placeholder="e.g., Cappuccino, Croissant"
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Payment Method
                </label>
                <select
                  value={newOrder.method}
                  onChange={(e) =>
                    setNewOrder((prev) => ({ ...prev, method: e.target.value }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                >
                  <option>Card</option>
                  <option>Cash</option>
                  <option>Mobile</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Amount ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={newOrder.amount}
                  onChange={(e) =>
                    setNewOrder((prev) => ({
                      ...prev,
                      amount: parseFloat(e.target.value) || 0,
                    }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddOrder}
                className="bg-coffee-brown hover:bg-coffee-brown/90"
              >
                Add Order
              </Button>
              <Button
                onClick={() => setShowAdd(false)}
                variant="outline"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Orders List</CardTitle>
          <CardDescription>Click to edit or delete orders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {orders.map((order, idx) => (
              <div
                key={order.id}
                className="p-4 border border-cream rounded-lg"
              >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">
                      Order ID
                    </label>
                    <input
                      type="text"
                      value={order.id}
                      onChange={(e) =>
                        handleChange(idx, 'id', e.target.value)
                      }
                      className="w-full px-2 py-1 border border-cream rounded text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">
                      Time
                    </label>
                    <input
                      type="text"
                      value={order.time}
                      onChange={(e) =>
                        handleChange(idx, 'time', e.target.value)
                      }
                      className="w-full px-2 py-1 border border-cream rounded text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">
                      Items
                    </label>
                    <input
                      type="text"
                      value={order.items}
                      onChange={(e) =>
                        handleChange(idx, 'items', e.target.value)
                      }
                      className="w-full px-2 py-1 border border-cream rounded text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">
                      Payment
                    </label>
                    <select
                      value={order.method}
                      onChange={(e) =>
                        handleChange(idx, 'method', e.target.value)
                      }
                      className="w-full px-2 py-1 border border-cream rounded text-sm"
                    >
                      <option>Card</option>
                      <option>Cash</option>
                      <option>Mobile</option>
                    </select>
                  </div>

                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <label className="text-xs font-medium text-muted-foreground block mb-1">
                        Amount
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={order.amount}
                        onChange={(e) =>
                          handleChange(idx, 'amount', e.target.value)
                        }
                        className="w-full px-2 py-1 border border-cream rounded text-sm"
                      />
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(order.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button
          onClick={handleSave}
          className="bg-coffee-brown hover:bg-coffee-brown/90"
        >
          {saved ? 'Saved!' : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
}
