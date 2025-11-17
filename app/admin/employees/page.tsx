'use client';

import { useCafeData } from '@/hooks/use-cafe-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';

export default function EmployeesPage() {
  const { currentBranchData, updateEmployees } = useCafeData();
  const [employees, setEmployees] = useState(currentBranchData.employees);
  const [showAdd, setShowAdd] = useState(false);
  const [saved, setSaved] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    role: 'Barista',
    ordersProcessed: 0,
    avgOrderTime: '2m 30s',
    rating: 4.5,
  });

  const handleChange = (index: number, field: string, value: string | number) => {
    const newEmployees = [...employees];
    newEmployees[index] = {
      ...newEmployees[index],
      [field]: value,
    };
    setEmployees(newEmployees);
  };

  const handleAddEmployee = () => {
    if (newEmployee.name) {
      const employee = {
        id: Math.max(...currentBranchData.employees.map((e) => e.id), 0) + 1,
        name: newEmployee.name,
        role: newEmployee.role,
        ordersProcessed: newEmployee.ordersProcessed,
        avgOrderTime: newEmployee.avgOrderTime,
        rating: newEmployee.rating,
      };
      setEmployees([...employees, employee]);
      setNewEmployee({
        name: '',
        role: 'Barista',
        ordersProcessed: 0,
        avgOrderTime: '2m 30s',
        rating: 4.5,
      });
      setShowAdd(false);
    }
  };

  const handleDelete = (index: number) => {
    setEmployees(employees.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    updateEmployees(employees);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-dark-gray">Team Performance</h1>
          <p className="text-muted-foreground mt-2">
            Manage employee metrics and ratings
          </p>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-coffee-brown hover:bg-coffee-brown/90 gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Employee
        </Button>
      </div>

      {showAdd && (
        <Card className="border-coffee-brown bg-cream/30">
          <CardHeader>
            <CardTitle>Add New Employee</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={newEmployee.name}
                  onChange={(e) =>
                    setNewEmployee((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Role
                </label>
                <select
                  value={newEmployee.role}
                  onChange={(e) =>
                    setNewEmployee((prev) => ({
                      ...prev,
                      role: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                >
                  <option>Barista</option>
                  <option>Manager</option>
                  <option>Shift Lead</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Orders Processed
                </label>
                <input
                  type="number"
                  value={newEmployee.ordersProcessed}
                  onChange={(e) =>
                    setNewEmployee((prev) => ({
                      ...prev,
                      ordersProcessed: parseInt(e.target.value) || 0,
                    }))
                  }
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-dark-gray block mb-2">
                  Rating (1-5)
                </label>
                <input
                  type="number"
                  value={newEmployee.rating}
                  onChange={(e) =>
                    setNewEmployee((prev) => ({
                      ...prev,
                      rating: parseFloat(e.target.value) || 4.5,
                    }))
                  }
                  step="0.1"
                  min="1"
                  max="5"
                  className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddEmployee}
                className="bg-coffee-brown hover:bg-coffee-brown/90"
              >
                Add Employee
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
        {employees.map((employee, idx) => (
          <Card key={employee.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle>{employee.name}</CardTitle>
                <CardDescription>{employee.role}</CardDescription>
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
                    Orders Processed
                  </label>
                  <input
                    type="number"
                    value={employee.ordersProcessed}
                    onChange={(e) =>
                      handleChange(idx, 'ordersProcessed', parseInt(e.target.value) || 0)
                    }
                    className="w-full px-3 py-2 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-brown/20"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-dark-gray block mb-2">
                    Rating (1-5)
                  </label>
                  <input
                    type="number"
                    value={employee.rating}
                    onChange={(e) =>
                      handleChange(idx, 'rating', parseFloat(e.target.value) || 4.5)
                    }
                    step="0.1"
                    min="1"
                    max="5"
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
