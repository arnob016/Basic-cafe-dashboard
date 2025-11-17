'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Package, ShoppingCart, Settings, Home, PieChart, TrendingUp, Users, PackageIcon } from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', href: '/', icon: Home },
  { label: 'KPI Metrics', href: '/admin/kpi', icon: TrendingUp },
  { label: 'Hourly Chart', href: '/admin/hourly', icon: BarChart3 },
  { label: 'Order Types', href: '/admin/orders', icon: PieChart },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Recent Orders', href: '/admin/recent', icon: ShoppingCart },
  { label: 'Team', href: '/admin/employees', icon: Users },
  { label: 'Inventory', href: '/admin/inventory', icon: PackageIcon },
  { label: 'Customers', href: '/admin/customers', icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-cream h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-6 border-b border-cream">
        <h2 className="text-xl font-bold text-coffee-brown flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Admin Panel
        </h2>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-coffee-brown text-white'
                  : 'text-dark-gray hover:bg-cream'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-cream">
        <p className="text-xs text-muted-foreground">
          All changes are saved automatically to your browser
        </p>
      </div>
    </aside>
  );
}
