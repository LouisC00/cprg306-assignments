"use client";

import { useState } from "react";

export default function NewItem() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState("produce");

  const handleIncrement = () => {
    setQuantity(quantity < 20 ? quantity + 1 : quantity);
  };

  const handleDecrement = () => {
    setQuantity(quantity > 1 ? quantity - 1 : quantity);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newItem = {
      name: name,
      quantity: quantity,
      category: category,
    };

    console.log(newItem);

    alert(
      `Item added: ${newItem.name || "(no name)"}, Quantity: ${newItem.quantity}, Category: ${newItem.category}`
    );

    setName("");
    setQuantity(1);
    setCategory("produce");
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  const isDecrementDisabled = quantity === 1;
  const isIncrementDisabled = quantity === 20;

  const decrementButtonClass = `w-10 h-10 rounded text-white text-xl font-bold ${
    isDecrementDisabled
      ? "bg-gray-300 cursor-not-allowed"
      : "bg-gray-400 hover:bg-gray-500"
  }`;

  const incrementButtonClass = `w-10 h-10 rounded text-white text-xl font-bold ${
    isIncrementDisabled
      ? "bg-gray-300 cursor-not-allowed"
      : "bg-blue-500 hover:bg-blue-600"
  }`;

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 shadow-lg rounded-lg w-full max-w-lg border border-gray-200">
      <div className="mb-6">
        <input
          type="text"
          placeholder="Item Name"
          required
          value={name}
          onChange={handleNameChange}
          className="w-full border-2 border-gray-300 rounded-lg p-3 text-gray-800 focus:border-blue-500 focus:outline-none transition-colors"
        />
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <span className="border-2 border-gray-300 rounded-lg px-4 py-2 text-lg font-bold text-gray-800 bg-gray-50 min-w-[3rem] text-center">
            {quantity}
          </span>
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={handleDecrement}
              disabled={isDecrementDisabled}
              className={decrementButtonClass}
            >
              −
            </button>
            <button
              type="button"
              onClick={handleIncrement}
              disabled={isIncrementDisabled}
              className={incrementButtonClass}
            >
              +
            </button>
          </div>
        </div>

        <div className="flex flex-col">
          <select
            value={category}
            onChange={handleCategoryChange}
            className="border-2 border-gray-300 rounded-lg p-2 text-gray-800 bg-white w-40 focus:border-blue-500 focus:outline-none transition-colors"
          >
            <option value="produce">Produce</option>
            <option value="dairy">Dairy</option>
            <option value="bakery">Bakery</option>
            <option value="meat">Meat</option>
            <option value="frozen foods">Frozen Foods</option>
            <option value="canned goods">Canned Goods</option>
            <option value="dry goods">Dry Goods</option>
            <option value="beverages">Beverages</option>
            <option value="snacks">Snacks</option>
            <option value="household">Household</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
      >
        Add Item
      </button>
    </form>
  );
}
