'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Users } from 'lucide-react';

export function CustomerInsights() {
  const { currentBranchData } = useCafeData();

  const calculateInsights = () => {
    const customers = currentBranchData?.customers || [];
    if (customers.length === 0) {
      return currentBranchData?.customerInsights || [];
    }

    const repeatCustomers = customers.filter((c) => c.visitCount >= 2).length;
    const repeatPercentage = Math.round((repeatCustomers / customers.length) * 100);
    const avgSpend = (customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.length).toFixed(2);
    const avgRating = (customers.reduce((sum, c) => sum + c.rating, 0) / customers.length).toFixed(1);

    return [
      { metric: 'Repeat Customers', value: `${repeatPercentage}%`, change: 12, description: 'Customers who visit 2+ times' },
      { metric: 'Avg. Spend per Customer', value: `$${avgSpend}`, change: 8, description: 'Total lifetime value average' },
      { metric: 'Customer Satisfaction', value: `${avgRating}/5`, change: 5, description: `Based on ${customers.length} rated customers` },
      { metric: 'Total Customers', value: customers.length.toString(), change: 15, description: 'Active customer database' },
    ];
  };

  const insights = calculateInsights();

  return (
    <Card className="border-secondary/20 shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-dark-gray flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Customer Insights
        </CardTitle>
        <CardDescription>Real-time customer behavior & loyalty metrics</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map((insight, idx) => (
            <div 
              key={idx}
              className="p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-accent/5 border border-secondary/10 hover:shadow-md smooth-transition animate-slide-up-bounce"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{insight.metric}</p>
                  <p className="text-2xl font-bold text-dark-gray">{insight.value}</p>
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
                  insight.change >= 0 
                    ? 'bg-green-100/80 text-green-700' 
                    : 'bg-red-100/80 text-red-700'
                }`}>
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs font-semibold">{insight.change > 0 ? '+' : ''}{insight.change}%</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">{insight.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
