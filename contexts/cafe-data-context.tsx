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

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  totalSpent: number;
  visitCount: number;
  rating: number;
  status: 'active' | 'inactive';
}

export interface BranchData {
  branchId: string;
  branchName: string;
  location: string;
  dailyStats: DailyStats;
  hourlyData: HourlyData[];
  orderTypes: OrderType[];
  topItems: TopItem[];
  recentOrders: RecentOrder[];
  employees: Employee[];
  customerInsights: CustomerInsight[];
  inventoryItems: InventoryItem[];
  customers: Customer[];
}

export interface Employee {
  id: number;
  name: string;
  role: string;
  ordersProcessed: number;
  avgOrderTime: string;
  rating: number;
}

export interface CustomerInsight {
  metric: string;
  value: string;
  change: number;
  description: string;
}

export interface InventoryItem {
  id: number;
  name: string;
  stock: number;
  unit: string;
  reorderLevel: number;
  status: 'adequate' | 'low' | 'critical';
}

interface CafeDataContextType {
  selectedBranch: string;
  branches: BranchData[];
  currentBranchData: BranchData;
  setSelectedBranch: (branchId: string) => void;
  updateDailyStats: (stats: Partial<DailyStats>) => void;
  updateHourlyData: (data: HourlyData[]) => void;
  updateOrderTypes: (types: OrderType[]) => void;
  updateTopItems: (items: TopItem[]) => void;
  updateRecentOrders: (orders: RecentOrder[]) => void;
  addTopItem: (item: TopItem) => void;
  deleteTopItem: (id: number) => void;
  addRecentOrder: (order: RecentOrder) => void;
  deleteRecentOrder: (id: string) => void;
  updateEmployees: (employees: Employee[]) => void;
  updateCustomerInsights: (insights: CustomerInsight[]) => void;
  updateInventory: (items: InventoryItem[]) => void;
  addCustomer: (customer: Customer) => void;
  deleteCustomer: (id: number) => void;
  updateCustomers: (customers: Customer[]) => void;
  resetData: () => void;
}

const DEFAULT_EMPLOYEES: Employee[] = [
  { id: 1, name: 'Sarah Mitchell', role: 'Barista', ordersProcessed: 45, avgOrderTime: '2m 15s', rating: 4.8 },
  { id: 2, name: 'Marcus Chen', role: 'Barista', ordersProcessed: 38, avgOrderTime: '2m 30s', rating: 4.6 },
  { id: 3, name: 'Emma Rodriguez', role: 'Manager', ordersProcessed: 28, avgOrderTime: '3m 45s', rating: 4.9 },
];

const DEFAULT_CUSTOMER_INSIGHTS: CustomerInsight[] = [
  { metric: 'Repeat Customers', value: '68%', change: 12, description: 'Customers who visit 2+ times/week' },
  { metric: 'Avg. Spend per Visit', value: '$18.25', change: 8, description: 'Customer average transaction value' },
  { metric: 'Customer Satisfaction', value: '4.7/5', change: 5, description: 'Based on 156 reviews this week' },
  { metric: 'Peak Hours', value: '11AM-12PM', change: 0, description: 'Busiest time of day' },
];

const DEFAULT_INVENTORY: InventoryItem[] = [
  { id: 1, name: 'Espresso Beans', stock: 12, unit: 'bags', reorderLevel: 5, status: 'adequate' },
  { id: 2, name: 'Whole Milk', stock: 8, unit: 'liters', reorderLevel: 3, status: 'adequate' },
  { id: 3, name: 'Sugar', stock: 2, unit: 'kg', reorderLevel: 5, status: 'low' },
  { id: 4, name: 'Pastries', stock: 1, unit: 'batch', reorderLevel: 3, status: 'critical' },
];

const DEFAULT_CUSTOMERS: Customer[] = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '555-0101', joinDate: '2024-01-15', totalSpent: 325.50, visitCount: 28, rating: 4.9, status: 'active' },
  { id: 2, name: 'Michael Chen', email: 'mchen@email.com', phone: '555-0102', joinDate: '2024-02-20', totalSpent: 289.75, visitCount: 24, rating: 4.6, status: 'active' },
  { id: 3, name: 'Emma Watson', email: 'emma.w@email.com', phone: '555-0103', joinDate: '2024-01-10', totalSpent: 412.00, visitCount: 35, rating: 4.8, status: 'active' },
  { id: 4, name: 'James Miller', email: 'jmiller@email.com', phone: '555-0104', joinDate: '2024-03-05', totalSpent: 156.25, visitCount: 12, rating: 4.5, status: 'active' },
  { id: 5, name: 'Lisa Anderson', email: 'lisa.and@email.com', phone: '555-0105', joinDate: '2024-02-01', totalSpent: 298.00, visitCount: 20, rating: 4.7, status: 'active' },
];

const DEFAULT_DAILY_STATS: DailyStats = {
  totalSales: 2847.50,
  totalOrders: 156,
  avgOrderValue: 18.25,
  peakHour: '11:00 AM - 12:00 PM',
  topCategory: 'Espresso Drinks',
  yesterdaySales: 2610.25,
  yesterdayOrders: 143,
};

const DEFAULT_HOURLY_DATA: HourlyData[] = [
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
];

const DEFAULT_ORDER_TYPES: OrderType[] = [
  { type: 'Dine-in', value: 45, count: 70 },
  { type: 'Takeaway', value: 35, count: 55 },
  { type: 'Delivery', value: 20, count: 31 },
];

