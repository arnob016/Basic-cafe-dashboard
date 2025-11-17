'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Trash2, Plus, AlertTriangle } from 'lucide-react';

export default function InventoryPage() {
  const { currentBranchData, updateInventory } = useCafeData();
  const [items, setItems] = useState(currentBranchData.inventoryItems);
  const [showAdd, setShowAdd] = useState(false);
  const [saved, setSaved] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    stock: 0,
    unit: 'units',
    reorderLevel: 5,
    status: 'adequate' as const,
  });

  const handleChange = (index: number, field: string, value: string | number) => {
    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      [field]: value,
    };
    setItems(newItems);
  };

  const handleAddItem = () => {
    if (newItem.name) {
      const item = {
        id: Math.max(...currentBranchData.inventoryItems.map((i) => i.id), 0) + 1,
        name: newItem.name,
        stock: newItem.stock,
        unit: newItem.unit,
        reorderLevel: newItem.reorderLevel,
        status: newItem.stock <= newItem.reorderLevel ? 'low' : 'adequate' as const,
      };
      setItems([...items, item]);
      setNewItem({
        name: '',
        stock: 0,
        unit: 'units',
        reorderLevel: 5,
        status: 'adequate',
      });
      setShowAdd(false);
    }
  };

  const handleDelete = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'adequate': return 'bg-green-100 text-green-800';
      case 'low': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSave = () => {
    updateInventory(items);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-dark-gray">Inventory Status</h1>
          <p className="text-muted-foreground mt-2">
            Track stock levels and manage reorder alerts
          </p>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-coffee-brown hover:bg-coffee-brown/90 gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Item
        </Button>
      </div>

      {showAdd && (
        <Card className="border-coffee-brown bg-cream/30">
          <CardHeader>
            <CardTitle>Add Inventory Item</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Item Name
                </label>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) =>
                    setNewItem((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Unit
                </label>
                <input
                  type="text"
                  value={newItem.unit}
                  onChange={(e) =>
                    setNewItem((prev) => ({ ...prev, unit: e.target.value }))
                  }
                  placeholder="e.g., bags, liters, kg"
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Current Stock
                </label>
                <input
                  type="number"
                  value={newItem.stock}
                  onChange={(e) =>
                    setNewItem((prev) => ({
                      ...prev,
                      stock: parseInt(e.target.value) || 0,
                    }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Reorder Level
                </label>
                <input
                  type="number"
                  value={newItem.reorderLevel}
                  onChange={(e) =>
                    setNewItem((prev) => ({
                      ...prev,
                      reorderLevel: parseInt(e.target.value) || 5,
                    }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddItem}
                className="bg-coffee-brown hover:bg-coffee-brown/90"
              >
                Add Item
              </Button>
              <Button
                onClick={() => setShowAdd(false)}
                variant="outline"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, idx) => (
          <Card key={item.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.unit}</CardDescription>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleDelete(idx)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-dark-gray block mb-2">
                    Current Stock
                  </label>
                  <input
                    type="number"
                    value={item.stock}
                    onChange={(e) =>
                      handleChange(idx, 'stock', parseInt(e.target.value) || 0)
                    }
                    className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-dark-gray block mb-2">
                    Reorder Level
                  </label>
                  <input
                    type="number"
                    value={item.reorderLevel}
                    onChange={(e) =>
                      handleChange(idx, 'reorderLevel', parseInt(e.target.value) || 5)
                    }
                    className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Status
                </label>
                <Badge className={`${getStatusColor(item.status)} border-0 w-full justify-center`}>
                  {item.status === 'critical' && <AlertTriangle className="w-3 h-3 mr-1" />}
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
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
