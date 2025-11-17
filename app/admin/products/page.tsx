'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';

export default function ProductsPage() {
  const { currentBranchData, updateTopItems, deleteTopItem, addTopItem } = useCafeData();
  const [items, setItems] = useState(currentBranchData.topItems);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Drinks',
    sold: 0,
    revenue: 0,
    image: '',
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (index: number, field: string, value: string | number) => {
    const numValue = typeof value === 'number' ? value : parseInt(value);
    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      [field]: isNaN(numValue) ? value : numValue,
    };
    setItems(newItems);
  };

  const handleAddItem = () => {
    if (newItem.name) {
      const item = {
        id: Math.max(...currentBranchData.topItems.map((i) => i.id), 0) + 1,
        name: newItem.name,
        category: newItem.category,
        sold: newItem.sold,
        revenue: newItem.revenue,
        image: newItem.image || '/placeholder.svg',
      };
      addTopItem(item);
      setNewItem({
        name: '',
        category: 'Drinks',
        sold: 0,
        revenue: 0,
        image: '',
      });
      setShowAdd(false);
    }
  };

  const handleDelete = (id: number) => {
    deleteTopItem(id);
  };

  const handleSave = () => {
    updateTopItems(items);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-dark-gray">Product Catalog</h1>
          <p className="text-muted-foreground mt-2">
            Manage menu items and their performance
          </p>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-coffee-brown hover:bg-coffee-brown/90 gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </div>

      {showAdd && (
        <Card className="border-coffee-brown bg-cream/30">
          <CardHeader>
            <CardTitle>Add New Product</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Product Name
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
                  Category
                </label>
                <select
                  value={newItem.category}
                  onChange={(e) =>
                    setNewItem((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                >
                  <option>Drinks</option>
                  <option>Food</option>
                  <option>Specials</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Units Sold
                </label>
                <input
                  type="number"
                  value={newItem.sold}
                  onChange={(e) =>
                    setNewItem((prev) => ({
                      ...prev,
                      sold: parseInt(e.target.value) || 0,
                    }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Revenue ($)
                </label>
                <input
                  type="number"
                  value={newItem.revenue}
                  onChange={(e) =>
                    setNewItem((prev) => ({
                      ...prev,
                      revenue: parseInt(e.target.value) || 0,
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
                Add Product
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
        {items.map((item) => (
          <Card key={item.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.category}</CardDescription>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleDelete(item.id)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-dark-gray block mb-2">
                    Units Sold
                  </label>
                  <input
                    type="number"
                    value={item.sold}
                    onChange={(e) =>
                      handleChange(
                        items.indexOf(item),
                        'sold',
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-dark-gray block mb-2">
                    Revenue ($)
                  </label>
                  <input
                    type="number"
                    value={item.revenue}
                    onChange={(e) =>
                      handleChange(
                        items.indexOf(item),
                        'revenue',
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                  />
                </div>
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
