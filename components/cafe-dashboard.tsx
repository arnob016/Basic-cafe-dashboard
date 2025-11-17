'use client';

import { useState, useMemo } from 'react';
import { KpiCards } from './kpi-cards';
import { HourlyChart } from './hourly-chart';
import { OrderTypeChart } from './order-type-chart';
import { TopSellingItems } from './top-selling-items';
import { RecentOrders } from './recent-orders';
import { FilterControls } from './filter-controls';
import { useCafeData } from '@/hooks/use-cafe-data';
import Link from 'next/link';
import { Settings } from 'lucide-react';
import { BranchSelector } from './branch-selector';
import { EmployeePerformance } from './employee-performance';
import { CustomerInsights } from './customer-insights';
import { InventoryStatus } from './inventory-status';

const MOCK_DATA = {
  dailyStats: {
    totalSales: 2847.50,
    totalOrders: 156,
    avgOrderValue: 18.25,
    peakHour: '11:00 AM - 12:00 PM',
    topCategory: 'Espresso Drinks',
    yesterdaySales: 2610.25,
    yesterdayOrders: 143,
  },
  hourlyData: [
    { hour: '7 AM', sales: 145, orders: 12 },
    { hour: '8 AM', sales: 320, orders: 28 },
    { hour: '9 AM', sales: 510, orders: 42 },
    { hour: '10 AM', sales: 680, orders: 55 },
    { hour: '11 AM', sales: 890, orders: 72 },
    { hour: '12 PM', sales: 750, orders: 61 },
    { hour: '1 PM', sales: 640, orders: 52 },
    { hour: '2 PM', sales: 420, orders: 35 },
    { hour: '3 PM', sales: 380, orders: 31 },
    { hour: '4 PM', sales: 520, orders: 42 },
    { hour: '5 PM', sales: 640, orders: 50 },
    { hour: '6 PM', sales: 580, orders: 48 },
    { hour: '7 PM', sales: 450, orders: 38 },
    { hour: '8 PM', sales: 320, orders: 28 },
    { hour: '9 PM', sales: 180, orders: 15 },
    { hour: '10 PM', sales: 90, orders: 8 },
  ],
  orderTypes: [
    { type: 'Dine-in', value: 45, count: 70 },
    { type: 'Takeaway', value: 35, count: 55 },
    { type: 'Delivery', value: 20, count: 31 },
  ],
  topItems: [
    {
      id: 1,
      name: 'Espresso Shots',
      category: 'Drinks',
      sold: 52,
      revenue: 468,
      image: '/espresso-drink.jpg',
    },
    {
      id: 2,
      name: 'Cappuccino',
      category: 'Drinks',
      sold: 48,
      revenue: 576,
      image: '/frothy-cappuccino.png',
    },
    {
      id: 3,
      name: 'Croissant',
      category: 'Food',
      sold: 42,
      revenue: 210,
      image: '/golden-croissant.png',
    },
    {
      id: 4,
      name: 'Iced Latte',
      category: 'Drinks',
      sold: 38,
      revenue: 456,
      image: '/iced-latte.jpg',
    },
    {
      id: 5,
      name: 'Chocolate Cake',
      category: 'Specials',
      sold: 35,
      revenue: 245,
      image: '/decadent-chocolate-cake.png',
    },
  ],
  recentOrders: [
    {
      id: '#OD-2847',
      time: '11:42 AM',
      items: 'Cappuccino, Croissant',
      method: 'Card',
      amount: 14.50,
    },
    {
      id: '#OD-2846',
      time: '11:38 AM',
      items: 'Espresso x2, Muffin',
      method: 'Cash',
      amount: 12.00,
    },
    {
      id: '#OD-2845',
      time: '11:35 AM',
      items: 'Iced Latte',
      method: 'Card',
      amount: 6.50,
    },
    {
      id: '#OD-2844',
      time: '11:32 AM',
      items: 'Americano, Chocolate Cake',
      method: 'Card',
      amount: 10.00,
    },
    {
      id: '#OD-2843',
      time: '11:28 AM',
      items: 'Macchiato',
      method: 'Mobile',
      amount: 5.50,
    },
  ],
};

export function CafeDashboard() {
  const { data, currentBranchData } = useCafeData();
  const [selectedDate, setSelectedDate] = useState('today');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredItems = useMemo(() => {
    return currentBranchData.topItems.filter((item) => {
      if (selectedCategory === 'all') return true;
      const categoryMap: Record<string, string> = {
        drinks: 'Drinks',
        food: 'Food',
        specials: 'Specials',
      };
      return item.category === categoryMap[selectedCategory];
    });
  }, [selectedCategory, currentBranchData.topItems]);

  const salesTrend =
    currentBranchData.dailyStats.totalSales > currentBranchData.dailyStats.yesterdaySales ? 'up' : 'down';
  const salesChangePercent = (
    ((currentBranchData.dailyStats.totalSales - currentBranchData.dailyStats.yesterdaySales) /
      currentBranchData.dailyStats.yesterdaySales) *
    100
  ).toFixed(1);

  return (
    <div className="w-full p-6 md:p-8 lg:p-10 max-w-7xl mx-auto">
      <div className="space-y-8">
        {/* Header with Admin Link */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className='flex items-center gap-3'>
              <img
                src="/cafelogo1.png"        // <-- your logo path
                alt="Cafe Logo"
                className="h-14 w-auto" // adjust size as needed
              />
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-dark-gray">
                  Café Daily Overview
                </h1>
                <p className="text-sm text-primary font-medium mt-1">{currentBranchData.location}</p>
              </div>
            </div>
            <p className="text-muted-foreground mt-2">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <BranchSelector />
            <div className='flex flex-col'>
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Live data • Last updated just now
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <FilterControls
          selectedDate={selectedDate}
          selectedCategory={selectedCategory}
          onDateChange={setSelectedDate}
          onCategoryChange={setSelectedCategory}
        />

        {/* KPI Cards */}
        <KpiCards
          data={currentBranchData.dailyStats}
          salesTrend={salesTrend}
          salesChangePercent={salesChangePercent}
        />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <HourlyChart data={currentBranchData.hourlyData} />
          </div>
          <OrderTypeChart data={currentBranchData.orderTypes} />
        </div>

        {/* Best-Selling Items Today */}
        <TopSellingItems items={filteredItems} />

        {/* Recent Orders */}
        <RecentOrders orders={currentBranchData.recentOrders} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <EmployeePerformance />
          <CustomerInsights />
        </div>

        <InventoryStatus />
      </div>
    </div>
  );
}
