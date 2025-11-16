'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';

export interface DailyStats {
  totalSales: number;
  totalOrders: number;
  avgOrderValue: number;
  peakHour: string;
  topCategory: string;
  yesterdaySales: number;
  yesterdayOrders: number;
}

export interface HourlyData {
  hour: string;
  sales: number;
  orders: number;
}

export interface OrderType {
  type: string;
  value: number;
  count: number;
}

export interface TopItem {
  id: number;
  name: string;
  category: string;
  sold: number;
  revenue: number;
  image: string;
}

export interface RecentOrder {
  id: string;
  time: string;
  items: string;
  method: string;
  amount: number;
}

export interface CafeData {
  dailyStats: DailyStats;
  hourlyData: HourlyData[];
  orderTypes: OrderType[];
  topItems: TopItem[];
  recentOrders: RecentOrder[];
}

interface CafeDataContextType {
  data: CafeData;
  updateDailyStats: (stats: Partial<DailyStats>) => void;
  updateHourlyData: (data: HourlyData[]) => void;
  updateOrderTypes: (types: OrderType[]) => void;
  updateTopItems: (items: TopItem[]) => void;
  updateRecentOrders: (orders: RecentOrder[]) => void;
  addTopItem: (item: TopItem) => void;
  deleteTopItem: (id: number) => void;
  addRecentOrder: (order: RecentOrder) => void;
  deleteRecentOrder: (id: string) => void;
  resetData: () => void;
}

const DEFAULT_DATA: CafeData = {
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

export const CafeDataContext = createContext<CafeDataContextType | undefined>(undefined);

export function CafeDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CafeData>(DEFAULT_DATA);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('cafeData');
    if (stored) {
      try {
        setData(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse cafe data:', e);
      }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('cafeData', JSON.stringify(data));
    }
  }, [data, isHydrated]);

  const updateDailyStats = (stats: Partial<DailyStats>) => {
    setData((prev) => ({
      ...prev,
      dailyStats: { ...prev.dailyStats, ...stats },
    }));
  };

  const updateHourlyData = (hourlyData: HourlyData[]) => {
    setData((prev) => ({
      ...prev,
      hourlyData,
    }));
  };

  const updateOrderTypes = (orderTypes: OrderType[]) => {
    setData((prev) => ({
      ...prev,
      orderTypes,
    }));
  };

  const updateTopItems = (topItems: TopItem[]) => {
    setData((prev) => ({
      ...prev,
      topItems,
    }));
  };

  const updateRecentOrders = (recentOrders: RecentOrder[]) => {
    setData((prev) => ({
      ...prev,
      recentOrders,
    }));
  };

  const addTopItem = (item: TopItem) => {
    setData((prev) => ({
      ...prev,
      topItems: [...prev.topItems, item],
    }));
  };

  const deleteTopItem = (id: number) => {
    setData((prev) => ({
      ...prev,
      topItems: prev.topItems.filter((item) => item.id !== id),
    }));
  };

  const addRecentOrder = (order: RecentOrder) => {
    setData((prev) => ({
      ...prev,
      recentOrders: [order, ...prev.recentOrders].slice(0, 5),
    }));
  };

  const deleteRecentOrder = (id: string) => {
    setData((prev) => ({
      ...prev,
      recentOrders: prev.recentOrders.filter((order) => order.id !== id),
    }));
  };

  const resetData = () => {
    setData(DEFAULT_DATA);
  };

  return (
    <CafeDataContext.Provider
      value={{
        data,
        updateDailyStats,
        updateHourlyData,
        updateOrderTypes,
        updateTopItems,
        updateRecentOrders,
        addTopItem,
        deleteTopItem,
        addRecentOrder,
        deleteRecentOrder,
        resetData,
      }}
    >
      {children}
    </CafeDataContext.Provider>
  );
}
