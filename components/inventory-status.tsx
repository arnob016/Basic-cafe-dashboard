'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, AlertCircle, CheckCircle, TrendingDown } from 'lucide-react';

export function InventoryStatus() {
  const { currentBranchData } = useCafeData();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'adequate': 
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'low': 
        return <TrendingDown className="w-5 h-5 text-amber-500" />;
      case 'critical': 
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      default: 
        return <Package className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      'adequate': 'In Stock',
      'low': 'Low Stock',
      'critical': 'Critical'
    };
    return labels[status as keyof typeof labels] || 'Unknown';
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'adequate': return 'bg-emerald-400';
      case 'low': return 'bg-amber-400';
      case 'critical': return 'bg-rose-400';
      default: return 'bg-slate-300';
    }
  };

  const getStockPercentage = (item: any) => {
    return Math.min(100, Math.max(0, (item.stock / (item.reorderLevel * 3)) * 100));
  };

  return (
    <Card className="border-secondary/20 shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-dark-gray flex items-center gap-2">
          <Package className="w-5 h-5 text-primary" />
          Inventory Status
        </CardTitle>
        <CardDescription>Stock levels and reorder alerts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {currentBranchData.inventoryItems.map((item) => (
            <div 
              key={item.id}
              className="group relative p-4 rounded-xl bg-gradient-to-br from-background to-card/50 border border-secondary/15 hover:border-secondary/30 smooth-transition animate-slide-up-bounce hover:shadow-lg"
            >
              {/* Header with name and status */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-dark-gray text-sm leading-tight">{item.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Reorder at {item.reorderLevel} {item.unit}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {getStatusIcon(item.status)}
                  <span className="text-xs font-medium text-muted-foreground">
                    {getStatusLabel(item.status)}
                  </span>
                </div>
              </div>

              {/* Stock amount and progress bar */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-dark-gray">{item.stock}</span>
                  <span className="text-xs text-muted-foreground">{item.unit}</span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full h-2 bg-secondary/10 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full smooth-transition ${getProgressColor(item.status)}`}
                    style={{ width: `${getStockPercentage(item)}%` }}
                  />
                </div>
              </div>

              {/* Additional info footer */}
              <div className="mt-3 pt-3 border-t border-secondary/10 flex justify-between items-center text-xs text-muted-foreground">
                <span>
                  {item.status === 'critical' && (
                    <span className="text-rose-600 font-medium">⚠️ Urgent reorder needed</span>
                  )}
                  {item.status === 'low' && (
                    <span className="text-amber-600 font-medium">⚡ Consider reordering soon</span>
                  )}
                  {item.status === 'adequate' && (
                    <span className="text-emerald-600 font-medium">✓ Stocked adequately</span>
                  )}
                </span>
                <span className="opacity-0 group-hover:opacity-100 smooth-transition">
                  {item.stock <= item.reorderLevel ? 'Needs order' : 'Good level'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
