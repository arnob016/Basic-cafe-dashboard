'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function KPIPage() {
  const { currentBranchData, updateDailyStats } = useCafeData();
  const [stats, setStats] = useState(currentBranchData.dailyStats);
  const [saved, setSaved] = useState(false);

  const handleChange = (field: string, value: string) => {
    const numValue = parseFloat(value);
    setStats((prev) => ({
      ...prev,
      [field]: isNaN(numValue) ? value : numValue,
    }));
  };

  const handleSave = () => {
    updateDailyStats(stats);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-dark-gray">KPI Metrics</h1>
        <p className="text-muted-foreground mt-2">
          Edit key performance indicators
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sales Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-dark-gray block mb-2">
                Total Sales Today ($)
              </label>
              <input
                type="number"
                value={stats.totalSales}
                onChange={(e) => handleChange('totalSales', e.target.value)}
                step="0.01"
                className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-dark-gray block mb-2">
                Yesterday's Sales ($)
              </label>
              <input
                type="number"
                value={stats.yesterdaySales}
                onChange={(e) => handleChange('yesterdaySales', e.target.value)}
                step="0.01"
                className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-dark-gray block mb-2">
                Average Order Value ($)
              </label>
              <input
                type="number"
                value={stats.avgOrderValue}
                onChange={(e) => handleChange('avgOrderValue', e.target.value)}
                step="0.01"
                className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-dark-gray block mb-2">
                Total Orders Today
              </label>
              <input
                type="number"
                value={stats.totalOrders}
                onChange={(e) => handleChange('totalOrders', e.target.value)}
                className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-dark-gray block mb-2">
                Yesterday's Orders
              </label>
              <input
                type="number"
                value={stats.yesterdayOrders}
                onChange={(e) => handleChange('yesterdayOrders', e.target.value)}
                className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-dark-gray block mb-2">
                Peak Hour
              </label>
              <input
                type="text"
                value={stats.peakHour}
                onChange={(e) => handleChange('peakHour', e.target.value)}
                placeholder="e.g., 11:00 AM - 12:00 PM"
                className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-dark-gray block mb-2">
                Top Category
              </label>
              <input
                type="text"
                value={stats.topCategory}
                onChange={(e) => handleChange('topCategory', e.target.value)}
                placeholder="e.g., Espresso Drinks"
                className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
              />
            </div>
          </CardContent>
        </Card>
      </div>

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
