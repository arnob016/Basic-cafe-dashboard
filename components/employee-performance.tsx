'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, Clock, Zap } from 'lucide-react';

export function EmployeePerformance() {
  const { currentBranchData } = useCafeData();

  return (
    <Card className="border-secondary/20 shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-dark-gray flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          Team Performance
        </CardTitle>
        <CardDescription>Today's employee metrics</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {currentBranchData.employees.map((employee) => (
            <div 
              key={employee.id} 
              className="flex items-center justify-between p-4 rounded-lg bg-card hover:shadow-md smooth-transition border border-secondary/10 animate-slide-up-bounce"
            >
              <div className="flex-1">
                <h4 className="font-semibold text-dark-gray">{employee.name}</h4>
                <p className="text-sm text-muted-foreground">{employee.role}</p>
              </div>
              <div className="flex items-center gap-6 text-right">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-secondary" />
                  <span className="text-sm font-medium">{employee.avgOrderTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-lg font-semibold text-primary">{employee.ordersProcessed}</span>
                  <span className="text-xs text-muted-foreground">orders</span>
                </div>
                <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-lg">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-semibold text-primary">{employee.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
