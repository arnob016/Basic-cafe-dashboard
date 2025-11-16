'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';

export default function HourlyPage() {
  const { data, updateHourlyData } = useCafeData();
  const [hourly, setHourly] = useState(data.hourlyData);
  const [saved, setSaved] = useState(false);

  const handleChange = (index: number, field: string, value: string) => {
    const numValue = parseFloat(value);
    const newData = [...hourly];
    newData[index] = {
      ...newData[index],
      [field]: isNaN(numValue) ? value : numValue,
    };
    setHourly(newData);
  };

  const handleSave = () => {
    updateHourlyData(hourly);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-dark-gray">Hourly Sales Chart</h1>
        <p className="text-muted-foreground mt-2">
          Manage hourly sales and order data
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hourly Breakdown</CardTitle>
          <CardDescription>Edit sales and orders for each hour</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-cream">
                  <th className="text-left py-3 px-4 font-semibold text-dark-gray">
                    Hour
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-dark-gray">
                    Sales ($)
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-dark-gray">
                    Orders
                  </th>
                </tr>
              </thead>
              <tbody>
                {hourly.map((item, idx) => (
                  <tr key={idx} className="border-b border-cream">
                    <td className="py-3 px-4 text-dark-gray font-medium">
                      {item.hour}
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="number"
                        value={item.sales}
                        onChange={(e) =>
                          handleChange(idx, 'sales', e.target.value)
                        }
                        className="w-24 px-2 py-1 border border-cream rounded text-sm"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="number"
                        value={item.orders}
                        onChange={(e) =>
                          handleChange(idx, 'orders', e.target.value)
                        }
                        className="w-20 px-2 py-1 border border-cream rounded text-sm"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
