interface FilterControlsProps {
  selectedDate: string;
  selectedCategory: string;
  onDateChange: (date: string) => void;
  onCategoryChange: (category: string) => void;
}

export function FilterControls({
  selectedDate,
  selectedCategory,
  onDateChange,
  onCategoryChange,
}: FilterControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
      <div>
        <label className="text-sm font-medium text-dark-gray block mb-2">
          Date
        </label>
        <select
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
          className="px-4 py-2 rounded-lg border border-cream bg-white text-sm text-dark-gray hover:border-coffee-brown hover:shadow-md smooth-transition focus:outline-none focus:ring-2 focus:ring-coffee-brown/20 btn-interactive"
        >
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-dark-gray block mb-2">
          Category
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="px-4 py-2 rounded-lg border border-cream bg-white text-sm text-dark-gray hover:border-coffee-brown hover:shadow-md smooth-transition focus:outline-none focus:ring-2 focus:ring-coffee-brown/20 btn-interactive"
        >
          <option value="all">All Categories</option>
          <option value="drinks">Drinks</option>
          <option value="food">Food</option>
          <option value="specials">Specials</option>
        </select>
      </div>
    </div>
  );
}
