"use client";

import { useState } from "react";

export default function NewItem() {
  const [count, setCount] = useState(1);
  const MIN_COUNT = 1;
  const MAX_COUNT = 20;

  const increase = () => {
    setCount(prevCount => Math.min(prevCount + 1, MAX_COUNT));
  };

  const decrease = () => {
    setCount(prevCount => Math.max(prevCount - 1, MIN_COUNT));
  };

  const getButtonStyle = (isDisabled) => {
    const baseClasses = "w-9 h-9 flex items-center justify-center rounded-md text-base font-bold text-white transition-colors duration-200";
    const disabledClasses = "bg-gray-300 cursor-not-allowed";
    const enabledClasses = "bg-blue-500 hover:bg-blue-600 active:bg-blue-700";
    
    return `${baseClasses} ${isDisabled ? disabledClasses : enabledClasses}`;
  };

  const isDecreaseDisabled = count === MIN_COUNT;
  const isIncreaseDisabled = count === MAX_COUNT;

  return (
    <div className="flex items-start justify-center min-h-screen bg-black p-8">
      <div className="flex items-center space-x-4 bg-gray-800 p-4 rounded-lg shadow-xl border border-gray-700">
        <span className="w-16 h-12 flex items-center justify-center bg-white border-2 border-gray-300 rounded-lg text-xl font-bold text-gray-800 shadow-inner">
          {count}
        </span>

        <button
          onClick={decrease}
          disabled={isDecreaseDisabled}
          className={getButtonStyle(isDecreaseDisabled)}
          aria-label="Decrease count"
        >
          −
        </button>

        <button
          onClick={increase}
          disabled={isIncreaseDisabled}
          className={getButtonStyle(isIncreaseDisabled)}
          aria-label="Increase count"
        >
          +
        </button>
      </div>
    </div>
  );
}
