"use client";

import { useState } from "react";
import Item from './item';
import itemsData from './items.json';

export default function ItemList() {
  const [sortBy, setSortBy] = useState("name");
  const [groupByCategory, setGroupByCategory] = useState(false);

  // Sort items based on sortBy state
  const sortedItems = [...itemsData].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    } else if (sortBy === "category") {
      return a.category.localeCompare(b.category);
    }
    return 0;
  });

  // Group items by category if groupByCategory is true
  const groupedItems = groupByCategory 
    ? sortedItems.reduce((groups, item) => {
        const category = item.category;
        if (!groups[category]) {
          groups[category] = [];
        }
        groups[category].push(item);
        return groups;
      }, {})
    : null;

  // Get sorted categories for grouped display
  const sortedCategories = groupByCategory 
    ? Object.keys(groupedItems).sort()
    : [];

  const handleSortByName = () => {
    setSortBy("name");
    setGroupByCategory(false);
  };

  const handleSortByCategory = () => {
    setSortBy("category");
    setGroupByCategory(false);
  };

  const handleGroupByCategory = () => {
    setGroupByCategory(true);
  };

  const buttonClass = (isActive) => 
    `px-4 py-2 rounded-lg font-medium transition-colors ${
      isActive 
        ? "bg-blue-600 text-white" 
        : "bg-gray-600 text-gray-200 hover:bg-gray-500"
    }`;

  return (
    <div className="w-full max-w-md">
      {/* Sort Buttons */}
      <div className="flex gap-3 mb-6 justify-center">
        <button
          onClick={handleSortByName}
          className={buttonClass(sortBy === "name" && !groupByCategory)}
        >
          Sort by Name
        </button>
        <button
          onClick={handleSortByCategory}
          className={buttonClass(sortBy === "category" && !groupByCategory)}
        >
          Sort by Category
        </button>
        <button
          onClick={handleGroupByCategory}
          className={buttonClass(groupByCategory)}
        >
          Group by Category
        </button>
      </div>

      {/* Items List */}
      {groupByCategory ? (
        <div className="space-y-6">
          {sortedCategories.map((category) => (
            <div key={category} className="bg-white text-gray-800 p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4 capitalize">
                {category}
              </h2>
              <ul className="space-y-3">
                {groupedItems[category].map((item) => (
                  <Item 
                    key={item.id}
                    name={item.name}
                    quantity={item.quantity}
                    category={item.category}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <ul className="space-y-3">
          {sortedItems.map((item) => (
            <Item 
              key={item.id}
              name={item.name}
              quantity={item.quantity}
              category={item.category}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