const DEFAULT_TOP_ITEMS: TopItem[] = [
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
];

const DEFAULT_RECENT_ORDERS: RecentOrder[] = [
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
];

const createDefaultBranchData = (branchId: string, branchName: string, location: string): BranchData => ({
  branchId,
  branchName,
  location,
  dailyStats: DEFAULT_DAILY_STATS,
  hourlyData: DEFAULT_HOURLY_DATA,
  orderTypes: DEFAULT_ORDER_TYPES,
  topItems: DEFAULT_TOP_ITEMS,
  recentOrders: DEFAULT_RECENT_ORDERS,
  employees: DEFAULT_EMPLOYEES,
  customerInsights: DEFAULT_CUSTOMER_INSIGHTS,
  inventoryItems: DEFAULT_INVENTORY,
  customers: DEFAULT_CUSTOMERS,
});

const DEFAULT_BRANCHES: BranchData[] = [
  createDefaultBranchData('downtown', 'Downtown Branch', '123 Main St'),
  createDefaultBranchData('mall', 'Mall Location', '456 Shopping Plaza'),
  createDefaultBranchData('airport', 'Airport Kiosk', '789 Terminal Ave'),
];

export const CafeDataContext = createContext<CafeDataContextType | undefined>(undefined);

export function CafeDataProvider({ children }: { children: ReactNode }) {
  const [branches, setBranches] = useState<BranchData[]>(DEFAULT_BRANCHES);
  const [selectedBranch, setSelectedBranch] = useState('downtown');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('cafeBranchData');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setBranches(data.branches);
        setSelectedBranch(data.selectedBranch);
      } catch (e) {
        console.error('Failed to parse cafe data:', e);
      }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('cafeBranchData', JSON.stringify({ branches, selectedBranch }));
    }
  }, [branches, selectedBranch, isHydrated]);

  const currentBranchData = branches.find((b) => b.branchId === selectedBranch) || branches[0];

  const updateBranchData = (updater: (branch: BranchData) => BranchData) => {
    setBranches((prev) =>
      prev.map((branch) =>
        branch.branchId === selectedBranch ? updater(branch) : branch
      )
    );
  };

  const updateDailyStats = (stats: Partial<DailyStats>) => {
    updateBranchData((branch) => ({
      ...branch,
      dailyStats: { ...branch.dailyStats, ...stats },
    }));
  };

  const updateHourlyData = (hourlyData: HourlyData[]) => {
    updateBranchData((branch) => ({
      ...branch,
      hourlyData,
    }));
  };

  const updateOrderTypes = (orderTypes: OrderType[]) => {
    updateBranchData((branch) => ({
      ...branch,
      orderTypes,
    }));
  };

  const updateTopItems = (topItems: TopItem[]) => {
    updateBranchData((branch) => ({
      ...branch,
      topItems,
    }));
  };

  const updateRecentOrders = (recentOrders: RecentOrder[]) => {
    updateBranchData((branch) => ({
      ...branch,
      recentOrders,
    }));
  };

  const addTopItem = (item: TopItem) => {
    updateBranchData((branch) => ({
      ...branch,
      topItems: [...branch.topItems, item],
    }));
  };

  const deleteTopItem = (id: number) => {
    updateBranchData((branch) => ({
      ...branch,
      topItems: branch.topItems.filter((item) => item.id !== id),
    }));
  };

  const addRecentOrder = (order: RecentOrder) => {
    updateBranchData((branch) => ({
      ...branch,
      recentOrders: [order, ...branch.recentOrders].slice(0, 5),
    }));
  };

  const deleteRecentOrder = (id: string) => {
    updateBranchData((branch) => ({
      ...branch,
      recentOrders: branch.recentOrders.filter((order) => order.id !== id),
    }));
  };

  const updateEmployees = (employees: Employee[]) => {
    updateBranchData((branch) => ({
      ...branch,
      employees,
    }));
  };

  const updateCustomerInsights = (insights: CustomerInsight[]) => {
    updateBranchData((branch) => ({
      ...branch,
      customerInsights: insights,
    }));
  };

  const updateInventory = (items: InventoryItem[]) => {
    updateBranchData((branch) => ({
      ...branch,
      inventoryItems: items,
    }));
  };

  const addCustomer = (customer: Customer) => {
    updateBranchData((branch) => ({
      ...branch,
      customers: [...branch.customers, customer],
    }));
  };

  const deleteCustomer = (id: number) => {
    updateBranchData((branch) => ({
      ...branch,
      customers: branch.customers.filter((customer) => customer.id !== id),
    }));
  };

  const updateCustomers = (customers: Customer[]) => {
    updateBranchData((branch) => ({
      ...branch,
      customers,
    }));
  };

  const resetData = () => {
    setBranches(DEFAULT_BRANCHES);
  };

  return (
    <CafeDataContext.Provider
      value={{
        selectedBranch,
        branches,
        currentBranchData,
        setSelectedBranch,
        updateDailyStats,
        updateHourlyData,
        updateOrderTypes,
        updateTopItems,
        updateRecentOrders,
        addTopItem,
        deleteTopItem,
        addRecentOrder,
        deleteRecentOrder,
        updateEmployees,
        updateCustomerInsights,
        updateInventory,
        addCustomer,
        deleteCustomer,
        updateCustomers,
        resetData,
      }}
    >
      {children}
    </CafeDataContext.Provider>
  );
}
