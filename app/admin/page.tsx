'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RotateCcw, Users, TrendingUp, Package } from 'lucide-react';

export default function AdminDashboard() {
  const { currentBranchData, resetData } = useCafeData();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-dark-gray">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Branch: <span className="font-semibold text-primary">{currentBranchData.branchName}</span> • {currentBranchData.location}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Sales</CardTitle>
            <CardDescription>Today's revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-coffee-brown">
              ${currentBranchData.dailyStats.totalSales.toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Orders</CardTitle>
            <CardDescription>Orders placed today</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-coffee-brown">
              {currentBranchData.dailyStats.totalOrders}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Products</CardTitle>
            <CardDescription>In catalog</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-coffee-brown">
              {currentBranchData.topItems.length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>Active employees</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-coffee-brown">
              {currentBranchData.employees.length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Manage dashboard content for this branch</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="/admin/kpi"
              className="p-4 border border-cream rounded-lg hover:bg-cream/50 transition-colors"
            >
              <p className="font-semibold text-dark-gray">Edit KPI Metrics</p>
              <p className="text-sm text-muted-foreground">
                Update sales, orders, and performance data
              </p>
            </a>
            <a
              href="/admin/hourly"
              className="p-4 border border-cream rounded-lg hover:bg-cream/50 transition-colors"
            >
              <p className="font-semibold text-dark-gray">Manage Hourly Chart</p>
              <p className="text-sm text-muted-foreground">
                Adjust hourly sales and order trends
              </p>
            </a>
            <a
              href="/admin/orders"
              className="p-4 border border-cream rounded-lg hover:bg-cream/50 transition-colors"
            >
              <p className="font-semibold text-dark-gray">Order Types</p>
              <p className="text-sm text-muted-foreground">
                Configure dine-in, takeaway, delivery split
              </p>
            </a>
            <a
              href="/admin/products"
              className="p-4 border border-cream rounded-lg hover:bg-cream/50 transition-colors"
            >
              <p className="font-semibold text-dark-gray">Product Catalog</p>
              <p className="text-sm text-muted-foreground">
                Add, edit, or remove menu items
              </p>
            </a>
            <a
              href="/admin/employees"
              className="p-4 border border-cream rounded-lg hover:bg-cream/50 transition-colors"
            >
              <p className="font-semibold text-dark-gray flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                Team Performance
              </p>
              <p className="text-sm text-muted-foreground">
                Manage employee metrics and ratings
              </p>
            </a>
            <a
              href="/admin/inventory"
              className="p-4 border border-cream rounded-lg hover:bg-cream/50 transition-colors"
            >
              <p className="font-semibold text-dark-gray flex items-center gap-2">
                <Package className="w-4 h-4 text-primary" />
                Inventory
              </p>
              <p className="text-sm text-muted-foreground">
                Track stock levels and reorder alerts
              </p>
            </a>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={resetData}
              variant="outline"
              className="gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset to Defaults
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
