'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function OrderTypesPage() {
  const { currentBranchData, updateOrderTypes } = useCafeData();
  const [types, setTypes] = useState(currentBranchData.orderTypes);
  const [saved, setSaved] = useState(false);

  const handleChange = (index: number, field: string, value: string) => {
    const numValue = parseInt(value);
    const newTypes = [...types];
    newTypes[index] = {
      ...newTypes[index],
      [field]: isNaN(numValue) ? value : numValue,
    };
    setTypes(newTypes);
  };

  const handleSave = () => {
    updateOrderTypes(types);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-dark-gray">Order Types</h1>
        <p className="text-muted-foreground mt-2">
          Configure order type distribution and percentages
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order Type Breakdown</CardTitle>
          <CardDescription>
            Manage distribution across dine-in, takeaway, and delivery
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {types.map((type, idx) => (
              <div key={idx} className="p-4 border border-cream rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-dark-gray block mb-2">
                      Type Name
                    </label>
                    <input
                      type="text"
                      value={type.type}
                      onChange={(e) =>
                        handleChange(idx, 'type', e.target.value)
                      }
                      className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-dark-gray block mb-2">
                      Percentage (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={type.value}
                      onChange={(e) =>
                        handleChange(idx, 'value', e.target.value)
                      }
                      className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-dark-gray block mb-2">
                      Count
                    </label>
                    <input
                      type="number"
                      value={type.count}
                      onChange={(e) =>
                        handleChange(idx, 'count', e.target.value)
                      }
                      className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                    />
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
