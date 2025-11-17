'use client';

import { useCafeData, type Customer } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Plus, Star, Briefcase } from 'lucide-react';
import { useState } from 'react';

export default function CustomersPage() {
  const { currentBranchData, addCustomer, deleteCustomer, updateCustomers } = useCafeData();
  const customers = currentBranchData?.customers || [];
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    totalSpent: '',
    visitCount: '',
    rating: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    const newCustomer: Customer = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      joinDate: new Date().toISOString().split('T')[0],
      totalSpent: parseFloat(formData.totalSpent) || 0,
      visitCount: parseInt(formData.visitCount) || 0,
      rating: parseFloat(formData.rating) || 4.5,
      status: 'active',
    };

    addCustomer(newCustomer);
    setFormData({ name: '', email: '', phone: '', totalSpent: '', visitCount: '', rating: '' });
  };

  const handleDeleteCustomer = (id: number) => {
    deleteCustomer(id);
  };

  const handleUpdateCustomer = (id: number, updatedCustomer: Customer) => {
    const updated = customers.map((c) =>
      c.id === id ? updatedCustomer : c
    );
    updateCustomers(updated);
  };

  return (
    <div className="ml-64 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-dark-gray mb-2">Customers</h1>
          <p className="text-muted-foreground">Manage your customer database and loyalty information</p>
        </div>

        {/* Add Customer Form */}
        <Card className="border-secondary/20 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-primary" />
              Add New Customer
            </CardTitle>
            <CardDescription>Enter customer details to add them to your database</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddCustomer} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-gray mb-2">Name</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-gray mb-2">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-gray mb-2">Phone</label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="555-0000"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-gray mb-2">Total Spent ($)</label>
                  <Input
                    type="number"
                    name="totalSpent"
                    value={formData.totalSpent}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    step="0.01"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-gray mb-2">Visit Count</label>
                  <Input
                    type="number"
                    name="visitCount"
                    value={formData.visitCount}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-gray mb-2">Rating (1-5)</label>
                  <Input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    placeholder="4.5"
                    min="1"
                    max="5"
                    step="0.1"
                    className="w-full"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full bg-coffee-brown hover:bg-coffee-brown/90">
                <Plus className="w-4 h-4 mr-2" />
                Add Customer
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Customers List */}
        <Card className="border-secondary/20 shadow-sm">
          <CardHeader>
            <CardTitle>Customer Database</CardTitle>
            <CardDescription>{customers.length} total customers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {customers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No customers yet. Add one to get started!</p>
              ) : (
                customers.map((customer) => (
                  <div
                    key={customer.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-secondary/10 hover:bg-secondary/5 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-coffee-brown/10 flex items-center justify-center">
                          <span className="text-xs font-semibold text-coffee-brown">
                            {customer.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-dark-gray">{customer.name}</p>
                          <p className="text-sm text-muted-foreground">{customer.email}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-6 items-center text-center">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Spent</p>
                        <p className="font-semibold text-dark-gray">${customer.totalSpent.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Visits</p>
                        <p className="font-semibold text-dark-gray">{customer.visitCount}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <p className="font-semibold text-dark-gray">{customer.rating.toFixed(1)}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteCustomer(customer.id)}
                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
